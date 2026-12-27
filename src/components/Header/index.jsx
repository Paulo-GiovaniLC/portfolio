import { FaFileAlt, FaJava } from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiSpringboot,
} from "react-icons/si";

import contatos from "../../data/contatos";
import styles from "./Header.module.css";
import fotoPerfil from "../../assets/ProfilePhoto_1.png";

const tecnologias = [
  {
    id: "javascript",
    nome: "JavaScript",
    icon: SiJavascript,
    classe: "javascript",
  },
  {
    id: "typescript",
    nome: "TypeScript",
    icon: SiTypescript,
    classe: "typescript",
  },
  {
    id: "react",
    nome: "React",
    icon: SiReact,
    classe: "react",
  },
  {
    id: "java",
    nome: "Java",
    icon: FaJava,
    classe: "java",
  },
  {
    id: "spring",
    nome: "Spring Boot",
    icon: SiSpringboot,
    classe: "spring",
  },
];

function ListaContatos() {
  return (
    <ul className={styles.contatos}>
      {contatos.map(({ id, label, href, icon: Icon, externo }) => (
        <li key={id}>
          <a
            href={href}
            className={styles.link}
            {...(externo && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
          >
            <span className={styles.icone} aria-hidden="true">
              <Icon />
            </span>

            <span className={styles.rotulo}>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function PainelTecnologias() {
  return (
    <aside className={styles.painel} aria-label="Cargo atual e tecnologias em estudo">
      <h2 className={styles.cargo}>
        Analista de Infraestrutura
        <span>e Banco de Dados</span>
      </h2>

      <div className={styles.divisor}></div>

      <p className={styles.rotuloTecnologias}>Tecnologias em estudo</p>

      <ul className={styles.listaTecnologias}>
        {tecnologias.map(({ id, nome, icon: Icon, classe }) => (
          <li
            key={id}
            className={`${styles.tecnologia} ${styles[classe]}`}
          >
            <Icon className={styles.iconeTecnologia} aria-hidden="true" />
            <span>{nome}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.navegacao} aria-label="Navegação principal">
        <a className={styles.marca} href="#portfolio" aria-label="Paulo Giovani — início">
          <img className={styles.marcaFoto} src={fotoPerfil} alt="" />
          <small>Portfólio</small>
        </a>

        <div className={styles.links}>
          <a href="#sobre">Sobre</a>
          <a href="#atual">Estudos atuais</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#formacao">Formação</a>
          <a href="#contatos">Contato</a>
        </div>
      </nav>

      <div className={styles.container}>
        <div className={styles.perfil}>
          <div className={styles.fotoWrapper}>
            <img
              src={fotoPerfil}
              alt="Foto de Paulo Giovani Lima de Carvalho"
              className={styles.foto}
              width="100"
              height="100"
              fetchPriority="high"
            />
          </div>

          <div className={styles.info}>
            <h1 className={styles.nome}>
              Paulo Giovani Lima de Carvalho
            </h1>

            <div className={styles.linhaDecorativa}></div>

            <ListaContatos />

            <a className={styles.curriculo} href="#curriculo">
              <FaFileAlt aria-hidden="true" />
              Ver currículo online
            </a>
          </div>
        </div>

        <PainelTecnologias />
      </div>
    </header>
  );
}

export default Header;
