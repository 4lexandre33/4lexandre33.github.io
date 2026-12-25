// Programa MN · fase I (edição, revisão e exportação)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-I', () => {
  it('MN-I01 Inclui fatos obrigatórios, estilo e âncoras sem spoilers desnecessários', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' }, C: { nome: 'Caetano' } }, epistemicaEstrita: true });
    for (const p of ['L', 'O']) N.emitir('mover', { agente: p, local: 'cais' });
    N.emitir('saber', { agente: 'O', fato: 'orestes_furou_o_barco' }); N.emitir('saber', { agente: 'L', fato: 'caetano_e_irmao_de_lara_reservado' });
    N.definirInstante({ cap: 3, cena: 1 }); const pega = N.emitir('pegar', { agente: 'L', objeto: { lugar: 'cais', nome: 'mapa' } }); const segredoO = N.emitir('saber', { agente: 'O', fato: 'o_prefeito_mandou' }); // oculto, de Orestes
    N.definirInstante({ cap: 9, cena: 0 }); N.emitir('pegar', { agente: 'O', objeto: { lugar: 'cais', nome: 'remo' } }); // capítulo futuro
    const pk = M.exportarPacoteEditorial(N, { versaoBase: 'cap-3@rev-2', cap: 3, cena: 1, focal: 'L', estilo: { registro: 'seco', pessoa: 3 }, ancoras: ['— Isso é meu.'], reservados: ['caetano_e_irmao_de_lara_reservado'] });
    expect(pk).toMatchObject({ versaoBase: 'cap-3@rev-2', cena: 'c3-s1', perspectiva: 'L', estilo: { registro: 'seco' }, ancoras: ['— Isso é meu.'] });
    expect(pk.idsOrigem).toEqual([pega]); expect(pk.fatosObrigatorios[0].leitura).toBe('Lara pegou mapa.'); // fato obrigatório com ID de origem
    const tudo = JSON.stringify(pk); expect(tudo).not.toMatch(/remo/); expect(tudo).not.toContain(segredoO); expect(tudo).not.toMatch(/prefeito/); expect(tudo).not.toMatch(/orestes_furou/); expect(tudo).not.toMatch(/irmao_de_lara/); // sem futuro, sem o que Lara não sabe, sem reservado
    // a resposta esperada é um edicao.json que passa no validador de MN-P01
    expect(M.validarEdicao({ formato: 1, versaoBase: pk.versaoBase, cena: pk.cena, idsOrigem: pk.idsOrigem, textoProposto: 'Lara pegou o mapa sem pressa.', mudancasFactuaisSugeridas: [] })).toEqual([]);
    // na perspectiva de Orestes, o que ele faz oculto na cena entra; o que Lara sabe de reservado continua fora
    const po = M.exportarPacoteEditorial(N, { versaoBase: 'r', cap: 3, cena: 1, focal: 'O', reservados: ['caetano_e_irmao_de_lara_reservado'] }); expect(po.idsOrigem).toEqual([pega, segredoO]); expect(po.oQueOFocalSabe).toContain('o_prefeito_mandou');
  });
});

describe('MN-I02', () => {
  it('MN-I02 Rejeitar base vencida, IDs desconhecidos e perda de cena obrigatória', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } }); for (const p of ['L', 'O']) N.emitir('mover', { agente: p, local: 'cais' });
    N.definirInstante({ cap: 3, cena: 1 }); const e1 = N.emitir('pegar', { agente: 'L', objeto: { lugar: 'cais', nome: 'mapa' } });
    N.definirInstante({ cap: 3, cena: 2 }); const e2 = N.emitir('pegar', { agente: 'O', objeto: { lugar: 'cais', nome: 'remo' } });
    const p1 = M.exportarPacoteEditorial(N, { versaoBase: 'r2', cap: 3, cena: 1, focal: 'L' }); const p2 = M.exportarPacoteEditorial(N, { versaoBase: 'r2', cap: 3, cena: 2, focal: 'O' });
    const ret = (cena, ids, extra = {}) => ({ formato: 1, versaoBase: 'r2', cena, idsOrigem: ids, textoProposto: 'Texto revisto.', mudancasFactuaisSugeridas: [], ...extra });
    const versaoAtual = { 'c3-s1': 'r2', 'c3-s2': 'r2' }; const op = { versaoAtual, obrigatorias: ['c3-s1', 'c3-s2'] };
    // tudo certo: aceito, e a sugestão factual vira proposta de ramo (não aplicada)
    const ok = M.receberRetornosEditados([p1, p2], [ret('c3-s1', [e1], { mudancasFactuaisSugeridas: [{ descricao: 'Orestes poderia ver Lara', eventos: [e1] }] }), ret('c3-s2', [e2])], op);
    expect(ok.ok).toBe(true); expect(ok.aceitos.map((a) => a.cena)).toEqual(['c3-s1', 'c3-s2']); expect(ok.propostasDeRamo).toEqual([{ cena: 'c3-s1', descricao: 'Orestes poderia ver Lara', eventos: [e1] }]);
    // base vencida: a cena 1 foi regenerada (r3) depois do envio
    const v = M.receberRetornosEditados([p1, p2], [ret('c3-s1', [e1]), ret('c3-s2', [e2])], { ...op, versaoAtual: { ...versaoAtual, 'c3-s1': 'r3' } }); expect(v.recusados).toEqual([{ cena: 'c3-s1', motivos: ['base vencida: retorno sobre r2, a cena está em r3'] }]); expect(v.aceitos.map((a) => a.cena)).toEqual(['c3-s2']);
    // IDs desconhecidos e cena desconhecida
    const d = M.receberRetornosEditados([p1, p2], [ret('c3-s1', [e1, 'ev_999999']), ret('c9-s9', [e1])], op); expect(d.recusados.map((r) => r.motivos[0])).toEqual(['IDs de origem desconhecidos: ev_999999', 'cena desconhecida: c9-s9']);
    // perda de cena obrigatória: texto vazio, fato obrigatório sumido, ou cena sem retorno quando o lote exige todas
    expect(M.receberRetornosEditados([p1, p2], [ret('c3-s1', [e1], { textoProposto: ' ' })], op).recusados[0].motivos).toContain('perda de cena obrigatória: texto vazio');
    expect(M.receberRetornosEditados([p1, p2], [ret('c3-s2', [])], op).recusados[0].motivos.join(' ')).toMatch(/perda de fato obrigatório da cena|idsOrigem/);
    expect(M.receberRetornosEditados([p1, p2], [ret('c3-s1', [e1])], { ...op, exigirTodas: true }).recusados).toEqual([{ cena: 'c3-s2', motivos: ['perda de cena obrigatória: sem retorno'] }]);
  });
});
