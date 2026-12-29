import { describe, it, expect } from 'vitest';
import { FAMILIAS_DA_BIBLIOTECA, BIBLIOTECA_BLOCOS } from '../../engine/src/blocos/biblioteca.js';
import { validarBloco, validarBiblioteca, FUNCOES_BLOCO, conexoesDe } from '../../engine/src/blocos/esquema.js';
import { medirBloco } from '../../engine/src/blocos/motor.js';

const FUNCOES_DA_FAMILIA = {
  moldura: ['abertura', 'apresentacao', 'transicao', 'fecho'], cena: ['objetivo', 'tentativa', 'obstaculo', 'confronto', 'climax'],
  desfecho: ['sim', 'simMas', 'nao', 'naoEPior'], sequela: ['reacao', 'dilema', 'decisao'], viradas: ['revelacao', 'acordo', 'traicao', 'perda', 'reconciliacao', 'crise', 'resolucao'],
};
function conferirFamilia(fam) {
  const bs = FAMILIAS_DA_BIBLIOTECA[fam];
  for (const f of FUNCOES_DA_FAMILIA[fam]) expect(bs.filter((b) => b.funcao === f).length, `${fam}: ${f}`).toBeGreaterThanOrEqual(2);
  for (const b of bs) {
    expect(FUNCOES_DA_FAMILIA[fam], b.id).toContain(b.funcao);
    expect(validarBloco(b).erros, b.id).toEqual([]);
    const m = medirBloco(b);
    expect(m.erros, b.id).toEqual([]); expect(m.medidas.length, b.id).toBeGreaterThanOrEqual(3); expect(m.cabe, `${b.id}: ${m.min}–${m.max}`).toBe(true);
    expect(conexoesDe(b).length + (b.funcao === 'fecho' ? 1 : 0), b.id).toBeGreaterThan(0);
  }
  expect(bs.some((b) => b.condicoes?.length)).toBe(true); expect(bs.some((b) => b.efeitos?.length)).toBe(true);
}
describe('programa BL · fase B', () => {
  it('BL-B01 todos os blocos das funções da família escritos para o motor, cada um dentro da própria faixa de palavras com qualquer elenco de teste, com condições, efeitos e conexões', () => conferirFamilia('moldura'));
  it('BL-B02 todos os blocos das funções da família escritos para o motor, cada um dentro da própria faixa de palavras com qualquer elenco de teste, com condições, efeitos e conexões', () => conferirFamilia('cena'));
  it('BL-B03 todos os blocos das funções da família escritos para o motor, cada um dentro da própria faixa de palavras com qualquer elenco de teste, com condições, efeitos e conexões', () => conferirFamilia('desfecho'));
  it('BL-B04 todos os blocos das funções da família escritos para o motor, cada um dentro da própria faixa de palavras com qualquer elenco de teste, com condições, efeitos e conexões', () => conferirFamilia('sequela'));
  it('BL-B05 todos os blocos das funções da família escritos para o motor, cada um dentro da própria faixa de palavras com qualquer elenco de teste, com condições, efeitos e conexões', () => conferirFamilia('viradas'));
  it('BL-B06 toda função tem bloco, todo bloco é alcançável a partir da abertura e chega a um fecho, e toda ramificação aponta para uma função com bloco', () => {
    const v = validarBiblioteca(BIBLIOTECA_BLOCOS);
    expect(v.erros).toEqual([]); expect(v.inalcancaveis).toEqual([]); expect(v.becos).toEqual([]);
    for (const f of Object.keys(FUNCOES_BLOCO)) expect(v.porFuncao[f], f).toBeGreaterThan(0);
    for (const b of BIBLIOTECA_BLOCOS) for (const r of b.ramificacoes || []) expect(v.porFuncao[r.funcao], `${b.id} → ${r.funcao}`).toBeGreaterThan(0);
    expect(BIBLIOTECA_BLOCOS.some((b) => b.ramificacoes?.length) && BIBLIOTECA_BLOCOS.some((b) => b.vinculos || Object.keys(b.papeis || {}).length > 1)).toBe(true);
    expect(validarBiblioteca(BIBLIOTECA_BLOCOS.filter((b) => b.funcao !== 'fecho')).erros.join(' | ')).toMatch(/função sem bloco: fecho/);
  });
});
