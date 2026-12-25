// Programa MN · fase N (explicação causal e história individual)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-N', () => {
  it('MN-N01 Admitir múltiplas causas e ausência de prova sem fabricar raiz única', async () => {
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-n01-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, causas = []) => ({ id, tipo: 'x', instante: { cap: 1 }, participantes: [], efeitos: [], causas });
    // traição com duas origens independentes: a humilhação (motivo) e a oportunidade (gatilho), e um meio
    await D.anexar('o', 'principal', [ev('humilhacao'), ev('ressentimento', [{ id: 'humilhacao', tipo: 'efeito' }]), ev('oportunidade'), ev('veneno'),
      ev('traicao', [{ id: 'ressentimento', tipo: 'motivo' }, { id: 'oportunidade', tipo: 'gatilho' }, { id: 'veneno', tipo: 'meio' }]), ev('boato_solto')]);
    const o = await D.origens('o', 'principal', 'traicao');
    expect(o.multiplas).toBe(true); expect(o.raizes.map((r) => r.id).sort()).toEqual(['humilhacao', 'oportunidade', 'veneno']);
    expect(o.caminhos).toEqual(expect.arrayContaining([['traicao ←motivo', 'ressentimento ←efeito', 'humilhacao'], ['traicao ←gatilho', 'oportunidade'], ['traicao ←meio', 'veneno']]));
    expect(await D.causasDe('o', 'principal', 'traicao')).toEqual(expect.arrayContaining([{ id: 'ressentimento', tipo: 'motivo' }, { id: 'oportunidade', tipo: 'gatilho' }]));
    // ausência de prova: evento sem causa registrada é raiz declarada como tal, não ganha causa inventada
    const s = await D.origens('o', 'principal', 'boato_solto'); expect(s).toMatchObject({ raizes: [{ id: 'boato_solto', semCausaRegistrada: true }], multiplas: false });
    // tipos válidos; tipo desconhecido é recusado e nada é gravado
    expect(M.TIPOS_VINCULO).toEqual(expect.arrayContaining(['origem', 'gatilho', 'motivo', 'intencao', 'meio', 'obstaculo', 'resultado', 'efeito', 'habilitadora', 'inibidora', 'conjunta']));
    await expect(D.anexar('o', 'principal', [ev('z', [{ id: 'traicao', tipo: 'culpa_do_destino' }])])).rejects.toMatchObject({ codigo: 'VINCULO' });
    expect(await D.porId('o', 'principal', 'z')).toBeNull();
    // inibidora também é causa tipada (um obstáculo que atrasou o efeito)
    await D.anexar('o', 'principal', [ev('tempestade'), ev('fuga', [{ id: 'traicao', tipo: 'conjunta' }, { id: 'tempestade', tipo: 'inibidora' }])]);
    expect((await D.origens('o', 'principal', 'fuga')).raizes.map((r) => r.id).sort()).toEqual(['humilhacao', 'oportunidade', 'tempestade', 'veneno']); await A.fechar();
  });
});

describe('MN-N02', () => {
  it('MN-N02 Explicação retrospectiva usa valores da época, sem conhecimento adquirido depois', () => {
    const N = M.criarNucleo({ personagens: { B: { nome: 'Beto' }, C: { nome: 'Caio' } }, epistemicaEstrita: true });
    N.emitir('mover', { agente: 'C', local: 'sala' }); N.emitir('mover', { agente: 'B', local: 'porto' }); N.definirInstante({ cap: 5, cena: 0 });
    const roubo = N.emitir('pegar', { agente: 'C', objeto: { lugar: 'sala', nome: 'mapa' }, fato: 'caio_roubou_mapa' });
    const alts = [{ acao: 'aliar-se a Caio', base: 2, vetam: ['caio_roubou_mapa'] }, { acao: 'seguir sozinho', base: 1 }, { acao: 'denunciar Caio', base: 0, favorecem: { caio_roubou_mapa: 5 } }];
    N.definirInstante({ cap: 9, cena: 0 }); const d = M.registrarDecisao(N, 'B', alts, { valores: { lealdade: 45, ambicao: 90 } });
    expect(d.escolhida).toBe('aliar-se a Caio'); expect(d.alternativas.map((a) => [a.acao, a.utilidade])).toEqual([['aliar-se a Caio', 2], ['seguir sozinho', 1], ['denunciar Caio', 0]]);
    expect(d.naoSabia).toContain('caio_roubou_mapa');
    // depois Beto descobre (capítulo 12); a explicação no capítulo 20 continua dizendo o que ele sabia no 9
    N.definirInstante({ cap: 12, cena: 0 }); N.emitir('contar', { agente: 'C', paciente: 'B', fato: 'caio_roubou_mapa' }); N.definirInstante({ cap: 20, cena: 0 });
    const x = M.explicarDecisao(N, d.id); expect(x.escolhida).toBe('aliar-se a Caio'); expect(x.naoSabia).toContain('caio_roubou_mapa'); expect(x.pesaram).toEqual([]); expect(x.valores).toEqual({ lealdade: 45, ambicao: 90 }); expect(x.capitulo).toBe(9);
    // a mesma decisão tomada agora (sabendo) seria outra, e a nova registra a evidência do conhecimento
    const d2 = M.registrarDecisao(N, 'B', alts, { valores: { lealdade: 45, ambicao: 90 } }); expect(d2.escolhida).toBe('denunciar Caio');
    expect(d2.alternativas.find((a) => a.acao === 'aliar-se a Caio').vetada.fato).toBe('caio_roubou_mapa'); expect(M.explicarDecisao(N, d2.id).causas.length).toBeGreaterThan(0); expect(roubo).toMatch(/^ev_/);
    expect(M.explicarDecisao(N, roubo)).toBeNull(); // só eventos de decisão têm explicação de escolha
  });
});

describe('MN-N03', () => {
  it('MN-N03 Consultar por evento ou pessoa com paginação e proteção contra ciclo, retornar caminhos até a fonte', async () => {
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-n03-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, causas = [], quem = []) => ({ id, tipo: 'x', instante: { cap: 1 }, participantes: quem.map((q) => ({ id: q })), efeitos: [], causas });
    // cadeia longa e1 ← e2 ← ... ← e120, mais um ramo lateral e um ciclo gravado no mesmo lote (c1 ↔ c2)
    const lote = [ev('e1', [], ['ana'])]; for (let i = 2; i <= 120; i++) lote.push(ev('e' + i, [{ id: 'e' + (i - 1), tipo: 'efeito' }], i === 60 ? ['ana'] : [])); lote.push(ev('lateral', [{ id: 'e5', tipo: 'gatilho' }]));
    lote.push(ev('c1', [{ id: 'c2', tipo: 'causa' }]), ev('c2', [{ id: 'c1', tipo: 'causa' }])); await D.anexar('o', 'principal', lote);
    // ancestrais com caminho até a fonte e paginação
    const p1 = await D.consultaCausal('o', 'principal', { evento: 'e120', porPagina: 50 }); expect(p1.total).toBe(119); expect(p1.nos).toHaveLength(50); expect(p1.proximaPagina).toBe(2);
    const p3 = await D.consultaCausal('o', 'principal', { evento: 'e120', porPagina: 50, pagina: 3 }); expect(p3.nos).toHaveLength(19); expect(p3.proximaPagina).toBeNull();
    const fonte = p3.nos.at(-1); expect(fonte).toMatchObject({ id: 'e1', distancia: 119 }); expect(fonte.caminho[0]).toBe('e120'); expect(fonte.caminho.at(-1)).toBe('e1'); expect(fonte.caminho).toHaveLength(120);
    // descendentes / dependentes de e5: a cadeia toda depois dele e o lateral
    const dep = await D.consultaCausal('o', 'principal', { evento: 'e5', direcao: 'dependentes', porPagina: 500 }); expect(dep.total).toBe(116); expect(dep.nos.find((n) => n.id === 'lateral')).toMatchObject({ distancia: 1, vinculo: 'gatilho' });
    // por pessoa: parte dos eventos em que Ana aparece
    const pa = await D.consultaCausal('o', 'principal', { pessoa: 'ana', direcao: 'descendentes', porPagina: 500 }); expect(pa.origem).toEqual(['e1', 'e60']); expect(pa.total).toBe(119); // e2..e120 e lateral, sem contar e60 (origem)
    // ciclo: termina e informa
    const cy = await D.consultaCausal('o', 'principal', { evento: 'c1' }); expect(cy.total).toBe(1); expect(cy.ciclos).toEqual([['c1', 'c2', 'c1']]);
    // profundidade limitada informa truncamento
    const t = await D.consultaCausal('o', 'principal', { evento: 'e120', maxProfundidade: 10 }); expect(t.total).toBe(10); expect(t.truncadoEmProfundidade).toBe(true);
    // ramo: eventos de outro ramo após a divergência não aparecem
    await D.criarRamo('o', 'alt', { pai: 'principal', divergencia: lote.length }); await D.anexar('o', 'principal', [ev('depois', [{ id: 'e120', tipo: 'efeito' }])]);
    expect((await D.consultaCausal('o', 'alt', { evento: 'e120', direcao: 'descendentes' })).total).toBe(0); expect((await D.consultaCausal('o', 'principal', { evento: 'e120', direcao: 'descendentes' })).total).toBe(1); await A.fechar();
  });
});

describe('MN-N05', () => {
  it('MN-N05 Promessa do capítulo 3 continua exigível no 100000 e seu pagamento não dispara duas vezes', async () => {
    const arq = join(mkdtempSync(join(tmpdir(), 'mn-n05-')), 'o.sqlite'); let A = await M.armazenamentoSqlite(arq); let D = A.diario; await D.criarObra('o');
    const e = (id, tipo, cap, quem) => ({ id, tipo, instante: { cap }, participantes: quem.map((q) => ({ id: q })), efeitos: [], causas: [] });
    // capítulo 3: Caetano promete a Lara devolver o barco quando ela voltar ao porto (disparador por condição)
    await M.abrirObrigacao(D, 'o', 'principal', { id: 'prom-barco', devedor: 'caetano', credor: 'lara', objeto: 'o barco', cap: 3, disparador: { tipoEvento: 'chegar_ao_porto', participantes: ['lara'] }, prioridade: 2 });
    await M.abrirObrigacao(D, 'o', 'principal', { id: 'prom-moeda', devedor: 'caetano', credor: 'nadia', objeto: 'três moedas', cap: 4, janela: { de: 4, ate: 50 }, adiamentosMax: 1 });
    // muito depois: milhares de capítulos de outras coisas (amostra esparsa), e o banco é fechado e reaberto
    const lote = []; for (let c = 5; c <= 100000; c += 997) lote.push(e(`ev-${c}`, 'viver', c, ['caetano'])); await D.anexar('o', 'principal', lote); await A.fechar();
    A = await M.armazenamentoSqlite(arq); D = A.diario;
    let s = await M.situacaoDasObrigacoes(D, 'o', 'principal', { cap: 100000, devedor: 'caetano' }); const barco = () => s.find((x) => x.id === 'prom-barco');
    expect(barco()).toMatchObject({ situacao: 'aguardando', aberta: 3, credor: 'lara' }); expect(s.find((x) => x.id === 'prom-moeda').situacao).toBe('vencida'); // a outra tinha janela até o 50
    expect(await M.pagarObrigacao(D, 'o', 'principal', 'prom-barco', { cap: 100000 })).toEqual({ estado: 'nao_exigivel', situacao: 'aguardando' });
    // capítulo 100000: Lara chega ao porto → a promessa do capítulo 3 fica exigível
    await D.anexar('o', 'principal', [e('ev-chegada', 'chegar_ao_porto', 100000, ['lara'])]); s = await M.situacaoDasObrigacoes(D, 'o', 'principal', { cap: 100000, devedor: 'caetano' });
    expect(barco()).toMatchObject({ situacao: 'exigivel', disparador: { evento: 'ev-chegada' } });
    // paga uma vez; a segunda não grava nada nem dispara de novo
    expect(await M.pagarObrigacao(D, 'o', 'principal', 'prom-barco', { cap: 100000, evidencia: 'devolveu as chaves' })).toEqual({ estado: 'paga', evento: 'cumprir:prom-barco' });
    const antes = (await D.eventos('o', 'principal')).length; expect(await M.pagarObrigacao(D, 'o', 'principal', 'prom-barco', { cap: 100001 })).toEqual({ estado: 'ja_paga', por: 'cumprir:prom-barco' });
    expect((await D.eventos('o', 'principal')).length).toBe(antes); s = await M.situacaoDasObrigacoes(D, 'o', 'principal', { cap: 100001, devedor: 'caetano' }); expect(barco().situacao).toBe('paga');
    // obrigações abertas da recuperação de cena (MN-E03) já não trazem a paga
    expect((await M.obrigacoesAbertas(D, 'o', 'principal', ['caetano'])).map((x) => x.id)).toEqual(['prom-moeda']);
    // adiamento respeita a política
    const A2 = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-n05b-')), 'o.sqlite')); await A2.diario.criarObra('o');
    await M.abrirObrigacao(A2.diario, 'o', 'principal', { id: 'p', devedor: 'c', credor: 'n', objeto: 'x', cap: 1, janela: { de: 1, ate: 10 }, adiamentosMax: 1 });
    expect((await M.adiarObrigacao(A2.diario, 'o', 'principal', 'p', { cap: 9, motivo: 'tempestade' })).estado).toBe('adiado'); expect((await M.adiarObrigacao(A2.diario, 'o', 'principal', 'p', { cap: 15, motivo: 'de novo' })).estado).toBe('recusado');
    expect((await M.situacaoDasObrigacoes(A2.diario, 'o', 'principal', { cap: 15 }))[0].situacao).toBe('exigivel'); expect((await M.situacaoDasObrigacoes(A2.diario, 'o', 'principal', { cap: 21 }))[0].situacao).toBe('vencida');
    await A.fechar(); await A2.fechar();
  });
});

describe('MN-N04', () => {
  it('MN-N04 Pergunta no passado distingue verdade, crença falsa, relato e desconhecimento', () => {
    const N = M.criarNucleo({ personagens: { O: { nome: 'Orestes' }, L: { nome: 'Lara' }, C: { nome: 'Caetano' }, N: { nome: 'Nádia' }, B: { nome: 'Beto' }, X: { nome: 'Xavier' } }, epistemicaEstrita: true });
    for (const p of ['O', 'B']) N.emitir('mover', { agente: p, local: 'cais' });
    N.definirInstante({ cap: 1, cena: 0 }); const furo = N.emitir('pegar', { agente: 'O', objeto: { lugar: 'cais', nome: 'broca' }, fato: 'orestes_furou_o_barco' }); // Beto viu
    N.definirInstante({ cap: 2, cena: 0 }); N.emitir('contar', { agente: 'B', paciente: 'C', fato: 'orestes_furou_o_barco' });
    N.definirInstante({ cap: 3, cena: 0 }); N.emitir('mentir', { agente: 'O', paciente: 'L', fato: 'orestes_furou_o_barco', falso: 'o_barco_bateu_na_pedra' });
    N.definirInstante({ cap: 4, cena: 0 }); N.emitir('relatar', { agente: 'C', paciente: 'N', fato: 'orestes_furou_o_barco' });
    N.definirInstante({ cap: 5, cena: 0 }); N.emitir('negar', { agente: 'O', paciente: 'X', fato: 'orestes_furou_o_barco' });
    // no capítulo 4 (passado), cada um com o seu estatuto
    const h4 = M.historiaDoFato(N, 'orestes_furou_o_barco', { ate: { cap: 4, cena: 9 }, pessoas: ['O', 'L', 'C', 'N', 'B', 'X'] }); const e = (p) => h4.porPessoa[p].estatuto;
    expect([e('O'), e('B'), e('C'), e('L'), e('N'), e('X')]).toEqual(['sabia', 'testemunhou', 'sabia', 'acreditava_falso', 'ouviu_relato', 'desconhecia']);
    expect(h4.porPessoa.B.evento).toBe(furo); expect(h4.porPessoa.C.fonte).toBe('B'); expect(h4.porPessoa.L).toMatchObject({ crê: 'o_barco_bateu_na_pedra', fonte: 'O' });
    expect(h4.contou).toEqual([expect.objectContaining({ quem: 'B', para: 'C' })]); expect(h4.ocultou).toEqual([expect.objectContaining({ quem: 'O', como: 'mentiu', para: 'L' })]);
    // no capítulo 2, Lara ainda não tinha ouvido a mentira e Nádia não tinha ouvido o relato
    const h2 = M.historiaDoFato(N, 'orestes_furou_o_barco', { ate: { cap: 2, cena: 9 }, pessoas: ['L', 'N'] }); expect(h2.porPessoa.L.estatuto).toBe('desconhecia'); expect(h2.porPessoa.N.estatuto).toBe('desconhecia');
    // depois: a negação a Xavier entra como ocultação, sem virar saber; o relato de Nádia continua crença, não saber
    const h5 = M.historiaDoFato(N, 'orestes_furou_o_barco', { ate: { cap: 5, cena: 9 } }); expect(h5.porPessoa.X.estatuto).toBe('ouviu_negacao'); expect(h5.ocultou.map((x) => x.como)).toEqual(['mentiu', 'negou']);
    expect(N.sabe('N', 'orestes_furou_o_barco')).toBe(false); expect(N.sabe('L', 'orestes_furou_o_barco')).toBe(false); expect(N.sabe('C', 'orestes_furou_o_barco')).toBe(true);
  });
});
