import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Descobre a raiz do projeto sem utilizar process.cwd()
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const raiz = path.resolve(__dirname, "..");

const pastaPublic = path.join(raiz, "public");
const pastaDestino = path.join(raiz, "src", "data");

const categorias = [
  "historico_hardware",
  "historico_sistemas",
  "historico_redes",
  "historico_programacao",
  "atuais_desenvolvimento",
  "atuais_java",
  "atuais_devops",
  "atuais_sre",
  "atuais_platform",
  "diplomas",
  "projetos",
];

const extensoesPermitidas = [
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
];

const manifesto = {};

for (const categoria of categorias) {
  const caminhoPasta = path.join(pastaPublic, categoria);

  if (!fs.existsSync(caminhoPasta)) {
    fs.mkdirSync(caminhoPasta, { recursive: true });
  }

  const arquivos = fs
    .readdirSync(caminhoPasta, { withFileTypes: true })
    .filter((arquivo) => {
      if (!arquivo.isFile() || arquivo.name.startsWith(".")) return false;

      return extensoesPermitidas.includes(
        path.extname(arquivo.name).toLowerCase()
      );
    })
    .map((arquivo) => arquivo.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    );

  manifesto[categoria] = arquivos.map((arquivo) => ({
    nome: arquivo,
    caminho: `./${categoria}/${arquivo}`,
  }));
}

fs.mkdirSync(pastaDestino, { recursive: true });

const destino = path.join(
  pastaDestino,
  "portfolio-assets.json"
);

fs.writeFileSync(
  destino,
  JSON.stringify(manifesto, null, 2),
  "utf-8"
);

console.log("Manifesto de arquivos atualizado!");