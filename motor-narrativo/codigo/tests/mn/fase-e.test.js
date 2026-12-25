// Programa MN · fase E (memória individual e informação)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-E', () => {
  it('MN-E01 Espectador ausente não sabe segredo sem cadeia de transmissão', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' }, C: { nome: 'Caio' }, D: { nome: 'Dora' } }, epistemicaEstrita: true });
    N.emitir('mover', { agente: 'A', local: 'casa' }); N.emitir('mover', { agente: 'B', local: 'casa' }); N.emitir('mover', { agente: 'C', local: 'porto' }); N.emitir('mover', { agente: 'D', local: 'porto' });
    N.definirInstante({ cap: 3, cena: 1 });
    // Ana esconde a chave à vista de Beto: Beto testemunha e sabe, com canal, fonte, confiança e capítulo; Caio, no porto, não
    const ev = N.emitir('pegar', { agente: 'A', objeto: { lugar: 'casa', nome: 'chave' }, fato: 'ana_escondeu_chave' });
    expect(N.eventoPorId(ev).testemunhas).toEqual([N.pers('B')]);
    expect(N.saberDe('B', 'ana_escondeu_chave')).toMatchObject({ metodo: 'testemunhou', evidencia: ev, data: 3 }); expect(N.saberDe('B', 'ana_escondeu_chave').confianca).toBeGreaterThan(0);
    expect(N.sabe('C', 'ana_escondeu_chave')).toBe(false);
    // quem não sabe não pode contar: Caio tenta contar a Dora e é recusado com o motivo; Dora continua sem saber
    expect(N.emitir('contar', { agente: 'C', paciente: 'D', fato: 'ana_escondeu_chave' })).toBeNull(); expect(N.violacoes.at(-1)).toMatchObject({ tipo: 'contar', falhas: ['sabe_fato'], recusado: true }); expect(N.sabe('D', 'ana_escondeu_chave')).toBe(false);
    // cadeia de transmissão: Beto conta a Caio; Caio sabe, com fonte Beto e canal "ouviu de alguém"; depois Caio conta a Dora
    N.definirInstante({ cap: 4, cena: 0 }); const c1 = N.emitir('contar', { agente: 'B', paciente: 'C', fato: 'ana_escondeu_chave' });
    expect(N.saberDe('C', 'ana_escondeu_chave')).toMatchObject({ fonte: N.pers('B'), metodo: 'ouviu de alguém', evidencia: c1, data: 4 });
    const c2 = N.emitir('contar', { agente: 'C', paciente: 'D', fato: 'ana_escondeu_chave' }); expect(N.saberDe('D', 'ana_escondeu_chave')).toMatchObject({ fonte: N.pers('C'), evidencia: c2 });
    // a cadeia é consultável pelas evidências: Dora ← Caio (c2) ← Beto (c1) ← testemunho do evento
    const cadeia = []; let quem = 'D'; for (let i = 0; i < 5 && quem; i++) { const p = N.saberDe(quem, 'ana_escondeu_chave'); cadeia.push(p.metodo); const f = p.fonte; quem = f && f !== 'testemunho' ? Object.entries({ A: N.pers('A'), B: N.pers('B'), C: N.pers('C') }).find(([, id]) => id === f)?.[0] : null; }
    expect(cadeia).toEqual(['ouviu de alguém', 'ouviu de alguém', 'testemunhou']);
    // evento oculto: ninguém testemunha
    N.emitir('mover', { agente: 'C', local: 'casa' }); const oc = N.emitir('saber', { agente: 'A', fato: 'segredo_privado' }); expect(N.eventoPorId(oc).testemunhas).toEqual([]); expect(N.sabe('C', 'segredo_privado')).toBe(false);
    // sem a opção, o núcleo antigo segue igual (as histórias do piloto não mudam); com ela, a obra roda nos dois caminhos
    const velho = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' } } }); expect(velho.emitir('contar', { agente: 'A', paciente: 'B', fato: 'x' })).toMatch(/^ev_/);
    for (const op of [{ semente: 'mn-e01', capitulos: 3, palavras: 800 }, { semente: 'mn-e01', capitulos: 3, palavras: 600, pacote: pacoteMaresDeVidro(M) }]) expect(M.escreverObra({ ...op, epistemicaEstrita: true }).capitulos).toHaveLength(3);
  }, 240000);
});

describe('MN-E03', () => {
  it('MN-E03 Dívida de 900 capítulos reaparece mesmo sem termos em comum', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-e03-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, cap, tipo, part, extra = {}) => ({ id, tipo, instante: { cap }, participantes: part.map((p) => ({ id: p, papel: 'x' })), causas: [], efeitos: [], ...extra });
    // capítulo 3: Caetano promete a Lara uma rota em troca do salvamento; depois, 900 capítulos de outras coisas
    const evs = [ev('ev_prom', 3, 'prometer', ['ent_caetano', 'ent_lara'], { papeis: { devedor: 'ent_caetano', credor: 'ent_lara', objeto: 'rota para o irmão' }, texto: 'Caetano deve uma rota' }),
      ev('ev_prom2', 5, 'prometer', ['ent_nadia', 'ent_orestes'], { texto: 'dívida do barco' }), ev('ev_paga', 7, 'cumprir', ['ent_nadia'], { causas: ['ev_prom2'], texto: 'dívida paga' })];
    for (let c = 8; c <= 900; c++) evs.push(ev('ev_' + c, c, 'conversar', ['ent_lara', c % 2 ? 'ent_nadia' : 'ent_orestes'], { texto: `tempestade no cais de vidro e o farol apagado ${c}` }));
    await D.anexar('o', 'principal', evs);
    // cena no capítulo 900 com Lara e Caetano; o contexto fala de tempestade e farol (nada sobre dívida ou rota)
    const candidatos = (await D.porTermo('o', 'principal', 'ent:ent_lara')).filter((e) => e.tipo !== 'prometer');
    const r = await M.recuperarParaCena(D, { obra: 'o', participantes: ['ent_lara', 'ent_caetano'], contexto: 'a tempestade bate no farol apagado', candidatos, limite: 5 });
    expect(r.obrigatorias.map((e) => e.id)).toEqual(['ev_prom']); // a promessa de 897 capítulos atrás volta, sem termo em comum
    expect(r.opcionais).toHaveLength(4); expect(r.opcionais.every((e) => /tempestade/.test(e.texto))).toBe(true); expect(r.cortadas).toBeGreaterThan(800); // o ranking cortou muito, mas não a obrigação
    // dívida paga não volta como obrigação; quem não está na cena não traz as dívidas dele
    const r2 = await M.recuperarParaCena(D, { obra: 'o', participantes: ['ent_nadia', 'ent_orestes'], contexto: 'barco', candidatos: [], limite: 3 }); expect(r2.obrigatorias).toEqual([]);
    // limite menor que as obrigações: todas entram mesmo assim, e nenhuma opcional
    const r3 = await M.recuperarParaCena(D, { obra: 'o', participantes: ['ent_lara', 'ent_caetano'], contexto: 'tempestade', candidatos, limite: 0 });
    expect(r3.obrigatorias.map((e) => e.id)).toEqual(['ev_prom']); expect(r3.opcionais).toEqual([]);
    // depois de reabrir o banco (processo novo), a mesma resposta
    await A.fechar(); const B = await M.armazenamentoSqlite(A.caminho); expect((await M.obrigacoesAbertas(B.diario, 'o', 'principal', ['ent_caetano'])).map((e) => e.id)).toEqual(['ev_prom']); await B.fechar();
  }, 120000);
});

describe('MN-E02', () => {
  it('MN-E02 Focalização limitada não revela informação exclusiva do autor', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, Na: { nome: 'Nádia' }, Ca: { nome: 'Caetano' } } });
    N.emitir('saber', { agente: 'L', fato: 'lara_vem_de_outra_vida' }); // só Lara sabe a própria origem
    N.emitir('mentir', { agente: 'L', paciente: 'Na', fato: 'lara_vem_de_outra_vida', falso: 'lara_sonhou_o_naufragio' }); // Nádia crê numa mentira
    const P = M.criarPerspectivas(N, { exclusivosDoAutor: ['caetano_trai_no_cap_40'] }); // reviravolta planejada, ainda não aconteceu
    const fatos = ['lara_vem_de_outra_vida', 'lara_sonhou_o_naufragio', 'caetano_trai_no_cap_40'];
    // mundo e autor: o autor vê também o que só ele planejou; o mundo não
    expect(P.acesso('mundo', 'caetano_trai_no_cap_40').acessa).toBe(false); expect(P.acesso('autor', 'caetano_trai_no_cap_40')).toEqual({ acessa: true, como: 'exclusivo do autor' });
    // personagem: Lara sabe; Nádia crê no falso (registro de mentira), e não sabe a verdade
    expect(P.acesso('personagem', 'lara_vem_de_outra_vida', { quem: 'L' }).como).toBe('sabe'); expect(P.acesso('personagem', 'lara_vem_de_outra_vida', { quem: 'Na' }).acessa).toBe(false);
    expect(P.acesso('personagem', 'lara_sonhou_o_naufragio', { quem: 'Na' })).toMatchObject({ acessa: true, como: 'crê', tipo: 'mentira' });
    // narrador focalizado em Nádia: pode contar o que ela crê, não a verdade de Lara nem o plano do autor
    const n1 = P.filtrarParaNarracao(fatos, { foco: 'Na' }); expect(n1.ok.map((x) => x.fato)).toEqual(['lara_sonhou_o_naufragio']); expect(n1.fora.find((x) => x.fato === 'caetano_trai_no_cap_40').motivo).toBe('exclusivo do autor');
    // focalizado em Lara: a origem entra; o plano do autor continua fora
    expect(P.filtrarParaNarracao(fatos, { foco: 'L' }).ok.map((x) => x.fato)).toEqual(['lara_vem_de_outra_vida']);
    // onisciente: a verdade do mundo entra, mas nunca o exclusivo do autor
    const on = P.filtrarParaNarracao(fatos, { focalizacao: 'onisciente' }); expect(on.ok.map((x) => x.fato)).toEqual(['lara_vem_de_outra_vida']); expect(on.fora.map((x) => x.fato)).toContain('caetano_trai_no_cap_40');
    // leitor: sabe só o que foi revelado, independente dos personagens; quando o plano acontece, deixa de ser exclusivo
    expect(P.acesso('leitor', 'lara_vem_de_outra_vida').acessa).toBe(false); P.revelarAoLeitor('lara_vem_de_outra_vida'); expect(P.acesso('leitor', 'lara_vem_de_outra_vida').acessa).toBe(true);
    expect(P.acesso('personagem', 'lara_vem_de_outra_vida', { quem: 'Na' }).acessa).toBe(false); // o leitor saber não faz Nádia saber
    N.emitir('saber', { agente: 'Ca', fato: 'caetano_trai_no_cap_40' }); P.liberarDoAutor('caetano_trai_no_cap_40'); expect(P.filtrarParaNarracao(['caetano_trai_no_cap_40'], { foco: 'Ca' }).ok).toHaveLength(1);
    expect(M.VISOES).toEqual(['mundo', 'autor', 'personagem', 'narrador', 'leitor']);
  });
});

describe('MN-E04', () => {
  it('MN-E04 Consultas com sinônimos recuperam fonte e nunca cruzam ramos ou donos indevidos', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-e04-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, cap, part, texto, extra = {}) => ({ id, tipo: 'acao', instante: { cap }, participantes: part.map(([p, papel]) => ({ id: p, papel })), causas: [], efeitos: [], texto, ...extra });
    const base = [ev('e1', 1, [['lara', 'agente'], ['mapa', 'objeto']], 'Lara escondeu o mapa sob a tábua solta'), ev('e2', 2, [['orestes', 'agente']], 'Orestes subornou o guarda do porto', { testemunhas: ['nadia'] }),
      ev('e3', 3, [['nadia', 'agente'], ['lara', 'paciente']], 'Nádia interrogou Lara sobre o naufrágio', { causas: ['e2'] })];
    await D.anexar('o', 'principal', base); for (const e of base) await M.indexarTextoDeEvento(D, 'o', 'principal', e);
    await D.criarRamo('o', 'alt', { divergencia: 1 }); const alt = [ev('e2', 2, [['orestes', 'agente']], 'Orestes queimou o mapa no farol')]; await D.anexar('o', 'alt', alt); await M.indexarTextoDeEvento(D, 'o', 'alt', alt[0]);
    // sinônimo: "ocultou" não está no texto; com o sinônimo, acha "escondeu" e devolve a fonte (ramo, posição, ID)
    expect((await M.buscaHibrida(D, { obra: 'o', texto: 'ocultou' })).resultados).toEqual([]);
    const r = await M.buscaHibrida(D, { obra: 'o', texto: 'ocultou', sinonimos: { ocultou: ['escondeu'] } }); expect(r.resultados.map((x) => [x.id, x.fonte.ramo, x.fonte.pos, x.caminhos])).toEqual([['e1', 'principal', 1, ['texto']]]);
    // nunca cruza ramos: "queimou" só existe no ramo alt; e o e2 do alt não aparece no principal
    expect((await M.buscaHibrida(D, { obra: 'o', texto: 'queimou' })).resultados).toEqual([]); expect((await M.buscaHibrida(D, { obra: 'o', ramo: 'alt', texto: 'queimou' })).resultados.map((x) => x.id)).toEqual(['e2']);
    expect((await M.buscaHibrida(D, { obra: 'o', ramo: 'alt', texto: 'subornou' })).resultados).toEqual([]);
    // papel, entidade e causa, juntos, cada evento uma vez com os caminhos que o trouxeram
    const j = await M.buscaHibrida(D, { obra: 'o', entidade: 'lara', papel: ['agente', 'orestes'], causaDe: 'e2' });
    expect(j.resultados.map((x) => [x.id, x.caminhos.sort()])).toEqual([['e1', ['entidade']], ['e2', ['papel']], ['e3', ['causa', 'entidade']]]);
    // filtro de acesso: Lara (personagem) não sabe do suborno; Nádia, testemunha, sabe; o autor vê tudo
    const lara = await M.buscaHibrida(D, { obra: 'o', modo: 'personagem', dono: 'lara', texto: 'guarda porto' }); expect(lara.resultados).toEqual([]); expect(lara.ocultos).toBe(1);
    expect((await M.buscaHibrida(D, { obra: 'o', modo: 'personagem', dono: 'nadia', texto: 'guarda porto' })).resultados.map((x) => x.id)).toEqual(['e2']);
    expect((await M.buscaHibrida(D, { obra: 'o', modo: 'autor', texto: 'guarda porto' })).resultados.map((x) => x.id)).toEqual(['e2']);
    await expect(M.buscaHibrida(D, { obra: 'o', modo: 'personagem', texto: 'mapa' })).rejects.toThrow(/precisa de dono/); await A.fechar();
  }, 120000);
});

describe('MN-E05', () => {
  it('MN-E05 Esquecer pista não apaga evento e resumo conserva polaridade e fonte', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-e05-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, cap, sujeito, predicado, objeto, polaridade = true) => ({ id, tipo: predicado, instante: { cap }, participantes: [{ id: sujeito, papel: 'agente' }], causas: [], efeitos: [], proposicoes: [{ sujeito, predicado, objeto, polaridade }] });
    const evs = [ev('e1', 1, 'caetano', 'pagar', 'divida'), ev('e2', 2, 'caetano', 'pagar', 'divida', false), ev('e3', 3, 'caetano', 'pagar', 'divida', false), ev('e4', 4, 'lara', 'achar', 'pista_do_mapa')];
    await D.anexar('o', 'principal', evs);
    // resumo: a negação continua negação (duas vezes "não pagou"), a afirmação continua separada, cada uma com as fontes
    const R = M.consolidarReversivel(evs, { titulo: 'capítulos 1–4' });
    const nao = R.proposicoes.find((p) => p.predicado === 'pagar' && !p.polaridade); const sim = R.proposicoes.find((p) => p.predicado === 'pagar' && p.polaridade);
    expect(nao).toMatchObject({ sujeito: 'caetano', objeto: 'divida', polaridade: false, fontes: ['e2', 'e3'], vezes: 2 }); expect(sim.fontes).toEqual(['e1']);
    expect(R.proposicoes.every((p) => p.fontes.length > 0)).toBe(true); expect(R).toMatchObject({ deCap: 1, ateCap: 4 });
    // reversível: expandir devolve exatamente os eventos de origem, pelo diário
    expect((await M.expandirResumo(R, D, 'o')).map((e) => e.id)).toEqual(['e1', 'e2', 'e3', 'e4']);
    // esquecer não é perder: Lara esquece a pista, o evento continua no diário e no resumo; o mapa na cena reativa
    const L = M.criarLembrancas('lara'); L.lembrar(evs[3], ['mapa']); expect(L.esquecer('e4')).toBe(true); expect(L.lembra('e4')).toBe(false);
    expect((await D.porId('o', 'principal', 'e4')).id).toBe('e4'); expect(R.fontes).toContain('e4');
    expect(L.reativar('farol')).toEqual([]); expect(L.reativar('mapa')).toEqual(['e4']); expect(L.lembra('e4')).toBe(true);
    // perda de verdade é detectada: resumo que cita fonte ausente do diário falha alto, em vez de inventar
    await expect(M.expandirResumo({ ...R, fontes: [...R.fontes, 'e_sumiu'] }, D, 'o')).rejects.toMatchObject({ codigo: 'FONTE_PERDIDA' }); await A.fechar();
  }, 120000);
});

describe('MN-E06', () => {
  it('MN-E06 Trocar somente testemunha altera decisão posterior com justificativa rastreável', () => {
    // dois mundos idênticos; só muda se Beto estava na sala quando Caio roubou o mapa
    const mundo = (betoPresente) => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' }, C: { nome: 'Caio' } }, epistemicaEstrita: true });
      N.emitir('mover', { agente: 'C', local: 'sala' }); N.emitir('mover', { agente: 'B', local: betoPresente ? 'sala' : 'porto' }); N.definirInstante({ cap: 5, cena: 2 });
      const roubo = N.emitir('pegar', { agente: 'C', objeto: { lugar: 'sala', nome: 'mapa' }, fato: 'caio_roubou_mapa' }); N.definirInstante({ cap: 9, cena: 0 }); return { N, roubo }; };
    const alternativas = [{ acao: 'aliar-se a Caio', base: 2, vetam: ['caio_roubou_mapa'] }, { acao: 'seguir sozinho', base: 1 }, { acao: 'denunciar Caio', base: 0, favorecem: { caio_roubou_mapa: 5 } }];
    const comT = mundo(true); const semT = mundo(false);
    const d1 = M.decidirComAcesso(comT.N, 'B', alternativas); const d2 = M.decidirComAcesso(semT.N, 'B', alternativas);
    expect(d1.acao).toBe('denunciar Caio'); expect(d2.acao).toBe('aliar-se a Caio'); // só a testemunha mudou
    // justificativa rastreável: o fato que pesou, o canal e o evento de origem (o roubo, capítulo 5)
    expect(d1.justificativa.pesaram).toEqual([expect.objectContaining({ fato: 'caio_roubou_mapa', como: 'sabe', metodo: 'testemunhou', evidencia: comT.roubo })]);
    expect(d1.justificativa.recusadas.find((r) => r.acao === 'aliar-se a Caio').vetada).toMatchObject({ fato: 'caio_roubou_mapa', evidencia: comT.roubo });
    expect(d2.justificativa.naoSabia).toContain('caio_roubou_mapa'); expect(d2.justificativa.pesaram).toEqual([]);
    // fala e lembrança seguem o mesmo acesso: quem não viu não afirma o roubo
    expect(M.falaAcessivel(comT.N, 'B', ['caio_roubou_mapa'])).toEqual(['caio_roubou_mapa']); expect(M.falaAcessivel(semT.N, 'B', ['caio_roubou_mapa'])).toEqual([]);
    // se depois alguém que viu conta, a decisão muda e a justificativa aponta a nova fonte (ouviu de alguém)
    semT.N.emitir('contar', { agente: 'C', paciente: 'B', fato: 'caio_roubou_mapa' }); const d3 = M.decidirComAcesso(semT.N, 'B', alternativas);
    expect(d3.acao).toBe('denunciar Caio'); expect(d3.justificativa.pesaram[0]).toMatchObject({ metodo: 'ouviu de alguém', fonte: semT.N.pers('C') });
  });
});

describe('MN-E07', () => {
  it('MN-E07 Transmigrado pode errar previsão após divergência e atualizar confiança', () => {
    const N = M.criarNucleo({ personagens: { J: { nome: 'João' }, R: { nome: 'Rui' }, A: { nome: 'Ana' } } });
    N.registrarAcao('resgatar', { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'salvo', valor: true }] });
    N.registrarAcao('casar', { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'vivo', sujeito: '$paciente' }], efe: [] });
    const marcos = [{ id: 'resgate', tipo: 'resgatar', participantes: ['A', 'R'], resultadoEsperado: { sujeito: 'R', atributo: 'salvo', valor: true }, janela: { cap: 2, ate: 3 } },
      { id: 'casamento', tipo: 'casar', participantes: ['R', 'A'], janela: { cap: 20, ate: 25 }, dependencias: ['resgate'] }, { id: 'torneio', tipo: 'lutar', participantes: ['J'], janela: { cap: 30, ate: 30 } }];
    const lemb = [{ obra: 'Mares', cap: 2, texto: 'Ana resgata Rui' }, { obra: 'Mares', cap: 22, texto: 'Rui e Ana casam' }];
    const K = M.criarConhecimentoDaObra(N, 'J', { lembrancas: lemb, marcos });
    expect(K.previsao('resgate')).toMatchObject({ confianca: 0.9, estado: 'ativa' }); expect(N.crencaDe('J', 'previsao:resgate')).toMatchObject({ tipo: 'previsao' }); expect(N.sabe('J', 'previsao:resgate')).toBe(false); // previsão é crença, não saber
    // divergência: Rui morre no capítulo 2 neste ramo; a previsão do resgate falha e a do casamento cai mais que a do torneio
    N.definirInstante({ cap: 2, cena: 0 }); N.emitir('morrer', { paciente: 'R' }); const m = K.conferir();
    expect(K.previsao('resgate')).toMatchObject({ estado: 'refutada', confianca: 0 }); expect(K.previsao('casamento').confianca).toBe(0.5); expect(K.previsao('torneio').confianca).toBe(0.75);
    expect(m.find((x) => x.marco === 'casamento').motivo).toMatch(/depende de resgate/); expect(m.find((x) => x.marco === 'torneio').motivo).toMatch(/divergiu em resgate/);
    // a lembrança da vida anterior não muda: ele ainda lembra que na obra Ana resgatava Rui
    expect(K.lembranca()).toEqual(lemb); expect(Object.isFrozen(K.lembranca()[0])).toBe(true);
    // conferir de novo não revisa duas vezes
    expect(K.conferir()).toEqual([]);
    // sem divergência, previsão confirmada reforça
    const N2 = M.criarNucleo({ personagens: { J: { nome: 'João' }, R: { nome: 'Rui' }, A: { nome: 'Ana' } } }); N2.registrarAcao('resgatar', { pre: [], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'salvo', valor: true }] });
    const K2 = M.criarConhecimentoDaObra(N2, 'J', { lembrancas: lemb, marcos: marcos.slice(0, 1) }); N2.definirInstante({ cap: 2, cena: 0 }); N2.emitir('resgatar', { agente: 'A', paciente: 'R' });
    expect(K2.conferir()[0]).toMatchObject({ marco: 'resgate', para: 'cumprida' });
  });
});
