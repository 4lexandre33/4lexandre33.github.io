/**
 * Fase 8 · empacota os universos de `universos/<id>/*.json` em engine/src/dados/pacotes.js (para o motor e o site
 * rodarem sem ler arquivos) e confere cada pacote com validarPacote. Uso: node tools/construir-pacotes.mjs
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { validarPacote, ARQUIVOS_PACOTE } from '../engine/src/pacotes.js';
const raiz = new URL('../universos/', import.meta.url);
const pacotes = {}; let falhou = false;
for (const id of readdirSync(raiz).sort()) {
  const p = {};
  for (const a of ARQUIVOS_PACOTE) { const f = new URL(`${id}/${a}.json`, raiz); if (existsSync(f)) p[a] = JSON.parse(readFileSync(f, 'utf8')); }
  const erros = validarPacote(p);
  if (erros.length) { falhou = true; console.error(`✗ ${id}\n` + erros.map((e) => `  · ${e.arquivo} › ${e.caminho}: ${e.mensagem}`).join('\n')); continue; }
  pacotes[id] = p; console.log(`✓ ${id} ${p.manifesto.versao}`);
}
writeFileSync(new URL('../engine/src/dados/pacotes.js', import.meta.url), `// gerado por tools/construir-pacotes.mjs a partir de universos/<id>/*.json — não editar à mão\nexport const PACOTES = ${JSON.stringify(pacotes)};\n`);
// v5.30 · P13-B-01: as camadas declarativas (generos/, premissas/, sistemas/, estilos/) para a composição de universo
import { TIPOS_CAMADA, validarCamada } from '../engine/src/composicao.js';
const camadas = {};
for (const tipo of TIPOS_CAMADA) {
  camadas[tipo] = {}; const dir = new URL(`../${tipo}/`, import.meta.url); if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    const c = JSON.parse(readFileSync(new URL(f, dir), 'utf8')); const erros = validarCamada(tipo, c);
    if (erros.length) { falhou = true; console.error(`✗ ${tipo}/${f}\n` + erros.map((e) => '  · ' + e).join('\n')); continue; }
    camadas[tipo][c.id] = c; console.log(`✓ ${tipo}/${c.id}`);
  }
}
writeFileSync(new URL('../engine/src/dados/camadas-composicao.js', import.meta.url), `// gerado por tools/construir-pacotes.mjs a partir de generos/, premissas/, sistemas/ e estilos/ — não editar à mão\nexport const CAMADAS = ${JSON.stringify(camadas)};\n`);
if (falhou) process.exit(1);
