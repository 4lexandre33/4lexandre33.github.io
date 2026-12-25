// Programa MN · MN-P07 (pacotes de autoria e edição independentes de fornecedor)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

describe('MN-P07', () => {
  it('MN-P07 Executar sem IA, exportar só trechos autorizados e reimportar por versão sem enviar nada automaticamente', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } }); for (const p of ['L', 'O']) N.emitir('mover', { agente: p, local: 'cais' });
    N.definirInstante({ cap: 3, cena: 1 }); const e1 = N.emitir('pegar', { agente: 'L', objeto: { lugar: 'cais', nome: 'mapa' } });
    N.definirInstante({ cap: 3, cena: 2 }); N.emitir('pegar', { agente: 'O', objeto: { lugar: 'cais', nome: 'segredo_do_cofre' } });
    const lote = M.exportarLoteEditorial(N, { versao: 'r5', cenas: [{ cap: 3, cena: 1 }, { cap: 3, cena: 2 }], autorizadas: ['c3-s1'], focal: 'L' });
    // só o trecho autorizado sai; o outro não aparece em lugar nenhum do lote
    expect(lote.pacotes.map((p) => p.cena)).toEqual(['c3-s1']); expect(lote.naoAutorizadas).toEqual(['c3-s2']); expect(JSON.stringify(lote.pacotes)).not.toMatch(/segredo_do_cofre/);
    // sem IA: o autor edita à mão e reimporta pela versão
    const manual = [{ formato: 1, versaoBase: 'r5', cena: 'c3-s1', idsOrigem: [e1], textoProposto: 'Lara guardou o mapa no casaco.', mudancasFactuaisSugeridas: [] }];
    expect(M.importarLoteEditorial(lote, manual, { versaoAtual: { 'c3-s1': 'r5' } })).toMatchObject({ ok: true, aceitos: [{ cena: 'c3-s1' }] });
    // versão vencida, lote adulterado e retorno de cena não autorizada são recusados
    expect(M.importarLoteEditorial(lote, manual, { versaoAtual: { 'c3-s1': 'r6' } }).recusados[0].motivos[0]).toMatch(/base vencida/);
    const adult = structuredClone(lote); adult.pacotes[0].ancoras = ['inventada']; expect(M.importarLoteEditorial(adult, manual, { versaoAtual: { 'c3-s1': 'r5' } })).toMatchObject({ ok: false, motivo: expect.stringMatching(/impressão não confere/) });
    expect(M.importarLoteEditorial(lote, [...manual, { ...manual[0], cena: 'c3-s2' }], { versaoAtual: { 'c3-s1': 'r5' } }).recusados).toEqual([{ cena: 'c3-s2', motivos: ['cena não autorizada neste lote'] }]);
    // nada é enviado: os módulos do lote não fazem rede
    for (const f of ['lote-editorial.js', 'pacote-editorial.js']) expect(readFileSync(new URL(`../../engine/src/${f}`, import.meta.url), 'utf8')).not.toMatch(/fetch\(|XMLHttpRequest|https?:\/\/|node:https?|WebSocket/);
    expect(JSON.parse(JSON.stringify(lote))).toEqual(lote); // JSON comum, qualquer ferramenta lê
  });
});
