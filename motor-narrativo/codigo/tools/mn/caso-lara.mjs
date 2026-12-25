#!/usr/bin/env node
/**
 * MN-P08 · caso Lara: uma cartógrafa transmigra para o corpo de Lara (Marés de Vidro) e lembra que, na obra que leu,
 * Caetano morria no naufrágio. O caso roda pelos módulos do motor (núcleo com epistemologia estrita, registro de almas,
 * conhecimento da obra, contratos canônicos, leitor, decisão acessível, obrigações no diário) e grava cada capítulo no
 * diário durável (SQLite). Depois fecha o banco, reabre como outro processo faria e confere os seis momentos da tabela
 * do prompt no registro confirmado — inclusive a consulta do capítulo 900.
 *   node tools/mn/caso-lara.mjs [--banco arquivo.sqlite] [--json]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const ent = (N, k) => N.entidade('pers:' + k);

export async function executarCasoLara({ banco, M: Mx } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js'));
  const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, D: { nome: 'Nádia' }, C: { nome: 'Caetano' }, P: { nome: 'Pedro' }, I: { nome: 'Ivo' } }, epistemicaEstrita: true });
  for (const [t, regra] of Object.entries({ reconhecer_sinal: { pre: [], efe: [] }, lembrar_vida_anterior: { pre: [], efe: [] }, inutilizar_mapa: { pre: [], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'legivel', valor: false }] },
    resgatar: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'salvo', valor: true }] }, enterrar: { pre: [], efe: [] }, perguntar: { pre: [], efe: [] },
    travar_busca: { pre: [], efe: [] }, pedir: { pre: [], efe: [] }, recusar: { pre: [], efe: [] }, oferecer_troca: { pre: [], efe: [] }, testar_rota: { pre: [], efe: [] }, achar_pista: { pre: [], efe: [] }, escrever_carta: { pre: [], efe: [] } })) N.registrarAcao(t, regra);
  const A = await M.armazenamentoSqlite(banco); const D = A.diario; await D.criarObra('lara'); let gravados = 0;
  const gravar = async () => { const evs = [...N.eventos].slice(gravados).map(M.eventoDoNucleo); if (evs.length) await D.anexar('lara', 'principal', evs); gravados += evs.length; };
  const cap = (c) => N.definirInstante({ cap: c, cena: 0 });
  /* marcos da obra lida e dependências: o funeral e o luto dependem da morte */
  const marcos = [{ id: 'morte-caetano', tipo: 'morrer', participantes: ['C'], janela: { cap: 3, ate: 3 } }, { id: 'funeral-caetano', tipo: 'enterrar', participantes: ['D', 'C'], janela: { cap: 5, ate: 6 }, dependencias: ['morte-caetano'] }];
  const almas = M.criarRegistroDeAlmas(); almas.criarCorpo('corpo-lara', { idadeFisica: 19, identidade: { nome: 'Lara', reputacao: {} } }); almas.criarAlma('lara', { origem: { mundo: 'Marés de Vidro' } }, 'corpo-lara');
  almas.criarCorpo('corpo-cartografa', { idadeFisica: 41 }); almas.criarAlma('cartografa', { origem: { mundo: 'Terra', obraLida: 'Marés de Vidro' }, idadeVivida: 41, memorias: [{ tipo: 'obra', texto: 'Caetano morre no naufrágio do capítulo 3' }] }, 'corpo-cartografa');
  const I = M.criarInformacaoDoLeitor(N);
  for (const p of ['L', 'D', 'C']) N.emitir('mover', { agente: p, local: 'cais' }); N.emitir('mover', { agente: 'P', local: 'vila' });
  // Cap. 1 — a cartógrafa acorda em Lara, reconhece o sinal e esconde a origem
  cap(1); const tr = almas.transferirAlma('cartografa', 'corpo-lara', { motivo: 'transmigração no naufrágio', cap: 1, troca: true });
  const K = M.criarConhecimentoDaObra(N, 'L', { lembrancas: [{ obra: 'Marés de Vidro', cap: 3, texto: 'Caetano morre no naufrágio' }], marcos });
  const lembrou = N.emitir('lembrar_vida_anterior', { agente: 'L', fato: 'origem_cartografa' }, { testemunhas: [] }); /* interior: ninguém testemunha */
  N.emitir('saber', { agente: 'L', fato: 'origem_cartografa' }, { testemunhas: [] });
  const sinal = N.emitir('reconhecer_sinal', { agente: 'L', fato: 'sinal_do_naufragio' }, { causas: [lembrou] }); /* comportamento visível: Nádia e Caetano estão no cais */
  I.revelarAoLeitor('origem_cartografa', { cap: 1 }); const leitor1 = I.estado(1).leitorSabe; const historia1 = M.historiaDoFato(N, 'origem_cartografa', { ate: { cap: 1, cena: 9 }, pessoas: ['L', 'D', 'C', 'P'] }); await gravar();
  // Cap. 3 — Lara resgata Caetano e inutiliza o mapa; a previsão falha e o funeral fica proibido
  cap(3); const mapa = N.criarEntidade?.('objeto', 'mapa do arquipélago') ?? null;
  const resgate = N.emitir('resgatar', { agente: 'L', paciente: 'C' }, { causas: [sinal] }); const inutil = N.emitir('inutilizar_mapa', { agente: 'L', objeto: { lugar: 'cais', nome: 'mapa do arquipélago' } }, { causas: [resgate] });
  cap(4); const div = M.propagarDivergencia(N, marcos, { conhecimento: K });
  const guarda = M.guardaCanonica(N, marcos); const funeral = guarda.permite('enterrar', { agente: 'D', paciente: 'C' }); await gravar();
  // Cap. 4 — Nádia pergunta como Lara sabia; Lara mente
  const pergunta = N.emitir('perguntar', { agente: 'D', paciente: 'L', fato: 'origem_de_lara' }, { causas: [sinal] });
  const mentira = N.emitir('mentir', { agente: 'L', paciente: 'D', fato: 'origem_cartografa', falso: 'ouviu_de_um_pescador' }, { causas: [pergunta] }); await gravar();
  // Cap. 5 — Nádia passa adiante a versão que ouviu (cadeia de transmissão)
  cap(5); N.emitir('mover', { agente: 'D', local: 'vila' }); const relato = N.emitir('relatar', { agente: 'D', paciente: 'P', fato: 'ouviu_de_um_pescador' }, { causas: [mentira] }); await gravar();
  // Cap. 7 — sem o mapa, a busca trava; Caetano deve o salvamento mas não obedece; oferece uma troca
  cap(7); N.emitir('mover', { agente: 'D', local: 'cais' });
  const divida = await M.abrirObrigacao(D, 'lara', 'principal', { id: 'divida-salvamento', devedor: 'C', credor: 'L', objeto: 'retribuir o salvamento', cap: 3, janela: { de: 3, ate: null } });
  const trava = N.emitir('travar_busca', { agente: 'L', objetivo: 'achar_ivo' }, { causas: [inutil] });
  const pedido = N.emitir('pedir', { agente: 'L', paciente: 'C', pedido: 'rota de graça' }, { causas: [trava] });
  const recusa = N.emitir('recusar', { agente: 'C', paciente: 'L', pedido: 'rota de graça' }, { causas: [pedido], intencao: 'a dívida do salvamento não obriga a dar a rota' });
  const oferta = N.emitir('oferecer_troca', { agente: 'C', paciente: 'L', da: 'rota pelos recifes', pede: 'ajuda para recuperar o barco' }, { causas: [trava, recusa] });
  const dec = M.registrarDecisao(N, 'L', [{ acao: 'aceitar a troca', base: 2 }, { acao: 'procurar sozinha', base: 1 }, { acao: 'exigir pela dívida', base: 0 }], { valores: { irmao: 90, orgulho: 30 }, causas: [oferta] }); await gravar();
  // Cap. 12 — Lara testa a rota: a pergunta sobre o caminho só é paga com evidência
  cap(12); I.abrirPergunta('rota-leva-ao-ivo', { cap: 7, respostas: ['rota_leva_ao_ivo'] });
  const teste = N.emitir('testar_rota', { agente: 'L', rota: 'recifes' }, { causas: [dec.id] }); const semEvidencia = I.estado(12).curiosidade.map((c) => c.pergunta);
  const pista = N.emitir('achar_pista', { agente: 'L', fato: 'rota_leva_ao_ivo', pista: 'remo com a marca de Ivo' }, { causas: [teste] }); N.emitir('saber', { agente: 'L', fato: 'rota_leva_ao_ivo' }, { causas: [pista] });
  const paga = I.revelarAoLeitor('rota_leva_ao_ivo', { cap: 12 }); const comEvidencia = I.estado(12).curiosidade.map((c) => c.pergunta); await gravar();
  // Cap. 900 — uma carta de Pedro recupera a contradição no relato de Lara
  cap(900); const carta = N.emitir('escrever_carta', { agente: 'P', paciente: 'D', fato: 'nenhum_pescador_falou_com_lara', contradiz: 'ouviu_de_um_pescador' }, { causas: [relato] }); await gravar();
  const ids = { lembrou, sinal, resgate, inutil, pergunta, mentira, relato, trava, recusa, oferta, decisao: dec.id, teste, pista, carta };
  const memoria = { previsao: K.previsao('morte-caetano'), lembranca: K.lembranca(), historia1, leitor1, historiaOrigem: M.historiaDoFato(N, 'origem_cartografa', { ate: { cap: 4, cena: 9 }, pessoas: ['L', 'D', 'C', 'P'] }), saberes4: { D: N.sabe('D', 'origem_cartografa'), C: N.sabe('C', 'origem_cartografa') }, pessoaAntes: null, transferencia: tr, pessoa: almas.pessoa('corpo-lara'),
    semEvidencia, comEvidencia, paga, funeral, caetanoVivo: N.fisicoDe('C').vivo !== false, mapaLegivel: N.eventoPorId(inutil)?.efeitos?.find((f) => f.objeto === 'legivel')?.valor, buscaAberta: ![...N.eventos].some((e) => e.papeis?.objetivo === 'achar_ivo' && e.tipo !== 'travar_busca'), divergencia: { divergentes: div.divergentes, invalidados: div.invalidados.map((x) => x.id) }, explicacao: M.explicarDecisao(N, dec.id), divida };
  await A.fechar();
  /* outro processo: só o diário */
  const B = await M.armazenamentoSqlite(banco); const D2 = B.diario; const ev = async (id) => D2.porId('lara', 'principal', id);
  const nome = (id) => ({ [ent(N, 'L')]: 'Lara', [ent(N, 'D')]: 'Nádia', [ent(N, 'C')]: 'Caetano', [ent(N, 'P')]: 'Pedro' }[id] ?? id);
  const quem = (e, papel) => nome(e.participantes.find((p) => p.papel === papel)?.id);
  const eCarta = await ev(carta); const origens = await D2.origens('lara', 'principal', carta); const eMentira = await ev(mentira); const eRelato = await ev(relato);
  const cadeia = (await D2.consultaCausal('lara', 'principal', { evento: carta, direcao: 'ancestrais', porPagina: 1e6 })).nos.map((n) => n.id);
  const situacaoDivida = await M.situacaoDasObrigacoes(D2, 'lara', 'principal', { cap: 900 });
  const doDiario = { carta: { tipo: eCarta?.tipo, cap: eCarta?.instante?.cap, contradiz: eCarta?.argumentos?.contradiz },
    mentira: { evento: eMentira?.id, cap: eMentira?.instante?.cap, quemDisse: quem(eMentira, 'agente'), paraQuem: quem(eMentira, 'paciente'), versaoContada: eMentira?.argumentos?.falso, testemunhas: (eMentira?.testemunhas || []).map(nome) },
    transmissao: [`${quem(eMentira, 'agente')} → ${quem(eMentira, 'paciente')} (cap. ${eMentira?.instante?.cap})`, `${quem(eRelato, 'agente')} → ${quem(eRelato, 'paciente')} (cap. ${eRelato?.instante?.cap})`, `${quem(eCarta, 'agente')} → ${quem(eCarta, 'paciente')} (cap. ${eCarta?.instante?.cap})`],
    cadeiaCausal: cadeia, raizes: origens.raizes.map((r) => r.id), dividaSalvamento: situacaoDivida.find?.((x) => x.id === 'divida-salvamento') ?? situacaoDivida, totalEventos: (await D2.eventos('lara', 'principal')).length };
  await B.fechar();
  const h = memoria.historiaOrigem.porPessoa; const h1 = memoria.historia1.porPessoa;
  const momentos = [
    { cap: 1, momento: 'Lara reconhece o sinal do naufrágio e esconde a origem do conhecimento', confere: h1.L?.estatuto === 'sabia' && h1.D?.estatuto === 'desconhecia' && h1.C?.estatuto === 'desconhecia' && eventoTestemunhado(N, sinal, ent(N, 'D')) === 'sim' && memoria.leitor1.includes('origem_cartografa') && memoria.pessoa.alma === 'cartografa' && memoria.pessoa.nomePublico === 'Lara',
      evidencia: `no fim do cap. 1 Nádia ${h1.D?.estatuto} da origem, mas testemunhou o comportamento; o leitor recebeu a origem; a alma da cartógrafa está no corpo de Lara (nome público ${memoria.pessoa.nomePublico})` },
    { cap: 3, momento: 'Lara resgata Caetano e inutiliza o mapa', confere: memoria.caetanoVivo && memoria.mapaLegivel === false && memoria.previsao.estado === 'refutada' && memoria.divergencia.invalidados.includes('funeral-caetano') && funeral.ok === false,
      evidencia: `Caetano vivo; mapa ilegível; previsão ${memoria.previsao.estado}; funeral ${funeral.ok ? 'permitido' : 'proibido: ' + funeral.motivo}` },
    { cap: 4, momento: 'Nádia pergunta como Lara sabia; Lara mente para preservar a identidade', confere: h.D?.estatuto === 'acreditava_falso' && h.D?.crê === 'ouviu_de_um_pescador' && memoria.saberes4.D === false && memoria.saberes4.C === false && memoria.historiaOrigem.ocultou.some((o) => o.como === 'mentiu' && o.para === 'D') && !!N.crencaDe('D', 'ouviu_de_um_pescador'),
      evidencia: `o que disse: "${doDiario.mentira.versaoContada}"; quem acreditou: Nádia (${N.crencaDe('D', 'ouviu_de_um_pescador') ? 'crê' : 'não crê'}); o que aconteceu: origem verdadeira só com Lara (Nádia e Caetano, que testemunharam a fala, não aprendem a verdade)` },
    { cap: 7, momento: 'A busca trava sem o mapa; Caetano oferece uma rota em troca de ajuda', confere: ancestraisDe(N, oferta).includes(inutil) && memoria.explicacao?.escolhida === 'aceitar a troca' && memoria.explicacao.alternativas.length === 3 && N.eventoPorId(recusa)?.tipo === 'recusar' && ['aguardando', 'exigivel'].includes(doDiario.dividaSalvamento?.situacao),
      evidencia: `perda → escolha nova: ${memoria.explicacao?.escolhida}; Caetano recusou dar de graça apesar da dívida (dívida do salvamento: ${doDiario.dividaSalvamento?.situacao}, não paga pela oferta)` },
    { cap: 12, momento: 'Lara testa a rota', confere: semEvidencia.includes('rota-leva-ao-ivo') && !comEvidencia.includes('rota-leva-ao-ivo') && memoria.buscaAberta, evidencia: `antes da pista a pergunta seguia aberta; paga com a pista (${paga?.tipo ?? 'revelada'}); a busca de Ivo continua` },
    { cap: 900, momento: 'Uma carta recupera a contradição no relato de Lara', confere: doDiario.carta.cap === 900 && doDiario.mentira.versaoContada === 'ouviu_de_um_pescador' && doDiario.cadeiaCausal.includes(mentira),
      evidencia: `depois de reabrir: mentira no cap. ${doDiario.mentira.cap}, testemunhas ${doDiario.mentira.testemunhas.join(', ') || '—'}, versão "${doDiario.mentira.versaoContada}", transmissão ${doDiario.transmissao.join(' · ')}` },
  ];
  return { momentos, memoria, doDiario, ids, entidades: { L: ent(N, 'L'), D: ent(N, 'D'), C: ent(N, 'C'), P: ent(N, 'P') } };
}
function ancestraisDe(N, id) { const vistos = new Set(); const fila = [id]; while (fila.length) { const e = N.eventoPorId(fila.pop()); for (const c of e?.causas || []) { const k = typeof c === 'string' ? c : c.id; if (!vistos.has(k)) { vistos.add(k); fila.push(k); } } } return [...vistos]; }
function eventoTestemunhado(N, id, quem) { return (N.eventoPorId(id)?.testemunhas || []).includes(quem) ? 'sim' : 'não'; }

if (import.meta.url === `file://${process.argv[1]}`) {
  const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
  const i = process.argv.indexOf('--banco'); const banco = i > 0 ? process.argv[i + 1] : join(mkdtempSync(join(tmpdir(), 'caso-lara-')), 'lara.sqlite');
  const r = await executarCasoLara({ banco });
  if (process.argv.includes('--json')) console.log(JSON.stringify(r)); else for (const m of r.momentos) console.log(`${m.confere ? 'OK ' : 'FALHOU'} cap. ${m.cap} · ${m.momento}\n    ${m.evidencia}`);
  process.exitCode = r.momentos.every((m) => m.confere) ? 0 : 1;
}
