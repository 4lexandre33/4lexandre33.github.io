// v4.27 · P06-C: grafo causal completo — ligações tipadas (seção 57) e as sete perguntas de um acontecimento
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

function cenario() {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } });
  const G = M.criarGrafoCausal(N); const id = {};
  N.definirInstante({ cap: 1, cena: 0 });
  id.mover = N.emitir('mover', { agente: 'A', local: 'farol' });
  id.pegar = N.emitir('pegar', { agente: 'A', objeto: 'lanterna' });
  id.largar = N.emitir('largar', { agente: 'A', objeto: N.eventoPorId(id.pegar).papeis.objeto });
  id.ferir = N.emitir('ferir', { agente: 'B', paciente: 'C' });
  id.curar = N.emitir('curar', { agente: 'A', paciente: 'C' });
  id.mentir = N.emitir('mentir', { agente: 'B', paciente: 'A', fato: 'o barco afundou', falso: 'o barco partiu' });
  id.desmentir = N.emitir('desmentir', { agente: 'C', paciente: 'A', fato: 'o barco afundou', falso: 'o barco partiu' });
  id.consequencia = N.emitir('consequencia', { agente: 'C', papel: 'teste' }, { causas: [id.ferir], intencao: 'vingança' });
  id.evidencia = N.emitir('evidencia_contraria', { paciente: 'A', fato: 'o barco partiu', peso: 0.5, evidencia: id.desmentir });
  N.definirInstante({ cap: 1, cena: 1 });
  id.escolher = N.emitir('escolher', { agente: 'B' }, { intencao: 'atacar o portão' });
  id.interferir = N.emitir('interferir', { agente: 'B', paciente: 'C' }, { intencao: 'atacar o portão' });
  id.correl = N.emitir('ferir', { agente: 'A', paciente: 'B' }, { intencao: 'treinar no pátio' }); // mesma cena, outro agente, sem ligação
  N.definirInstante({ cap: 2, cena: 0 });
  id.fora = N.emitir('agir_fora_de_cena', { agente: 'C', paciente: 'B' }, { intencao: 'conspirar no porto' });
  id.cena = N.emitir('resolver_cena', { agente: 'A', objetivo: 'x', resultado: 'sim' }, { intencao: 'abrir o cofre' });
  return { N, G, id };
}

describe('P06-C-01', () => {
  it('tipos de ligação causal (causa, motivação, condição, correlação…)', () => {
    const { N, G, id } = cenario(); G.atualizar();
    const tipoDe = (de, para) => G.ligacoes(para).entrada.find((a) => a.de === de)?.tipo;
    expect(tipoDe(id.mover, id.pegar)).toBe('condicao_necessaria');
    expect(tipoDe(id.pegar, id.largar)).toBe('condicao_necessaria');
    expect(tipoDe(id.ferir, id.curar)).toBe('condicao_necessaria');
    expect(tipoDe(id.mentir, id.desmentir)).toBe('condicao_necessaria');
    expect(tipoDe(id.ferir, id.consequencia)).toBe('consequencia');
    expect(tipoDe(id.desmentir, id.evidencia)).toBe('evidencia');
    expect(tipoDe(id.escolher, id.interferir)).toBe('intencao');
    // cada aresta tem um tipo conhecido
    for (const a of G.arestas) expect(Object.keys(M.TIPOS_LIGACAO)).toContain(a.tipo);
    // coincidência e correlação não viram causa
    expect(G.coincidencias.some((x) => x.foraDeCena === id.fora && x.cena === id.cena)).toBe(true);
    expect(G.caminho(id.fora, id.cena)).toBe(false);
    expect(JSON.stringify(G.porQue(id.cena))).not.toContain(id.fora);
    expect(G.correlacoes.some((x) => (x.a === id.interferir && x.b === id.correl) || (x.a === id.escolher && x.b === id.correl))).toBe(true);
    expect(G.caminho(id.interferir, id.correl)).toBe(false);
    // antecedência: ordem do histórico, sem ser causa
    const ant = G.antecedentes(id.correl); expect(ant.length).toBeGreaterThan(0); for (const x of ant) { expect(x.relacao).toBe('antecedencia'); expect(G.caminho(x.id, id.correl)).toBe(false); }
    // dependência: retirar depende de guardar o mesmo objeto
    N.definirInstante({ cap: 3, cena: 0 }); const obj = N.eventoPorId(id.pegar).papeis.objeto; N.emitir('pegar', { agente: 'A', objeto: obj });
    const g = N.emitir('guardar', { agente: 'A', objeto: obj, recipiente: 'baú' }); const r = N.emitir('retirar', { agente: 'A', objeto: obj });
    expect(g && r).toBeTruthy(); expect(tipoDe(g, r)).toBe('dependencia');
  });
});

describe('P06-C-02', () => {
  it('as sete perguntas de um acontecimento respondíveis', () => {
    const { N, G, id } = cenario();
    const q = G.perguntas(id.consequencia);
    expect(Object.keys(q)).toEqual(expect.arrayContaining(['porQue', 'quem', 'condicoes', 'objetivo', 'mudanca', 'efeitos', 'consequencias']));
    expect(q.porQue.causas.map((c) => c.id)).toContain(id.ferir); expect(q.quem).toBe('Caio'); expect(q.objetivo).toEqual({ intencao: 'vingança' });
    const qf = G.perguntas(id.ferir); expect(qf.efeitos.map((x) => x.id)).toEqual(expect.arrayContaining([id.curar, id.consequencia])); expect(qf.mudanca).toEqual([{ tipo: 'fisico', sujeito: 'Caio', objeto: 'ferido', valor: true }]);
    const qc = G.perguntas(id.curar); expect(qc.condicoes.map((x) => [x.relacao, x.id])).toEqual([['condicao_necessaria', id.ferir]]);
    expect(G.perguntas(id.cena).naoCausais.coincidencias).toBe(1);
    // na obra: os acontecimentos importantes respondem as sete; consequências futuras vêm da cascata
    const o = M.escreverObra({ capitulos: 6, semente: 'sete-perguntas', palavras: 900 });
    const evs = o.nucleoAPI.eventos.filter((e) => ['resolver_cena', 'consequencia', 'interferir', 'escolher'].includes(e.tipo));
    expect(evs.length).toBeGreaterThan(10);
    let comPorQue = 0, comObjetivo = 0, comFuturas = 0, comEfeitos = 0;
    for (const e of evs) { const r = o.perguntar(e.id); expect(r).toBeTruthy(); for (const k of ['porQue', 'quem', 'condicoes', 'objetivo', 'mudanca', 'efeitos', 'consequencias']) expect(r).toHaveProperty(k);
      if (r.porQue.causas.length) comPorQue++; if (r.objetivo) comObjetivo++; if (r.consequencias.length) comFuturas++; if (r.efeitos.length) comEfeitos++; }
    expect(comPorQue / evs.length).toBeGreaterThan(0.5); expect(comObjetivo).toBeGreaterThan(0); expect(comFuturas).toBeGreaterThan(0); expect(comEfeitos).toBeGreaterThan(0);
    const cq = evs.find((e) => e.tipo === 'consequencia' && e.fonte === 'cascata'); expect(cq).toBeTruthy(); if (cq) expect(o.perguntar(cq.causas[0]).consequencias.some((x) => x.estado === 'aplicada' && x.evento === cq.id)).toBe(true);
    console.log('sete perguntas na obra:', { eventos: evs.length, comPorQue, comObjetivo, comFuturas, comEfeitos });
  }, 240000);
});
