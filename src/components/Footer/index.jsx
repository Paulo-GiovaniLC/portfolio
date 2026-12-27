import { FaArrowUp, FaFileAlt } from "react-icons/fa";

import contatos from "../../data/contatos";
import styles from "./Footer.module.css";

const ano = new Date().getFullYear();

/* No rodapé: e-mail, LinkedIn e GitHub (o telefone fica no topo) */
const atalhos = contatos.filter(({ id }) => id !== "telefone");

function voltarAoTopo() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Footer() {
  return (
    <footer className={styles.footer} id="contatos">
      <div className={styles.container}>
        <div className={styles.assinatura}>
          <p className={styles.terminal} aria-label="Infraestrutura, banco de dados e desenvolvimento">
            <span className={styles.prompt} aria-hidden="true">
              paulo@portfolio:~$
            </span>
            <span aria-hidden="true">infraestrutura, banco de dados &amp; desenvolvimento</span>
            <span className={styles.cursor} aria-hidden="true"></span>
          </p>

          <p className={styles.frase}>
            Vamos conversar sobre tecnologia, infraestrutura ou desenvolvimento.
          </p>
        </div>

        <nav className={styles.contatos} aria-label="Contatos">
          <a className={styles.linkCurriculo} href="#curriculo">
            <FaFileAlt aria-hidden="true" />
            Currículo online
          </a>

          {atalhos.map(({ id, label, href, icon: Icon, externo }) => (
            <a
              key={id}
              href={href}
              className={styles.atalho}
              aria-label={label}
              title={label}
              {...(externo && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={styles.topo}
          onClick={voltarAoTopo}
        >
          Voltar ao topo
          <FaArrowUp aria-hidden="true" />
        </button>
      </div>

      <div className={styles.base}>
        <span>
          © {ano} Paulo Giovani Lima de Carvalho
        </span>
      </div>
    </footer>
  );
}

export default Footer;
