// Programa MN · MN-I03 (comparar entidades, números, negações, tempo e efeitos declarados)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-I03', () => {
  it('MN-I03 Detectar mudança de mão ferida e recusa transformada em promessa', () => {
    const orig = 'Lara machucou a mão esquerda no cais. Orestes recusou ajudar com o barco. Eram três remos na areia. Ela não contou a ninguém. Na manhã seguinte, partiram.';
    const op = { entidades: ['Lara', 'Orestes', 'Nádia'] }; const cmp = (e, o = {}) => M.compararFatosTexto(orig, e, { ...op, ...o });
    const tipos = (r) => r.materiais.map((m) => m.tipo);
    /* mão ferida trocada: mudança material e conflito com o efeito declarado no registro */
    const mao = cmp(orig.replace('mão esquerda', 'mão direita'), { declarados: [{ parte: 'mão', lado: 'esquerdo' }] });
    expect(tipos(mao)).toEqual(['corpo-lateralidade']); expect(mao.materiais[0]).toMatchObject({ antes: ['mão:esquerdo'], depois: ['mão:direito'] }); expect(mao.conflitos[0].motivo).toMatch(/mão esquerdo/); expect(mao.preservaFatos).toBe(false);
    /* recusa virou promessa: ato de fala mudou, e conflita com o ato registrado */
    const prom = cmp(orig.replace('recusou ajudar', 'prometeu ajudar'), { declarados: [{ ato: 'recusa', frase: 'Orestes recusou ajudar com o barco.' }] });
    expect(prom.materiais.map((m) => [m.tipo, m.antes, m.depois])).toEqual([['ato-de-fala', 'recusa', 'promessa']]); expect(prom.conflitos).toHaveLength(1);
    /* números, negação, tempo e entidade */
    expect(cmp(orig.replace('três', 'quatro')).materiais[0]).toMatchObject({ tipo: 'numero', antes: [3], depois: [4] });
    expect(cmp(orig.replace('Ela não contou a ninguém.', 'Ela contou a todos.')).materiais[0]).toMatchObject({ tipo: 'negacao', antes: 'negativa', depois: 'afirmativa' });
    expect(tipos(cmp(orig.replace('Na manhã seguinte, partiram.', 'Na noite seguinte, partiram.')))).toEqual(['tempo']);
    expect(cmp(orig.replace('Orestes recusou', 'Nádia recusou')).materiais[0]).toMatchObject({ tipo: 'entidade', antes: ['Orestes'], depois: ['Nádia'] });
    /* paráfrase que preserva os fatos não acusa nada (inclusive "dar uma mão" não é parte do corpo e "não … ninguém" é uma negação só) */
    const par = cmp('No cais, Lara feriu a mão esquerda. Orestes recusou dar uma mão com o barco. Havia três remos largados na areia. Ela não disse nada a ninguém. Na manhã seguinte, partiram.', { declarados: [{ parte: 'mão', lado: 'esquerdo' }, { ato: 'recusa', frase: 'Orestes recusou ajudar com o barco.' }] });
    expect(par.materiais).toEqual([]); expect(par.conflitos).toEqual([]); expect(par.preservaFatos).toBe(true);
    /* no gerador real: o capítulo contra si mesmo e contra uma edição só de pontuação preserva; inserir negação acusa */
    const o = M.escreverObra({ universo: 'jujutsu', semente: 'mn-i03', capitulos: 2, palavras: 800 }); const t = o.capitulos[1].texto.split('\n').slice(2).join(' ');
    const nomes = o.personagens ? Object.values(o.personagens).map((p) => p.nome).filter(Boolean) : [];
    const t0 = performance.now(); expect(M.compararFatosTexto(t, t, { entidades: nomes }).preservaFatos).toBe(true); const ms = performance.now() - t0;
    expect(M.compararFatosTexto(t, t.replace(/;/g, ','), { entidades: nomes }).materiais.filter((m) => m.tipo !== 'frase-removida' && m.tipo !== 'frase-nova')).toEqual([]);
    const frase = t.split(/(?<=[.!?])\s+/).find((f) => /^\p{Lu}\p{Ll}+ \p{Ll}+(ou|eu|iu)\b/u.test(f) && !/\bnão\b/.test(f));
    if (frase) { const neg = frase.replace(/^(\p{Lu}\p{Ll}+) /u, '$1 não '); expect(M.compararFatosTexto(t, t.replace(frase, neg), { entidades: nomes }).materiais.map((m) => m.tipo)).toContain('negacao'); }
    expect(ms).toBeLessThan(500);
  }, 120000);
});
