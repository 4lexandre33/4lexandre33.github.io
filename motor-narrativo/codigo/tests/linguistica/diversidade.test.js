// v5.46 · P09-G: diversidade semântica multinível.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { readFileSync } from 'node:fs';

describe('diversidade', () => {
  it('repetição semântica por nível (ação, cena, conflito, arco)', () => {
    // assinaturas e hashes estruturais por nível (sem superfície: sinônimos de narração não mudam a assinatura)
    const a = M.assinaturaDeNivel('acao', { verbo: 'pegar', classeObjeto: 'chave', quem: 'G' }); expect(a).toMatchObject({ nivel: 'acao', assinatura: 'pegar|chave|G' }); expect(a.hash).toMatch(/^[0-9a-f]{8}$/);
    expect(M.assinaturaDeNivel('cena', { tipo: 'luta', participantes: ['X', 'G'], desfecho: 'nao' }).assinatura).toBe(M.assinaturaDeNivel('cena', { tipo: 'luta', participantes: ['G', 'X'], desfecho: 'nao' }).assinatura);
    expect(M.assinaturaDeNivel('acao', { verbo: 'pegar', classeObjeto: 'chave', quem: 'G' }).hash).not.toBe(M.assinaturaDeNivel('cena', { tipo: 'pegar|chave|G' }).hash); // o nível entra no hash
    // repetição dentro da janela de cada nível; a intencional marcada não é penalizada e fica listada à parte
    const itens = [
      { nivel: 'cena', tipo: 'luta', participantes: ['G', 'X'], desfecho: 'nao' }, { nivel: 'cena', tipo: 'conversa', participantes: ['G', 'S'], desfecho: 'sim' },
      { nivel: 'cena', tipo: 'luta', participantes: ['X', 'G'], desfecho: 'nao' }, // repetição de verdade
      { nivel: 'cena', tipo: 'conversa', participantes: ['S', 'G'], desfecho: 'sim', intencional: 'paralelo' }, // eco proposital
      { nivel: 'acao', verbo: 'pegar', classeObjeto: 'chave', quem: 'G' }, { nivel: 'acao', verbo: 'abrir', classeObjeto: 'porta', quem: 'G' },
      { nivel: 'arco', sequencia: ['luta', 'cura'] }, { nivel: 'arco', sequencia: ['luta', 'cura'], intencional: 'refrao' },
    ];
    const r = M.repeticaoPorNivel(itens);
    expect(r.cena).toMatchObject({ itens: 4, distintos: 2, repeticoes: 1 }); expect(r.cena.intencionais).toEqual([{ i: 3, assinatura: 'conversa|G+S|sim', como: 'paralelo' }]);
    expect(r.acao.repeticoes).toBe(0); expect(r.arco).toMatchObject({ repeticoes: 0, intencionais: [expect.objectContaining({ como: 'refrao' })] });
    // fora da janela não conta (cena: 4)
    const longe = [{ nivel: 'cena', tipo: 'luta' }, ...['a', 'b', 'c', 'd'].map((t) => ({ nivel: 'cena', tipo: t })), { nivel: 'cena', tipo: 'luta' }]; expect(M.repeticaoPorNivel(longe).cena.repeticoes).toBe(0);
    // numa obra real, os quatro níveis são medidos
    const o = M.escreverObra({ capitulos: 12, semente: 'dv', palavras: 1000 }); const R = M.repeticaoPorNivel(M.itensDaObra(o));
    expect(Object.keys(R).sort()).toEqual(['acao', 'arco', 'cena', 'conflito']); for (const v of Object.values(R)) { expect(v.itens).toBeGreaterThan(0); expect(v.taxa).toBeLessThan(0.5); }
  }, 300000);

  it('recuperar a perda de diversidade da v4.8', () => {
    const d = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/AB_DIVERSIDADE.json', import.meta.url), 'utf8'));
    // A/B com o mesmo avaliador: a versão atual tem diversidade ≥ v4.7 (a v4.8 perdeu 0,37 com a correção de identidade)
    expect(d.v47.por).toHaveLength(12); expect(d.atual.por).toHaveLength(12); expect(d.atual.media).toBeGreaterThanOrEqual(d.v47.media); // medido: 79,67 → 80,98
    // a medida da versão atual se reproduz (uma das 12 obras, refeita agora)
    const o = M.escreverObra({ universo: 'jujutsu', capitulos: 8, semente: 'a1' }); const media = o.capitulos.reduce((s, c) => s + M.pontuarCapitulo(c).dimensoes.diversidade.nota, 0) / o.capitulos.length;
    expect(+media.toFixed(2)).toBe(d.atual.por[0].media);
    // sem reverter a correção de identidade (BUG-032): entidades com o mesmo nome continuam distintas, e descartar não devolve o número
    const N = M.criarNucleo({ personagens: { A: { nome: 'A' } } }); const x = {}, y = {};
    N.emitir('pegar', { agente: 'A', objeto: { lugar: 'sala', nome: 'chave', instancia: x } }); N.emitir('pegar', { agente: 'A', objeto: { lugar: 'porao', nome: 'chave', instancia: y } });
    expect(N.entidadeDeInstancia(x)).not.toBe(N.entidadeDeInstancia(y));
  }, 600000);
});

