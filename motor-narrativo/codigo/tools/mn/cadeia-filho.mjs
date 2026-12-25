/** MN-N08 · processo separado: modo "gravar" cria a obra com a cadeia de nove elos; modo "consultar" reabre e devolve as origens. */
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
const [modo, arq] = process.argv.slice(2); const A = await M.armazenamentoSqlite(arq); const D = A.diario;
const ELOS = [['humilhacao', 5], ['rancor', 40], ['traicao', 300], ['naufragio', 301], ['divida', 900], ['fuga', 1500], ['exilio', 2600], ['retorno', 4100], ['vinganca', 4800]];
if (modo === 'gravar') { await D.criarObra('o'); let n = 0; const evs = (de, ate) => { const l = []; for (let c = de; c <= ate; c += 7) l.push({ id: `x${++n}`, tipo: 'viver', instante: { cap: c }, participantes: [{ id: 'p' + (n % 31) }], causas: [], efeitos: [] }); return l; };
  let ant = null; let posTraicao = null; let capAnt = 0;
  for (const [id, cap] of ELOS) { const f = evs(capAnt + 1, cap - 1); if (f.length) await D.anexar('o', 'principal', f); capAnt = cap; if (id === 'traicao') posTraicao = (await D.eventos('o', 'principal')).length; await D.anexar('o', 'principal', [{ id, tipo: id, instante: { cap }, participantes: [{ id: 'lara' }], causas: ant ? [{ id: ant, tipo: 'efeito' }] : [], efeitos: [] }]); ant = id; }
  // ramo sem traição: diverge logo antes da traição; o naufrágio acontece por tempestade, e daí em diante a cadeia não chega à humilhação
  await D.criarRamo('o', 'sem-traicao', { pai: 'principal', divergencia: posTraicao }); await D.anexar('o', 'sem-traicao', [{ id: 'tempestade', tipo: 'tempestade', instante: { cap: 300 }, participantes: [], causas: [], efeitos: [] }, { id: 'naufragio2', tipo: 'naufragio', instante: { cap: 301 }, participantes: [{ id: 'lara' }], causas: [{ id: 'tempestade', tipo: 'efeito' }], efeitos: [] }, { id: 'divida2', tipo: 'divida', instante: { cap: 900 }, participantes: [{ id: 'lara' }], causas: [{ id: 'naufragio2', tipo: 'efeito' }], efeitos: [] }]);
  console.log(JSON.stringify({ eventos: (await D.eventos('o', 'principal')).length })); }
else { const out = {}; for (const [id] of ELOS.slice(1)) { const o = await D.origens('o', 'principal', id); out[id] = o.raizes.map((r) => r.id); }
  const sem = await D.origens('o', 'sem-traicao', 'divida2'); const ancestrais = await D.consultaCausal('o', 'sem-traicao', { evento: 'divida2', porPagina: 100 });
  console.log(JSON.stringify({ principal: out, caminhoVinganca: (await D.origens('o', 'principal', 'vinganca')).caminhos[0], semTraicao: { raizes: sem.raizes.map((r) => r.id), elos: ancestrais.nos.map((n) => n.id) }, humilhacaoNoRamo: !!(await D.porId('o', 'sem-traicao', 'humilhacao')) })); }
await A.fechar();
