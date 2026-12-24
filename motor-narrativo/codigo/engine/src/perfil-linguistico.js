/**
 * Motor narrativo — v5.43 · P10-D-01: perfil linguístico por personagem.
 * Das falas de cada personagem (só o trecho entre travessões, sem a narração), mede três coisas:
 * - formalidade, de −1 a 1: marcas formais (o senhor, por favor, mesóclise, "não sei se", tratamento) contra marcas
 *   coloquiais (pra, tá, né, hm, gíria, interjeição, frase sem verbo);
 * - vocabulário: variedade (tipos ÷ ocorrências, em janela fixa para não depender do tamanho) e tamanho médio da palavra;
 * - extensão: palavras por fala.
 * `distanciaDeVoz(a, b)` compara dois perfis em unidades normalizadas. `vozesDistintas(perfis)` diz quais pares ficaram
 * parecidos demais (distância abaixo do limiar). Nada fica guardado no módulo.
 */
const FORMAIS = /(?<!\p{L})(o senhor|a senhora|vossa|por favor|com licença|peço|permita|perdoe|certamente|todavia|contudo|portanto|deveras|não sei se|far-se-|dir-se-|ser-lhe-)/giu;
const COLOQUIAIS = /(?<!\p{L})(pra|pro|tá|tô|né|hm+|ah|eh|ué|opa|cara|beleza|tipo|valeu|sacou|caramba|nossa|droga|aí)(?!\p{L})/giu; // \b do JS não vale para letras acentuadas
const so = (t) => { const m = /^—\s*(.*?)(?:\s—\s.*)?$/s.exec(t.trim()); return (m ? m[1] : t).trim(); };
const palavrasDe = (t) => t.toLowerCase().match(/\p{L}+(?:-\p{L}+)*/gu) || [];
export function perfilLinguistico(falas = []) {
  const textos = falas.map((f) => so(typeof f === 'string' ? f : f.texto)); const ws = textos.flatMap(palavrasDe);
  if (!ws.length) return null;
  const formais = textos.reduce((s, t) => s + (t.match(FORMAIS) || []).length, 0), coloq = textos.reduce((s, t) => s + (t.match(COLOQUIAIS) || []).length, 0);
  const curtas = textos.filter((t) => palavrasDe(t).length <= 2).length;
  const formalidade = +Math.max(-1, Math.min(1, (formais - coloq - 0.5 * curtas) / Math.max(1, textos.length) * 2)).toFixed(3);
  const J = 50; const janelas = []; for (let i = 0; i + J <= ws.length; i += J) janelas.push(new Set(ws.slice(i, i + J)).size / J);
  const variedade = +(janelas.length ? janelas.reduce((a, b) => a + b, 0) / janelas.length : new Set(ws).size / ws.length).toFixed(3);
  return { falas: textos.length, formalidade, variedade, tamanhoPalavra: +(ws.reduce((s, w) => s + w.length, 0) / ws.length).toFixed(2), extensao: +(ws.length / textos.length).toFixed(2) };
}
export function perfisPorPersonagem(frases = []) {
  const por = {}; for (const f of frases) if (f.tipo === 'fala' && f.quem) (por[f.quem] ||= []).push(f.texto);
  return Object.fromEntries(Object.entries(por).map(([q, fs]) => [q, perfilLinguistico(fs)]).filter(([, p]) => p));
}
export function distanciaDeVoz(a, b) {
  const d = [(a.formalidade - b.formalidade) / 0.5, (a.variedade - b.variedade) / 0.1, (a.tamanhoPalavra - b.tamanhoPalavra) / 0.6, (a.extensao - b.extensao) / 4];
  return +Math.sqrt(d.reduce((s, x) => s + x * x, 0)).toFixed(3);
}
export function vozesDistintas(perfis = {}, { limiar = 1, minFalas = 8 } = {}) {
  const ids = Object.keys(perfis).filter((k) => perfis[k].falas >= minFalas); const pares = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) pares.push({ a: ids[i], b: ids[j], distancia: distanciaDeVoz(perfis[ids[i]], perfis[ids[j]]) });
  return { pares, parecidos: pares.filter((p) => p.distancia < limiar), considerados: ids };
}

/**
 * Ajuste da fala à voz da ficha (seco, frio, severo, formal, calmo, debochado). Mexe só no trecho falado e preserva a
 * narração depois do travessão.
 * - seco e frio: ficam com a primeira frase, sem interjeição nem exclamação;
 * - severo e formal: trocam o coloquial pelo padrão (pra → para, tá → está, né → sem marca), e o formal ganha tratamento;
 * - calmo: troca exclamação por ponto;
 * - debochado: mantém o coloquial e, se a fala não tiver nenhum, ganha um "hm" no começo (uma em cada três).
 * O ajuste é determinístico. Não está ligado à geração: ligar muda o texto e passa por A/B.
 */
const INTERJ = /^(?:hm+|ah|eh|ué|opa|nossa|caramba)[.,!]*\s+/iu;
const B0 = '(?<!\\p{L})', B1 = '(?!\\p{L})'; const re = (x) => new RegExp(x, 'giu');
const PADRAO = [[re(`${B0}pra${B1}`), 'para'], [re(`${B0}pro${B1}`), 'para o'], [re(`${B0}tá${B1}`), 'está'], [re(`${B0}tô${B1}`), 'estou'], [re(`,?\\s*${B0}né${B1}`), ''], [re(`${B0}hm+[.,]?\\s*`), '']];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export function ajustarFalaAVoz(texto, voz) {
  const m = /^—\s*(.*?)(\s—\s.*)?$/s.exec(String(texto).trim()); if (!m) return texto; let f = m[1], resto = m[2] || '';
  if (voz === 'seco' || voz === 'frio') { f = f.replace(INTERJ, ''); const p = f.match(/^.*?[.!?…](?=\s|$)/u); if (p) f = p[0]; f = f.replace(/!+/g, '.'); }
  if (voz === 'severo' || voz === 'formal') { for (const [re, s] of PADRAO) f = f.replace(re, s); f = f.replace(INTERJ, '').replace(/\s{2,}/g, ' ').trim(); if (voz === 'formal' && !/senhor|senhora|por favor/i.test(f)) f = f.replace(/[.!?]?$/, (x) => `, por favor${x || '.'}`); }
  if (voz === 'calmo') f = f.replace(/!+/g, '.');
  const h = [...f].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  if (voz === 'debochado' && !new RegExp(COLOQUIAIS.source, 'iu').test(f) && h % 3 === 0) f = 'Hm. ' + f; // um em cada três, para não virar tique
  f = f.trim(); if (resto && /\.$/.test(f) && !/\.\.\.$/.test(f)) f = f.slice(0, -1); // antes da narração, a fala perde o ponto final
  return `— ${cap(f)}${resto}`;
}

/**
 * v5.45 · P10-D-02: a voz se adapta ao interlocutor e à emoção, sem bordão repetido.
 * `criarAjustadorDeVoz()` guarda, por personagem, os bordões usados nas últimas falas. Isso é estado da instância,
 * não do módulo. `ajustar(fala, { voz, quem, com, emocao })` age assim:
 * - com 'superior': o personagem sobe o registro (tira o coloquial e trata por "senhor", se ainda não trata);
 * - com 'amigo': solta o registro (o severo e o formal perdem o "por favor" e o tratamento);
 * - com 'inimigo': corta a fala na primeira frase;
 * - emoção: raiva encurta e firma (ponto vira exclamação na primeira frase); medo hesita (reticências no fim da
 *   primeira oração); alegria abre com um bordão.
 * O bordão vem de uma lista por voz. Um bordão usado nas últimas `janela` falas do mesmo personagem não se repete:
 * se todos estão na janela, a fala fica sem bordão. Fora a alegria, duas falas seguidas nunca levam bordão.
 */
const BORDOES = { debochado: ['Hm.', 'Olha só.', 'Tá bom, tá bom.', 'Ah, qual é.'], seco: ['Certo.', 'Hm.'], severo: ['Escute.', 'Atenção.'], formal: ['Pois bem.', 'Com licença.'], calmo: ['Calma.', 'Tudo bem.'], frio: [] };
export function criarAjustadorDeVoz({ janela = 5 } = {}) {
  const usados = {};
  const bordao = (quem, voz, forcar = false) => { const u = (usados[quem] ||= []); if (!forcar && u.length && u[u.length - 1]) { u.push(null); return null; } /* nunca duas falas seguidas com bordão, salvo alegria */ const b = (BORDOES[voz] || []).find((x) => !u.slice(-janela).includes(x)); u.push(b || null); return b || null; };
  return {
    ajustar(texto, { voz, quem = '?', com = null, emocao = null } = {}) {
      let t = ajustarFalaAVoz(texto, voz); const m = /^—\s*(.*?)(\s—\s.*)?$/s.exec(t); if (!m) return t; let f = m[1], resto = m[2] || '';
      if (com === 'superior') { for (const [re, s] of PADRAO) f = f.replace(re, s); f = f.replace(/^(Hm+|Ah|Olha só|Tá bom, tá bom|Ah, qual é)\.?\s*/iu, ''); if (!/senhor|senhora/i.test(f)) f = f.replace(/([.!?…])?$/, (x) => `, senhor${x || '.'}`); }
      if (com === 'amigo') f = f.replace(/,\s*(por favor|senhor|senhora)(?=[.!?…]?$)/iu, '');
      if (com === 'inimigo') { const p = f.match(/^.*?[.!?…](?=\s|$)/u); if (p) f = p[0]; }
      if (emocao === 'raiva') { const p = f.match(/^.*?[.!?…](?=\s|$)/u); f = (p ? p[0] : f).replace(/[.…]$/, '!'); }
      if (emocao === 'medo') f = f.replace(/^([^,.;!?]*)[,.;!?]?/, '$1...');
      const vozBordao = com === 'superior' ? null : voz; if ((emocao === 'alegria' || voz === 'debochado') && vozBordao) { f = f.replace(/^(Hm+|Olha só|Tá bom, tá bom|Ah, qual é)\.?\s*/iu, ''); const b = bordao(quem, vozBordao, emocao === 'alegria'); if (b) f = `${b} ${f.charAt(0).toLowerCase() === f.charAt(0) ? f : f.charAt(0).toUpperCase() + f.slice(1)}`; }
      f = f.trim(); if (resto && /[^.]\.$/.test(f)) f = f.slice(0, -1);
      return `— ${cap(f)}${resto}`;
    },
    bordoesUsados: (quem) => [...(usados[quem] || [])],
  };
}
