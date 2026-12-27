import {
  FaEnvelope,
  FaGlobe,
  FaLaptopCode,
  FaServer,
  FaWhatsapp,
} from "react-icons/fa";

import styles from "./Contato.module.css";

const servicos = [
  {
    titulo: "Infraestrutura e suporte técnico",
    descricao:
      "Consultoria e assistência em configuração, manutenção e resolução de problemas em sistemas, infraestrutura e bancos de dados.",
    icon: FaServer,
  },
  {
    titulo: "Sites e soluções web",
    descricao:
      "Criação, atualização e manutenção de sites e soluções web, com foco em uma experiência clara e responsiva.",
    icon: FaLaptopCode,
  },
  {
    titulo: "Domínios e serviços digitais",
    descricao:
      "Registro e administração de domínios, configuração de DNS, hospedagem e e-mail profissional.",
    icon: FaGlobe,
  },
];

function Contato() {
  return (
    <section
      className={styles.secao}
      id="contatos"
      aria-labelledby="contato-titulo"
    >
      <div className={styles.introducao}>
        <span className={styles.etiqueta}>
          Consultoria, suporte e soluções digitais
        </span>
        <h2 id="contato-titulo">
          Suporte e soluções digitais, do ambiente ao site no ar
        </h2>
        <p>
          Reúno minha experiência em infraestrutura e bancos de dados com meus
          estudos em desenvolvimento web para apoiar pessoas e pequenos
          negócios. Posso ajudar com suporte técnico, criação e manutenção de
          sites e configuração dos serviços digitais que sustentam uma
          presença profissional na internet.
        </p>
      </div>

      <ul className={styles.servicos}>
        {servicos.map(({ titulo, descricao, icon: Icon }) => (
          <li className={styles.cartao} key={titulo}>
            <span className={styles.icone} aria-hidden="true">
              <Icon />
            </span>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
          </li>
        ))}
      </ul>

      <div className={styles.chamada}>
        <div>
          <h3>Vamos conversar sobre o que você precisa?</h3>
          <p>
            Conte um pouco sobre sua necessidade ou ideia. Podemos conversar
            sobre uma solução adequada ao seu cenário.
          </p>
        </div>

        <div className={styles.acoes}>
          <a
            className={styles.botaoEmail}
            href="mailto:pauloglcarvalho.ti@gmail.com?subject=Consulta%20sobre%20servi%C3%A7os%20de%20tecnologia"
          >
            <FaEnvelope aria-hidden="true" />
            Enviar e-mail
          </a>
          <a
            className={styles.botaoWhatsapp}
            href="https://wa.me/5541992515537?text=Ol%C3%A1%2C%20Paulo!%20Gostaria%20de%20conversar%20sobre%20seus%20servi%C3%A7os%20de%20tecnologia."
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contato;
