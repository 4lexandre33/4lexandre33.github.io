import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { classificarTermo, REGRAS_CLASSIFICADOR, ctxEntidade } from '../../engine/src/procedural/entidades-narrativas.js';
import { prepararUniverso } from '../../engine/src/procedural/universo.js';
import { validarMovimento } from '../../engine/src/procedural/escalas.js';
import { preencherMovimento } from '../../engine/src/procedural/montagem.js';
import { medirClassificador } from '../../tools/procedural/relatorios-en.mjs';
import { op } from '../uc/lib-uc.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
describe('programa EN · fase C', () => {
  it('EN-C01 os termos do glossário das 147 franquias são classificados por regras escritas (navio → veículo, agência → organização, técnica → técnica...) com taxa medida, e One Piece tem pelo menos um veículo, um objeto, uma técnica e uma organização', () => {
    expect(readdirSync(RAIZ + 'canone/franquias').length).toBe(147); expect(REGRAS_CLASSIFICADOR.length).toBeGreaterThanOrEqual(10);
    expect(classificarTermo({ termo: 'X', def: 'o navio do bando' })).toBe('veiculo'); expect(classificarTermo({ termo: 'Y', def: 'agência secreta do governo' })).toBe('organizacao'); expect(classificarTermo({ termo: 'Z', def: 'técnica de troca de lugar' })).toBe('tecnica'); expect(classificarTermo({ termo: 'W', def: 'tipo de fruta que vira um elemento' })).toBeNull();
    const m = medirClassificador(); expect(m.total).toBeGreaterThan(4000); expect(m.rotulados).toBeGreaterThanOrEqual(70); expect(m.taxa).toBeGreaterThanOrEqual(80);
    const t = JSON.parse(readFileSync(RAIZ + 'canone/franquias/one-piece/glossario.json', 'utf8')).termos.map(classificarTermo);
    for (const k of ['veiculo', 'objeto', 'tecnica', 'organizacao']) expect(t, k).toContain(k);
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/ANALISE_ENTIDADES.md', 'utf8')).toMatch(new RegExp(`Acerto contra ${m.rotulados} termos rotulados à mão: ${m.taxa}%`));
  });
  it('EN-C02 prepararUniverso devolve organizações (com sede e líderes), espécies do elenco, técnicas dos personagens do elenco, o poder do protagonista e os termos classificados, cada um com regra de presença', () => {
    const U = prepararUniverso(op(), { entrada: 'decimo-chapeu-de-palha', protagonista: { nome: 'Kaito' }, poder: 'a Mera Mera no Mi' }); const E = U.entidades;
    expect(E.find((e) => e.tipo === 'tecnica' && e.dono === 'Kaito')?.nome).toBe('Mera Mera no Mi');
    expect(E.filter((e) => e.tipo === 'tecnica' && e.dono && e.dono !== 'Kaito').length).toBeGreaterThanOrEqual(2);
    const org = E.find((e) => e.nome === 'Marinha'); expect(org.tipo).toBe('organizacao'); expect(org).toHaveProperty('lideres'); expect(org).toHaveProperty('sede');
    expect(E.find((e) => e.nome === 'Piratas do Chapéu de Palha')).toMatchObject({ tipo: 'grupo', lider: 'Luffy' });
    expect(E.filter((e) => e.distante).every((e) => ['objeto', 'veiculo', 'criatura', 'entidade', 'evento', 'titulo', 'grupo'].includes(e.tipo))).toBe(true); expect(E.some((e) => e.distante && e.tipo === 'objeto')).toBe(true);
    const Q = prepararUniverso(op(), { entrada: 'antes-de-marineford', protagonista: { nome: 'Kaito' } }); expect(Q.entidades.some((e) => e.tipo === 'especie' && e.nome === 'tritão')).toBe(true);
    const D = prepararUniverso(op(), { entrada: 'irmao-de-dadan', protagonista: { nome: 'Kaito' }, poder: 'a Mera Mera no Mi' }); expect(D.entidades.some((e) => e.nome === 'Piratas do Chapéu de Palha')).toBe(false); expect(D.avisos[0]).toMatch(/já é de Ace/);
  });
  it('EN-C03 as letras X, V, K, Q, G, R, N, T, E, Y e M resolvem com artigo, contração e plural ("os Piratas", "da Marinha"), e o validador aceita só as letras dos papéis da função', () => {
    const ctx = { papeis: { A: { tipo: 'pessoa', nome: 'Yuki', genero: 'f' }, G: ctxEntidade({ tipo: 'grupo', nome: 'Piratas do Sol', genero: 'm', plural: true }), R: ctxEntidade({ tipo: 'organizacao', nome: 'Marinha', genero: 'f' }), X: ctxEntidade({ tipo: 'objeto', nome: 'espada', genero: 'f' }), V: ctxEntidade({ tipo: 'veiculo', nome: 'Corvo', genero: 'm' }) }, valores: {} };
    expect(preencherMovimento('{A} viu {G.o} perto {R.do}, com {X.o} {V.no}.', ctx)).toBe('Yuki viu os Piratas do Sol perto da Marinha, com a espada no Corvo.');
    expect(preencherMovimento('{X.o} ficou quebrad{X:o|a}.', ctx)).toBe('A espada ficou quebrada.');
    expect(validarMovimento('{A} pegou {X.o} e saiu correndo pela porta.', { camada: 'nucleo', papeis: ['A', 'X'] })).toEqual([]);
    expect(validarMovimento('{A} viu {K.o} correndo pela floresta escura.', { camada: 'nucleo', papeis: ['A', 'X'] }).join()).toMatch(/K/);
  });
});
