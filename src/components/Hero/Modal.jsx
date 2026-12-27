import { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaLaptopCode } from "react-icons/fa";
import styles from "./Modal.module.css";

const FOCAVEIS =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* O key={item.caminho} no uso reinicia o estado a cada troca de imagem. */
function Imagem({ src, alt }) {
  const [erro, setErro] = useState(false);

  if (erro) {
    return (
      <div className={styles.erroImagem} role="img" aria-label={alt}>
        <span aria-hidden="true">◇</span>
        <p>Não foi possível carregar esta imagem.</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={styles.imagem}
      decoding="async"
      loading="eager"
      draggable={false}
      onError={() => setErro(true)}
    />
  );
}

function ListaProjetos({ projetos, descricao, onSelect }) {
  return (
    <div className={styles.catalogoProjetos}>
      <p id="modal-informacoes" className={styles.introducaoProjeto}>
        {descricao}
      </p>

      <ul className={styles.listaProjetos}>
        {projetos.map((projeto, indice) => (
          <li key={projeto.id} className={styles.cartaoProjeto}>
            <div className={styles.visualProjeto} aria-hidden={!projeto.imagem}>
              {projeto.imagem ? (
                <img
                  src={projeto.imagem}
                  alt={`Prévia de ${projeto.titulo}`}
                  loading="lazy"
                />
              ) : (
                <FaLaptopCode aria-hidden="true" />
              )}
            </div>

            <div className={styles.conteudoProjeto}>
              <span className={styles.numeroProjeto}>
                Projeto {String(indice + 1).padStart(2, "0")}
              </span>
              <h3>{projeto.titulo}</h3>
              {projeto.subtitulo && (
                <p className={styles.subtituloProjeto}>{projeto.subtitulo}</p>
              )}
              {projeto.resumo && (
                <p className={styles.resumoProjeto}>{projeto.resumo}</p>
              )}

              {projeto.tecnologias?.length > 0 && (
                <ul
                  className={styles.tagsProjeto}
                  aria-label={`Tecnologias de ${projeto.titulo}`}
                >
                  {projeto.tecnologias.slice(0, 4).map(({ nome }) => (
                    <li key={nome}>{nome}</li>
                  ))}
                </ul>
              )}

              <button
                type="button"
                className={styles.botaoProjeto}
                onClick={() => onSelect(indice)}
              >
                Ver detalhes
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetalhesProjeto({ projeto, onBack }) {
  return (
    <div className={styles.detalhesProjeto}>
      <button
        type="button"
        className={styles.voltarProjetos}
        onClick={onBack}
      >
        <FaArrowLeft aria-hidden="true" />
        Todos os projetos
      </button>

      <p id="modal-informacoes" className={styles.introducaoProjeto}>
        {projeto.introducao}
      </p>

      {projeto.etapas?.length > 0 && (
        <ol className={styles.etapasProjeto}>
          {projeto.etapas.map((etapa) => (
            <li key={etapa.titulo} className={styles.etapaProjeto}>
              <h3>{etapa.titulo}</h3>
              <p>{etapa.descricao}</p>
            </li>
          ))}
        </ol>
      )}

      {projeto.tecnologias?.length > 0 && (
        <section
          className={styles.tecnologiasProjeto}
          aria-labelledby="tecnologias-projeto-titulo"
        >
          <h3 id="tecnologias-projeto-titulo">Tecnologias e ferramentas</h3>

          <ul className={styles.listaTecnologiasProjeto}>
            {projeto.tecnologias.map((tecnologia) => (
              <li
                key={tecnologia.nome}
                className={styles.tecnologiaProjeto}
              >
                <strong>{tecnologia.nome}</strong>
                <span>{tecnologia.detalhe}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {projeto.links?.length > 0 && (
        <nav className={styles.linksProjeto} aria-label="Links do projeto">
          {projeto.links.map(({ nome, url }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {nome}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

function Modal({
  card,
  textos,
  onSelect,
  arquivos,
  indice,
  titulo,
  onClose,
  onPrevious,
  onNext,
}) {
  const item = arquivos[indice];
  const total = arquivos.length;
  const projetos = textos.projetos || [];

  const modalRef = useRef(null);
  const inicioToque = useRef(null);
  const arrastou = useRef(false);
  const miniaturaAtiva = useRef(null);
  const [indiceProjeto, setIndiceProjeto] = useState(null);
  const projetoSelecionado =
    indiceProjeto === null ? null : projetos[indiceProjeto];

  /* Mantém a miniatura atual visível na faixa */
  useEffect(() => {
    miniaturaAtiva.current?.scrollIntoView({
      block: "nearest",
      inline: "center",
    });
  }, [indice]);

  /* Teclado: Esc fecha, setas navegam, Tab fica dentro da janela */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (total > 1 && event.key === "ArrowLeft") {
        onPrevious();
      }

      if (total > 1 && event.key === "ArrowRight") {
        onNext();
      }

      if (total > 1 && (event.key === "Home" || event.key === "End")) {
        event.preventDefault();
        onSelect(event.key === "Home" ? 0 : total - 1);
      }

      if (event.key === "Tab" && modalRef.current) {
        const focaveis = modalRef.current.querySelectorAll(FOCAVEIS);

        if (focaveis.length === 0) {
          event.preventDefault();
          return;
        }

        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];

        if (event.shiftKey && document.activeElement === primeiro) {
          event.preventDefault();
          ultimo.focus();
        } else if (!event.shiftKey && document.activeElement === ultimo) {
          event.preventDefault();
          primeiro.focus();
        }
      }
    };

    /* Trava a rolagem sem "pular" o layout quando a barra some */
    const larguraBarra =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (larguraBarra > 0) {
      document.body.style.paddingRight = `${larguraBarra}px`;
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [total, onClose, onPrevious, onNext, onSelect]);

  /* Foco entra na janela ao abrir e volta ao botão do card ao fechar */
  useEffect(() => {
    const anterior = document.activeElement;

    modalRef.current?.focus();

    return () => {
      if (anterior instanceof HTMLElement) {
        anterior.focus();
      }
    };
  }, []);

  /* Pré-carrega as imagens vizinhas para a navegação ficar instantânea */
  useEffect(() => {
    if (total < 2) return;

    const vizinhos = [
      arquivos[(indice + 1) % total],
      arquivos[(indice - 1 + total) % total],
    ];

    vizinhos.forEach((vizinho) => {
      const imagem = new Image();
      imagem.src = vizinho.caminho;
    });
  }, [arquivos, indice, total]);

  function aoIniciarToque(event) {
    inicioToque.current = event.clientX;
    arrastou.current = false;
  }

  function aoFinalizarToque(event) {
    if (inicioToque.current === null || total < 2) return;

    const deslocamento = event.clientX - inicioToque.current;
    inicioToque.current = null;
    arrastou.current = Math.abs(deslocamento) > 10;

    if (Math.abs(deslocamento) > 50) {
      if (deslocamento < 0) {
        onNext();
      } else {
        onPrevious();
      }
    }
  }

  return (
    <div
      className={styles.overlay}
      data-fundo
      onPointerDown={() => {
        arrastou.current = false;
      }}
      onClick={(event) => {
        /* Fecha ao clicar em qualquer área vazia, mas não ao arrastar */
        if (!arrastou.current && "fundo" in event.target.dataset) {
          onClose();
        }
      }}
    >
      <section
        ref={modalRef}
        tabIndex={-1}
        className={styles.modal}
        data-fundo
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        aria-describedby="modal-informacoes"
      >
        <header className={styles.cabecalho}
              data-fundo>
          <div>
            <span className={styles.categoria}>
              {projetoSelecionado
                ? `Projeto ${String(indiceProjeto + 1).padStart(2, "0")} de ${String(projetos.length).padStart(2, "0")}`
                : textos.subtitulo || card.subtitulo}
            </span>

            <h2 id="modal-titulo">
              {projetoSelecionado?.titulo || textos.tituloPopup || card.titulo}
            </h2>
          </div>

          <button
            type="button"
            className={styles.fechar}
            onClick={onClose}
            aria-label="Fechar janela"
          >
            ×
          </button>
        </header>

        {projetos.length > 0 ? (
          projetoSelecionado ? (
            <DetalhesProjeto
              projeto={projetoSelecionado}
              onBack={() => setIndiceProjeto(null)}
            />
          ) : (
            <ListaProjetos
              projetos={projetos}
              descricao={textos.descricao}
              onSelect={setIndiceProjeto}
            />
          )
        ) : total === 0 ? (
            <div className={styles.vazio}>
              <span aria-hidden="true">◇</span>

              <h3>{card.statusSemConteudo || "Em estudo e pesquisa"}</h3>

              <p id="modal-informacoes">
                Os registros desta área serão reunidos aqui conforme os estudos
                e projetos avancem.
              </p>
            </div>
        ) : (
          <>
            <div
              className={styles.visualizador}
              data-fundo
              onPointerDown={aoIniciarToque}
              onPointerUp={aoFinalizarToque}
              onPointerCancel={() => {
                inicioToque.current = null;
              }}
            >
              {total > 1 && (
                <button
                  type="button"
                  className={`${styles.seta} ${styles.anterior}`}
                  onClick={onPrevious}
                  aria-label="Item anterior"
                >
                  ‹
                </button>
              )}

              <Imagem
                key={item.caminho}
                src={item.caminho}
                alt={titulo || `${card.titulo} ${indice + 1}`}
              />

              {total > 1 && (
                <button
                  type="button"
                  className={`${styles.seta} ${styles.proxima}`}
                  onClick={onNext}
                  aria-label="Próximo item"
                >
                  ›
                </button>
              )}
            </div>

            {total > 1 && (
              <nav
                className={styles.miniaturas}
                aria-label="Escolher item"
                data-fundo
              >
                {arquivos.map((arquivo, posicao) => (
                  <button
                    key={arquivo.caminho}
                    ref={posicao === indice ? miniaturaAtiva : null}
                    type="button"
                    tabIndex={posicao === indice ? 0 : -1}
                    className={styles.miniatura}
                    onClick={() => onSelect(posicao)}
                    aria-label={`Ir para o item ${posicao + 1}`}
                    aria-current={posicao === indice}
                  >
                    <img src={arquivo.caminho} alt="" loading="lazy" />
                  </button>
                ))}
              </nav>
            )}

            <footer className={styles.rodape}
              data-fundo>
              <div
                id="modal-informacoes"
                className={styles.informacoes}
                aria-live="polite"
              >
                {titulo && <h3>{titulo}</h3>}

                <span>
                  {String(indice + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>

              <a
                href={item.caminho}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.abrir}
              >
                Abrir original
              </a>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}

export default Modal;
