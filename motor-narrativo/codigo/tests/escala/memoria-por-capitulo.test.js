// v4.12 · BUG-031 — quanto cada estrutura cresce por capítulo (medido no checkpoint, com janela de memória e frio)
import { describe, it, expect, beforeAll } from 'vitest';
import { gerarObra } from '../../engine/src/obra.js';
import { hashTexto } from '../../engine/src/memoria.js';

const A = 40, B = 99; const op = { capitulos: B + 1, semente: 'custo', palavras: 1000, leve: true };
let cresc = {}, igual = false;
const medir = () => {
  const tam = {}; const hs = [];
  for (const c of gerarObra({ ...op, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {}, checkpointACada: 1, aoCheckpoint: (ck) => { if (ck.meta.capitulo !== A && ck.meta.capitulo !== B) return; const m = {}; for (const [k, v] of Object.entries(ck.dados.$o)) for (const [pk, pv] of Object.entries(v.$o.p.$o)) m[k + '.' + pk] = JSON.stringify(pv).length; tam[ck.meta.capitulo] = m; } })) hs.push(hashTexto(c.texto));
  const ref = []; for (const c of gerarObra(op)) ref.push(hashTexto(c.texto)); igual = ref.join() === hs.join();
  cresc = Object.fromEntries(Object.keys(tam[B]).map((k) => [k, (tam[B][k] - (tam[A][k] || 0)) / (B - A) / 1000])); // KB por capítulo
};
const kb = (...ks) => ks.reduce((a, k) => a + (cresc[k] || 0), 0);

describe('BUG-031: memória por capítulo', () => {
  beforeAll(medir, 900000);
  it('a janela de memória não muda a obra', () => { expect(igual).toBe(true); });
  it('relações temporais fechadas saem da RAM', () => { expect(kb('NUC.relacoes')).toBeLessThan(0.25); /* v4.11: 0,73; 0,12–0,21 conforme a história (a v4.16 mudou a escolha das lembranças) */ expect(kb('NUC.snapshots', 'NUC.violacoes', 'NUC.rejeitados')).toBeLessThan(0.1); /* v4.11: 0,73 + 0,60 */ });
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
