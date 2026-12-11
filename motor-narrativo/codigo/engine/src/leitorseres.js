/**
 * Motor narrativo — v2.2 · Leitor de comportamentos (Parte 26): confere num texto qualquer se cada coisa faz o que a
 * classe dela permite, no estado em que está.
 *   - coisa inanimada com verbo de ser animado ("a mesa sorriu") → personificação ou erro? (a literatura usa as duas)
 *   - luz apagada que brilha ("apagou a vela… a vela tremia") sem ninguém acender de novo
 *   - coisa quebrada que continua fazendo o que fazia ("o vaso se partiu… o vaso guardava")
 */
import { NOMES, ADJETIVOS } from './prosa.js';
import { classeDe, resolver, SO_ANIMADOS, GENEROS } from './seres.js';

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let RX = null, MAPA = null;
const ADJS = new Set(); for (const a of ADJETIVOS) for (const f of [a.m, a.f, a.m + 's', a.f + 's']) ADJS.add(f.split(' ')[0]);
function preparar() {
  if (RX) return;
  const formas = []; for (const n of NOMES) formas.push([n.s, n], [n.p, n]);
  formas.sort((a, b) => b[0].length - a[0].length);
  MAPA = new Map(formas.map(([f, n]) => [f.toLowerCase(), n]));
  RX = new RegExp('(?<![\\p{L}])(o|a|os|as|um|uma) (' + formas.map((f) => esc(f[0])).join('|') + ')\\s+(?:se\\s+)?(\\p{L}+)(?:\\s+(\\p{L}+))?', 'giu');
}
const LUZ_AGE = /^(brilhava|brilhou|tremia|tremeu|tremeluzia|iluminava|iluminou|piscava|piscou|cintilava)$/;
const QUEBRADO_AGE = /^(guardava|continha|segurava|tocava|funcionava)$/;
const FALA = /^(disse|dizia|falou|falava|respondeu|perguntou|gritou|sussurrou|murmurou)$/;
// XL3: exceção explicada no próprio texto (magia, encanto, sonho) não vira aviso
const EXPLICADA = /\b(como sempre|por magia|mágic[oa]|encantad[oa]s?|amaldiçoad[oa]s?|enfeitiçad[oa]s?|como num sonho|no sonho|feitiço)\b/i;
/**
 * @param opcoes { genero: 'realista'|'fabula'|'fantasia'|'terror'|'ficcao', personificacao: true (estilo do autor: não avisa) }
 */
export function verificarComportamentos(texto, { genero = 'realista', personificacao = false } = {}) {
  preparar();
  const G = GENEROS[genero] || GENEROS.realista;
  const permitido = (R, verbo) => (G.excecoes || []).some((x) => R.linhagem.includes(x.classe) && x.permite.some((c) => (c === 'falar' && FALA.test(verbo)) || (c === 'mover' && /^(andou|correu|moveu|se moveu)$/.test(verbo)) || (c === 'emitir som')));
  let explicadas = 0;
  const avisos = []; const estado = new Map(); // nome → {apagado, quebrado}
  const frases = String(texto).split(/(?<=[.!?…])\s+/);
  frases.forEach((f, idx) => {
    // mudanças de estado ditas no texto
    for (const m of f.matchAll(/\b(acendeu|acenderam|reacendeu|apagou|apagaram|quebrou|quebraram|partiu|derrubou)\s+(o|a|os|as)\s+([\p{L} -]+?)(?=[,.;]|\s(e|que|com|para|de)\s|$)/giu)) {
      const n = MAPA.get(m[3].trim().toLowerCase()); if (!n) continue; const e = estado.get(n.s) || {};
      if (/acend/i.test(m[1])) e.apagado = false; else if (/apag/i.test(m[1])) e.apagado = true; else e.quebrado = true;
      estado.set(n.s, e);
    }
    for (const m of f.matchAll(/(?<![\p{L}])(o|a|os|as)\s+([\p{L} -]+?)\s+se\s+(apagou|apagaram|quebrou|partiu|partiram)/giu)) { const n = MAPA.get(m[2].trim().toLowerCase()); if (!n) continue; const e = estado.get(n.s) || {}; if (/apag/.test(m[3])) e.apagado = true; else e.quebrado = true; estado.set(n.s, e); }
    for (const m of f.matchAll(RX)) {
      const n = MAPA.get(m[2].toLowerCase()); const w1 = (m[3] || '').toLowerCase(), w2 = (m[4] || '').toLowerCase(); const verbo = ADJS.has(w1) && w2 ? w2 : w1; if (!n || !verbo) continue;
      const R = resolver(classeDe(n)); const e = estado.get(n.s) || {};
      const explicada = EXPLICADA.test(f) || (idx > 0 && EXPLICADA.test(frases[idx - 1]));
      if (R.linhagem.includes('animal') && FALA.test(verbo) && !permitido(R, verbo)) { if (explicada) explicadas++; else avisos.push({ frase: idx, tipo: 'animal falando', sujeito: n.s, verbo, porque: `num texto ${G.nome}, ${n.s} não fala (use o gênero fábula ou fantasia, ou explique no texto)`, trecho: f.trim().slice(0, 160) }); }
      if (!R.animado && SO_ANIMADOS.test(verbo) && (personificacao || G.personificacao || permitido(R, verbo) || explicada)) { if (explicada) explicadas++; continue; }
      if (!R.animado && SO_ANIMADOS.test(verbo)) avisos.push({ frase: idx, tipo: 'personificação ou erro?', sujeito: n.s, verbo, porque: `${n.s} é ${R.linhagem.includes('planta') ? 'planta' : 'coisa inanimada'} (${R.linhagem.slice(0, 3).join(' ← ')})`, trecho: f.trim().slice(0, 160) });
      if (R.linhagem.includes('luz') && e.apagado && LUZ_AGE.test(verbo)) avisos.push({ frase: idx, tipo: 'luz apagada agindo', sujeito: n.s, verbo, porque: 'foi apagada antes e ninguém acendeu de novo', trecho: f.trim().slice(0, 160) });
      if (e.quebrado && QUEBRADO_AGE.test(verbo)) avisos.push({ frase: idx, tipo: 'coisa quebrada agindo', sujeito: n.s, verbo, porque: 'quebrou antes no texto', trecho: f.trim().slice(0, 160) });
    }
  });
  return { genero: G.nome, explicadas, avisos, porTipo: avisos.reduce((a, x) => ((a[x.tipo] = (a[x.tipo] || 0) + 1), a), {}) };
}
