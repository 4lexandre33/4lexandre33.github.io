/**
 * Fase 6 · constrói lexico/ngramas.txt: contagens de unigramas, bigramas e trigramas de palavras (minúsculas),
 * para o modelo de linguagem não neural (Kneser-Ney interpolado) do motor. Só contagens; nenhum texto é copiado.
 * Fontes: treebanks Universal Dependencies do português do Brasil (GSD, Porttinari, PetroGold, PUD; Bosque só as
 * frases da Folha) — CC BY-SA 4.0 / CC BY 4.0 — e a obra de Machado de Assis (domínio público, corpus do NLTK).
 * Uso: node tools/construir-ngramas.mjs <pasta UD> <pasta machado> [mínimo bigrama] [mínimo trigrama]
 */
import { readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const [, , UD, MACH, MIN2 = 3, MIN3 = 3] = process.argv;
const tok = (s) => s.toLowerCase().replace(/[“”«»]/g, '"').match(/[\p{L}]+(?:-[\p{L}]+)*|[.,;:!?—]/gu) || [];
const U = new Map(), B = new Map(), T = new Map(); let frases = 0, palavras = 0;
const add = (m, k) => m.set(k, (m.get(k) || 0) + 1);
function frase(s) { const w = ['<s>', ...tok(s), '</s>']; if (w.length < 4) return; frases++; palavras += w.length - 2; for (let i = 0; i < w.length; i++) { add(U, w[i]); if (i) add(B, w[i - 1] + ' ' + w[i]); if (i > 1) add(T, w[i - 2] + ' ' + w[i - 1] + ' ' + w[i]); } }
const arquivos = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? arquivos(p) : [p]; });
for (const f of arquivos(UD).filter((x) => x.endsWith('.conllu'))) {
  const bosque = /bosque/i.test(f); let ok = !bosque;
  for (const l of readFileSync(f, 'utf8').split('\n')) { if (l.startsWith('# sent_id')) ok = !bosque || /CF/.test(l); if (ok && l.startsWith('# text = ')) frase(l.slice(9)); }
}
for (const f of arquivos(MACH).filter((x) => x.endsWith('.txt'))) {
  const t = readFileSync(f, 'latin1').replace(/\r/g, '');
  for (const s of t.split(/(?<=[.!?])\s+|\n{2,}/)) frase(s.replace(/\n/g, ' '));
}
const linhas = [`#ngramas-motor-narrativo 1`, `#fontes UD_Portuguese GSD+Porttinari+PetroGold+PUD, Bosque só Folha (CC BY-SA 4.0 / CC BY 4.0); Machado de Assis (domínio público, NLTK). Só contagens.`, `#frases ${frases}`, `#palavras ${palavras}`];
const vocab = [...U].filter(([, c]) => c >= 2);
for (const [w, c] of vocab) linhas.push(`1\t${w}\t${c}`);
const vset = new Set(vocab.map(([w]) => w));
let nb = 0, nt = 0;
for (const [k, c] of B) if (c >= MIN2 && k.split(' ').every((w) => vset.has(w))) { linhas.push(`2\t${k}\t${c}`); nb++; }
for (const [k, c] of T) if (c >= MIN3 && k.split(' ').every((w) => vset.has(w))) { linhas.push(`3\t${k}\t${c}`); nt++; }
writeFileSync(new URL('../lexico/ngramas.txt', import.meta.url), linhas.join('\n') + '\n');
console.log({ frases, palavras, vocab: vocab.length, bigramas: nb, trigramas: nt, bytes: linhas.join('\n').length });
