/**
 * Motor narrativo — v4.26 · P03-G-03 · correspondência entre texto e eventos.
 *
 * Com o evento decidido antes da frase, a frase precisa contá-lo e não pode dizer o contrário: `contradiz` acusa o texto
 * que, sobre o mesmo objeto, usa o verbo do operador oposto (pegou × largou, acendeu × apagou, abriu × fechou); `menciona`
 * diz se o objeto do evento aparece. `cobertura` resume, por cena, quantos eventos planejados a cena teve, quantos foram
 * contados e quantos ficaram elípticos.
 */

const RADICAIS = {
  pegar: ['peg', 'segur', 'guard', 'recolh', 'escond', 'ergu'], largar: ['larg', 'devolv', 'chut', 'espalh', 'solt'],
  acender: ['acend'], apagar: ['apag'], abrir: ['abr'], fechar: ['fech'],
};
const OPOSTO = { pegar: 'largar', largar: 'pegar', acender: 'apagar', apagar: 'acender', abrir: 'fechar', fechar: 'abrir' };
const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** O texto menciona o objeto do evento? (nome do objeto do mundo, ou o fato, para saber) */
export function menciona(texto, ev) {
  const nome = ev?.objetoNome || ev?.papeis?.fato || null; if (!nome) return true;
  const t = norm(texto), n = norm(nome); return t.includes(n) || t.includes(n.replace(/a$|o$/, '')); // aceita o plural e variações curtas
}

/** O texto diz o contrário do evento sobre o mesmo objeto? */
export function contradiz(texto, ev) {
  const op = ev?.tipo; const oposto = OPOSTO[op]; if (!oposto || !ev.objetoNome) return false;
  const t = norm(texto); if (!t.includes(norm(ev.objetoNome))) return false;
  const palavras = t.match(/[a-z]+/g) || [];
  const diz = (o) => palavras.some((w) => RADICAIS[o].some((r) => w.startsWith(r) && w.length > r.length)); // radical + desinência (pegou, larga…)
  return diz(oposto) && !diz(op);
}

/** Por cena: eventos planejados, contados (alguma frase aponta) e elípticos. */
export function cobertura(capitulo) {
  const porCena = new Map(); const linha = (k) => porCena.get(k) || porCena.set(k, { cena: k, planejados: 0, contados: 0, elipticos: 0, frases: 0 }).get(k);
  for (const f of capitulo.frases || []) { if (f.idxCena == null) continue; const x = linha(f.idxCena); x.frases++; if (f.evOrigem === 'plano') { x.contados += f.ev.length; x.planejados += f.ev.length; } }
  for (const e of capitulo.elipticos || []) { const x = linha(e.cena); x.elipticos += e.eventos.length; x.planejados += e.eventos.length; }
  return [...porCena.values()].sort((a, b) => a.cena - b.cena);
}
