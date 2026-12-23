import { useEffect } from "react";
import { FaArrowLeft, FaPrint } from "react-icons/fa";

import curriculo from "../../data/curriculo";
import fotoPerfil from "../../assets/ProfilePhoto_1.png";
import styles from "./Curriculo.module.css";

function Curriculo() {
  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = `Currículo | ${curriculo.nome}`;

    return () => {
      document.title = tituloAnterior;
    };
  }, []);

  return (
    <div className={styles.pagina}>
      <nav className={styles.navegacao} aria-label="Navegação do currículo">
        <a className={styles.voltar} href="#portfolio">
          <FaArrowLeft aria-hidden="true" />
          Voltar ao portfólio
        </a>

        <button
          type="button"
          className={styles.imprimir}
          onClick={() => window.print()}
        >
          <FaPrint aria-hidden="true" />
          Imprimir / Salvar em PDF
        </button>
      </nav>

      <main className={styles.curriculo} id="conteudo-principal">
        <header className={styles.cabecalho}>
          <img
            className={styles.foto}
            src={fotoPerfil}
            alt=""
            width="90"
            height="90"
          />
          <div className={styles.identificacao}>
            <p className={styles.etiqueta}>CURRÍCULO PROFISSIONAL</p>
            <h1>{curriculo.nome}</h1>
            <p className={styles.titulo}>{curriculo.titulo}</p>
            <p className={styles.foco}>{curriculo.foco}</p>
          </div>

          <address className={styles.contatos}>
            <span>{curriculo.local}</span>
            {curriculo.contatos.map(({ id, texto, href }) => (
              <a key={id} href={href}>
                {texto}
              </a>
            ))}
          </address>
        </header>

        <section className={styles.secao} aria-labelledby="resumo-titulo">
          <h2 id="resumo-titulo">Resumo profissional</h2>
          <p className={styles.resumo}>{curriculo.resumo}</p>
        </section>

        <section
          className={styles.secao}
          aria-labelledby="competencias-titulo"
        >
          <h2 id="competencias-titulo">Competências técnicas</h2>
          <ul className={styles.competencias}>
            {curriculo.competencias.map(({ titulo, texto }) => (
              <li key={titulo}>
                <strong>{titulo}:</strong> {texto}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.secao} aria-labelledby="experiencia-titulo">
          <h2 id="experiencia-titulo">Experiência profissional</h2>
          <div className={styles.experiencias}>
            {curriculo.experiencias.map(
              ({ empresa, cargo, periodo, atividades }) => (
                <article className={styles.experiencia} key={empresa}>
                  <div className={styles.cabecalhoExperiencia}>
                    <div>
                      <h3>{empresa}</h3>
                      <p className={styles.cargo}>{cargo}</p>
                    </div>
                    <p className={styles.periodo}>{periodo}</p>
                  </div>
                  <ul>
                    {atividades.map((atividade) => (
                      <li key={atividade}>{atividade}</li>
                    ))}
                  </ul>
                </article>
              )
            )}
          </div>
        </section>

        <section className={styles.secao} aria-labelledby="formacao-titulo">
          <h2 id="formacao-titulo">Formação acadêmica</h2>
          <ul className={styles.formacao}>
            {curriculo.formacao.map(
              ({ curso, instituicao, periodo }) => (
                <li key={curso}>
                  <span>
                    <strong>{curso}</strong> · {instituicao}
                  </span>
                  <span className={styles.periodo}>{periodo}</span>
                </li>
              )
            )}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default Curriculo;
