// v4.12 · BUG-031 — quanto cada estrutura cresce por capítulo (medido no checkpoint, com janela de memória e frio)
import { describe, it, expect, beforeAll } from 'vitest';
import { gerarObra } from '../../engine/src/obra.js';
import { hashTexto } from '../../engine/src/memoria.js';

const A = 40, B = 99; const op = { capitulos: B + 1, semente: 'custo', palavras: 1000, leve: true };
let cresc = {}, igual = false;
const medir = () => {
  const tam = {}; const pico = {}; const hs = [];
  for (const c of gerarObra({ ...op, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {}, checkpointACada: 1, aoCheckpoint: (ck) => { { const n = ck.meta.capitulo; const t = JSON.stringify(ck.dados.$o.NUC?.$o.p.$o.snapshots ?? null).length; if (n <= A) pico[A] = Math.max(pico[A] || 0, t); if (n <= B) pico[B] = Math.max(pico[B] || 0, t); } if (ck.meta.capitulo !== A && ck.meta.capitulo !== B) return; const m = {}; for (const [k, v] of Object.entries(ck.dados.$o)) for (const [pk, pv] of Object.entries(v.$o.p.$o)) m[k + '.' + pk] = JSON.stringify(pv).length; tam[ck.meta.capitulo] = m; } })) hs.push(hashTexto(c.texto));
  const ref = []; for (const c of gerarObra(op)) ref.push(hashTexto(c.texto)); igual = ref.join() === hs.join();
  // v4.65: os snapshots do núcleo são renovados de tempos em tempos (o tamanho volta a ~1 KB num capítulo qualquer); medir
  // no instante A e no instante B dependia de onde a renovação caía. O crescimento conta o pico até A e o pico até B.
  tam[A]['NUC.snapshots'] = pico[A]; tam[B]['NUC.snapshots'] = pico[B];
  cresc = Object.fromEntries(Object.keys(tam[B]).map((k) => [k, (tam[B][k] - (tam[A][k] || 0)) / (B - A) / 1000])); // KB por capítulo
};
const kb = (...ks) => ks.reduce((a, k) => a + (cresc[k] || 0), 0);

describe('BUG-031: memória por capítulo', () => {
  beforeAll(medir, 900000);
  it('a janela de memória não muda a obra', () => { expect(igual).toBe(true); });
  it('relações temporais fechadas saem da RAM', () => { expect(kb('NUC.relacoes')).toBeLessThan(0.35); /* v4.11: 0,73; 0,12–0,21 conforme a história (a v4.16 mudou a escolha das lembranças); v4.44: 0,28 nesta história. Por regressão em 3 histórias: fluxo antigo 0,06/0,33/0,10, fluxo invertido 0,32/0,18/0,22 KB/cap — varia com a história, sem tendência clara */ expect(kb('NUC.snapshots', 'NUC.violacoes', 'NUC.rejeitados')).toBeLessThan(0.12); /* v4.11: 0,73 + 0,60; v4.21: < 0,1; v4.22: 0,10 — a proveniência do saber e as crenças entraram no estado do núcleo (P04-D) e vão nos snapshots */ });
  it('entidades do núcleo de coisas fora de cena vão para o frio', () => { expect(kb('NUC.entidades')).toBeLessThan(0.45); /* v4.11: 1,28; meta 0,3 com porInstancia (0,95, ainda não reduzido) */ });
  it('contagem de uso de moldes com janela e decaimento calibrado', () => { expect(kb('OBRA.usoMolde')).toBeLessThan(1.0); /* v4.11: 1,45; meta: limitado (precisa de A/B) */ });
  it('crescimento total (sem o conteúdo do frio) caiu em relação à v4.11 (15,3 KB/cap)', () => { const t = Object.entries(cresc).filter(([k]) => !k.startsWith('FRIO.')).reduce((a, [, v]) => a + v, 0); expect(t).toBeLessThan(8.5); /* v4.12: 10,9; v4.14: 7,8 */ });
  it('metadados de capítulos, memórias do mundo e planos arquivados', () => { expect(kb('OBRA.capitulos')).toBeLessThan(0.45); expect(kb('NI.ritmo')).toBeLessThan(0.15); /* enche até 60 e para */ expect(kb('MW.vistosBloq')).toBeLessThan(0.05); expect(kb('E.O')).toBeLessThan(0.3); expect(kb('OBRA.usadas')).toBeLessThan(0.05); expect(kb('OB.usados', 'OB.gatilhos')).toBeLessThan(0.05); expect(kb('AG.A')).toBeLessThan(0.2); expect(kb('GC.saida')).toBeLessThan(0.05); /* v4.14: frases recentes podadas a cada capítulo, obstáculos no frio, ações fora de cena antigas, arestas de saída de eventos esquecidos */ });
});

import { criarMemoria } from '../../engine/src/memoria.js';
import { criarFrio } from '../../engine/src/frio.js';
describe('BUG-031-04: episódios arquivados saem inteiros para o frio', () => {
  it('memória episódica: campos quentes mínimos e índice paginado', () => {
    const montar = (frio) => { const M = criarMemoria({ frio }); let x = 7; const r = () => ((x = (x * 48271) % 2147483647) / 2147483647);
      const pal = ['espada', 'chuva', 'templo', 'mestre', 'rio', 'segredo', 'pacto', 'lanterna', 'ponte', 'corvo'];
      for (let c = 1; c <= 80; c++) { M.definirTrabalho({ cap: c }); for (let k = 0; k < 6; k++) M.gravar(['G', 'B'][k % 2], { cap: c, oque: `${pal[Math.floor(r() * 10)]} e ${pal[Math.floor(r() * 10)]}`, resultado: r() < 0.5 ? 'sim' : 'nao', lugar: pal[k], importancia: r() < 0.7 ? 0.3 : 0.8, emo: r() < 0.7 ? 0.2 : 0.9, pendente: r() < 0.05 }); if (frio) M.esfriar(c - 2); }
      return M; };
    const quente = montar(null), fria = montar(criarFrio());
    const arq = fria.episodios.filter((e) => e.arq || e.seg).length; expect(arq).toBeGreaterThan(50); // arquivados ou em segmento (dono ocioso)
    const ix = (m) => JSON.stringify([...m._estado().pinos.indice].map(([d, t]) => [d, [...t].map(([w, p]) => [w, [...p]])])).length; const tamQ = JSON.stringify(quente.episodios).length + ix(quente), tamF = JSON.stringify(fria.episodios).length + ix(fria);
    expect(tamF).toBeLessThan(tamQ * 0.8); // medido: −23% neste cenário (episódios + índice)
    for (const ctx of [{ texto: 'espada templo' }, { texto: 'corvo segredo', lugar: 'rio' }, { texto: 'chuva', incluirArquivados: true }, { texto: 'pacto ponte mestre', incluirArquivados: true }])
      for (const d of ['G', 'B']) { const a = quente.recuperar(d, { cap: 80, ...ctx }, { limite: 6 }), b = fria.recuperar(d, { cap: 80, ...ctx }, { limite: 6 }); expect(b.map((x) => [x.ep.idx, x.R])).toEqual(a.map((x) => [x.ep.idx, x.R])); expect(b.map((x) => x.ep.oque)).toEqual(a.map((x) => x.ep.oque)); }
  });
});

describe('BUG-031-08: lembranças e episódios de quem não é consultado', () => {
  it('lembranças e episódios importantes com índice por lugar e pessoa no frio', () => {
    expect(kb('MW.memorias')).toBeLessThan(0.45); // v4.14: 0,64 — no padrão, as lembranças do mundo só servem à exportação (as 60 últimas)
    expect(kb('MEM.indice')).toBeLessThan(0.35); // v4.14: 0,59 — os donos não consultados vão em segmentos para o frio e voltam na primeira consulta
  });
});

describe('BUG-031-09: escala fixa na similaridade', () => {
  it('recuperação do protagonista com normalização fixa e blocos frios podados pela cota', () => {
    const montar = (norm, extra) => { const M = criarMemoria({ normalizacaoFixa: norm }); M.definirTrabalho({ cap: 10 });
      M.gravar('G', { cap: 1, oque: 'a ponte de pedra caiu', importancia: 0.6 }); M.gravar('G', { cap: 2, oque: 'o mestre falou da ponte', importancia: 0.5 });
      if (extra) M.gravar('G', { cap: 3, oque: 'ponte pedra ponte pedra ponte pedra', importancia: 0.5 }); return M; };
    const sim = (M) => M.recuperar('G', { texto: 'ponte de pedra', cap: 10 }, { limite: 5 }).find((x) => x.ep.oque === 'a ponte de pedra caiu').comp.sim;
    // com o máximo da consulta, a nota de um episódio muda quando outro episódio aparece; com a escala fixa, só muda pelo
    // que é da própria consulta (o teto sobe um pouco porque o df global muda)
    expect(Math.abs(sim(montar(null, false)) - sim(montar(null, true)))).toBeGreaterThan(0.1);
    expect(Math.abs(sim(montar(0.062, false)) - sim(montar(0.062, true)))).toBeLessThan(0.08);
    for (const x of montar(0.062, true).recuperar('G', { texto: 'ponte de pedra', cap: 10 })) expect(x.comp.sim).toBeLessThanOrEqual(1);
  });
});

// v4.18 · BUG-031-06 — o critério da tarefa: (ck[300] − ck[150]) / 150 < 3 KB, com o frio em arquivo (o conteúdo frio
// não entra no checkpoint) e registro por estrutura
describe('BUG-031-06: crescimento total abaixo de 3 KB por capítulo (300 capítulos)', () => {
  const C1 = 150, C2 = 300; let total = {}, por = {}, ent = null;
  beforeAll(async () => {
    const { criarFrio, baseArquivo } = await import('../../engine/src/frio.js'); const { mkdtempSync, rmSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const dir = mkdtempSync(join(tmpdir(), 'b31-06-')); try {
      const frio = criarFrio(await baseArquivo(join(dir, 'obra.frio')));
      const it = gerarObra({ capitulos: C2 + 1, semente: 'custo', palavras: 1000, leve: true, frio, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {}, checkpointACada: C1, aoCheckpoint: (ck) => {
        const c = ck.meta.capitulo; if (c !== C1 && c !== C2) return; total[c] = JSON.stringify(ck).length; const m = {};
        for (const [k, v] of Object.entries(ck.dados.$o)) for (const [pk, pv] of Object.entries(v.$o.p.$o)) m[k + '.' + pk] = JSON.stringify(pv).length; por[c] = m;
      } });
      let r; while (!(r = it.next()).done); ent = r.value;
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }, 600000);
  const d = (k) => ((por[C2][k] || 0) - (por[C1][k] || 0)) / (C2 - C1) / 1000;
  it('(ck[300] − ck[150]) / 150 < 3 KB, com o registro por estrutura', () => {
    const g = (total[C2] - total[C1]) / (C2 - C1) / 1000; expect(g).toBeLessThan(3); // v4.11: ~13; v4.17: ~6,5; v4.18: 2,90; v4.19: 2,51; v4.20: 2,39
    const reg = Object.keys(por[C2]).map((k) => [k, d(k)]).sort((a, b) => b[1] - a[1]); expect(reg.length).toBeGreaterThan(50);
    expect(reg[0][1]).toBeLessThan(0.5); // nenhuma estrutura sozinha passa de meio KB por capítulo
  });
  it('BUG-031-01: entidades + porInstancia do núcleo crescem menos de 0,3 KB/cap e a entidade arquivada continua achável pelo id', () => {
    expect(d('NUC.entidades') + d('NUC.porInstancia')).toBeLessThan(0.3);
    expect(ent.nucleo).toBeTruthy();
  });
  it('BUG-031-01: com frio, o objetivo encerrado sai da RAM do núcleo e continua achável pelo id', async () => {
    const M = await import('../../engine/src/index.js'); const { criarFrio } = await import('../../engine/src/frio.js'); const F = criarFrio();
    const N = M.criarNucleo({ personagens: { A: { nome: 'A' } }, frio: F }); const o = N.entidade('obj:treinar', { nome: 'treinar o Azul', classe: 'objetivo' });
    N.emitir('objetivo', { objetivo: o, estado: 'ativo' }); N.emitir('objetivo', { objetivo: o, estado: 'concluido' }); N.paginarRelacoes(99);
    expect(N._estado().pinos.entidades.has(o)).toBe(false); expect(N._estado().pinos.entidadesFora.size).toBe(0);
    expect(N.entidadePorId(o)).toEqual({ id: o, nome: 'treinar o Azul', classe: 'objetivo', arquivada: true });
  });
  it('BUG-031-04: episódios e índice da memória crescem menos de 0,5 KB/cap (sem contar a tabela de textos repetidos do checkpoint)', () => {
    expect(d('MEM.eps') + d('MEM.indice')).toBeLessThan(0.5);
  });
  it('BUG-031-08: lembranças do mundo, episódios e índice, cada um abaixo de 0,3 KB/cap', () => {
    for (const k of ['MW.memorias', 'MEM.eps', 'MEM.indice']) expect(d(k), k).toBeLessThan(0.3);
  });
  it('BUG-031-05: capítulos, plano, ritmo e lembranças do mundo limitados', () => {
    expect(d('OBRA.capitulos')).toBeLessThan(0.05); expect(d('OBRA.plano')).toBeLessThan(0.01); expect(d('NI.ritmo')).toBeLessThan(0.01); expect(d('MW.memorias')).toBeLessThan(0.1);
  });
  it('BUG-031-03: contagem de uso de moldes limitada (gerações de 50 capítulos): não cresce entre 150 e 300', () => {
    expect(d('OBRA.usoMolde') + d('OBRA.usoMoldeVelho')).toBeLessThan(0.1);
  });
});

describe('v4.18 · retomada depois da troca de geração dos moldes e com o índice do frio em segmentos', () => {
  it('checkpoint no capítulo 120 retoma idêntico', () => {
    const K = 120, op = { capitulos: K + 6, semente: 'ret', palavras: 900, leve: true, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} };
    const hs = []; let ck = null; for (const c of gerarObra({ ...op, checkpointACada: K, aoCheckpoint: (x) => { if (x.meta.capitulo === K) ck = JSON.parse(JSON.stringify(x)); } })) hs.push(hashTexto(c.texto));
    const hr = []; for (const c of gerarObra({ ...op, retomar: ck })) hr.push(hashTexto(c.texto)); expect(hr).toEqual(hs.slice(K));
  }, 600000);
});

// v4.20 · BUG-031-07 — inventário de lugar fora de cena no frio, de volta na mesma ordem ao voltar
describe('BUG-031-07: inventário de lugares fora de cena no frio', () => {
  it('coisas de lugares não visitados há 6 capítulos saem da RAM e a obra (texto, núcleo, mundo, retomada) fica idêntica', () => {
    const op = { capitulos: 70, semente: 'inv07', palavras: 1000, leve: true, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} };
    const rodar = (exp) => { const hs = []; let frios = 0, quentes = 0; const it = gerarObra({ ...op, experimento: exp, checkpointACada: 10, aoCheckpoint: (ck) => {
      const W = ck.dados.$o.G.$o.p.$o.MUNDO.$o.W.$o; const s = JSON.stringify(W.lugares); if (s.includes('frioInv')) frios++; quentes += s.length; // soma dos checkpoints (o máximo pode cair num capítulo sem lugar frio)
    } }); let r; while (!(r = it.next()).done) hs.push(hashTexto(r.value.texto)); return { hs, fim: r.value, frios, quentes }; };
    const a = rodar({ inventarioQuente: true }), b = rodar({});
    expect(b.hs).toEqual(a.hs);
    expect(JSON.stringify(b.fim.nucleo)).toBe(JSON.stringify(a.fim.nucleo)); // mesmas entidades e identidades no núcleo
    const sem = (m) => JSON.stringify({ ...m, contagem: { ...m.contagem, lugaresAquecidos: undefined } });
    expect(sem(b.fim.mundo)).toBe(sem(a.fim.mundo)); // mesmo inventário, na mesma ordem, com os mesmos estados
    expect(a.frios).toBe(0); expect(b.frios).toBeGreaterThan(0); expect(b.fim.mundo.contagem.lugaresAquecidos).toBeGreaterThan(0);
    expect(b.quentes).toBeLessThan(a.quentes);
  }, 600000);
});

// v4.20 · BUG-031-09 — blocos frios do protagonista: ficam no frio e só são lidos quando a cota pode entrar no Top-K
describe('BUG-031-09: blocos antigos de quem está ativo no frio, lidos só pela cota', () => {
  it('recuperação igual à da memória toda quente e à varredura; consulta sem termo em comum não lê bloco frio', async () => {
    const { criarMemoria } = await import('../../engine/src/memoria.js'); const { criarFrio } = await import('../../engine/src/frio.js');
    const mk = (bf) => { const M = criarMemoria({ frio: criarFrio(), normalizacaoFixa: 0.062, blocosFrios: bf, capsBlocoFrio: 20 });
      for (let c = 1; c <= 200; c++) { M.definirTrabalho({ cap: c }); for (let k = 0; k < 3; k++) M.gravar('G', { cap: c, oque: `treino ${c} ${k} com a espada no pátio ${c % 7}`, lugar: 'pátio', com: ['A'], importancia: 0.3 + (c % 5) / 20, pendente: c % 37 === 0 && k === 0 }); M.recuperar('G', { texto: 'espada', cap: c }); M.esfriar(c - 6); }
      return M; };
    const quente = mk(false), fria = mk(true); expect(fria.blocosFrios().blocos).toBeGreaterThanOrEqual(5); expect(quente.blocosFrios().blocos).toBe(0);
    const q = (M, ctx, v = false) => JSON.stringify(M.recuperar('G', { cap: 200, ...ctx }, { limite: 5, varredura: v }).map((x) => [x.ep.idx, x.R, x.ep.oque]));
    for (const ctx of [{ texto: 'chuva no telhado' }, { texto: 'treino 150 espada' }, { texto: 'treino 12 0' }, { texto: 'pátio', lugar: 'pátio', presentes: ['A'] }]) {
      const r = q(fria, ctx); expect(r).toBe(q(quente, ctx)); expect(r).toBe(q(fria, ctx, true));
    }
    q(fria, { texto: 'chuva no telhado' }); expect(fria.blocosFrios().lidosNaUltimaConsulta).toBe(0); // nenhum termo em comum e a cota não alcança o K-ésimo
    q(fria, { texto: 'treino 12 0' }); expect(fria.blocosFrios().lidosNaUltimaConsulta).toBeGreaterThan(0); // termo em comum: o bloco é lido
  });
  it('na obra: há blocos frios, a obra é idêntica à com tudo quente e a retomada no meio deles é idêntica', () => {
    const op = { capitulos: 130, semente: 'b09', palavras: 900, leve: true, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} };
    const rodar = (exp, extra = {}) => { const hs = []; const it = gerarObra({ ...op, experimento: exp, ...extra }); let r; while (!(r = it.next()).done) hs.push(hashTexto(r.value.texto)); return { hs, fim: r.value }; };
    let ck = null; const b = rodar({}, { checkpointACada: 120, aoCheckpoint: (x) => { if (x.meta.capitulo === 120) ck = JSON.parse(JSON.stringify(x)); } });
    const blocos = (ck.dados.$o.MEM.$o.p.$o.BFR.$m || ck.dados.$o.MEM.$o.p.$o.BFR.$L || []).length; expect(blocos).toBeGreaterThan(0);
    const a = rodar({ blocosQuentes: true }); expect(b.hs).toEqual(a.hs); expect(JSON.stringify(b.fim.memoria)).toBe(JSON.stringify(a.fim.memoria));
    const hr = []; for (const c of gerarObra({ ...op, retomar: ck })) hr.push(hashTexto(c.texto)); expect(hr).toEqual(b.hs.slice(120));
  }, 900000);
});
