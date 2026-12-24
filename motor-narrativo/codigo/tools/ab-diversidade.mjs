/**
 * v5.46 · P09-G-02: A/B de diversidade contra a v4.7, com o mesmo avaliador (dimensão diversidade de
 * pontuarCapitulo, da versão atual), 8 capítulos × 6 sementes × 2 universos.
 * Uso: node tools/ab-diversidade.mjs <pasta engine/src da v4.7>
 *   (a v4.7 sai do histórico do Pages: git archive 660bd07 motor-narrativo/codigo | tar -x -C /tmp/v47)
 * Grava docs/desenvolvimento/AB_DIVERSIDADE.json.
 */
import { writeFileSync, readFileSync } from 'node:fs';
import { pontuarCapitulo } from '../engine/src/pontuacao.js';
const [, , V47] = process.argv; if (!V47) throw new Error('passe a pasta engine/src da v4.7');
const SEM = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'], UN = ['jujutsu', 'ilhas-de-sal'];
async function medir(caminho) { const M = await import(caminho); const por = []; let s = 0, n = 0; for (const u of UN) for (const sem of SEM) { const o = M.escreverObra({ universo: u, capitulos: 8, semente: sem }); let so = 0; for (const c of o.capitulos) { const d = pontuarCapitulo(c).dimensoes.diversidade.nota; so += d; s += d; n++; } por.push({ universo: u, semente: sem, media: +(so / o.capitulos.length).toFixed(2) }); } return { media: +(s / n).toFixed(3), por }; }
const v47 = await medir(new URL(`file://${V47.replace(/\/$/, '')}/index.js`).href), atual = await medir(new URL('../engine/src/index.js', import.meta.url).href);
const versao = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const doc = { formato: 'motor-narrativo/ab-diversidade@1', avaliador: `pontuarCapitulo da v${versao} (dimensão diversidade)`, protocolo: '8 capítulos × 6 sementes (a1–a6) × 2 universos (jujutsu, ilhas-de-sal); opções padrão', v47, atual: { versao, ...atual }, diferenca: +(atual.media - v47.media).toFixed(3) };
writeFileSync(new URL('../docs/desenvolvimento/AB_DIVERSIDADE.json', import.meta.url), JSON.stringify(doc, null, 1) + '\n'); console.log(doc.v47.media, '→', doc.atual.media, doc.diferenca);
