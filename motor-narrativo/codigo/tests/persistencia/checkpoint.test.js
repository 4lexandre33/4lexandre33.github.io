// v4.3 · P02-D / BUG-030 / P15-C: checkpoint completo e retomada sem regenerar.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { codificar, decodificar, criarCheckpointer, exporEstado, fabricar } from '../../engine/src/serializacao.js';

const corre = (o) => { const it = M.gerarObra(o); const caps = []; let r; while (!(r = it.next()).done) caps.push(r.value); return { caps, hs: caps.map((c) => M.hashTexto(c.texto)), fim: r.value }; };
const op = { capitulos: 6, semente: 'ck-teste', palavras: 900 };

describe('serialização de grafos de estado', () => {
  it('preserva Map, Set, ciclos, referências compartilhadas e valores especiais', () => {
    const a = { n: 1 }; const raiz = { m: new Map([[a, 'x'], ['k', a]]), s: new Set([a, 2]), l: [a, a], esp: [NaN, -0, Infinity, undefined], d: new Date(5) }; raiz.ciclo = raiz;
    const r = decodificar(JSON.parse(JSON.stringify(codificar(raiz))));
    expect(r.ciclo).toBe(r); expect(r.l[0]).toBe(r.l[1]); expect(r.m.get('k')).toBe(r.l[0]); expect([...r.m.keys()][0]).toBe(r.l[0]); expect(r.s.has(r.l[0])).toBe(true);
    expect(Number.isNaN(r.esp[0])).toBe(true); expect(Object.is(r.esp[1], -0)).toBe(true); expect(r.esp[2]).toBe(Infinity); expect(r.esp[3]).toBeUndefined(); expect(r.d.getTime()).toBe(5);
  });
  it('pino é preenchido no lugar (quem guardou a referência vê o estado restaurado)', () => {
    const vivo = new Map([['velho', 1]]); const alvo = new Map([['lixo', 0]]);
    const cod1 = codificar({ c: new Map([['novo', 2]]) }, { pinos: new Map([[vivo, 'c']]) }); // outro Map: não é pino
    expect(decodificar(JSON.parse(JSON.stringify(cod1)), { pinos: new Map([['c', alvo]]) }).c).not.toBe(alvo);
    const cod2 = codificar({ c: vivo }, { pinos: new Map([[vivo, 'c']]) }); const r2 = decodificar(JSON.parse(JSON.stringify(cod2)), { pinos: new Map([['c', alvo]]) });
    expect(r2.c).toBe(alvo); expect([...alvo]).toEqual([['velho', 1]]);
  });
  it('função criada em execução sem nome é recusada; função nomeada é recriada pela fábrica', () => {
    expect(() => decodificar(JSON.parse(JSON.stringify(codificar({ f: () => 1 }))))).toThrow(/função viva/);
    const FAB = { soma: (k) => (x) => x + k }; const f = fabricar(FAB, 'soma', 3);
    const r = decodificar(JSON.parse(JSON.stringify(codificar({ f }))), { fabricas: FAB }); expect(r.f(4)).toBe(7);
  });
  it('checkpointer recusa formato, versão e hash errados', () => {
    const s = exporEstado({}, { m: new Map() }, { n: [() => 1, () => {}] });
    const C = criarCheckpointer({ sistemas: { s }, versao: '1' }); const ck = C.exportar({ capitulo: 0 });
    expect(() => C.restaurar({ ...ck, formato: 'x' })).toThrow(/formato/); expect(() => C.restaurar({ ...ck, versao: '2' })).toThrow(/versão/);
    expect(() => C.restaurar({ ...ck, dados: { ...ck.dados, $id: 99 } })).toThrow(/corrompido/); expect(C.restaurar(ck).capitulo).toBe(0);
  });
});

describe('checkpoint completo da obra (BUG-030, P02-D)', () => {
  it('retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores', () => {
    let ck = null; const a = corre({ ...op, checkpointACada: 3, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
    expect(ck.meta.capitulo).toBe(3); expect(ck.meta.hashes).toEqual(a.hs.slice(0, 3));
    const b = corre({ ...op, retomar: ck });
    expect(b.caps[0].numero).toBe(4); expect(b.hs).toEqual(a.hs.slice(3));
    expect(b.fim.capitulos.length).toBe(6); expect(b.fim.capitulos.map((c) => M.hashTexto(c.texto))).toEqual(a.hs);
  }, 240000);
  it('retomarObra usa o checkpoint do salvo; checkpoint que não bate com o salvo é recusado', () => {
    // parada a pedido (o botão "parar" do site): pede checkpoint e parada depois do 2º capítulo
    let ck = null; const ctl = { checkpoint: false, parar: false };
    const it2 = M.gerarObra({ ...op, controle: ctl, aoCheckpoint: (c) => { ck = c; } }); const c1 = it2.next().value; const c2 = it2.next().value;
    ctl.checkpoint = ctl.parar = true; expect(it2.next().done).toBe(true); expect(ck.meta.capitulo).toBe(2);
    const salvo = { tipo: 'motor-narrativo/obra', versaoSalvo: 1, opcoes: op, capitulosPlanejados: 6, capitulosGerados: 2, hashes: [c1, c2].map((c) => M.hashTexto(c.texto)), capitulos: [], checkpoint: JSON.parse(JSON.stringify(ck)) };
    const resto = [...M.retomarObra(salvo, M.gerarObra)]; expect(resto.map((c) => c.numero)).toEqual([3, 4, 5, 6]);
    const direto = corre(op); expect(resto.map((c) => M.hashTexto(c.texto))).toEqual(direto.hs.slice(2));
    expect(() => [...M.retomarObra({ ...salvo, hashes: ['00000000', salvo.hashes[1]] }, M.gerarObra)]).toThrow(/não corresponde/);
  }, 240000);
  it('checkpoint de obra com outro número de capítulos é recusado', () => {
    let ck = null; corre({ ...op, capitulos: 3, checkpointACada: 2, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
    expect(() => M.gerarObra({ ...op, retomar: ck }).next()).toThrow(/capítulos/);
  }, 120000);
  it('janela de histórico + checkpoint: retomada continua idêntica', () => {
    const o = { ...op, capitulos: 7, limites: { historicoEmMemoria: 2 }, arquivarHistorico: () => {} };
    let ck = null; const a = corre({ ...o, checkpointACada: 4, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
    expect(corre({ ...o, retomar: ck }).hs).toEqual(a.hs.slice(4));
  }, 240000);
});
