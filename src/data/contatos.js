import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

/* Fonte única dos contatos: usada no Header e no Footer. */
const contatos = [
  {
    id: "email",
    label: "pauloglcarvalho.ti@gmail.com",
    href: "mailto:pauloglcarvalho.ti@gmail.com",
    icon: FaEnvelope,
  },
  {
    id: "telefone",
    label: "(41) 99251-5537",
    href: "tel:+5541992515537",
    icon: FaPhoneAlt,
  },
  {
    id: "linkedin",
    label: "linkedin.com/in/pauloglcarvalho",
    href: "https://www.linkedin.com/in/pauloglcarvalho",
    icon: FaLinkedinIn,
    externo: true,
  },
  {
    id: "github",
    label: "github.com/Paulo-GiovaniLC",
    href: "https://github.com/Paulo-GiovaniLC",
    icon: FaGithub,
    externo: true,
  },
];

export default contatos;
