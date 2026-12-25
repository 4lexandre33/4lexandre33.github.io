/**
 * Motor narrativo — MN-F04: planos concorrentes, conflito por recurso e efeitos fora de cena.
 * `detectarConflitos` acha planos de agentes/facções diferentes que pedem o mesmo recurso exclusivo no mesmo período.
 * `resolverDisputa` decide a disputa por força (mais um sorteio determinístico da semente para empate), e o resultado
 * afeta AMBOS os lados no núcleo: quem ganha recebe o recurso e paga o custo da luta; quem perde perde força e não
 * recebe; a relação entre os dois piora; tudo como eventos fora de cena (agir_fora_de_cena + mudar_estado +
 * mudar_relacao), com causa ligando cada efeito ao confronto. Nada fica guardado no módulo.
 */
import { hashTexto } from './memoria.js';
export function detectarConflitos(planos) { const out = []; for (let i = 0; i < planos.length; i++) for (let j = i + 1; j < planos.length; j++) { const a = planos[i], b = planos[j];
  if (a.agente !== b.agente && a.recurso && a.recurso === b.recurso && a.exclusivo !== false && b.exclusivo !== false && !(a.ate < b.de || b.ate < a.de)) out.push({ recurso: a.recurso, entre: [a.agente, b.agente], planos: [a.id, b.id] }); } return out; }
export function resolverDisputa(N, { recurso, lados, semente = 'disputa', custoDaLuta = 1 }) {
  const forca = (q) => Number(N.estado.estado?.[N.pers(q)]?.forca) || 0; const [a, b] = lados;
  const fa = forca(a), fb = forca(b); const desempate = parseInt(hashTexto(`${semente}|${recurso}|${a}|${b}`).slice(0, 6), 16) % 2;
  const vencedor = fa > fb ? a : fb > fa ? b : (desempate ? b : a); const perdedor = vencedor === a ? b : a;
  const confronto = N.emitir('agir_fora_de_cena', { agente: vencedor, paciente: perdedor, acao: `disputa por ${recurso}` });
  const efeitos = [
    N.emitir('mudar_estado', { objeto: N.pers(vencedor), atributo: recurso, valor: (Number(N.estado.estado?.[N.pers(vencedor)]?.[recurso]) || 0) + 1 }, { causas: [confronto] }),
    N.emitir('mudar_estado', { objeto: N.pers(vencedor), atributo: 'forca', valor: Math.max(0, forca(vencedor) - custoDaLuta) }, { causas: [confronto] }),
    N.emitir('mudar_estado', { objeto: N.pers(perdedor), atributo: 'forca', valor: Math.max(0, forca(perdedor) - 2 * custoDaLuta) }, { causas: [confronto] }),
    N.emitir('mudar_relacao', { agente: perdedor, paciente: vencedor, delta: -30 }, { causas: [confronto] }),
    N.emitir('mudar_relacao', { agente: vencedor, paciente: perdedor, delta: -10 }, { causas: [confronto] }),
  ];
  return { recurso, vencedor, perdedor, forcas: { [a]: fa, [b]: fb }, desempate: fa === fb, confronto, efeitos };
}
