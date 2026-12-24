// v5.42 · P09-F: perfis de estilo por gênero com parâmetros; estilo como preferência, não cota.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('estilo', () => {
  it('perfis de estilo por gênero com parâmetros', () => {
    const a = M.medirEstilo(M.planejarEstilo('aventura', 400, 's')), c = M.medirEstilo(M.planejarEstilo('contemplativo', 400, 's'));
    // aventura × contemplativo diferem, medidos, nas três grandezas
    expect(c.mediaPalavras).toBeGreaterThan(a.mediaPalavras * 1.6); expect(a.dialogo).toBeGreaterThan(c.dialogo * 2); expect(c.descricao).toBeGreaterThan(a.descricao * 2);
    // o medido fica perto do parâmetro pedido
    expect(Math.abs(a.mediaPalavras - 11)).toBeLessThan(1); expect(Math.abs(c.dialogo - 0.1)).toBeLessThan(0.05); expect(Math.abs(c.descricao - 0.5)).toBeLessThan(0.07);
    // o mesmo medidor funciona em texto: frases com travessão contam como diálogo
    expect(M.medirEstilo(['— Vamos.', 'Ele correu até a ponte e saltou sem olhar.'])).toMatchObject({ frases: 2, dialogo: 0.5, mediaPalavras: 5 });
    // parâmetros próprios e determinismo pela semente
    expect(M.planejarEstilo('misterio', 30, 'x')).toEqual(M.planejarEstilo('misterio', 30, 'x'));
    for (const p of Object.values(M.PERFIS_ESTILO)) expect(p.dialogo + p.descricao + p.acao).toBeCloseTo(1, 6);
  });

  it('estilo como preferência, não cota', () => {
    // o contemplativo quer 50% de descrição, mas as descrições disponíveis não têm função: não entram
    const vagas = Array.from({ length: 10 }, (_, i) => [{ tipo: 'descricao', funcao: false, texto: 'O céu estava azul.' }, { tipo: 'acao', funcao: true, texto: `ação ${i}` }]);
    const r = M.preencherPorPreferencia('contemplativo', vagas);
    expect(r.escolhas.every((e) => e.tipo === 'acao')).toBe(true); expect(r.proporcoes.descricao).toBe(0);
    expect(r.naoAtendidas.length).toBeGreaterThan(0); expect(r.naoAtendidas[0].motivo).toBe('o perfil queria descricao, mas o candidato de descricao não tem função; não foi usado');
    // com descrição que tem função, a preferência puxa para ela
    const vagas2 = Array.from({ length: 10 }, (_, i) => [{ tipo: 'descricao', funcao: true }, { tipo: 'acao', funcao: true }]);
    const r2 = M.preencherPorPreferencia('contemplativo', vagas2); expect(r2.proporcoes.descricao).toBeGreaterThanOrEqual(0.4); expect(r2.proporcoes.descricao).toBeLessThanOrEqual(0.6);
    // vaga sem nenhum candidato com função fica vazia, não é preenchida
    const r3 = M.preencherPorPreferencia('aventura', [[{ tipo: 'dialogo', funcao: false }]]); expect(r3.escolhas).toEqual([null]); expect(r3.naoAtendidas[0].motivo).toBe('nenhum candidato com função: a vaga fica vazia');
  });
});
