// v4.32 · P06-D: consequências em cascata — várias dimensões encadeadas; deduplicação, prioridade, atraso, cancelamento
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const rndFixo = () => 0;
function mundo(regras, opc = {}) {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } });
  const C = M.criarCascata({ nucleo: N, regras, ctx: { N, ehPersonagem: (i) => ['A', 'B', 'C'].includes(i) }, rnd: rndFixo, ...opc });
  return { N, C, G: M.criarGrafoCausal(N) };
}
const nomeDe = (N, id) => N.entidadePorId(id)?.nome;

describe('P06-D-01', () => {
  it('propagação de consequências em várias dimensões', () => {
    // a explosão (ação) fere quem estava perto (física) → quem foi ferido culpa o autor (relacional) e a notícia corre (informacional)
    // → a reputação do autor cai na cidade (social, consequência da notícia)
    const regras = [
      { id: 'estilhacos', dimensao: 'fisica', atraso: 0, quando: (e) => (e.tipo === 'interferir' && e.papeis.tipo === 'explosao' ? 'B' : null), efeito: () => ({ descricao: 'os estilhaços acertaram Bia', emitir: [{ tipo: 'ferir', papeis: { agente: 'A', paciente: 'B' } }] }) },
      { id: 'culpa', dimensao: 'relacional', atraso: 1, quando: (e) => (e.tipo === 'ferir' && e.fonte === 'cascata' ? 'B' : null), efeito: () => ({ descricao: 'Bia culpou Ana', agente: 'B', emitir: [{ tipo: 'mudar_relacao', papeis: { agente: 'B', paciente: 'A', delta: -3 } }] }) },
      { id: 'noticia', dimensao: 'informacional', atraso: 1, quando: (e) => (e.tipo === 'ferir' && e.fonte === 'cascata' ? 'C' : null), efeito: () => ({ descricao: 'a notícia chegou a Caio', emitir: [{ tipo: 'saber', papeis: { agente: 'C', fato: 'Ana causou a explosão' } }] }) },
      { id: 'reputacao', dimensao: 'social', atraso: 1, quando: (e) => (e.tipo === 'saber' && e.papeis.fato === 'Ana causou a explosão' ? 'A' : null), efeito: (ctx) => ({ descricao: 'a cidade passou a desconfiar de Ana', emitir: [{ tipo: 'mudar_estado', papeis: { objeto: ctx.N.pers('A'), atributo: 'reputacao', valor: -1 } }] }) },
    ];
    const { N, C, G } = mundo(regras);
    N.definirInstante({ cap: 1, cena: 0 }); const ex = N.emitir('interferir', { agente: 'A', paciente: 'C', tipo: 'explosao' }, { intencao: 'explodir o portão' });
    for (let cap = 1; cap <= 4; cap++) { N.definirInstante({ cap, cena: 0 }); C.aplicar(cap); }
    const x = C.exportar(); expect(x.porDimensao).toEqual({ fisica: 1, relacional: 1, informacional: 1, social: 1 });
    // o mundo mudou nas três dimensões
    expect(N.estado.fisico[N.pers('B')].ferido).toBe(true); expect(N.relacaoDe('B', 'A', 'afeto')).toBe(-3);
    expect(N.consultas.quemSabe('Ana causou a explosão')[0].sabem).toContain('Caio'); expect(N.estadoDe('A', 'reputacao')).toBe(-1);
    // encadeadas: cada efeito concreto tem a consequência como causa, e o grafo leva de volta à explosão
    const rep = N.eventos.find((e) => e.tipo === 'mudar_estado' && e.papeis.atributo === 'reputacao'); G.atualizar(); expect(G.caminho(ex, rep.id, 10)).toBe(true);
    const dims = N.eventos.filter((e) => e.tipo === 'consequencia').map((e) => [e.papeis.papel, e.papeis.dimensao, e.instante.cap]);
    expect(dims).toEqual([['estilhacos', 'fisica', 1], ['culpa', 'relacional', 2], ['noticia', 'informacional', 2], ['reputacao', 'social', 3]]);
    // na obra, as regras levam dimensão e a obra conta por dimensão
    const o = M.escreverObra({ capitulos: 12, semente: 'cascata-dim', palavras: 800, leve: true });
    const pd = o.narrativa.cascata.porDimensao; expect(Object.values(pd).reduce((s, v) => s + v, 0)).toBe(o.narrativa.cascata.aplicadas);
    for (const d of Object.keys(pd)) expect(M.DIMENSOES_CONSEQUENCIA).toContain(d);
  }, 240000);
});

describe('P06-D-02', () => {
  it('deduplicação, prioridade, atraso e cancelamento', () => {
    // cancelamento: a vingança pelo ferimento é cancelada se o ferido for curado antes de ela vencer
    const vinganca = { id: 'vinganca', dimensao: 'emocional', atraso: 2, quando: (e) => (e.tipo === 'ferir' ? e.papeis.paciente : null), efeito: () => ({ descricao: 'o ferido quis vingança' }) };
    { const { N, C } = mundo([vinganca]); N.definirInstante({ cap: 1, cena: 0 }); N.emitir('ferir', { agente: 'A', paciente: 'B' }); C.aplicar(1);
      N.definirInstante({ cap: 2, cena: 0 }); const cura = N.emitir('curar', { agente: 'C', paciente: 'B' }); C.aplicar(2); N.definirInstante({ cap: 3, cena: 0 }); C.aplicar(3);
      const x = C.exportar(); expect(x.aplicadas).toBe(0); expect(x.bloqueadas.cancelada).toBe(1); expect(x.canceladas[0]).toMatchObject({ regra: 'vinganca', desfeitoPor: cura, motivo: 'curar desfez ferir' }); }
    // sem a cura, vence no atraso (cap 1 + 2 = cap 3), não antes
    { const { N, C } = mundo([vinganca]); N.definirInstante({ cap: 1, cena: 0 }); N.emitir('ferir', { agente: 'A', paciente: 'B' }); C.aplicar(1); C.aplicar(2); expect(C.exportar().aplicadas).toBe(0); C.aplicar(3); expect(C.exportar().aplicadas).toBe(1); }
    // cura de OUTRA pessoa não cancela
    { const { N, C } = mundo([vinganca]); N.definirInstante({ cap: 1, cena: 0 }); N.emitir('ferir', { agente: 'A', paciente: 'B' }); N.emitir('ferir', { agente: 'A', paciente: 'C' }); C.aplicar(1); N.emitir('curar', { agente: 'A', paciente: 'C' }); C.aplicar(2); C.aplicar(3); const x = C.exportar(); expect(x.bloqueadas.cancelada).toBe(1); expect(x.aplicadas).toBe(1); }
    // deduplicação: mesma regra e alvo dentro da janela vira uma só
    { const { N, C } = mundo([{ ...vinganca, atraso: 0 }]); N.definirInstante({ cap: 1, cena: 0 }); N.emitir('ferir', { agente: 'A', paciente: 'B' }); N.emitir('ferir', { agente: 'C', paciente: 'B' }); C.aplicar(1); const x = C.exportar(); expect(x.aplicadas).toBe(1); expect(x.bloqueadas.duplicada).toBe(1); }
    // prioridade: com limite de 1 por capítulo, a de maior prioridade passa na frente da que chegou antes
    { const r1 = { id: 'menor', atraso: 0, prioridade: 0, quando: (e) => (e.tipo === 'ferir' ? 'A' : null), efeito: () => ({}) }; const r2 = { id: 'maior', atraso: 0, prioridade: 5, quando: (e) => (e.tipo === 'ferir' ? 'B' : null), efeito: () => ({}) };
      const { N, C } = mundo([r1, r2], { porCapitulo: 1 }); N.definirInstante({ cap: 1, cena: 0 }); N.emitir('ferir', { agente: 'A', paciente: 'C' }); C.aplicar(1); const x = C.exportar(); expect(Object.keys(x.porRegra)).toEqual(['maior']); expect(x.bloqueadas.limite).toBe(1); }
    // sem ciclo infinito: regras que se disparam uma à outra param pela linhagem e pela profundidade
    { const ida = { id: 'ida', atraso: 0, quando: (e) => (e.tipo === 'ferir' || (e.tipo === 'consequencia' && e.papeis.papel === 'volta') ? 'B' : null), efeito: () => ({ emitir: [{ tipo: 'ferir', papeis: { agente: 'A', paciente: 'B' } }] }) };
      const volta = { id: 'volta', atraso: 0, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'ida' ? 'A' : null), efeito: () => ({}) };
      const { N, C } = mundo([ida, volta], { porCapitulo: 100, janelaDedup: 0 }); N.definirInstante({ cap: 1, cena: 0 }); N.emitir('ferir', { agente: 'C', paciente: 'B' });
      for (let k = 0; k < 5; k++) C.aplicar(1); const x = C.exportar(); expect(x.aplicadas).toBeLessThan(10); expect(x.bloqueadas.ciclo + x.bloqueadas.profundidade).toBeGreaterThan(0); }
  });
});
