#!/usr/bin/env node
/**
 * MN-Q08 · matriz de cenários: histórias inéditas (sem magia nem combate; dois protagonistas), pilotos e gêneros. Para
 * cada cenário gera a obra e procura, no texto, nos títulos e na saída estruturada (JSON), o vocabulário residual do
 * piloto — nomes de personagens, técnicas, portal, títulos de capítulo do piloto — e, no cenário sem magia nem combate,
 * léxico de magia e de luta. Identificadores internos (campo "chave") não contam como texto.
 *   node tools/mn/matriz-cenarios.mjs [--json]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
export async function rodarMatriz({ M: Mx, capitulos = 3 } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js')); const F = await import(RAIZ + 'tools/mn/fixtures.mjs');
  /* resíduo do piloto, tirado de uma obra do próprio piloto: personagens, títulos de capítulo, técnicas */
  const P = M.escreverObra({ universo: 'jujutsu', semente: 'residuo', capitulos: 4, palavras: 600 }); const N = P.nucleoAPI;
  const ids = new Set([...N.eventos].flatMap((e) => [e.agente, ...Object.values(e.papeis || {})]).filter((v) => typeof v === 'string' && v.startsWith('ent_')));
  const nomesPiloto = [...ids].map((id) => N.entidadePorId(id)).filter((e) => e?.classe === 'personagem').flatMap((e) => [e.nome, ...(e.apelidos || []).filter((a) => /^\p{Lu}/u.test(a) && a.split(' ').length <= 2)]);
  const titulosPiloto = P.capitulos.map((c) => c.titulo.replace(/^Capítulo \d+ — /, '')).filter((t) => !/^(o|a) (começo|desfecho|caminho)$/i.test(t));
  const RESIDUO = [...new Set([...nomesPiloto, ...titulosPiloto, 'Infinito', 'Seis Olhos', 'Jujutsu', 'energia amaldiçoada', 'feiticeiro', 'portal', 'técnica'])];
  const MAGIA = ['magia', 'mágico', 'mágica', 'feitiço', 'encantamento', 'maldição', 'portal', 'técnica', 'poder', 'brilho', 'energia'];
  const COMBATE = ['lutou', 'luta', 'golpe', 'golpeou', 'atacou', 'ataque', 'espada', 'soco', 'socou', 'duelo', 'combate', 'sangue'];
  const acha = (txt, lista) => lista.filter((w) => new RegExp(`(^|[^\\p{L}])${w}(?=[^\\p{L}]|$)`, 'iu').test(txt));
  const estrutura = (o) => JSON.stringify(o, (k, v) => (k === 'chave' || k === 'texto' ? undefined : v));
  const cenarios = [
    { id: 'relogios-realista', tipo: 'inédita sem magia nem combate', op: { pacote: F.pacoteCidadeDosRelogios(M), genero: 'realista' }, semMagia: true, semCombate: true },
    { id: 'relogios-terror', tipo: 'inédita sem magia nem combate, outro gênero', op: { pacote: F.pacoteCidadeDosRelogios(M), genero: 'terror' }, semMagia: true, semCombate: true },
    { id: 'mares-dois-protagonistas', tipo: 'inédita com dois protagonistas', op: { pacote: F.pacoteMaresDeVidro(M) }, protagonistas: ['Lara', 'Nádia'] },
    { id: 'jujutsu-fantasia', tipo: 'piloto, fantasia', op: { universo: 'jujutsu', genero: 'fantasia' }, piloto: true },
    { id: 'ilhas-realista', tipo: 'piloto adaptado (Ilhas de Sal), realista', op: { universo: 'ilhas-de-sal', genero: 'realista' }, adaptado: true },
  ];
  const linhas = [];
  for (const c of cenarios) { const o = M.escreverObra({ ...c.op, semente: 'q08-' + c.id, capitulos, palavras: 600 }); const texto = o.capitulos.map((x) => `${x.titulo}\n${x.texto}`).join('\n'); const est = estrutura(o);
    const r = { id: c.id, tipo: c.tipo, capitulos: o.capitulos.length, palavras: o.palavras, problemas: [] };
    if (!c.piloto && !c.adaptado) { for (const w of acha(texto, RESIDUO)) r.problemas.push(`texto herdou "${w}" do piloto`); for (const w of acha(est, RESIDUO)) r.problemas.push(`saída estruturada herdou "${w}" do piloto`); }
    /* universo adaptado sobre o planejador do piloto: mesmo enredo (títulos de capítulo iguais por desenho) e técnicas próprias;
       o texto não pode nomear personagem nem técnica do piloto; identificadores internos do estado ficam listados, sem reprovar */
    if (c.adaptado) { const NOMES_TEC = [...nomesPiloto, 'Infinito', 'Seis Olhos', 'Jujutsu', 'energia amaldiçoada', 'feiticeiro']; for (const w of acha(texto, NOMES_TEC)) r.problemas.push(`texto herdou "${w}" do piloto`); r.internos = acha(est, NOMES_TEC); }
    if (c.semMagia) for (const w of acha(texto, MAGIA)) r.problemas.push(`magia no texto: "${w}"`);
    if (c.semCombate) for (const w of acha(texto, COMBATE)) r.problemas.push(`combate no texto: "${w}"`);
    if (c.protagonistas) { const focos = new Set(o.capitulos.flatMap((x) => (x.cenas || []).map((s) => s.foco))); for (const p of c.protagonistas) if (!focos.has(p)) r.problemas.push(`protagonista ${p} nunca é foco de cena`); r.focos = [...focos]; }
    if (c.piloto) { const n = acha(texto, nomesPiloto.slice(0, 1)); if (!n.length) r.problemas.push('o piloto não nomeia o próprio protagonista'); }
    linhas.push(r); }
  return { residuo: RESIDUO, cenarios: linhas, ok: linhas.every((l) => !l.problemas.length) };
}
if (import.meta.url === `file://${process.argv[1]}`) { const r = await rodarMatriz(); if (process.argv.includes('--json')) console.log(JSON.stringify(r)); else for (const l of r.cenarios) console.log(`${l.problemas.length ? 'PROBLEMA' : 'OK'} ${l.id} (${l.tipo}): ${l.palavras} palavras${l.problemas.length ? ' — ' + l.problemas.join('; ') : ''}`); process.exitCode = r.ok ? 0 : 1; }
