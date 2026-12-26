#!/usr/bin/env node
/**
 * MN-R02 · 100 mil passos completos de estado, sem texto. Cada passo (um capítulo de estado):
 * - agentes: AG.simular(c) sobre o núcleo (o mesmo elenco da escala semântica);
 * - emoções: cada evento do passo vira uma avaliação no emocional do agente (criarEmocional);
 * - leitor: o leitor informacional observa os eventos do passo (criarLeitorInformacional);
 * - agenda: o primeiro evento de cada passo agenda um eco 50 passos depois (criarAgendaDiferida); a agenda vence a cada
 *   passo e emite no núcleo, com a causa;
 * - causas: o eco carrega a causa; cada eco emitido é conferido contra o evento que o causou.
 * Informações remotas: um fato plantado no passo 1 (só um personagem sabe) e o primeiro evento da obra são consultados nos
 * marcos (10, 100, 1.000, 10.000, 100.000): quem sabe o fato, o evento pelo id e a cadeia de causas do último eco.
 * Isto é estado, não texto: o relatório distingue explicitamente de "100 mil capítulos com texto" (que não foi feito).
 *   node tools/mn/cem-mil-estado.mjs [--passos 100000] [--json saida.json]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const EMO = ['alegria', 'medo', 'raiva', 'tristeza', 'surpresa'];

export async function cemMilEstado({ M: Mx, passos = 100000, marcos = [10, 100, 1000, 10000, 100000], atraso = 50 } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js'));
  const P = structuredClone(M.ELENCO_ESCALA); const N = M.criarNucleo(); const AG = M.criarAgentes({ P, semente: 'r02', nucleo: N });
  const ids = Object.keys(P); const EM = Object.fromEntries(ids.map((id) => [id, M.criarEmocional({}, { nome: P[id].nome })]));
  const L = M.criarLeitorInformacional({ janela: 60 }); const AGD = M.criarAgendaDiferida({ profundidadeMaxima: 1, porCausaMaxima: 1 });
  const ms = [...new Set(marcos.filter((m) => m <= passos))].sort((a, b) => a - b); const tabela = []; const t0 = performance.now(); let tAnt = t0, cAnt = 0;
  /* fato remoto: plantado no passo 1, só G sabe */
  N.definirInstante?.({ cap: 1, cena: 0 }); const fato = 'r02:segredo-antigo'; const g0 = N.pers ? N.pers('G') : 'G';
  try { N.emitir('saber', { agente: g0, fato }); } catch { /* operador ausente: registrado no relatório */ }
  let primeiro = null, ecos = 0, ecosConferidos = 0, emocoes = 0, eventos = 0, ultimoEco = null; const falhas = [];
  for (let c = 1, im = 0; c <= passos; c++) {
    N.definirInstante?.({ cap: c, cena: 0 }); const n0 = N.totalEventos();
    AG.simular(c, { relevantes: ['G'] });
    /* as ações do passo (fora de cena, resumidas ou detalhadas) entram no núcleo como eventos, com o agente; o registro de
       ações dos agentes é compactado como a obra faz com janela, para a consulta do passo não varrer a história inteira */
    for (const a of AG.acoesDoCapitulo(c)) { try { N.emitir('agir_fora_de_cena', { agente: a.agente }, { intencao: `${a.acao} · ${a.objetivo}`, fonte: 'agentes' }); } catch (er) { if (falhas.length < 5) falhas.push(String(er.message).slice(0, 120)); } }
    if (c > 2) AG.compactar(c - 2);
    const vencidos = AGD.vencer(c, (ev) => { try { const e = N.emitir(ev.tipo, ev.papeis, { causas: [ev.papeis.diferidoDe], fonte: 'agenda' }); return (typeof e === 'string' ? e : e?.id) ?? null; } catch (er) { if (falhas.length < 5) falhas.push(String(er.message).slice(0, 120)); return null; } });
    for (const id of vencidos) { const it = AGD.item(id); const e = N.eventoPorId(it.emitido) || N.buscarEvento?.(it.emitido); ecos++; if (e && (e.causas || []).some((x) => (x.id ?? x) === it.causa)) ecosConferidos++; ultimoEco = it.emitido; }
    const novos = N.eventosDesde(n0); eventos += novos.length; if (!primeiro && novos.length) primeiro = novos[0].id;
    for (const e of novos) { const quem = ids.find((k) => k === e.agente || (N.pers ? N.pers(k) : null) === e.agente); if (quem) { EM[quem].sentir(EMO[(e.tipo.length + c) % EMO.length], 0.3 + ((e.tipo.charCodeAt(0) + c) % 5) / 10, c, e.tipo); emocoes++; } }
    L.observar(c, { eventos: novos });
    const ag = novos.find((e) => e.agente && !e.papeis?.diferido); if (ag) AGD.agendar({ causa: ag.id, chave: 'eco', vence: c + atraso, evento: { tipo: 'agir_fora_de_cena', papeis: { agente: ag.agente } } });
    if (c === ms[im]) { const t = performance.now(); const sabe = (N.estado.saber?.[fato] || []).length; const ev1 = primeiro ? !!(N.eventoPorId(primeiro) || N.buscarEvento?.(primeiro)) : false;
      const cadeia = ultimoEco ? (N.eventoPorId(ultimoEco)?.causas || []).map((x) => x.id ?? x) : [];
      tabela.push({ passos: c, ms: Math.round(t - t0), msPorPassoNoTrecho: +((t - tAnt) / (c - cAnt)).toFixed(3), heapMB: Math.round(process.memoryUsage().heapUsed / 1048576), eventos: N.totalEventos(), agendaPendentes: AGD.pendentes().length, ecos, ecosConferidos, emocoes,
        remoto: { fatoDoPasso1SabidoPor: sabe, primeiroEventoConsultavel: ev1, causaDoUltimoEcoConsultavel: cadeia.length ? !!(N.eventoPorId(cadeia[0]) || N.buscarEvento?.(cadeia[0])) : null },
        leitor: (() => { const u = L.ultimo(); return u ? { cap: u.cap, surpresas: (u.surpresas || []).length } : null; })(),
        emocional: Object.fromEntries(ids.map((k) => { const r = EM[k].ler(c); return [k, { avaliacoes: EM[k].registro.length, estresse: r.estado.estresse, personalidade: r.personalidade }]; })) });
      tAnt = t; cAnt = c; im++; } }
  return { formato: 'motor-narrativo/cem-mil-estado@1', passos, natureza: 'estado (agentes, núcleo, emoções, leitor, agenda e causas), sem texto — não é "100 mil capítulos com texto"', tabela, falhas, totais: { eventos, ecos, ecosConferidos, emocoes } };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = await cemMilEstado({ passos: Number(arg('passos', 100000)) }); const out = arg('json', null);
  if (out) (await import('node:fs')).writeFileSync(out, JSON.stringify(r, null, 1)); console.log(JSON.stringify(r.tabela, null, 0)); if (r.falhas.length) console.log('falhas', r.falhas);
}
