/**
 * Motor narrativo — MN-Q07: alinhamento semântico depois da edição. Sobre a comparação de fatos (compararFatosTexto),
 * acrescenta as mutações que sempre exigem resolução humana — número, objeto, locutor de uma fala, morte e segredo — e as
 * ambiguidades que a edição cria (pronome com dois referentes possíveis onde antes havia nome). Paráfrase íntegra passa.
 */
import { compararFatosTexto } from './comparar-fatos-texto.js';
const SEP = /(?<=[.!?…])\s+(?=[—A-ZÁÉÍÓÚÂÊÔÃÕÇ"«])/u;
const frases = (t) => String(t).split(SEP).map((s) => s.trim()).filter(Boolean);
const tok = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
const jac = (a, b) => { const A = new Set(tok(a)), B = new Set(tok(b)); let i = 0; for (const x of A) if (B.has(x)) i++; return i / Math.max(1, A.size + B.size - i); };
const MORTE = /\b(morreu|morrera|morto|morta|mortos|matou|mataram|faleceu|falecido|sem vida|cadáver|enterraram|enterro|velório|assassinad[oa])\b/u;
const VERBOS_FALA = 'disse|perguntou|murmurou|respondeu|retrucou|admitiu|devolveu|comentou|gritou|sussurrou|rebateu|concordou|quis saber|explicou|avisou|insistiu';
const locutor = (f, nomes) => { const m = f.match(new RegExp(`(?:${VERBOS_FALA})\\s+(\\p{Lu}\\p{Ll}+)`, 'u')) || f.match(new RegExp(`(\\p{Lu}\\p{Ll}+)\\s+(?:${VERBOS_FALA})`, 'u')); return m && nomes.includes(m[1]) ? m[1] : null; };
const temos = (f, lista) => lista.filter((x) => new RegExp(`(^|[^\\p{L}])${x}(?=[^\\p{L}]|$)`, 'iu').test(f)).sort();

/**
 * @param o { entidades: [{ nome, genero: 'm'|'f' }], objetos: [nome], segredos: [{ id, termos: [palavras] }], declarados }
 */
export function verificarAlinhamento(original, editado, { entidades = [], objetos = [], segredos = [], declarados = [] } = {}) {
  const nomes = entidades.map((e) => e.nome); const base = compararFatosTexto(original, editado, { entidades: nomes, declarados });
  const pend = []; const add = (tipo, detalhe) => pend.push({ tipo, ...detalhe, exigeResolucao: true });
  for (const m of base.materiais) { if (m.tipo === 'numero') add('numero', { antes: m.antes, depois: m.depois, frase: m.frase }); else if (m.tipo === 'entidade') add('entidade', { antes: m.antes, depois: m.depois, frase: m.frase }); else if (!['frase-removida', 'frase-nova'].includes(m.tipo)) add(m.tipo, { antes: m.antes, depois: m.depois, frase: m.frase }); }
  for (const c of base.conflitos) add('conflito-com-registro', { motivo: c.motivo });
  const A = frases(original), B = frases(editado); const usadas = new Set(); let j0 = 0;
  for (const a of A) { let jb = -1, s = 0; for (let j = j0; j < Math.min(B.length, j0 + 6); j++) { if (usadas.has(j)) continue; const v = jac(a, B[j]); if (v > s) { s = v; jb = j; } }
    if (jb < 0 || s < 0.2) { if (MORTE.test(a.toLowerCase())) add('morte', { antes: 'morte contada', depois: 'frase sumiu', frase: a }); continue; }
    usadas.add(jb); j0 = jb + 1; const b = B[jb];
    const [oa, ob] = [temos(a, objetos), temos(b, objetos)]; if (JSON.stringify(oa) !== JSON.stringify(ob)) add('objeto', { antes: oa, depois: ob, frase: a });
    const [la, lb] = [locutor(a, nomes), locutor(b, nomes)]; if ((la || lb) && la !== lb) add('locutor', { antes: la, depois: lb, frase: a });
    const [ma, mb] = [MORTE.test(a.toLowerCase()), MORTE.test(b.toLowerCase())]; if (ma !== mb) add('morte', { antes: ma ? 'morte' : 'sem morte', depois: mb ? 'morte' : 'sem morte', frase: a });
    /* ambiguidade: a edição troca um nome por pronome e a frase anterior tem dois candidatos do mesmo gênero */
    const pron = b.match(/^(Ele|Ela)\b/u); if (pron && nomes.some((n) => a.startsWith(n))) { const g = pron[1] === 'Ele' ? 'm' : 'f'; const ant = B[jb - 1] || ''; const cands = entidades.filter((e) => e.genero === g && ant.includes(e.nome)).map((e) => e.nome);
      if (cands.length >= 2) add('ambiguidade', { pronome: pron[1], candidatos: cands, frase: b }); } }
  for (let j = 0; j < B.length; j++) if (!usadas.has(j) && MORTE.test(B[j].toLowerCase())) add('morte', { antes: null, depois: 'morte nova', frase: B[j] });
  /* segredo: termos de um segredo que aparecem na edição e não estavam no original */
  for (const sg of segredos) { const t0 = temos(original, sg.termos || []), t1 = temos(editado, sg.termos || []); if (t1.length > t0.length) add('segredo', { segredo: sg.id, termos: t1.filter((x) => !t0.includes(x)) }); }
  const vistos = new Set(); const pendencias = pend.filter((p) => { const k = JSON.stringify(p); if (vistos.has(k)) return false; vistos.add(k); return true; });
  return { passa: pendencias.length === 0, pendencias, porTipo: pendencias.reduce((o, p) => ((o[p.tipo] = (o[p.tipo] || 0) + 1), o), {}) };
}
