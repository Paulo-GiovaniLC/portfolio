import { useState, useCallback } from "react";

import Card from "./Card";
import Modal from "./Modal";

import heroConfig from "../../data/heroConfig";
import arquivosData from "../../data/portfolio-assets.json";
import conteudo from "../../data/portfolio-content.json";

import styles from "./Hero.module.css";

/* "01.jpg" -> "01": os títulos em portfolio-content.json
   funcionam com qualquer extensão de imagem. */
function semExtensao(nome) {
  return nome.replace(/\.[^.]+$/, "");
}

function buscarTitulo(categoria, nome) {
  const titulos = conteudo[categoria]?.itens || {};

  return titulos[nome] || titulos[semExtensao(nome)] || "";
}

function quantidadeDoCard(card) {
  if (card.categoria === "projetos") {
    return conteudo.projetos?.projetos?.length || 0;
  }

  return (arquivosData[card.categoria] || []).length;
}

function Hero() {
  const [cardAtivo, setCardAtivo] = useState(null);
  const [indice, setIndice] = useState(0);

  const arquivosAtivos = cardAtivo
    ? arquivosData[cardAtivo.categoria] || []
    : [];

  const arquivoAtual = arquivosAtivos[indice];

  const tituloAtivo =
    cardAtivo && arquivoAtual
      ? buscarTitulo(cardAtivo.categoria, arquivoAtual.nome) ||
        `${cardAtivo.titulo} ${String(indice + 1).padStart(2, "0")}`
      : "";

  function abrirCard(card) {
    setCardAtivo(card);
    setIndice(0);
  }

  const fecharModal = useCallback(() => {
    setCardAtivo(null);
    setIndice(0);
  }, []);

  const anterior = useCallback(() => {
    setIndice((atual) =>
      atual === 0
        ? arquivosAtivos.length - 1
        : atual - 1
    );
  }, [arquivosAtivos.length]);

  const proximo = useCallback(() => {
    setIndice((atual) =>
      atual === arquivosAtivos.length - 1
        ? 0
        : atual + 1
    );
  }, [arquivosAtivos.length]);

  return (
    <section className={styles.hero} aria-labelledby="hero-titulo">
      <div className={styles.container}>
        <div className={styles.introducao} id="sobre">
          <h2 id="hero-titulo">Sobre mim</h2>
          <p>{heroConfig.sobre}</p>
        </div>

        {heroConfig.secoes.map((secao) => (
          <section
            key={secao.id}
            className={`${styles.secao} ${secao.id === "atual" ? styles.secaoAtual : ""}`}
            aria-labelledby={`secao-${secao.id}`}
            id={secao.id}
          >
            <div className={styles.tituloSecao}>
              <div>
                <span className={styles.etiquetaSecao}>
                  {secao.id === "atual" ? "Estudos atuais" : secao.id === "trajetoria" ? "Trajetória" : "Formação"}
                </span>
                <h3 id={`secao-${secao.id}`}>{secao.titulo}</h3>
              </div>
              <p>{secao.texto}</p>
            </div>

            <div
              className={styles.grade}
              style={{ "--hero-columns": secao.colunas }}
            >
              {secao.cards.map((card) => (
                <Card
                  key={card.id}
                  card={card}
                  quantidade={quantidadeDoCard(card)}
                  onOpen={() => abrirCard(card)}
                  destaque={secao.id === "atual"}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {cardAtivo && (
        <Modal
          card={cardAtivo}
          textos={conteudo[cardAtivo.categoria] || {}}
          onSelect={setIndice}
          arquivos={arquivosAtivos}
          indice={indice}
          titulo={tituloAtivo}
          onClose={fecharModal}
          onPrevious={anterior}
          onNext={proximo}
        />
      )}
    </section>
  );
}

export default Hero;
