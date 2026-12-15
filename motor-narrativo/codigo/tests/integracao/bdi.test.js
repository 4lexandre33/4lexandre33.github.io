// v4.23 · P05-A — BDI universal, incluindo o protagonista
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const obra = M.escreverObra({ capitulos: 25, semente: 'bdi', palavras: 900 });
const ags = obra.agentes;

describe('P05-A-01: ciclo BDI completo por agente, cada passo registrado', () => {
  it('cada ciclo registra perceber → crenças → desejos → intenção → plano → ação → observação', () => {
    expect(ags.bdi.ciclos).toBeGreaterThan(50);
    const ciclos = ags.agentes.flatMap((a) => a.ultimosCiclosBDI.map((c) => ({ ...c, quem: a.id })));
    expect(ciclos.length).toBeGreaterThan(10);
    for (const c of ciclos) for (const k of ['cap', 'perceber', 'crencas', 'desejos', 'intencao', 'plano', 'acao', 'observacao']) expect(c, `${c.quem} ${k}`).toHaveProperty(k);
    const agiu = ciclos.filter((c) => c.acao && c.quem !== 'G'); expect(agiu.length).toBeGreaterThan(0);
    for (const c of agiu) { expect(c.plano[0]).toBe(c.acao); expect(['sucesso', 'falha']).toContain(c.observacao); expect(c.desejos.some(([d]) => d === c.intencao)).toBe(true); }
  });
});

describe('P05-A-02: o protagonista sob o mesmo ciclo', () => {
  it('as escolhas do protagonista saem do BDI, com o enredo como pressão (e não roteiro)', () => {
    const g = ags.agentes.find((a) => a.id === 'G'); expect(g.ultimosCiclosBDI.length).toBeGreaterThan(0);
    expect(ags.decisoesDoProtagonista).toBeGreaterThan(20);
    const arcos = ags.ultimasDecisoesDoProtagonista; expect(arcos.length).toBeGreaterThan(5);
    for (const d of arcos) { expect(d.opcoes.length).toBeGreaterThan(1); expect(d.opcoes.map((o) => o[0])).toContain(d.urgente); } // o mais urgente é opção, não ordem
  });
});

describe('P05-A-03: intenção persistente com compromisso e abandono justificado', () => {
  it('nenhuma intenção é trocada ou abandonada sem razão registrada', () => {
    expect(ags.bdi.trocasDeIntencao).toBeGreaterThan(10);
    expect(Object.values(ags.bdi.trocasPorRazao).reduce((a, b) => a + b, 0)).toBe(ags.bdi.trocasDeIntencao);
    for (const a of ags.agentes) for (const t of a.trocasDeIntencao) { expect(typeof t.razao).toBe('string'); expect(t.razao.length).toBeGreaterThan(5); }
  });
  it('o compromisso segura a intenção: só troca quando o novo objetivo vale claramente mais, e a desistência diz por quê', () => {
    const AG = M.criarAgentes({ P: { G: { id: 'G', nome: 'Gojo' }, X: { id: 'X', nome: 'Xis', metas: ['ficar forte', 'proteger a família'] } }, semente: 's' });
    const X = AG.A.X; X.tracos.disciplina = 1; X.tracos.paciencia = 1;
    for (let c = 1; c <= 12; c++) AG.simular(c, { relevantes: ['X'] });
    const ex = AG.exportar(); const t = ex.agentes.find((a) => a.id === 'X').trocasDeIntencao;
    for (const x of t) expect(x.razao).toMatch(/nova intenção|replanejou|alcançado|vale claramente mais|desistiu|enredo|sem plano/);
  });
});
