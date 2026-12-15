// v4.40 · P06-E: replanejamento autônomo — os dez gatilhos da seção 59 e a invariante "plano impossível nunca executa"
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

function mundo() {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); N.definirInstante({ cap: 1, cena: 0 });
  const espada = N.entidade('obj:espada', { classe: 'objeto', nome: 'espada' }); const chave = N.entidade('obj:chave', { classe: 'objeto', nome: 'chave' });
  N.emitir('pegar', { agente: 'B', objeto: chave }, { intencao: 'guardar a chave' });
  const meta = N.eventoPorId(N.emitir('objetivo', { agente: 'A', objetivo: { id: 'g1', descricao: 'chegar ao farol', tipo: 'objetivo', dono: 'A' }, estado: 'ativo' })).papeis.objetivo;
  const prom = N.eventoPorId(N.emitir('objetivo', { agente: 'A', objetivo: { id: 'p1', descricao: 'proteger Caio', tipo: 'promessa', dono: 'A' }, estado: 'ativo' })).papeis.objetivo;
  return { N, espada, chave, meta, prom };
}
const planoBase = (w, extra = {}) => ({ id: 'p', agente: 'A', participantes: ['A', 'C'], recursos: [w.espada], objetivo: w.meta, promessa: w.prom, intencao: 'chegar ao farol',
  passos: [{ acao: 'pegar', papeis: { agente: 'A', objeto: w.espada } }, { acao: 'mover', papeis: { agente: 'A', local: 'cais' } }, { acao: 'mover', papeis: { agente: 'A', local: 'farol' } }], ...extra });
const replanejar = (plano) => ({ id: 'alternativo', agente: 'A', participantes: ['A'], intencao: 'voltar para casa', passos: [{ acao: 'mover', papeis: { agente: 'A', local: 'casa' } }] });

describe('P06-E', () => {
  it('gatilhos de replanejamento (morte, fracasso, recurso, descoberta…)', () => {
    const casos = {
      acao_fracassou: (w) => ({ plano: planoBase(w, { passos: [{ acao: 'mover', papeis: { agente: 'A', local: 'farol' }, tentativa: true, fracassou: true }] }) }),
      agente_morreu: (w) => ({ plano: planoBase(w), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('morrer', { paciente: 'C' }); } }),
      objetivo_irrelevante: (w) => ({ plano: planoBase(w), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('objetivo', { agente: 'B', objetivo: { id: 'g1', descricao: 'chegar ao farol', tipo: 'objetivo', dono: 'A' }, estado: 'cumpridoPorOutro' }); } }),
      recurso_desapareceu: (w) => ({ plano: planoBase(w), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('destruir', { agente: 'B', objeto: w.espada }); } }),
      informacao_descoberta: (w) => ({ plano: planoBase(w, { sensivelA: ['o farol caiu'] }), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('saber', { agente: 'A', fato: 'o farol caiu' }); } }),
      promessa_quebrada: (w) => ({ plano: planoBase(w), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('objetivo', { agente: 'A', objetivo: { id: 'p1', descricao: 'proteger Caio', tipo: 'promessa', dono: 'A' }, estado: 'frustrado' }); } }),
      plano_impossivel: (w) => ({ plano: planoBase(w, { passos: [{ acao: 'curar', papeis: { agente: 'A', paciente: 'B' } }] }) }), // Bia não está ferida
      consequencia_mudou_mundo: (w) => ({ plano: planoBase(w), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('consequencia', { agente: 'C', papel: 'boato' }, { fonte: 'cascata', intencao: 'o boato chegou a Caio' }); } }),
      oportunidade: (w) => ({ plano: planoBase(w, { oportunidades: [{ descricao: 'Bia largou a chave do farol', quando: (e, N) => e.tipo === 'largar' && e.papeis.objeto === w.chave }] }), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('largar', { agente: 'B', objeto: w.chave }); } }),
      divergencia_canonica: (w) => ({ plano: planoBase(w, { participantes: ['A'], canone: [{ id: 'k1', descricao: 'Bia vive até o fim do arco', vale: (N) => N.estado.fisico[N.pers('B')]?.vivo !== false }] }), antes: (i, p, N) => { if (i === 1 && p.id === 'p') N.emitir('morrer', { paciente: 'B' }); } }),
    };
    expect(Object.keys(casos).sort()).toEqual([...M.GATILHOS_REPLANEJAMENTO].sort());
    for (const [g, caso] of Object.entries(casos)) {
      const w = mundo(); const X = M.criarExecutorDePlano({ nucleo: w.N, replanejar }); const { plano, antes } = caso(w);
      const r = X.executar(plano, { antes });
      expect(r.registro.map((x) => x.tipo), g).toEqual([g]); expect(r.registro[0].novoPlano).toBe('alternativo'); expect(r.registro[0].motivo.length).toBeGreaterThan(3);
      expect(r.ok).toBe(true); expect(r.plano.id).toBe('alternativo'); expect(w.N.estado.local[w.N.pers('A')]).toBe(w.N.acharEntidade('casa')); // o plano novo foi executado
      expect(w.N.eventos.some((e) => e.tipo === 'mover' && e.papeis.local === w.N.acharEntidade('farol') && e.estadoAcao !== 'fracassada'), g).toBe(false); // não insistiu no farol
    }
    // abandonar: replanejar devolve null e nada mais acontece
    const w = mundo(); const X = M.criarExecutorDePlano({ nucleo: w.N, replanejar: () => null });
    const r = X.executar(planoBase(w), { antes: (i, p, N) => { if (i === 1) N.emitir('morrer', { paciente: 'C' }); } }); expect(r.ok).toBe(false); expect(r.registro.at(-1)).toMatchObject({ tipo: 'agente_morreu', novoPlano: null });
  });
  it('plano com pré-condição falsa nunca é executado', () => {
    let s = 3; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 2 ** 32; };
    let impossiveis = 0, emitidos = 0, replans = 0;
    for (let k = 0; k < 150; k++) {
      const w = mundo(); const N = w.N; const pessoas = ['A', 'B', 'C']; const pick = (l) => l[Math.floor(rnd() * l.length)];
      const passo = () => { const t = pick(['pegar', 'largar', 'ferir', 'curar', 'mover', 'destruir']); const a = pick(pessoas); return { acao: t, papeis: t === 'mover' ? { agente: a, local: pick(['cais', 'farol']) } : ['ferir', 'curar'].includes(t) ? { agente: a, paciente: pick(pessoas) } : { agente: a, objeto: pick([w.espada, w.chave]) } }; };
      const plano = { id: 'r' + k, agente: 'A', participantes: ['A'], passos: Array.from({ length: 6 }, passo) };
      const X = M.criarExecutorDePlano({ nucleo: N, replanejar: (p, g) => { if (g.tipo === 'plano_impossivel') impossiveis++; replans++; return { ...p, id: p.id + "'", passos: p.passos.slice(p.feitos + 1) }; } });
      const r = X.executar(plano, { antes: () => { if (rnd() < 0.25) { const ev = pick(['morrer', 'ferir', 'destruir']); if (ev === 'destruir') N.emitir('destruir', { agente: 'B', objeto: pick([w.espada, w.chave]) }); else N.emitir(ev, { paciente: pick(pessoas) }); } } });
      for (const id of r.emitidos) { const e = N.eventoPorId(id); expect(e.violacoes, `${e.tipo} ${JSON.stringify(e.papeis)}`).toBeUndefined(); emitidos++; } // nenhum passo emitido com pré-condição falsa
    }
    expect(impossiveis).toBeGreaterThan(20); expect(emitidos).toBeGreaterThan(100);
    console.log('propriedade:', { planos: 150, passosEmitidos: emitidos, replanejamentos: replans, impossiveisRecusados: impossiveis });
  });
});
