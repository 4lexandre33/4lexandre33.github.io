/**
 * Motor narrativo — v1.6 · Correferência: quem é "ele", "ela", "o albino", "a ladra".
 *
 * Os pronomes de sujeito já eram resolvidos pelos acontecimentos (ele/ela → personagem saliente do gênero certo).
 * Este módulo liga os EPÍTETOS (sintagmas com artigo que nomeiam alguém sem o nome):
 *   1. apelidos declarados ("Gojo|Satoru|o albino|o Imperador") — certeza alta;
 *   2. nome de agente tirado de um ato anterior ("Sora roubou…" → "a ladra"; "matou" → "o assassino") — o mais
 *      recente que fez aquele ato, com o gênero certo;
 *   3. nada mais: "o velho", "o garoto" sem apelido declarado ficam como personagens novos (é mais seguro).
 * O resultado é um mapa forma → nome, usado pela continuidade (o mundo ECS) para não criar entidades duplicadas.
 */
const AGENTE_DE = [
  [/^(ladr[aã]o|ladra|gatun[oa])$/, /\b(roub|furt|levou|arrancou)/],
  [/^(assassin[oa]|matador[a]?)$/, /\b(mat(ou|aram)|assassin)/],
  [/^(traidor[a]?)$/, /\b(tra[ií](u|ram|ra)|enganou|mentiu)/],
  [/^(fugitiv[oa])$/, /\b(fug(iu|iram)|escap(ou|aram))/],
  [/^(vencedor[a]?)$/, /\b(venc(eu|eram)|derrot(ou|aram))/],
  [/^(invasor[a]?)$/, /\b(invad(iu|iram))/],
];
const generoDe = (n) => (/(a|ora|ã)$/.test(n) && !/^(guia|pirata|poeta|profeta)$/.test(n) ? 'f' : 'm');
const norm = (s) => String(s || '').toLowerCase().trim();

export function resolverCorreferencia(resultado, apelidosExtras = []) {
  const mapa = new Map(); // forma em minúsculas → nome
  const elenco = resultado.elenco || [];
  for (const p of elenco) for (const a of p.apelidos || []) if (a && a !== p.nome) mapa.set(norm(a), p.nome);
  for (const s of apelidosExtras) { const [nome, ...outros] = String(s).split('|'); for (const o of outros) mapa.set(norm(o), nome.trim()); }
  const genero = new Map(elenco.map((p) => [p.nome, p.genero]));
  const ligacoes = [];
  const atos = []; // { frase, nome, texto }
  const evs = resultado.eventos?.eventos || [];
  (resultado.frases || []).forEach((f, i) => {
    if (f.tipo === 'quebra' || f.tipo === 'titulo') return;
    const t = f.texto;
    // 1) apelidos declarados com ou sem artigo
    for (const [forma, nome] of mapa) {
      const re = new RegExp(`(^|[^\\p{L}])(${forma.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, 'iu');
      const m = t.match(re);
      if (m && !/^\p{Lu}/u.test(forma)) ligacoes.push({ frase: i, texto: m[2], refere: nome, motivo: 'apelido declarado' });
    }
    // 2) nome de agente ("a ladra") ligado a quem fez o ato antes
    for (const m of t.matchAll(/(?:^|[^\p{L}])([oOaA])\s+(\p{Ll}+)/gu)) {
      const nomeAg = m[2]; m[1] = m[1].toLowerCase();
      const regra = AGENTE_DE.find(([re]) => re.test(nomeAg));
      if (!regra || mapa.has(norm(`${m[1]} ${nomeAg}`))) continue;
      const g = m[1] === 'a' ? 'f' : 'm';
      const ato = [...atos].reverse().find((x) => regra[1].test(x.texto) && (genero.get(x.nome) || g) === g);
      if (ato) { mapa.set(norm(`${m[1]} ${nomeAg}`), ato.nome); mapa.set(norm(nomeAg), ato.nome); ligacoes.push({ frase: i, texto: `${m[1]} ${nomeAg}`, refere: ato.nome, motivo: `fez o ato na frase ${ato.frase + 1}` }); }
    }
    for (const e of evs.filter((x) => x.frase === i && x.agente)) atos.push({ frase: i, nome: mapa.get(norm(e.agente)) || e.agente, texto: t.toLowerCase() });
  });
  // numa frase, fica só a forma mais longa ("o albino" e não também "albino")
  const unicas = ligacoes.filter((l, k) => !ligacoes.some((o, j) => j !== k && o.frase === l.frase && o.texto.length > l.texto.length && o.texto.toLowerCase().includes(l.texto.toLowerCase())));
  return { mapa: Object.fromEntries(mapa), ligacoes: unicas };
}
export const _generoDe = generoDe;
