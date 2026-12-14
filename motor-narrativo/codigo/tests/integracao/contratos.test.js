// v4.7 · P03-A (contratos semânticos) e BUG-032 (fontes de verdade).
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { validarEvento, validarEntidade, validarHistorico, proposicaoDe, validarProposicao } from '../../engine/src/contratos.js';

const obra = (op) => { const it = M.gerarObra(op); let r; while (!(r = it.next()).done); return r.value; };

describe('contratos semânticos (P03-A)', () => {
  it('todo o histórico de uma obra cumpre o contrato (eventos, entidades, proposições, ordem causal)', () => {
    const o = obra({ capitulos: 6, semente: 'contrato', palavras: 900 });
    const v = validarHistorico(o.nucleoAPI);
    expect(v.erros).toEqual([]); expect(v.eventos).toBeGreaterThan(100); expect(v.proposicoes).toBeGreaterThan(5);
  }, 120000);
  it('evento e entidade fora do contrato são apontados', () => {
    const ok = { id: 'ev_000002', seq: 2, tipo: 'mover', agente: 'ent_00001', papeis: { agente: 'ent_00001', local: 'ent_00009' }, instante: { cap: 1 }, precondicoes: [], efeitos: [{ tipo: 'esta_em' }], causas: ['ev_000001'], testemunhas: [], intencao: null, estadoAcao: 'confirmada', observavel: 'visivel' };
    const ctx = { operadores: ['mover'], existe: (id) => id !== 'ent_99999', seqDe: (id) => ({ ev_000001: 1, ev_000003: 3 })[id] };
    expect(validarEvento(ok, ctx)).toEqual([]);
    const ruins = [{ tipo: 'voar' }, { agente: 'Gojo' }, { papeis: { agente: 'ent_00001', sabor: 'doce' } }, { papeis: { agente: 'ent_99999' } }, { causas: ['ev_000003'] }, { estadoAcao: 'talvez' }, { efeitos: [{ tipo: 'teletransporte' }] }, { instante: {} }, { observavel: 'meio' }];
    for (const r of ruins) expect(validarEvento({ ...ok, ...r }, ctx).length).toBeGreaterThan(0);
    expect(validarEntidade({ id: 'ent_00001', chave: 'pers:G', classe: 'personagem', nome: 'Gojo' })).toEqual([]);
    expect(validarEntidade({ id: 'x', chave: '', classe: 'dragao', nome: '' }).length).toBe(4);
  });
  it('saber, mentir e desmentir viram proposições com modalidade e confiança', () => {
    const base = { id: 'ev_000010', agente: 'ent_00002', instante: { cap: 3 } };
    const s = proposicaoDe({ ...base, tipo: 'saber', papeis: { agente: 'ent_00001', fato: 'a chave está no poço' }, intencao: 'viu' });
    const m = proposicaoDe({ ...base, tipo: 'mentir', papeis: { paciente: 'ent_00001', falso: 'o mestre morreu' } });
    const d = proposicaoDe({ ...base, tipo: 'desmentir', papeis: { paciente: 'ent_00001', falso: 'o mestre morreu', fato: 'o mestre vive' } });
    expect([s.modalidade, m.modalidade, d.modalidade]).toEqual(['fato', 'falso', 'refutado']); expect(s.confianca).toBe(1); expect(d.polaridade).toBe(false);
    for (const x of [s, m, d]) expect(validarProposicao(x)).toEqual([]);
    expect(proposicaoDe({ ...base, tipo: 'mover', papeis: {} })).toBeNull();
  });
});

describe('fontes de verdade (BUG-032)', () => {
  it('descartar uma transação não faz uma instância do mundo herdar a entidade de outra', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); const inc = {}, man = {};
    N.emitir('pegar', { agente: 'A', objeto: { lugar: 'sala', nome: 'manuscrito', instancia: man } }, { transacional: true }); N.descartar(); // a entidade do manuscrito volta o número
    N.emitir('pegar', { agente: 'A', objeto: { lugar: 'sala', nome: 'incenso', instancia: inc } }); // o incenso reusa o número
    N.emitir('largar', { agente: 'A', objeto: { lugar: 'sala', nome: 'manuscrito', instancia: man } });
    expect(N.posseDeInstancia(inc)).toBe('Ana'); expect(N.posseDeInstancia(man)).toBe(null);
  });
  it('estado físico e relações dos personagens não divergem do núcleo (vistas, não cópias)', () => {
    for (const op of [{ capitulos: 16, semente: 'fontes', palavras: 900, leve: true }, { capitulos: 12, semente: 'fontes2', palavras: 900, universo: 'ilhas-de-sal' }]) {
      const F = obra({ ...op, auditarFontes: true }).observabilidade.fontes;
      expect(F.fisico.verificados).toBeGreaterThan(0); expect(F.fisico.divergentes).toBe(0);
      expect(F.relacao.verificados).toBeGreaterThan(0); expect(F.relacao.divergentes).toBe(0);
      expect(F.local.divergentes).toBe(0);
    }
  }, 240000);
  it('posse: o mundo lê o núcleo, e mesmo o modo antigo (campo do mundo) não diverge depois da correção da identidade', () => {
    const F0 = obra({ capitulos: 10, semente: 'fontes3', palavras: 900, leve: true, auditarFontes: true, experimento: { posseAntiga: true } }).observabilidade.fontes; expect(F0.posse.verificados).toBeGreaterThan(0); expect(F0.posse.divergentes).toBe(0);
    const F = obra({ capitulos: 10, semente: 'fontes3', palavras: 900, leve: true, auditarFontes: true }).observabilidade.fontes;
    expect(F.posse.verificados).toBeGreaterThan(0); expect(F.posse.divergentes).toBe(0);
  }, 120000);
});
