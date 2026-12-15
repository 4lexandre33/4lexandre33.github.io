// v4.40 · P06-B: intenção do autor × intenção do personagem (IPOCL) e quadros de intenção
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const novo = () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); N.definirInstante({ cap: 1, cena: 0 }); return N; };
// motivo: ressentimento (afeto ≤ −3 com Ana), e o evento que o fez nascer
const motivoDe = (N, k) => { if (N.relacaoDe(k, 'A', 'afeto') > -3) return null; const ev = N.historicoDaEntidade(N.pers(k)).filter((e) => e.tipo === 'mudar_relacao' && e.papeis.paciente === N.pers('A')).at(-1); return { objetivo: `vingar-se de Ana (${N.entidadePorId(N.pers(k)).nome})`, evento: ev?.id ?? null, forca: -N.relacaoDe(k, 'A', 'afeto') }; };
const desejo = { acao: 'mentir', papeis: { agente: '?agente', paciente: 'A', fato: 'o mapa é verdadeiro', falso: 'o mapa é falso' }, candidatos: ['C', 'B'], descricao: 'trair Ana' };

describe('P06-B', () => {
  it('intenção do autor separada da do personagem', () => {
    // ninguém tem motivo e o autor não oferece como criar: a traição não acontece
    const N1 = novo(); const r1 = M.realizarIntencaoAutoral(N1, desejo, { motivoDe });
    expect(r1.ok).toBe(false); expect(N1.eventos.some((e) => e.tipo === 'mentir')).toBe(false);
    expect(r1.registro.map((x) => x.passo)).toEqual(['sem motivo', 'desistiu']);
    // o autor replaneja: um acontecimento cria o motivo (Caio descobre que Ana o enganou), e só então Caio trai, por esse motivo
    const N2 = novo(); const descoberta = N2.emitir('saber', { agente: 'C', fato: 'Ana mentiu sobre o pai de Caio' }, { intencao: 'investigar o passado' });
    const r2 = M.realizarIntencaoAutoral(N2, desejo, { motivoDe, passosDeMotivacao: [
      { descricao: 'Bia é provocada, mas releva', emitir: [{ tipo: 'mudar_relacao', papeis: { agente: 'B', paciente: 'A', delta: -1 }, opcoes: { intencao: 'irritou-se com Ana' } }] },
      { descricao: 'Caio se ressente ao saber da mentira', emitir: [{ tipo: 'mudar_relacao', papeis: { agente: 'C', paciente: 'A', delta: -4 }, opcoes: { intencao: 'ressentimento depois de saber da mentira', causas: [descoberta] } }] },
    ] });
    expect(r2.ok).toBe(true); expect(r2.registro.map((x) => x.passo)).toEqual(['sem motivo', 'motivação', 'motivação', 'realizou']);
    const trai = N2.eventoPorId(r2.evento); expect(trai.agente).toBe(N2.pers('C')); expect(trai.intencao).toBe('vingar-se de Ana (Caio)');
    const ress = N2.eventos.find((e) => e.tipo === 'mudar_relacao' && e.agente === N2.pers('C')); expect(trai.causas).toEqual([ress.id]); expect(ress.causas).toEqual([descoberta]);
    const G = M.criarGrafoCausal(N2); G.atualizar(); expect(G.caminho(descoberta, trai.id)).toBe(true); // a cadeia: descoberta → ressentimento → traição
    // quem tem mais motivo é quem age
    const N3 = novo(); N3.emitir('mudar_relacao', { agente: 'B', paciente: 'A', delta: -3 }, { intencao: 'ciúme' }); N3.emitir('mudar_relacao', { agente: 'C', paciente: 'A', delta: -6 }, { intencao: 'humilhação' });
    expect(N3.eventoPorId(M.realizarIntencaoAutoral(N3, desejo, { motivoDe }).evento).agente).toBe(N3.pers('C'));
  });
  it('quadros de intenção (IPOCL) com justificativa de ação voluntária', () => {
    const N = novo(); N.emitir('mudar_relacao', { agente: 'C', paciente: 'A', delta: -5 }, { intencao: 'humilhação' }); M.realizarIntencaoAutoral(N, desejo, { motivoDe });
    const X = M.criarExecutorDePlano({ nucleo: N, replanejar: () => null }); X.executar({ id: 'p', agente: 'A', intencao: 'chegar ao farol', passos: [{ acao: 'mover', papeis: { agente: 'A', local: 'farol' } }] });
    expect(M.acoesSemIntencao(N)).toEqual([]); // toda ação voluntária aponta a intenção que a explica
    const q = M.quadrosDeIntencao(N); expect(q.find((x) => x.agente === 'Caio' && /vingar/.test(x.intencao))?.motivacao.length).toBe(1);
    // uma ação voluntária solta é apontada
    const solta = N.emitir('pegar', { agente: 'B', objeto: 'pedra' }); expect(M.acoesSemIntencao(N)).toEqual([solta]);
    expect(N.emitir('morrer', { paciente: 'B' }) && M.acoesSemIntencao(N)).toEqual([solta]); // morrer não é ação voluntária
    // na obra: as ações que a prosa faz acontecer carregam a intenção da cena — nenhuma ação voluntária sem intenção
    const o = M.escreverObra({ capitulos: 6, semente: 'ipocl', palavras: 800, leve: true });
    const qs = M.quadrosDeIntencao(o.nucleoAPI); const total = qs.reduce((s, x) => s + x.acoes.length, 0);
    expect(total).toBeGreaterThan(100); expect(M.acoesSemIntencao(o.nucleoAPI)).toEqual([]);
  }, 240000);
});
