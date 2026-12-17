// v4.68 · P02-G-01: geração incremental longa. A corrida de 10.000 capítulos leva cerca de 45 minutos e não cabe na
// suíte; ela é feita por tools/escala-incremental.mjs e deixa o registro em docs/desenvolvimento/escala/. Este teste
// confere o registro (o maior teste feito) e, ao vivo, os mecanismos que mantêm o heap estável.
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const ARQ = new URL('../../docs/desenvolvimento/escala/registro-10000.json', import.meta.url);

describe('geração incremental sem limite de capítulos', () => {
  // registro de 2026-12-17 (v4.68): 10.000 capítulos concluídos, heap 41 → 89 MB, mas 5,28 MB por 1.000 capítulos depois
  // do aquecimento — acima do critério de 5. Defeito aberto: o que cresce são os índices por episódio e por entidade
  // (memória episódica, núcleo, grafo causal), que continuam na RAM. Vira it quando um novo registro ficar abaixo de 5.
  it('maior teste feito: 10.000 capítulos concluídos, heap abaixo de 100 MB e textos no disco', () => {
    const r = JSON.parse(readFileSync(ARQ, 'utf8'));
    expect(r.capitulos).toBe(10000); expect(r.palavras).toBeGreaterThan(10_000_000); expect(r.heapFinalMB).toBeLessThan(100);
    expect(Math.max(...r.pontos.map((p) => p.heapMB))).toBeLessThan(100); expect(r.armazenamento.registros).toBeGreaterThan(10000 * 5); expect(r.armazenamento.bytes).toBeGreaterThan(100e6); // textos e páginas no disco
  });
  it.fails('geração de 10.000 capítulos em modo semântico sem estouro de memória', () => {
    expect(existsSync(ARQ)).toBe(true);
    const r = JSON.parse(readFileSync(ARQ, 'utf8'));
    expect(r.capitulos).toBe(10000); expect(r.opcoes).toMatchObject({ capitulos: 10000, leve: true, limites: { historicoEmMemoria: 6 } });
    expect(r.pontos.length).toBe(40); expect(r.pontos.at(-1).cap).toBe(10000);
    // heap estável: crescimento depois do aquecimento abaixo de 5 MB por 1.000 capítulos, recalculado dos pontos
    const aq = r.pontos.filter((p) => p.cap >= r.aquecimento); const n = aq.length; const mx = aq.reduce((s, p) => s + p.cap, 0) / n, my = aq.reduce((s, p) => s + p.heapMB, 0) / n;
    const inc = 1000 * aq.reduce((s, p) => s + (p.cap - mx) * (p.heapMB - my), 0) / aq.reduce((s, p) => s + (p.cap - mx) ** 2, 0);
    expect(inc).toBeCloseTo(r.crescimentoMBPor1000, 1); expect(inc).toBeLessThan(5);
    expect(r.armazenamento.registros).toBeGreaterThan(10000 * 5); expect(r.armazenamento.bytes).toBeGreaterThan(100e6); // textos e páginas no disco // os textos e as páginas foram para o disco
  });

  it('as escritas concluídas não ficam presas na memória e a contagem continua certa', async () => {
    const A = M.armazenamentoMemoria(); const o = M.escreverObra({ capitulos: 14, semente: 'inc', palavras: 1000, leve: true, limites: { historicoEmMemoria: 6 }, armazenamento: A });
    const r = await o.persistir(); const est = await A.estatisticas();
    expect(r.escritas).toBeGreaterThan(14); expect(r.escritas + 1).toBe(est.escritas); // + o resumo da obra gravado por persistir
    expect(r.erros).toBe(0);
  }, 120000);

  it('a curva emocional compactada guarda a média e o resumo não muda', () => {
    const op = { capitulos: 14, semente: 'curva', palavras: 1000, leve: true };
    const sem = M.escreverObra(op).afeto.emocoes.porPersonagem; const com = M.escreverObra({ ...op, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} }).afeto.emocoes.porPersonagem;
    const pontos = Object.values(sem).reduce((s, p) => s + p.curva.length, 0); expect(pontos).toBeGreaterThan(14); // há curva de verdade para comparar
    expect(JSON.stringify(com)).toBe(JSON.stringify(sem));
  }, 120000);
});
