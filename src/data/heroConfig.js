/* Seções e cards da página. "categoria" é o nome da pasta em public/. */
const heroConfig = {
  "sobre": "Atuo como Analista de Infraestrutura e Banco de Dados e estou direcionando minha trajetória para DevOps e desenvolvimento back-end Java com Spring Boot. Comecei meus estudos em Tecnologia da Informação aos 15 anos e minha atuação profissional na área aos 19. Este portfólio reúne os cursos e conhecimentos que construí ao longo desse percurso, além dos temas que estudo e pesquiso atualmente para essa transição.",
  "secoes": [
    {
      "id": "atual",
      "titulo": "Estudos e pesquisas atuais",
      "texto": "Nesta seção, apresento os temas que estou estudando e pesquisando no momento. Reúno cursos e conhecimentos em desenvolvimento de software, Java, DevOps, SRE e Platform Engineering como parte da minha trajetória de aprendizado em Tecnologia da Informação.",
      "colunas": 3,
      "cards": [
        {
          "id": "atuais_desenvolvimento",
          "categoria": "atuais_desenvolvimento",
          "titulo": "Desenvolvimento Full Stack",
          "subtitulo": "JavaScript, TypeScript, React, Node.js, Java e Spring Boot",
          "descricao": "Estudos em desenvolvimento de software envolvendo diferentes tecnologias, com aprofundamento em back-end Java e integração de soluções modernas.",
          "botao": "Ver certificados"
        },
        {
          "id": "atuais_java",
          "categoria": "atuais_java",
          "titulo": "Desenvolvimento Back-End Java",
          "subtitulo": "Java e Spring Boot",
          "descricao": "Aprofundamento em desenvolvimento back-end com Java e Spring Boot, explorando arquitetura de aplicações, APIs REST e integração com bancos de dados.",
          "botao": "Ver certificados"
        },
        {
          "id": "atuais_devops",
          "categoria": "atuais_devops",
          "titulo": "Engenharia DevOps",
          "subtitulo": "Infraestrutura, automação e entrega contínua",
          "descricao": "Estudos práticos em containers, automação, cloud e integração contínua.",
          "botao": "Ver certificados",
          "statusSemConteudo": "Em curso"
        },
        {
          "id": "atuais_sre",
          "categoria": "atuais_sre",
          "titulo": "Site Reliability Engineering",
          "subtitulo": "Confiabilidade e disponibilidade",
          "descricao": "Estudos em confiabilidade, observabilidade e operação de sistemas.",
          "botao": "Ver certificados",
          "statusSemConteudo": "Em curso"
        },
        {
          "id": "atuais_platform",
          "categoria": "atuais_platform",
          "titulo": "Platform Engineering",
          "subtitulo": "Plataformas internas e infraestrutura",
          "descricao": "Estudos em plataformas internas, automação e produtividade de desenvolvimento.",
          "botao": "Ver certificados",
          "statusSemConteudo": "Em curso"
        }
      ]
    },
    {
      "id": "trajetoria",
      "titulo": "Minha trajetória em TI",
      "texto": "Um registro da minha trajetória de aprendizagem em Tecnologia da Informação, reunindo cursos, certificações e conhecimentos adquiridos em diferentes etapas. Da área técnica e infraestrutura à programação, cada etapa contribuiu para minha formação.",
      "colunas": 2,
      "cards": [
        {
          "id": "historico_hardware",
          "categoria": "historico_hardware",
          "titulo": "Hardware e suporte",
          "subtitulo": "Cursos e conhecimentos de hardware e suporte",
          "descricao": "Formação em montagem, manutenção, diagnóstico e suporte técnico de computadores e notebooks.",
          "botao": "Ver certificados"
        },
        {
          "id": "historico_sistemas",
          "categoria": "historico_sistemas",
          "titulo": "Sistemas e servidores",
          "subtitulo": "Cursos em sistemas, servidores e virtualização",
          "descricao": "Estudos em sistemas operacionais, administração de servidores, virtualização e ambientes em nuvem.",
          "botao": "Ver certificados"
        },
        {
          "id": "historico_redes",
          "categoria": "historico_redes",
          "titulo": "Redes e segurança",
          "subtitulo": "Cursos em conectividade e segurança",
          "descricao": "Estudos em redes locais e remotas, conectividade e fundamentos de segurança.",
          "botao": "Ver certificados"
        },
        {
          "id": "historico_programacao",
          "categoria": "historico_programacao",
          "titulo": "Programação",
          "subtitulo": "Cursos e estudos em desenvolvimento",
          "descricao": "Cursos e estudos de lógica de programação, desenvolvimento de aplicações e bancos de dados, com Python, JavaScript, C, Delphi, PHP, SQL e Git.",
          "botao": "Ver certificados"
        }
      ]
    },
    {
      "id": "formacao",
      "titulo": "Formação e projetos",
      "texto": "Um espaço dedicado à minha formação acadêmica e aos projetos desenvolvidos ao longo da minha trajetória, reunindo conhecimentos e experiências práticas que complementam minha evolução na área de tecnologia.",
      "colunas": 2,
      "cards": [
        {
          "id": "diplomas",
          "categoria": "diplomas",
          "titulo": "Diplomas",
          "subtitulo": "Formação acadêmica",
          "descricao": "Formação em Gestão da Tecnologia da Informação e duas pós-graduações, ampliando minha visão técnica e estratégica sobre tecnologia.",
          "botao": "Ver diplomas"
        },
        {
          "id": "projetos",
          "categoria": "projetos",
          "titulo": "Projetos",
          "subtitulo": "Projetos pessoais e estudos aplicados",
          "descricao": "Conheça os projetos que desenvolvo e as tecnologias que aplico para transformar meus estudos em experiências práticas.",
          "botao": "Ver projetos",
          "statusSemConteudo": "Ainda não há projetos cadastrados",
          "unidadeQuantidade": "projeto"
        }
      ]
    }
  ]
};

export default heroConfig;
