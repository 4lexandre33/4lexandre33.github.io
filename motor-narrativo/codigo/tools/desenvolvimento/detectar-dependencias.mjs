/** Sugere dependências pelos arquivos: duas tarefas que mexem no mesmo arquivo sem relação de dependência correm risco de conflito. */
import { carregar } from './lib-grafo.mjs';
const { G, porId } = carregar(); const alc = (id, v = new Set()) => { for (const d of porId.get(id)?.dependencias || []) if (!v.has(d)) { v.add(d); alc(d, v); } return v; };
const porArq = {}; for (const t of G.tarefas) for (const a of t.arquivosAfetados || []) (porArq[a] ||= []).push(t.id);
let n = 0; for (const [a, ts] of Object.entries(porArq)) for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) if (!alc(ts[i]).has(ts[j]) && !alc(ts[j]).has(ts[i])) { n++; if (n <= 30) console.log(`${a}: ${ts[i]} ∥ ${ts[j]} (mesmo arquivo, sem ordem)`); }
console.log(`pares paralelos no mesmo arquivo: ${n}`);
