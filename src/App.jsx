import { useEffect, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero/Index";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import Curriculo from "./components/Curriculo";

function App() {
  const [exibindoCurriculo, setExibindoCurriculo] = useState(
    () => window.location.hash === "#curriculo"
  );

  useEffect(() => {
    function atualizarPagina() {
      setExibindoCurriculo(window.location.hash === "#curriculo");
    }

    window.addEventListener("hashchange", atualizarPagina);
    return () => window.removeEventListener("hashchange", atualizarPagina);
  }, []);

  return (
    <div
      id="portfolio"
      onContextMenu={(event) => !exibindoCurriculo && event.preventDefault()}
      onCopy={(event) => !exibindoCurriculo && event.preventDefault()}
      onDragStart={(event) => !exibindoCurriculo && event.preventDefault()}
    >
      {exibindoCurriculo ? (
        <Curriculo />
      ) : (
        <>
          <a className="skip-link" href="#conteudo-principal">
            Ir para o conteúdo
          </a>

          <Header />

          <main id="conteudo-principal">
            <Hero />
            <Contato />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
