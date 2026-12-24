/**
 * Motor narrativo — v5.46 · P11-D-01: revisão discursiva (ordem, foco, transições).
 * `coesaoDoParagrafo(frases, P)` mede a coesão local de duas formas:
 * - continuidade de entidades, pelas transições de Centering: continuar 1, reter 0,7, mudança suave 0,4, mudança
 *   brusca 0;
 * - vocabulário compartilhado entre frases vizinhas (substantivos e verbos, sem palavras vazias).
 * `reordenarParagrafo(frases, { P, fixas })` procura a ordem de maior coesão sem mexer no que não pode mexer:
 * - a primeira frase;
 * - falas;
 * - frases com marca de tempo ("Depois", "Mais tarde"…), que ficam na sua posição relativa;
 * - as fixas pedidas;
 * - as restrições de causa: [a, b] quer dizer que a frase a vem antes da b (o evento de a causa o de b).
 * A busca é exaustiva até 7 frases móveis e gulosa acima disso. A ordem só muda se a coesão subir de verdade
 * (≥ 0,05). O foco é o Cp de cada frase, e a revisão devolve a sequência de focos. As transições bruscas que restam
 * vêm apontadas, para um conectivo ou para a reescrita.
 */
import { transicaoCentering } from './centering.js';
const VAZIAS = new Set('o a os as um uma uns umas de do da dos das em no na nos nas e que se com por para ao à como mas não mais já ele ela eles elas lhe era foi tinha estava'.split(' '));
const MARCA_TEMPO = /^(Depois|Mais tarde|Logo|No dia seguinte|Então|Por fim|Antes|Enquanto isso|Ao amanhecer|À noite)\b/;
const lex = (t) => new Set((t.toLowerCase().match(/\p{L}{4,}/gu) || []).filter((w) => !VAZIAS.has(w)).map((w) => w.slice(0, 6)));
export function centrosDe(texto, P = {}) {
  const ids = Object.keys(P).filter((k) => new RegExp(`(?<!\\p{L})${P[k].nome}(?!\\p{L})`, 'u').test(texto));
  return ids.sort((a, b) => texto.indexOf(P[a].nome) - texto.indexOf(P[b].nome));
}
export function coesaoDoParagrafo(frases = [], P = {}) {
  if (frases.length < 2) return { coesao: 1, transicoes: [] };
  const PESO = { continuar: 1, reter: 0.7, 'mudanca-suave': 0.4, 'mudanca-brusca': 0 }; let s = 0; const tr = [];
  for (let i = 1; i < frases.length; i++) {
    const a = centrosDe(frases[i - 1], P), b = centrosDe(frases[i], P); const t = a.length || b.length ? transicaoCentering(a, b).transicao : 'continuar';
    const A = lex(frases[i - 1]), B = lex(frases[i]); let inter = 0; for (const x of A) if (B.has(x)) inter++; const lx = A.size && B.size ? inter / Math.min(A.size, B.size) : 0;
    tr.push(t); s += 0.6 * PESO[t] + 0.4 * Math.min(1, lx * 2);
  }
  return { coesao: +(s / (frases.length - 1)).toFixed(4), transicoes: tr };
}
const permutacoes = function* (xs) { if (xs.length <= 1) { yield xs; return; } for (let i = 0; i < xs.length; i++) for (const r of permutacoes([...xs.slice(0, i), ...xs.slice(i + 1)])) yield [xs[i], ...r]; };
export function reordenarParagrafo(frases = [], { P = {}, fixas = [], restricoes = [] } = {}) {
  const n = frases.length; const antes = coesaoDoParagrafo(frases, P);
  const presa = (i) => i === 0 || fixas.includes(i) || /^—/.test(frases[i]) || MARCA_TEMPO.test(frases[i]);
  const moveis = [...Array(n).keys()].filter((i) => !presa(i)); const slots = moveis.slice();
  const montar = (ordem) => { const out = frases.slice(); slots.forEach((s, k) => (out[s] = frases[ordem[k]])); return out; };
  const respeita = (arr) => restricoes.every(([a, b]) => arr.indexOf(frases[a]) < arr.indexOf(frases[b])); // causa antes do efeito
  let melhor = frases, mc = antes.coesao, melhorOrdem = moveis;
  if (moveis.length <= 7) { for (const o of permutacoes(moveis)) { const m = montar(o); if (!respeita(m)) continue; const c = coesaoDoParagrafo(m, P).coesao; if (c > mc + 1e-9) { mc = c; melhor = montar(o); melhorOrdem = o; } } }
  else { const resto = moveis.slice(); const ordem = []; while (resto.length) { let bi = 0, bc = -1; for (let k = 0; k < resto.length; k++) { const tent = montar([...ordem, resto[k], ...resto.filter((_, j) => j !== k)]); const c = coesaoDoParagrafo(tent.slice(0, slots[ordem.length] + 1), P).coesao; if (c > bc) { bc = c; bi = k; } } ordem.push(resto.splice(bi, 1)[0]); } const c = coesaoDoParagrafo(montar(ordem), P).coesao; if (c > mc && respeita(montar(ordem))) { mc = c; melhor = montar(ordem); melhorOrdem = ordem; } }
  const mudou = mc - antes.coesao >= 0.05; const fim = mudou ? melhor : frases; const depois = coesaoDoParagrafo(fim, P);
  return { frases: fim, mudou, coesaoAntes: antes.coesao, coesaoDepois: depois.coesao, ordem: mudou ? slots.map((s, k) => ({ posicao: s, era: melhorOrdem[k] })) : null,
    focos: fim.map((f) => centrosDe(f, P)[0] ?? null), bruscasRestantes: depois.transicoes.map((t, i) => (t === 'mudanca-brusca' ? i + 1 : null)).filter((x) => x != null) };
}

/**
 * v5.46 · P11-D-02: revisão dramática e estrutural com replanejamento.
 * O editor lê a cena planejada ou escrita e a rejeita quando falta uma destas peças:
 * - objetivo: quem quer o quê;
 * - conflito: o que se opõe;
 * - virada de valor: o desfecho muda alguma coisa (sorte, relação, saber);
 * - função na obra: avança um arco, planta ou paga algo.
 * Uma cena repetida (a mesma assinatura de tipo, objetivo e desfecho de uma cena recente) também é rejeitada. Ao
 * rejeitar, o editor pede um novo plano a `replanejar(cena, motivos, tentativa)`, até `maxTentativas`. Se ainda não
 * houver uma cena aceitável, devolve a última com os motivos em aberto, sem fingir que passou. Tudo é registrado.
 */
export function avaliarCenaDramatica(cena = {}, { recentes = [] } = {}) {
  const motivos = [];
  if (!cena.objetivo) motivos.push('sem objetivo: ninguém quer nada na cena');
  if (!cena.conflito) motivos.push('sem conflito: nada se opõe ao objetivo');
  if (!cena.desfecho || cena.desfecho === 'nada') motivos.push('sem virada de valor: o desfecho não muda nada');
  if (!(cena.funcoes || []).length) motivos.push('sem função na obra: não avança arco, não planta nem paga');
  const assin = `${cena.tipo}|${cena.objetivo}|${cena.desfecho}`; if (recentes.some((r) => `${r.tipo}|${r.objetivo}|${r.desfecho}` === assin)) motivos.push('cena repetida: mesmo tipo, objetivo e desfecho de uma cena recente');
  return { aceita: motivos.length === 0, motivos };
}
export function criarEditorDramatico({ replanejar, maxTentativas = 3 } = {}) {
  const registro = []; const recentes = [];
  return {
    revisar(cena0) {
      let cena = cena0; let av = avaliarCenaDramatica(cena, { recentes }); let t = 0; const passos = [{ tentativa: 0, cena, ...av }];
      while (!av.aceita && t < maxTentativas && replanejar) { t++; cena = replanejar(cena, av.motivos, t); av = avaliarCenaDramatica(cena, { recentes }); passos.push({ tentativa: t, cena, ...av }); }
      const r = { cena, aceita: av.aceita, tentativas: t, motivosEmAberto: av.aceita ? [] : av.motivos, passos }; registro.push({ original: cena0.tipo, final: cena.tipo, aceita: av.aceita, tentativas: t, rejeicoes: passos.filter((p) => !p.aceita).map((p) => p.motivos) });
      if (av.aceita) { recentes.push(cena); if (recentes.length > 5) recentes.shift(); }
      return r;
    },
    registro: () => registro.map((x) => ({ ...x })),
  };
}
