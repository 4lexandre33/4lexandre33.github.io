// Programa MN · MN-K04 (remover duplicações e opções antigas com migração)
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { EXPERIMENTOS_REMOVIDOS, negociarOpcoes } from '../../engine/src/opcoes-ambiente.js';

const SRC = new URL('../../engine/src/', import.meta.url);
const codigo = readdirSync(SRC).filter((f) => f.endsWith('.js')).map((f) => readFileSync(new URL(f, SRC), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');

describe('MN-K04', () => {
  it('MN-K04 Cada remoção possui teste, substituto e compatibilidade documentada', () => {
    /* três modos antigos removidos, cada um com o substituto escrito */
    expect(Object.keys(EXPERIMENTOS_REMOVIDOS)).toEqual(['preenchimentoAntigo', 'energiaAntiga', 'coisasAntigas']);
    for (const [k, sub] of Object.entries(EXPERIMENTOS_REMOVIDOS)) {
      expect(sub.length).toBeGreaterThan(30);
      /* o código do modo antigo saiu: o nome só aparece na tabela de removidos */
      const fora = codigo.replace(/EXPERIMENTOS_REMOVIDOS = Object\.freeze\(\{[\s\S]*?\}\);/, ''); expect(fora.includes(`EXP.${k}`) || fora.includes(`experimento?.${k}`), k).toBe(false);
      /* compatibilidade: pedido pelo ambiente, é ignorado com aviso e o substituto */
      const n = negociarOpcoes({ universo: 'jujutsu', experimento: { [k]: true, semRevisao: false } }, { ambiente: 'cli' });
      expect(n.ignoradas).toContainEqual({ opcao: 'experimento.' + k, motivo: expect.stringContaining('substituto: ' + sub) }); expect(n.opcoes.experimento).toEqual({ semRevisao: false });
    }
    /* direto no gerador, o pedido antigo não quebra nem muda o texto: vale o substituto, que já era o padrão */
    const op = { universo: 'jujutsu', semente: 'k04', capitulos: 2, palavras: 500 }; const T = (o) => o.capitulos.map((c) => c.texto).join();
    expect(T(M.escreverObra({ ...op, experimento: { preenchimentoAntigo: true, energiaAntiga: true, coisasAntigas: true } }))).toBe(T(M.escreverObra(op)));
    /* a decisão está registrada para quem desenvolve */
    expect(readFileSync(new URL('../../docs/desenvolvimento/DECISOES_ARQUITETURAIS.md', import.meta.url), 'utf8')).toMatch(/Remoção de modos antigos/);
  }, 300000);
});
