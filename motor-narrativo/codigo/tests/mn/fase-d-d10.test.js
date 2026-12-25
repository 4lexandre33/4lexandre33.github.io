// Programa MN · MN-D10 (sementes de decisão, de prosa e de ensaio)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { gerarObra } from '../../engine/src/obra.js';

const nomeDe = (N, x) => (typeof x === 'string' && x.startsWith('ent_') ? N.entidadePorId(x)?.nome ?? x : x);
/* eventos por cena, sem a ordem interna (a ordem dentro da cena é da prosa) */
const porCena = (o) => { const N = o.nucleoAPI; const m = {}; for (const e of N.eventos) { const k = `${e.instante.cap}:${e.instante.cena}`; (m[k] ||= []).push(`${e.tipo}:${Object.entries(e.papeis).map(([a, v]) => a + '=' + nomeDe(N, v)).sort().join(',')}`); } for (const k of Object.keys(m)) m[k].sort(); return m; };
const material = (o) => { const N = o.nucleoAPI; const E = N.estado; const nomes = (obj) => Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [nomeDe(N, k), typeof v === 'string' ? nomeDe(N, v) : v]).sort()); return { posse: nomes(E.posse), fisico: nomes(E.fisico), estado: nomes(E.estado), local: nomes(E.local), saber: Object.fromEntries(Object.entries(E.saber || {}).map(([f, l]) => [f, l.map((x) => nomeDe(N, x)).sort()]).sort()) }; };
const final = (op) => { let ck = null; const caps = []; for (const c of gerarObra({ ...op, checkpointNoFim: true, aoCheckpoint: (k) => { ck = k; } })) caps.push(c.texto); const rng = {}; const s = JSON.stringify(ck.dados); for (const m of s.matchAll(/"rng:([^"]+)":(-?\d+)/g)) rng[m[1]] = +m[2]; return { caps, rng }; };

describe('MN-D10', () => {
  it('MN-D10 Trocar só a semente de prosa muda o texto e mantém eventos, estado e sorteios materiais idênticos', () => {
    const op = { capitulos: 3, semente: 'd10', palavras: 900 };
    const a = M.escreverObra(op); const b = M.escreverObra({ ...op, sementes: { prosa: 'outra prosa' } });
    expect(b.capitulos.map((c) => c.texto)).not.toEqual(a.capitulos.map((c) => c.texto)); // o texto muda
    expect(porCena(b)).toEqual(porCena(a)); expect(Object.keys(porCena(a)).length).toBeGreaterThan(5); // os mesmos eventos em cada cena
    expect(material(b)).toEqual(material(a)); // o mesmo estado material no fim
    // entre duas sementes de prosa, os sorteios materiais (geradores de decisão) terminam no mesmo estado; os da prosa, não
    const fa = final({ ...op, sementes: { prosa: 'p1' } }), fb = final({ ...op, sementes: { prosa: 'p2' } }); expect(fb.caps).not.toEqual(fa.caps); const dec = Object.keys(fa.rng).filter((k) => /^(sub:|cascata|diretor)/.test(k));
    expect(dec.length).toBeGreaterThan(5); for (const k of dec) expect(fb.rng[k], k).toBe(fa.rng[k]); expect(fb.rng.obra).not.toBe(fa.rng.obra); expect(fb.rng.discurso).not.toBe(fa.rng.discurso);
    // trocar a semente de decisão muda os acontecimentos
    const c = M.escreverObra({ ...op, sementes: { decisao: 'outra decisão' } }); expect(porCena(c)).not.toEqual(porCena(a));
    // a semente de ensaio nunca toca a obra; sem `sementes`, a obra é a de antes (os hashes de controle não mudam)
    expect(M.escreverObra({ ...op, sementes: { ensaio: 'x' } }).capitulos.map((x) => x.texto)).toEqual(a.capitulos.map((x) => x.texto));
    expect(M.escreverObra({ ...op, sementes: { prosa: 'd10' } }).capitulos.map((x) => x.texto)).toEqual(a.capitulos.map((x) => x.texto)); // prosa igual à semente = nada muda
    // retomar com outras sementes é recusado (ou vira ramo), como qualquer outra mudança de configuração
    let ck = null; for (const _ of gerarObra({ ...op, capitulos: 2, checkpointACada: 1, sementes: { prosa: 'p1' }, aoCheckpoint: (k) => { if (k.meta.capitulo === 1) ck = JSON.parse(JSON.stringify(k)); } }));
    expect(() => { for (const _ of gerarObra({ ...op, capitulos: 2, retomar: ck, sementes: { prosa: 'p2' } })); }).toThrow(/sementes/);
  }, 300000);
});
