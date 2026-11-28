/* Gera a versão em ARQUIVO ÚNICO a partir das pastas (src/ + css/ + index.html):
   - dist/geomannequin.html          página completa: abre com dois cliques, sem servidor
   - dist/geomannequin-fragmento.html  mesmo conteúdo sem <html>/<head>/<body> (para artifacts do Claude)
   Uso: npm install && npm run construir */
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(ROOT, "index.html"), "utf8");

/* JavaScript: todos os módulos num script só (mesma ordem de execução dos módulos) */
const r = await build({
  entryPoints: [join(ROOT, "src", "main.js")], bundle: true, format: "iife", write: false,
  target: "es2020", charset: "utf8", legalComments: "none", logLevel: "warning", minify: true, keepNames: true, /* minificado (mantendo os nomes das funções): o arquivo único cabe no limite de 16 MB do artifact */
  /* no arquivo único o worker vem embutido (abaixo); o caminho com import.meta só vale na versão em pastas */
  logOverride: { "empty-import-meta": "silent" }
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

/* Web Worker (desenho das camadas em paralelo): o mesmo motor num script à parte, embutido como texto;
   a página cria o worker a partir dele (Blob), então funciona também aberto com dois cliques */
const rw = await build({
  entryPoints: [join(ROOT, "src", "engine", "trabalhador.js")], bundle: true, format: "iife", write: false,
  target: "es2020", charset: "utf8", legalComments: "none", logLevel: "warning", minify: true
});
const jsw = rw.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

/* CSS: os arquivos na ordem em que a página os carrega */
const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m => readFileSync(join(ROOT, m[1]), "utf8")).join("\n");

/* miniaturas do autocompletar (atlas .webp) embutidas como data: URI */
let miniaturas = "";
try { const dir = join(ROOT, "img", "miniaturas"), indice = JSON.parse(readFileSync(join(dir, "indice.json"), "utf8")), arquivos = {};
  /* no arquivo único os atlas grandes vão recomprimidos (qualidade menor, mesmo tamanho em pixels) para caber no limite de 16 MB */
  const tmp = join(ROOT, "dist", ".miniaturas-tmp"); mkdirSync(tmp, { recursive: true });
  try { execFileSync("python3", ["-c", `import sys,os\nfrom PIL import Image\nsrc,dst=sys.argv[1],sys.argv[2]\nfor f in os.listdir(src):\n  if f.endswith('.webp'):\n    q=24 if f in ('pose.webp','preset.webp','situacao.webp','grupo.webp','objeto.webp') else 40\n    Image.open(os.path.join(src,f)).save(os.path.join(dst,f),'WEBP',quality=q,method=6)`, dir, tmp]); } catch (e) { console.warn("atlas sem recompressão:", e.message); }
  const ler = f => { try { return readFileSync(join(tmp, f)); } catch (e) { return readFileSync(join(dir, f)); } };
  for (const a of Object.values(indice)) arquivos[a.arquivo] = "data:image/webp;base64," + ler(a.arquivo).toString("base64");
  try { rmSync(tmp, { recursive: true, force: true }); } catch (e) { }
  miniaturas = "<script>window.GM_MINIATURAS=" + JSON.stringify({ indice, arquivos }) + "</script>\n"; } catch (e) { console.warn("sem miniaturas:", e.message); }
let page = html
  .replace(/<link rel="stylesheet" href="[^"]+">\n?/g, "")
  .replace(/<script type="module" src="[^"]+"><\/script>\n?/, "")
  .replace("</head>", () => `<style>\n${css}</style>\n</head>`)
  .replace("</body>", () => `${miniaturas}<script type="text/plain" id="gm-trabalhador">${jsw}</script>\n<script>\n${js}</script>\n</body>`); /* função: o código pode ter "$&" (minificado) e virar padrão de troca */
mkdirSync(join(ROOT, "dist"), { recursive: true });
writeFileSync(join(ROOT, "dist", "geomannequin.html"), page);

/* fragmento: o conteúdo do <head> (menos charset/viewport) + o do <body> */
const head = /<head>([\s\S]*?)<\/head>/.exec(page)[1]
  .replace(/<meta charset[^>]*>\n?/, "").replace(/<meta name="viewport"[^>]*>\n?/, "");
const body = page.slice(page.indexOf("<body>") + 6, page.lastIndexOf("</body>"));
writeFileSync(join(ROOT, "dist", "geomannequin-fragmento.html"), head.trim() + "\n" + body.trim() + "\n");
console.log("dist/geomannequin.html", Math.round(page.length / 1024), "KB");

/* catálogo DSL (todas as poses e animações em código) e manual — sempre atualizados a cada construção, para mandar à IA de fora */
try {
  const { createWorld } = await import("../mcp/lib/core.mjs"), w = createWorld();
  writeFileSync(join(ROOT, "docs", "catalogo-dsl.md"), w.catalogoDsl({ data: new Date().toISOString().slice(0, 10) }));
  writeFileSync(join(ROOT, "docs", "manual-dsl.md"), "```text\n" + w.manualName() + "\n```\n");
  console.log("docs/catalogo-dsl.md e docs/manual-dsl.md atualizados");
} catch (e) { console.warn("catálogo DSL não gerado:", e.message); }
