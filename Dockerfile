
# ==========================================
# ETAPA 1 - BUILD DA APLICACAO
# ==========================================
FROM node:26-alpine AS builder

WORKDIR /app

# Copia os arquivos de dependencias
COPY package.json package-lock.json ./

# Instala exatamente as dependencias do lockfile
RUN npm ci

# Copia o codigo-fonte
COPY . .

# Gera o build de producao
# O prebuild executa automaticamente generate:assets
RUN npm run build


# ==========================================
# ETAPA 2 - IMAGEM FINAL DE PRODUCAO
# ==========================================
FROM nginx:1.29-alpine AS production

# Remove a configuracao padrao
RUN rm /etc/nginx/conf.d/default.conf

# Copia a configuracao personalizada do Nginx
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

# Copia SOMENTE o build da aplicacao
COPY --from=builder /app/dist /usr/share/nginx/html

# Porta HTTP interna do container
EXPOSE 80

# Verificacao de disponibilidade do Nginx
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q --spider http://127.0.0.1/ || exit 1

# Mantem o Nginx em primeiro plano
CMD ["nginx", "-g", "daemon off;"]
