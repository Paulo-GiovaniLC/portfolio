import {
  FaFileAlt,
  FaInfinity,
  FaJava,
  FaLaptopCode,
} from "react-icons/fa";

import { SiSpringboot } from "react-icons/si";

import contatos from "../../data/contatos";
import styles from "./Header.module.css";
import fotoPerfil from "../../assets/foto-perfil.png";

const tecnologias = [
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
  {
    id: "devops",
    nome: "DevOps",
    icon: FaInfinity,
    classe: "devops",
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
    <aside className={styles.painel} aria-label="Cargo atual e objetivo profissional">
      <h2 className={styles.cargo}>
        Analista de Infraestrutura
        <span>e Banco de Dados</span>
      </h2>

      <div className={styles.divisor}></div>

      <p className={styles.rotuloTecnologias}>
        Estudos voltados à transição profissional e ao desenvolvimento contínuo de competências
      </p>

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
        <a className={styles.marca} href="#portfolio" aria-label="Ir para o início do portfólio">
          <FaLaptopCode className={styles.marcaIcone} aria-hidden="true" />
          <small>Portfólio</small>
        </a>

        <div className={styles.links}>
          <a href="#sobre">Sobre</a>
          <a href="#atual">Estudos atuais</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#formacao">Formação</a>
          <a href="#contatos">Contato</a>
          <a className={styles.curriculo} href="#curriculo">
            <FaFileAlt aria-hidden="true" />
            Ver currículo online
          </a>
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
          </div>
        </div>

        <PainelTecnologias />
      </div>
    </header>
  );
}

export default Header;
