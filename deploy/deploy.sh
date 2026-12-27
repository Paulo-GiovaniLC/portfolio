#!/usr/bin/env bash

set -Eeuo pipefail

PROJECT_DIR="/opt/pgsys/projects/portfolio"
COMPOSE_FILE="$PROJECT_DIR/docker-compose.yml"
CONTAINER_NAME="portfolio"
IMAGE="ghcr.io/paulo-giovanilc/portfolio:latest"
MAX_ATTEMPTS=30
WAIT_SECONDS=2

DOCKER_CONFIG=$(mktemp -d)
trap 'sudo rm -f "$DOCKER_CONFIG/config.json"; rmdir "$DOCKER_CONFIG"' EXIT

cd "$PROJECT_DIR"

COMPOSE=(sudo DOCKER_CONFIG="$DOCKER_CONFIG" docker compose -f "$COMPOSE_FILE")

echo "=========================================="
echo " INICIANDO DEPLOY DO PORTFOLIO"
echo "=========================================="

if [[ ! -f "$COMPOSE_FILE" ]]; then
    echo "ERRO: arquivo Docker Compose nao encontrado."
    exit 1
fi

if ! sudo docker inspect "$CONTAINER_NAME" >/dev/null 2>&1; then
    echo "ERRO: container anterior nao encontrado."
    exit 1
fi

PREVIOUS_IMAGE_ID=$(sudo docker inspect \
    --format '{{.Image}}' "$CONTAINER_NAME")

echo "Imagem anterior: $PREVIOUS_IMAGE_ID"

if ! sudo DOCKER_CONFIG="$DOCKER_CONFIG" docker login ghcr.io \
    -u Paulo-GiovaniLC --password-stdin; then
    echo "ERRO: falha na autenticacao do GHCR."
    exit 1
fi

rollback() {
    echo ""
    echo "=========================================="
    echo " INICIANDO ROLLBACK"
    echo "=========================================="

    sudo docker tag "$PREVIOUS_IMAGE_ID" "$IMAGE"

    "${COMPOSE[@]}" up -d \
        --pull never \
        --remove-orphans

    echo "Verificando recuperacao..."

    for attempt in $(seq 1 "$MAX_ATTEMPTS"); do
        STATUS=$(sudo docker inspect \
            --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}no-healthcheck{{end}}' \
            "$CONTAINER_NAME" 2>/dev/null || echo "missing")

        echo "Rollback $attempt/$MAX_ATTEMPTS: $STATUS"

        if [[ "$STATUS" == "healthy" ]]; then
            echo "Rollback concluido com sucesso."
            return 0
        fi

        sleep "$WAIT_SECONDS"
    done

    echo "ERRO: rollback nao conseguiu recuperar o container."
    sudo docker logs --tail 100 "$CONTAINER_NAME" || true

    return 1
}

echo ""
echo "Baixando nova imagem..."

if ! "${COMPOSE[@]}" pull; then
    echo "ERRO: falha ao baixar nova imagem."
    exit 1
fi

echo ""
echo "Iniciando nova versao..."

if ! "${COMPOSE[@]}" up -d \
    --pull never \
    --remove-orphans; then

    sudo docker logs --tail 100 "$CONTAINER_NAME" || true
    rollback || true

    exit 1
fi

echo ""
echo "Aguardando container ficar saudavel..."

for attempt in $(seq 1 "$MAX_ATTEMPTS"); do
    STATUS=$(sudo docker inspect \
        --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}no-healthcheck{{end}}' \
        "$CONTAINER_NAME" 2>/dev/null || echo "missing")

    echo "Tentativa $attempt/$MAX_ATTEMPTS: $STATUS"

    if [[ "$STATUS" == "healthy" ]]; then
        CURRENT_IMAGE_ID=$(sudo docker inspect \
            --format '{{.Image}}' "$CONTAINER_NAME")

        if [[ "$PREVIOUS_IMAGE_ID" != "$CURRENT_IMAGE_ID" ]] &&
            sudo docker image ls -q --no-trunc --filter dangling=true |
                grep -Fxq "$PREVIOUS_IMAGE_ID"; then
            if sudo docker image rm "$PREVIOUS_IMAGE_ID"; then
                echo "Imagem antiga do portfolio removida."
            else
                echo "AVISO: a imagem anterior esta em uso e foi mantida."
            fi
        else
            echo "Imagem anterior mantida: ainda possui tag ou esta em uso."
        fi

        echo ""
        echo "=========================================="
        echo " DEPLOY CONCLUIDO COM SUCESSO"
        echo "=========================================="

        sudo docker ps --filter "name=$CONTAINER_NAME"
        exit 0
    fi

    if [[ "$STATUS" == "unhealthy" || "$STATUS" == "missing" || "$STATUS" == "no-healthcheck" ]]; then
        break
    fi

    sleep "$WAIT_SECONDS"
done

echo ""
echo "ERRO: nova versao nao ficou saudavel."

sudo docker logs --tail 100 "$CONTAINER_NAME" || true

rollback || true

exit 1
