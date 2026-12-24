/**
 * Motor narrativo — v5.45 · P18-J-04: verificação de fidelidade da pós-edição por IA.
 * O texto revisado é analisado de volta e comparado, frase a frase, com as anotações da exportação (P18-J-02).
 * A revisão pode vir frase a frase (o JSONL da exportação) ou como texto corrido. No texto corrido, as frases são
 * alinhadas por semelhança de vocabulário, em ordem. A frase que some ou sobra também conta. Cada divergência vem com a frase e o motivo:
 * - acontecimento: a frase original narrava eventos e sumiu da revisão;
 * - nome: entrou um personagem que a frase original não tinha, saiu o agente do acontecimento sem pronome no lugar, ou
 *   o sujeito da frase (o agente) foi trocado por outro personagem;
 * - quem sabe: a revisão diz que alguém sabe, soube ou descobriu, e essa pessoa não está entre os que sabem;
 * - vivo: um personagem morto aparece agindo numa frase onde não estava;
 * - lugar: entrou um lugar do universo que a frase original não citava.
 * Nada fica no módulo.
 */
const frasesDe = (t) => String(t).replace(/\s*([◇*]{3,})\s*/gu, '\n$1\n').split(/(?<=[.!?…])\s+(?=[—\p{Lu}])|\n+/u).map((s) => s.trim()).filter(Boolean);
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const contem = (frase, nome) => new RegExp(`(?<![\\p{L}])${nome.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'iu').test(frase);
const SABER = /(?<![\p{L}])(sabia|soube|sabe|descobriu|percebeu que|entendeu que|já sabia)(?![\p{L}])/iu;
const pal = (t) => new Set(norm(t).match(/\p{L}+/gu) || []);
const sim = (a, b) => { const A = pal(a), B = pal(b); if (!A.size && !B.size) return 1; let i = 0; for (const x of A) if (B.has(x)) i++; return i / (A.size + B.size - i); };
/** alinha o texto corrido às frases anotadas: junta frases seguidas quando a junção fica mais parecida; pula a anotação que não tem par */
export function alinharRevisao(anotacoes, texto) {
  const R = frasesDe(texto); const out = []; let j = 0;
  for (let i = 0; i < anotacoes.length; i++) {
    const A = anotacoes[i].texto; if (j >= R.length) { out.push(undefined); continue; }
    let r = R[j], k = j + 1; while (k < R.length && sim(r + ' ' + R[k], A) > sim(r, A)) { r += ' ' + R[k]; k++; }
    const prox = anotacoes[i + 1]?.texto; if (prox && sim(r, A) < 0.2 && sim(R[j], prox) > sim(R[j], A) + 0.2) { out.push(undefined); continue; } // a frase i sumiu
    out.push(r); j = k;
  }
  for (; j < R.length; j++) out.push(R[j]); // sobras
  return out;
}
export function verificarFidelidade(anotacoes = [], textoRevisado = '', { personagens = [], lugares = [], mortos = [] } = {}) {
  const rev = Array.isArray(textoRevisado) ? textoRevisado : alinharRevisao(anotacoes, textoRevisado); const out = [];
  const nomes = personagens.flatMap((p) => [p.nome, ...(p.apelidos || [])].filter((x) => x && x.split(' ').length <= 3));
  const nomeDe = (n) => personagens.find((p) => p.nome === n || (p.apelidos || []).includes(n))?.nome || n;
  const lugaresN = lugares.map((l) => (typeof l === 'string' ? l : l.nome)).filter(Boolean);
  const n = Math.max(anotacoes.length, rev.length);
  for (let i = 0; i < n; i++) {
    const a = anotacoes[i], r = rev[i];
    if (!a) { out.push({ i, tipo: 'sobra', frase: r, detalhe: 'frase sem correspondente no original' }); continue; }
    if (r === undefined) { out.push({ i, tipo: a.acontecimento.length ? 'acontecimento' : 'frase', frase: a.texto, detalhe: a.acontecimento.length ? `sumiu o acontecimento: ${a.acontecimento.map((e) => e.tipo).join(', ')}` : 'frase removida' }); continue; }
    if (r === a.texto) continue;
    const presentesO = new Set(nomes.filter((x) => contem(a.texto, x)).map(nomeDe)), presentesR = new Set(nomes.filter((x) => contem(r, x)).map(nomeDe));
    for (const p of presentesR) if (!presentesO.has(p) && !a.quemSabe.includes(p)) out.push({ i, tipo: mortos.includes(p) ? 'vivo' : 'nome', frase: r, detalhe: mortos.includes(p) ? `${p} está morto e aparece agindo` : `entrou ${p}, que a frase original não tinha` });
    for (const e of a.acontecimento) if (e.agente && presentesO.has(e.agente) && !presentesR.has(e.agente) && !/(?<![\p{L}])(ele|ela|eles|elas)(?![\p{L}])/iu.test(r) && !/^[—]/.test(r)) out.push({ i, tipo: 'nome', frase: r, detalhe: `saiu ${e.agente}, agente de ${e.tipo}, sem pronome no lugar` });
    { const ini = (t) => nomes.filter((x) => new RegExp(`^${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').test(t)).map(nomeDe)[0]; const io = ini(a.texto), ir = ini(r);
      if (io && ir && io !== ir && a.acontecimento.some((e) => e.agente === io) && !out.some((d) => d.i === i && d.detalhe.startsWith('saiu ' + io))) out.push({ i, tipo: 'nome', frase: r, detalhe: `trocou o agente ${io} por ${ir}` }); }
    if (SABER.test(r) && !SABER.test(a.texto)) for (const p of presentesR) if (!a.quemSabe.includes(p)) out.push({ i, tipo: 'quemSabe', frase: r, detalhe: `${p} passa a saber, mas não está entre os que sabem (${a.quemSabe.join(', ') || 'ninguém'})` });
    for (const l of lugaresN) if (contem(r, l) && !contem(a.texto, l)) out.push({ i, tipo: 'lugar', frase: r, detalhe: `entrou o lugar "${l}", que a frase original não citava` });
  }
  return { divergencias: out, frasesOriginal: anotacoes.length, frasesRevisao: rev.filter((x) => x !== undefined).length, fiel: out.length === 0, porTipo: out.reduce((m, d) => ((m[d.tipo] = (m[d.tipo] || 0) + 1), m), {}) };
}
