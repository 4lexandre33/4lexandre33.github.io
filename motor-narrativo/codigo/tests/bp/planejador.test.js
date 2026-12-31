import { describe, it, expect } from 'vitest';
import { escreverProcedural } from '../../engine/src/procedural/planejador.js';
import { criarCenaESequela } from '../../engine/src/dramaturgia.js';
import { historias } from './lib-bp.js';
const H = historias(80);
const ORDEM = ['primeiraVirada', 'pontoMedio', 'tudoPerdido', 'crise', 'segundaVirada', 'climax', 'resolucao'];
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
describe('programa BP · fase E', () => {
  it('BP-E01 o arco passa pelas viradas em ordem, com o clímax decidido pelo destino da ficha', () => {
    for (const { r, f } of H) {
      const pos = ORDEM.map((x) => r.blocos.findIndex((b) => b.funcao === x)).filter((i) => i >= 0);
      expect(pos).toEqual([...pos].sort((a, b) => a - b));
      expect(r.blocos[0].funcao === 'abertura' || r.blocos[0].funcao === 'prologo').toBe(true);
      for (const x of ['climax', 'resolucao', 'crise']) expect(r.blocos.some((b) => b.funcao === x), x).toBe(true);
      const ult = r.escalada.at(-1); expect(ult.desfecho).toBe(f.destino === 'fracasso' ? 'naoEPior' : 'sim');
      expect(['fecho', 'ganchoDeSequencia', 'perguntaAberta']).toContain(r.blocos.at(-1).funcao);
    }
  });
  it('BP-E02 cada tentativa é cena e sequela, e as funções entre elas saem do grafo com o motivo anotado', () => {
    for (const { r } of H) {
      expect(r.recusasCenaSequela).toEqual([]);
      const cs = criarCenaESequela(); for (const x of r.cenaSequela) expect((x.tipo === 'cena' ? cs.cena(x) : cs.sequela(x)).ok).toBe(true);
      expect(r.cenaSequela.filter((x) => x.tipo === 'cena').length).toBe(r.escalada.length);
      for (const b of r.blocos.filter((x) => x.vaga === 'interlúdio')) expect(b.motivo).toMatch(/^grafo: depois de \w+ \(afinidade [\d.]+, correlação [\d.]+\)/);
      for (const b of r.blocos.filter((x) => x.vaga === 'decisão')) expect(b.motivo).toMatch(/^deliberador: /);
    }
  });
  it('BP-E03 escreverProcedural escreve a partir da ficha do site, com rastro de escala, família, função, movimentos e motivo de cada bloco', () => {
    const r = escreverProcedural(FICHA_SITE); expect(r.erros).toEqual([]); expect(r.blocos.length).toBeGreaterThan(25); expect(r.texto).toMatch(/Yuki/);
    for (const b of r.blocos) { expect(['arco', 'sequencia', 'bloco']).toContain(b.escala); expect(b.nomeFamilia && b.funcao && b.motivo).toBeTruthy(); expect(b.movimentos.length).toBeGreaterThanOrEqual(4); expect(b.movimentos.some((m) => m.startsWith('nucleo:' + b.funcao + ':'))).toBe(true); }
    expect(r.texto).toBe(r.blocos.map((b) => b.texto).join('\n\n'));
    expect(escreverProcedural({ personagens: [] }, { auto: false }).erro).toMatch(/personagem/); /* VA-E01: sem auto: false, a aplicação preenche o elenco */
  });
});
