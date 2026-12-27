import {
  FaCertificate,
  FaCode,
  FaInfinity,
  FaMicrochip,
  FaNetworkWired,
  FaServer,
  FaUniversity,
  FaLaptopCode,
} from "react-icons/fa";

import styles from "./Card.module.css";

const icones = {
  atuais_desenvolvimento: FaLaptopCode,
  atuais_java: FaCode,
  atuais_devops: FaInfinity,
  atuais_sre: FaServer,
  atuais_platform: FaNetworkWired,
  historico_hardware: FaMicrochip,
  historico_sistemas: FaServer,
  historico_redes: FaNetworkWired,
  historico_programacao: FaCode,
  diplomas: FaUniversity,
  projetos: FaLaptopCode,
};

function formatarQuantidade(quantidade, statusSemConteudo, unidadeQuantidade) {
  if (quantidade === 0) return statusSemConteudo || "Em estudo e pesquisa";

  const numero = String(quantidade).padStart(2, "0");

  if (unidadeQuantidade) {
    return `${numero} ${quantidade === 1 ? unidadeQuantidade : `${unidadeQuantidade}s`}`;
  }

  return quantidade === 1 ? `${numero} item` : `${numero} itens`;
}

function Card({ card, quantidade, onOpen, destaque = false }) {
  const Icone = icones[card.categoria] || FaCertificate;

  function acompanharCursor(event) {
    const area = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - area.left}px`
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - area.top}px`
    );
  }

  return (
    <article
      className={`${styles.card} ${destaque ? styles.destaque : ""}`}
      style={{
        "--card-column": card.coluna,
        "--card-row": card.linha,
      }}
      onPointerMove={acompanharCursor}
    >
      <div className={styles.conteudo}>
        <div className={styles.topo}>
          <span className={styles.icone} aria-hidden="true">
            <Icone />
          </span>

          <span className={styles.quantidade}>
            {formatarQuantidade(
              quantidade,
              card.statusSemConteudo,
              card.unidadeQuantidade
            )}
          </span>
        </div>

        <h3>{card.titulo}</h3>

        <h4>{card.subtitulo}</h4>

        <p>{card.descricao}</p>

        <button
          type="button"
          className={styles.botao}
          onClick={onOpen}
        >
          {card.botao}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

export default Card;
