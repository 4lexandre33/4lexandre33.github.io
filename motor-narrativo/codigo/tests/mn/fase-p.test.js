// Programa MN · fase P (produto, autoria e interface)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const D = new URL('../../docs/modelos-json/', import.meta.url); const ler = (n) => JSON.parse(readFileSync(new URL(n, D), 'utf8'));

describe('MN-P', () => {
  it('MN-P01 Incluir esquema, exemplos válidos e inválidos e instrução copiável para Claude ou ChatGPT', () => {
    // esquemas com versão
    for (const [n, v] of [['universo', 'pacote/2'], ['premissa', 'premissa/1'], ['alteracoes', 'alteracoes/1'], ['edicao', 'edicao/1']]) expect(ler(`${n}.schema.json`).$id).toBe(`motor-narrativo/${v}`);
    expect(ler('universo.schema.json')).toEqual(JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/mn/esquema-pacote-v2.json', import.meta.url), 'utf8'))); // um esquema só, sem cópia divergente
    // universo
    const u = ler('exemplos/universo.valido.json'); expect(M.validarPacoteProfundo(u)).toEqual([]);
    expect(M.validarPacoteProfundo(ler('exemplos/universo.invalido.json')).map((e) => e.caminho)).toEqual(expect.arrayContaining(['manifesto.formato', '$.marcos[0].participantes[0]']));
    // premissa
    expect(M.importarPremissa(ler('exemplos/premissa.valido.json')).ok).toBe(true);
    const pi = M.importarPremissa(ler('exemplos/premissa.invalido.json')); expect(pi.ok).toBe(false); expect(pi.erros.join(' | ')).toMatch(/id:.*minúsculas/); expect(pi.erros.join(' | ')).toMatch(/vilao: campo desconhecido/); expect(pi.erros.join(' | ')).toMatch(/metaDoProtagonista: deve ser texto/);
    // sobreposição (alterações do autor por ramo)
    const av = M.validarAlteracoes(u, ler('exemplos/alteracoes.valido.json')); expect(av.erros).toEqual([]); expect(av.efetivo.marcos.map((m) => m.id)).toEqual(['m-irmao']); expect(av.impressaoDoCanone).toBe(M.impressaoDoCanone(u));
    const ai = M.validarAlteracoes(u, ler('exemplos/alteracoes.invalido.json')); expect(ai.efetivo).toBeNull();
    expect(ai.erros.map((e) => [e.caminho, e.codigo])).toEqual([['$.alteracoes[0]', 'OBRIGATORIO'], ['$.alteracoes[1].op', 'ESQUEMA'], ['$.alteracoes[1].alvo', 'ESQUEMA'], ['$.alteracoes[2]', 'ALVO_INEXISTENTE']]);
    expect(M.validarAlteracoes(u, { ...ler('exemplos/alteracoes.valido.json'), pacote: { id: 'outro', versao: '1.0.0' } }).erros[0].codigo).toBe('PACOTE');
    // edição
    expect(M.validarEdicao(ler('exemplos/edicao.valido.json'))).toEqual([]);
    expect(M.validarEdicao(ler('exemplos/edicao.invalido.json')).map((e) => e.caminho)).toEqual(['$.versaoBase', '$.idsOrigem', '$.textoProposto', '$.mudancasFactuaisSugeridas', '$.decisao']);
    // instrução copiável: pede o que o prompt exige
    const ins = readFileSync(new URL('INSTRUCAO_AUTORIA.md', D), 'utf8');
    for (const t of ['universo.json', 'premissa.json', 'alteracoes.json', 'edicao.json', 'pontoDeCorte', 'edicao', 'IDs estáveis', 'Não complete lacuna', 'Não transforme suspeita em certeza', '__proto__']) expect(ins, t).toContain(t);
  });
});
