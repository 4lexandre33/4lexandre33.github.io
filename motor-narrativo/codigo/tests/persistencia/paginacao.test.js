// v4.66 · P02-E-01: obra paginada (janela de 6 capítulos na memória, textos no armazenamento) salva no capítulo 300 e
// retomada do 301 sem regenerar nada — o 301 sai igual ao da obra contínua.
import { describe, it, expect, beforeAll } from 'vitest';
import * as M from '../../engine/src/index.js';

const N = 301, K = 300;
const op = { capitulos: N, semente: 'pag', palavras: 800, leve: true, limites: { historicoEmMemoria: 6 } };
let ref = [], salvo = null, A = null, recentes = [];

describe('paginação e salvamento de obras paginadas', () => {
  beforeAll(async () => {
    { const it = M.gerarObra(op); let r; while (!(r = it.next()).done) ref.push(M.hashTexto(r.value.texto)); }
    A = M.armazenamentoMemoria(); const ctrl = {}; let ck = null, n = 0;
    const it = M.gerarObra({ ...op, armazenamento: A, controle: ctrl, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } }); let r;
    while (!(r = it.next()).done) { n++; recentes.push(r.value); if (recentes.length > 6) recentes.shift(); if (n === K) { ctrl.parar = true; ctrl.checkpoint = true; } }
    expect(r.value).toBeUndefined(); expect(n).toBe(K);
    await ctrl.persistido; // as escritas do armazenamento terminaram antes de guardar o salvo
    salvo = JSON.parse(JSON.stringify(M.salvarObraPaginada(ck, op, { recentes })));
  }, 600000);

  it('obra paginada salva e retomada sem regenerar capítulos antigos', async () => {
    // o salvo leva o hash dos 300, o texto só dos 6 recentes; os outros estão no armazenamento, com o mesmo hash
    expect(M.validarSalvo(salvo)).toEqual({ ok: true, erros: [] });
    expect(salvo.capitulosGerados).toBe(K); expect(salvo.hashes).toEqual(ref.slice(0, K));
    expect(salvo.capitulos.filter((c) => c.texto).length).toBe(6); expect(salvo.paginado.textosNoArmazenamento).toBe(294);
    for (const n of [1, 150, 294]) { const c = await A.get('capitulos', String(n).padStart(9, '0')); expect(M.hashTexto(c.texto)).toBe(salvo.hashes[n - 1]); }
    // retomada: só o 301 é gerado (nenhum capítulo antigo refeito), pelo checkpoint, igual ao contínuo
    const t0 = Date.now(); const novos = []; const it = M.retomarObra(salvo, M.gerarObra, { armazenamento: A }); let r;
    while (!(r = it.next()).done) novos.push(r.value);
    expect(novos.map((c) => c.numero)).toEqual([301]); expect(r.value.retomada).toEqual({ modo: 'checkpoint', capitulo: K });
    expect(M.hashTexto(novos[0].texto)).toBe(ref[K]);
    expect(Date.now() - t0).toBeLessThan(20000); // refazer 300 capítulos leva ~40 s; retomar leva menos de 1 s
  }, 120000);

  it('salvo paginado adulterado ou incoerente é recusado com motivo', () => {
    const errado = JSON.parse(JSON.stringify(salvo)); errado.hashes[10] = '00000000';
    expect(() => M.retomarObra(errado, M.gerarObra).next()).toThrow(/checkpoint não corresponde/);
    const recente = JSON.parse(JSON.stringify(salvo)); recente.capitulos[K - 1].texto += ' adulterado';
    expect(M.validarSalvo(recente).erros.join()).toMatch(/capítulo 300 alterado/);
    expect(() => M.salvarObraPaginada(null, op)).toThrow(/checkpoint/);
  });
});
