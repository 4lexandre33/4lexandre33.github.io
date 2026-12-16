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

// v4.27 · P02-D-02 / P02-D-03
import { verificarCheckpoint, lerCheckpoint } from '../../engine/src/serializacao.js';
const umSistema = (m, ref) => exporEstado({}, { m }, { x: [() => ref.x, (v) => { ref.x = v; }] });

describe('P02-D-02: versão do checkpoint', () => {
  it('checkpoint versionado com migração ou recusa explícita', () => {
    // recusa explícita, com motivo, sem tocar no estado
    const m = new Map([['a', 1]]); const r = { x: 5 }; const C = criarCheckpointer({ sistemas: { s: umSistema(m, r) }, versao: '2' });
    const ck = C.exportar({ capitulo: 1 }); m.set('b', 2); r.x = 9;
    let erro = null; try { C.restaurar({ ...ck, versao: '1' }); } catch (e) { erro = e; }
    expect(erro.message).toMatch(/outra versão do motor \(1; este é 2\)/); expect(erro.motivo).toBe('versao');
    expect([...m]).toEqual([['a', 1], ['b', 2]]); expect(r.x).toBe(9);
    expect(verificarCheckpoint({ ...ck, versao: '1' }, '2')).toMatchObject({ ok: false, motivo: 'versao', versao: '1' });
    expect(C.restaurar(ck)).toEqual({ capitulo: 1 }); expect([...m]).toEqual([['a', 1]]); expect(r.x).toBe(5);
  });
  it('restauração tudo-ou-nada: falha no meio repõe o estado de todos os subsistemas', () => {
    const m1 = new Map([['a', 1]]); const r1 = { x: 1 }; const m2 = new Map(); let quebra = false;
    const s2 = { _estado: () => ({ pinos: { m2 }, ler: () => ({}), escrever: () => { if (quebra) throw new Error('falha de escrita'); } }) };
    const C = criarCheckpointer({ sistemas: { s1: umSistema(m1, r1), s2 }, versao: 'v' }); const ck = C.exportar({});
    m1.set('novo', 7); r1.x = 42; m2.set('k', 3); quebra = true;
    expect(() => C.restaurar(ck)).toThrow(/falha de escrita/);
    expect([...m1]).toEqual([['a', 1], ['novo', 7]]); expect(r1.x).toBe(42); expect([...m2]).toEqual([['k', 3]]);
    quebra = false; C.restaurar(ck); expect([...m1]).toEqual([['a', 1]]); expect(r1.x).toBe(1); expect([...m2]).toEqual([]);
  });
  it('obra: checkpoint de outra versão é migrado refazendo e conferindo; corrompido ou de outra obra é recusado antes de restaurar', () => {
    let ck = null; const ctl = { checkpoint: false, parar: false };
    const it2 = M.gerarObra({ ...op, controle: ctl, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } }); const caps = [it2.next().value, it2.next().value];
    ctl.checkpoint = ctl.parar = true; it2.next();
    const salvo = { tipo: 'motor-narrativo/obra', versaoSalvo: 1, opcoes: op, capitulosPlanejados: 6, capitulosGerados: 2, hashes: caps.map((c) => M.hashTexto(c.texto)), capitulos: [], checkpoint: { ...ck, versao: '4.25.0' } };
    const it3 = M.retomarObra(salvo, M.gerarObra); const resto = []; let r; while (!(r = it3.next()).done) resto.push(r.value);
    const direto = corre(op); expect(resto.map((c) => M.hashTexto(c.texto))).toEqual(direto.hs.slice(2));
    expect(r.value.retomada).toMatchObject({ modo: 'migrada', de: '4.25.0', capitulo: 2 });
    // o motor novo não reproduz o texto salvo → recusa clara, sem continuar
    expect(() => [...M.retomarObra({ ...salvo, hashes: [salvo.hashes[0], '00000000'], checkpoint: { ...salvo.checkpoint, meta: { ...ck.meta, hashes: [salvo.hashes[0], '00000000'] } } }, M.gerarObra)]).toThrow(/não reproduz o capítulo 2/);
    const corrompido = { ...ck, meta: { ...ck.meta, semente: 'outra' } };
    expect(() => [...M.retomarObra({ ...salvo, checkpoint: corrompido }, M.gerarObra)]).toThrow(/checkpoint recusado: checkpoint corrompido/);
    let e = null; try { M.gerarObra({ ...op, capitulos: 9, retomar: ck }).next(); } catch (x) { e = x; } expect(e.motivo).toBe('obra');
    const fim = [...M.retomarObra({ ...salvo, checkpoint: ck }, M.gerarObra)]; expect(fim.map((c) => c.numero)).toEqual([3, 4, 5, 6]);
  }, 400000);
});

describe('P02-D-03: integridade do checkpoint', () => {
  it('checkpoint corrompido detectado pelo hash', () => {
    let ck = null; const it2 = M.gerarObra({ capitulos: 2, semente: 'ck-byte', palavras: 600, checkpointACada: 1, aoCheckpoint: (c) => { ck ??= c; } }); it2.next(); it2.next();
    const texto = JSON.stringify(ck); const original = JSON.parse(texto); expect(lerCheckpoint(texto, M.VERSAO_CHECKPOINT).ok).toBe(true);
    let s = 12345; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 2 ** 32; };
    const posicoes = [...Array(400)].map(() => Math.floor(rnd() * texto.length)); posicoes.push(texto.indexOf('"meta"') + 12, texto.indexOf('"hash"') + 9, texto.length - 3);
    let recusas = 0;
    for (const p of posicoes) {
      const c0 = texto.charCodeAt(p); const troca = String.fromCharCode(c0 === 0x30 ? 0x31 : c0 === 0x7a ? 0x79 : c0 + 1);
      const alterado = texto.slice(0, p) + troca + texto.slice(p + 1);
      let r; expect(() => { r = lerCheckpoint(alterado, M.VERSAO_CHECKPOINT); }).not.toThrow();
      if (r.ok) expect(r.ck).toEqual(original); // só passa se o conteúdo é o mesmo (ex.: é por é)
      else { recusas++; expect(['corrompido', 'versao', 'formato']).toContain(r.motivo); expect(r.erro).toMatch(/checkpoint/); }
    }
    expect(recusas).toBeGreaterThan(posicoes.length * 0.95);
    // no motor: recusa com motivo, antes de restaurar qualquer coisa
    const ruim = JSON.parse(texto); ruim.meta.capitulo = 2; let e = null;
    try { M.gerarObra({ capitulos: 2, semente: 'ck-byte', palavras: 600, retomar: ruim }).next(); } catch (x) { e = x; }
    expect(e).toBeInstanceOf(Error); expect(e.motivo).toBe('corrompido'); expect(e.message).toMatch(/hash não confere/);
    expect(lerCheckpoint('{"formato":', M.VERSAO_CHECKPOINT)).toMatchObject({ ok: false, motivo: 'corrompido' });
  }, 240000);
});

// v4.57 · P02-D-01: todos os sorteadores (o da prosa, os por subsistema, os dos módulos) vão no checkpoint; retomar em
// qualquer ponto dá a mesma obra
describe('P02-D-01', () => {
  it('checkpoint inclui o estado de todos os RNG por subsistema', () => {
    const N = 60, base = { capitulos: N, semente: 'rng-sub', palavras: 800, leve: true };
    // 10 pontos sorteados (semente fixa) entre 1 e N−1; o capítulo 50 troca a geração da memória de moldes
    const g = M.gerador('pontos-de-retomada'); const pontos = new Set(); while (pontos.size < 10) pontos.add(1 + Math.floor(g() * (N - 1)));
    const cks = {}; const cont = []; let fimC = null;
    { const it = M.gerarObra({ ...base, checkpointACada: 1, aoCheckpoint: (x) => { if (pontos.has(x.meta.capitulo)) cks[x.meta.capitulo] = JSON.parse(JSON.stringify(x)); } }); let r; while (!(r = it.next()).done) cont.push(M.hashTexto(r.value.texto)); fimC = r.value; }
    // todos os sorteadores nomeados estão no checkpoint (o da prosa, os sete por subsistema e os dos módulos)
    const chaves = new Set(JSON.stringify(cks[[...pontos][0]].dados).match(/rng:[a-zA-Z:]+/g));
    for (const n of ['obra', 'mundo', ...M.SUBSISTEMAS_DECISAO.map((x) => 'sub:' + x), 'discurso', 'dialogo', 'focal', 'cascata', 'diretor']) expect(chaves.has('rng:' + n), n).toBe(true);
    const hC = M.hashHistoria(fimC.nucleoAPI, { ate: N });
    for (const p of [...pontos].sort((a, b) => a - b)) {
      const it = M.gerarObra({ ...base, retomar: cks[p] }); const hs = []; let r; while (!(r = it.next()).done) hs.push(M.hashTexto(r.value.texto));
      expect(hs, 'retomada no capítulo ' + p).toEqual(cont.slice(p));
      expect(M.hashHistoria(r.value.nucleoAPI, { ate: N }), 'história, retomada no capítulo ' + p).toBe(hC);
    }
  }, 600000);
});
