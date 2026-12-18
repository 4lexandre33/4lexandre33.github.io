// v4.68 · P02-G-01: geração incremental longa. A corrida de 10.000 capítulos leva cerca de 45 minutos e não cabe na
// suíte; ela é feita por tools/escala-incremental.mjs e deixa o registro em docs/desenvolvimento/escala/. Este teste
// confere o registro (o maior teste feito) e, ao vivo, os mecanismos que mantêm o heap estável.
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const ARQ = new URL('../../docs/desenvolvimento/escala/registro-10000.json', import.meta.url);

describe('geração incremental sem limite de capítulos', () => {
  // registros: v4.68 — 5,28 MB por 1.000 capítulos (acima do critério); v4.69 — 4,46 (entradas do índice dos blocos frios
  // no próprio bloco, curva emocional como número). Mesmas 11.517.185 palavras nas duas: o texto não mudou.
  it('maior teste feito: 10.000 capítulos concluídos, heap abaixo de 100 MB e textos no disco', () => {
    const r = JSON.parse(readFileSync(ARQ, 'utf8'));
    expect(r.capitulos).toBe(10000); expect(r.palavras).toBeGreaterThan(10_000_000); expect(r.heapFinalMB).toBeLessThan(100);
    expect(Math.max(...r.pontos.map((p) => p.heapMB))).toBeLessThan(100); expect(r.armazenamento.registros).toBeGreaterThan(10000 * 5); expect(r.armazenamento.bytes).toBeGreaterThan(100e6); // textos e páginas no disco
  });
  it('geração de 10.000 capítulos em modo semântico sem estouro de memória', () => {
    expect(existsSync(ARQ)).toBe(true);
    const r = JSON.parse(readFileSync(ARQ, 'utf8'));
    expect(r.capitulos).toBe(10000); expect(r.opcoes).toMatchObject({ capitulos: 10000, leve: true, limites: { historicoEmMemoria: 6 } });
    expect(r.pontos.length).toBe(40); expect(r.pontos.at(-1).cap).toBe(10000);
    // heap estável: crescimento depois do aquecimento abaixo de 5 MB por 1.000 capítulos, recalculado dos pontos
    const aq = r.pontos.filter((p) => p.cap >= r.aquecimento); const n = aq.length; const mx = aq.reduce((s, p) => s + p.cap, 0) / n, my = aq.reduce((s, p) => s + p.heapMB, 0) / n;
    const inc = 1000 * aq.reduce((s, p) => s + (p.cap - mx) * (p.heapMB - my), 0) / aq.reduce((s, p) => s + (p.cap - mx) ** 2, 0);
    expect(inc).toBeCloseTo(r.crescimentoMBPor1000, 1); expect(inc).toBeLessThan(5);
    expect(r.armazenamento.registros).toBeGreaterThan(10000 * 5); expect(r.armazenamento.bytes).toBeGreaterThan(100e6); expect(r.versaoMotor).toBe("4.69.0"); expect(r.palavras).toBe(11517185); // textos e páginas no disco; mesmas palavras da v4.68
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

  it('as entradas do índice dos blocos frios vão para o bloco e a recuperação não muda', async () => {
    const { criarMemoria } = await import('../../engine/src/memoria.js'); const { criarFrio } = await import('../../engine/src/frio.js');
    const mk = (bf) => { const Mm = criarMemoria({ frio: criarFrio(), normalizacaoFixa: 0.062, blocosFrios: bf, capsBlocoFrio: 20 });
      for (let c = 1; c <= 200; c++) { Mm.definirTrabalho({ cap: c }); for (let k = 0; k < 3; k++) Mm.gravar('G', { cap: c, oque: `treino ${c} ${k} com a espada no pátio ${c % 7}, antes da chuva ${c % 11}`, lugar: 'pátio', com: ['A'], importancia: 0.3 + (c % 5) / 20, pendente: c % 37 === 0 && k === 0 }); Mm.recuperar('G', { texto: 'espada', cap: c }); Mm.esfriar(c - 6); }
      return Mm; };
    const quente = mk(false), fria = mk(true); const ef = fria.blocosFrios(), eq = quente.blocosFrios();
    expect(ef.blocosComIndice).toBe(ef.blocos); expect(ef.blocos).toBeGreaterThanOrEqual(5);
    expect(ef.entradasNaRam).toBeLessThan(eq.entradasNaRam * 0.6); // as dos episódios congelados (os arquivados já não tinham) saíram da RAM
    const q = (Mm, ctx, v = false) => JSON.stringify(Mm.recuperar('G', { cap: 200, ...ctx }, { limite: 5, varredura: v }).map((x) => [x.ep.idx, x.R]));
    for (const t of ['antes da chuva 3', 'treino 41 espada', 'treino 12 0', 'pátio 5', 'nada disso aqui', 'chuva']) { const r = q(fria, { texto: t }); expect(r).toBe(q(quente, { texto: t })); expect(r).toBe(q(fria, { texto: t }, true)); }
    q(fria, { texto: 'nada disso aqui' }); expect(fria.blocosFrios().lidosNaUltimaConsulta).toBe(0); // termo que não está em bloco nenhum: o filtro evita a leitura
  });

  // v4.70 · P02-G-02: a corrida de 10 lotes de 1.000 (cada lote num processo, salvo em arquivo) contra a contínua leva
  // mais de uma hora; ela é feita por tools/escala-lotes.mjs e deixa o registro em docs/desenvolvimento/escala/.
  it('geração retomável em lotes (parar a cada N e continuar)', () => {
    const r = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/escala/lotes-10000.json', import.meta.url), 'utf8'));
    expect(r.capitulosContinua).toBe(10000); expect(r.capitulosLotes).toBe(10000); expect(r.tamanhoLote).toBe(1000);
    expect(r.resumoLotes).toBe(r.resumoContinua); expect(r.primeiraDiferenca).toBe(-1); expect(r.iguais).toBe(true); // a mesma obra (hash dos resumos)
    expect(r.porLote).toHaveLength(10); // sem regeneração: cada lote gera só os seus 1.000, a partir de onde o anterior parou
    r.porLote.forEach((x, k) => { expect(x.de).toBe(k * 1000 + 1); expect(x.ate).toBe((k + 1) * 1000); expect(x.gerados).toBe(1000); expect(x.resumo).toBe(x.resumoContinua); });
  });

  it('lotes ao vivo: sessões novas sobre os mesmos dados dão a obra contínua, sem refazer capítulo', async () => {
    const op = { capitulos: 45, semente: 'lote-vivo', palavras: 1000, leve: true, limites: { historicoEmMemoria: 6 } };
    const ref = []; { const it = M.gerarObra(op); let x; while (!(x = it.next()).done) ref.push(M.hashTexto(x.value.texto)); }
    const A = M.armazenamentoMemoria(); const { criarFrio, baseMemoria } = await import('../../engine/src/frio.js'); const base = baseMemoria();
    let salvo = null; const hs = []; const lotes = [];
    for (;;) { const r = await M.gerarLote(op, { salvo, tamanho: 20, armazenamento: A, frio: criarFrio(base) }); lotes.push([r.de, r.ate, r.gerados.length]); hs.push(...r.gerados.map((g) => g.hash)); if (r.fim) break; salvo = JSON.parse(JSON.stringify(r.salvo)); expect(salvo.capitulos.filter((c) => c.texto).length).toBeLessThanOrEqual(6); }
    expect(lotes).toEqual([[1, 20, 20], [21, 40, 20], [41, 45, 5]]); expect(hs).toEqual(ref);
    await expect(M.gerarLote(op, { armazenamento: A })).rejects.toThrow(/tamanho/);
    await expect(M.gerarLote({ ...op, capitulos: 50 }, { salvo: { capitulosPlanejados: 45 }, tamanho: 5, armazenamento: A })).rejects.toThrow(/planeja 45/);
  }, 300000);
});
