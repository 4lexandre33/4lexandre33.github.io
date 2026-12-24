// v5.42 · P09-D: estatística da língua — n-gramas com Kneser-Ney modificado e gramática ponderada.
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const texto = (universo, semente, capitulos) => { let t = ''; for (const c of M.gerarObra({ universo, capitulos, semente, palavras: 1500 })) t += c.texto + '\n'; return t; };
let treino = '', valid = '';
beforeAll(() => { treino = texto('jujutsu', 'kn-a', 6) + texto('ilhas-de-sal', 'kn-b', 6); valid = texto('jujutsu', 'kn-c', 3) + texto('ilhas-de-sal', 'kn-d', 3); }, 600000);

describe('estatística da língua', () => {
  it('n-gramas com Kneser-Ney para escolher realizações', () => {
    // corpus de validação separado (sementes diferentes): o KN modificado de ordem 4 tem perplexidade menor que o modelo atual
    const atual = M.criarModeloNgramas(); atual.treinar(treino); const kn = M.criarModeloKN(); kn.treinar(treino);
    const pA = M.perplexidadeDe(atual, valid), pK = kn.perplexidade(valid);
    expect(pK).toBeLessThan(pA * 0.95); // medido: 11,4 contra 12,9 (−12%)
    expect(M.perplexidadeDe(kn, valid)).toBeCloseTo(pK, 6); // a mesma conta pelos dois caminhos
    // com as contagens humanas (UD + Machado, só trigramas), o KN de ordem 3 também não perde
    const ng = readFileSync(new URL('../../lexico/ngramas.txt', import.meta.url), 'utf8'); const pv = valid.slice(0, 20000);
    const aH = M.criarModeloNgramas(); aH.carregar(ng); const kH = M.criarModeloKN({ ordem: 3 }); kH.carregar(ng);
    expect(kH.perplexidade(pv)).toBeLessThanOrEqual(M.perplexidadeDe(aH, pv) * 1.001);
    // é uma distribuição: soma 1 sobre o vocabulário (mais <unk>), num contexto visto e num nunca visto
    const voc = [...new Set(treino.toLowerCase().match(/[\p{L}]+(?:-[\p{L}]+)*|[.,;:!?—]/gu)), '</s>'];
    for (const h of [['<s>', '<s>', '<s>'], ['xyz', 'abc', 'qwe']]) { const s = voc.reduce((a, w) => a + kn.prob(h, w), 0) + kn.prob(h, '<palavra-nova>'); expect(s).toBeGreaterThan(0.98); expect(s).toBeLessThan(1.02); }
    // descontos estimados das contagens, três por ordem, crescentes
    const D = kn.descontos(); expect(Object.keys(D)).toEqual(['1', '2', '3', '4']); for (const d of Object.values(D)) expect(d[0]).toBeLessThan(d[2]);
    // escolhe a realização natural
    expect(kH.melhor(['Ele olhou para a porta.', 'Porta a para olhou ele.', 'Ele olhou a porta para.'])).toBe('Ele olhou para a porta.');
    expect(kn.melhor(['Gojo respirou fundo.', 'Fundo respirou Gojo.'])).toBe('Gojo respirou fundo.');
  }, 300000);

  it('gramática ponderada (PCFG) para escolher estruturas', () => {
    const REGRAS = [
      { esq: 'S', dir: ['SN', 'SV'], peso: 6 }, { esq: 'S', dir: ['ADJUNTO', 'SN', 'SV'], peso: 3 }, { esq: 'S', dir: ['SV', 'SN'], peso: 1 },
      { esq: 'SN', dir: ['SUJ'] }, { esq: 'SV', dir: ['V'], peso: 2 }, { esq: 'SV', dir: ['V', 'OBJ'], peso: 5 }, { esq: 'SV', dir: ['V', 'OBJ', 'LOC'], peso: 3 },
      { esq: 'ADJUNTO', dir: ['TEMPO'], peso: 2 }, { esq: 'ADJUNTO', dir: ['LOC'], peso: 1 },
    ];
    const G = M.criarPCFG(REGRAS);
    // probabilidades normalizadas por lado esquerdo
    const porEsq = {}; for (const r of G.regras()) porEsq[r.esq] = (porEsq[r.esq] || 0) + r.p; for (const v of Object.values(porEsq)) expect(v).toBeCloseTo(1, 3);
    // a escolha pesa a probabilidade: sem rnd, a mais provável que o frame consegue preencher
    const frame = { SUJ: 'Gojo', V: 'abriu', OBJ: 'a porta' };
    expect(G.escolherEstrutura(frame)).toMatchObject({ estrutura: ['SUJ', 'V', 'OBJ'], texto: 'Gojo abriu a porta.' });
    expect(G.probabilidade(['SUJ', 'V', 'OBJ'])).toBeCloseTo(0.6 * 0.5, 6); expect(G.probabilidade(['V', 'OBJ', 'SUJ'])).toBeCloseTo(0.1 * 0.5, 6);
    // com tempo no frame, só as estruturas que usam TEMPO servem; nenhuma palavra fica fora de um lugar
    const f2 = { SUJ: 'Gojo', V: 'abriu', OBJ: 'a porta', TEMPO: 'Naquela noite,' }; const e2 = M.criarPCFG(REGRAS).escolherEstrutura(f2);
    expect(e2.texto).toBe('Naquela noite, Gojo abriu a porta.'); expect(e2.texto.split(' ').length).toBe(Object.values(f2).join(' ').split(' ').length);
    // sorteio proporcional: em 2.000 escolhas, a ordem direta sai ~6× mais que a inversa
    let x = 5; const rnd = () => ((x = (x * 48271) % 2147483647) / 2147483647); const n = { direta: 0, inversa: 0 };
    for (let i = 0; i < 2000; i++) { const e = G.escolherEstrutura(frame, { rnd }); if (e.estrutura[0] === 'SUJ') n.direta++; else if (e.estrutura[0] === 'V') n.inversa++; }
    expect(n.direta / n.inversa).toBeGreaterThan(4); expect(n.direta / n.inversa).toBeLessThan(9);
    // frame que nenhuma derivação cobre: não inventa (devolve null); regra com palavra solta é recusada
    expect(G.escolherEstrutura({ SUJ: 'Gojo', V: 'riu', ADV: 'alto' })).toBeNull();
    expect(() => M.criarPCFG([{ esq: 'S', dir: ['SUJ', 'então', 'V'] }])).toThrow('"então" não é categoria nem lugar (palavra solta)');
    // estimar de um banco de árvores: a regra observada ganha peso
    const E = M.estimarPCFG([{ regras: ['S → SV SN', 'SN → SUJ', 'SV → V'] }, { regras: ['S → SV SN', 'SN → SUJ', 'SV → V'] }, { regras: ['S → SN SV', 'SN → SUJ', 'SV → V'] }]);
    expect(E.probabilidade(['V', 'SUJ'])).toBeGreaterThan(E.probabilidade(['SUJ', 'V']));
  });
});

