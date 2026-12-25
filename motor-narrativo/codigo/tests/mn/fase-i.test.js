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
