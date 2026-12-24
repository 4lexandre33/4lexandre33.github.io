/**
 * v5.43 · P11-F-01: conjunto de validação com prosa humana. Monta trechos de ~1.000 palavras dos dez romances de
 * Machado de Assis (domínio público; corpus "machado" do NLTK, de machado.mec.gov.br) e grava
 * docs/desenvolvimento/validacao/prosa-humana.json. Cada trecho guarda a obra e o arquivo de origem.
 * O corpus está em windows-1252; lido assim, o travessão das falas aparece como no original.
 * Uso: node tools/construir-prosa-humana.mjs <pasta machado> [trechos por romance=4] [palavras=1000]
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const [, , DIR, POR = 4, PAL = 1000] = process.argv;
const TITULOS = { marm01: 'Ressurreição', marm02: 'A Mão e a Luva', marm03: 'Helena', marm04: 'Iaiá Garcia', marm05: 'Memórias Póstumas de Brás Cubas', marm06: 'Casa Velha', marm07: 'Quincas Borba', marm08: 'Dom Casmurro', marm09: 'Esaú e Jacó', marm10: 'Memorial de Aires' };
const trechos = [];
for (const [arq, titulo] of Object.entries(TITULOS)) {
  const bruto = new TextDecoder('windows-1252').decode(readFileSync(join(DIR, 'romance', arq + '.txt'))).replace(/\r/g, ''); // o corpus está em cp1252 (o travessão é 0x97)
  const pars = bruto.split(/\n\s*\n/).map((p) => ({ t: p.replace(/[\s\u00a0]+/g, ' ').trim() }))
    .filter((p) => p.t && !/^(CAPÍTULO|CAP\.|[IVXLC]+\.?$)/.test(p.t) && !(p.t === p.t.toUpperCase() && p.t.length < 80) && p.t.split(' ').length > 2)
    .map((p) => p.t.replace(/^—\s*/, '— '));
  const corpo = pars.slice(Math.floor(pars.length * 0.05)); // pula prefácios e dedicatórias
  for (let k = 0; k < +POR; k++) {
    let i = Math.floor(((k + 0.5) / +POR) * corpo.length); const out = []; let n = 0;
    while (i < corpo.length && n < +PAL) { out.push(corpo[i]); n += corpo[i].split(' ').length; i++; }
    trechos.push({ obra: titulo, arquivo: `romance/${arq}.txt`, palavras: n, texto: out.join('\n\n') });
  }
}
mkdirSync(new URL('../docs/desenvolvimento/validacao/', import.meta.url), { recursive: true });
writeFileSync(new URL('../docs/desenvolvimento/validacao/prosa-humana.json', import.meta.url), JSON.stringify({ formato: 'motor-narrativo/prosa-humana@1', fonte: 'Machado de Assis, Obra Completa (domínio público), corpus machado do NLTK', trechos }, null, 1) + '\n');
console.log(trechos.length, 'trechos', trechos.reduce((s, t) => s + t.palavras, 0), 'palavras');
