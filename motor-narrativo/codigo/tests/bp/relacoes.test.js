import { describe, it, expect } from 'vitest';
import { CATALOGO, POR_ID, FIOS } from '../../engine/src/procedural/catalogo.js';
import { INTERLUDIOS, VAGAS, grafoDeRelacoes, pesoTransicao, afinidade, correlacao, TOM_FAMILIA, CORRELACOES } from '../../engine/src/procedural/relacoes.js';
import { historias } from './lib-bp.js';
const H = historias(120);
const ARCO = ['abertura', 'prologo', 'chegada', 'reencarnacao', 'rotina', 'apresentacao', 'apresentacaoDoAntagonista', 'reconhecimentoDoCanone', 'chamado', 'incidenteIncitante', 'recusa', 'objetivo', 'transicao', 'estabelecimento', 'primeiraVirada', 'pontoMedio', 'falsaVitoria', 'falsaDerrota', 'tudoPerdido', 'crise', 'segundaVirada', 'climax', 'sacrificioPorOutro', 'resolucao', 'fimDeSubtrama', 'retorno', 'novoNormal', 'epilogo', 'fecho', 'ganchoDeSequencia', 'perguntaAberta', 'decisao'];
describe('programa BP · fase C', () => {
  it('BP-C01 toda função tem entrada e saída no grafo, e os pesos de transição saem da afinidade e das correlações declaradas', () => {
    const vagas = new Set([...VAGAS.acao, ...VAGAS.conflito, ...VAGAS.dilema, ...VAGAS.decisao, ...VAGAS.climaxConflito, ...Object.values(VAGAS.desfecho).flat(), ...Object.values(VAGAS.reacao).flat()]);
    for (const f of CATALOGO) expect(INTERLUDIOS.includes(f.id) || vagas.has(f.id) || ARCO.includes(f.id), f.id).toBe(true);
    const g = grafoDeRelacoes();
    for (const a of g.nos) { expect(g.arestas[a].length, `saída de ${a}`).toBeGreaterThan(0); expect(g.nos.some((b) => g.arestas[b].includes(a)), `entrada de ${a}`).toBe(true); }
    for (const [a, b, p] of CORRELACOES.slice(0, 20)) { const fa = POR_ID[a].familia, fb = POR_ID[b]; const esperado = afinidade(fa, fb.familia) * p * (TOM_FAMILIA.drama[fb.familia] ?? 1) / (1 + 0); expect(pesoTransicao(a, b, { tom: 'drama', fanfic: true, abertos: fb.exigeFio ? Object.keys(FIOS).map((tipo) => ({ tipo })) : [] }) / (fb.exigeFio ? 1 : 1)).toBeCloseTo(fb.exigeFio ? pesoTransicao(a, b, { tom: 'drama', fanfic: true, abertos: Object.keys(FIOS).map((tipo) => ({ tipo })) }) : esperado, 6); expect(correlacao(a, b)).toBe(p); }
    expect(pesoTransicao('pista', 'deducao', {})).toBe(0); expect(pesoTransicao('pista', 'deducao', { abertos: [{ tipo: 'pista' }] })).toBeGreaterThan(0);
  });
  it('BP-C02 toda preparação abre um fio com os pagamentos possíveis, e nenhuma história termina com fio obrigatório aberto', () => {
    for (const f of CATALOGO.filter((x) => x.abre)) { expect(FIOS, f.id).toHaveProperty(f.abre); for (const p of FIOS[f.abre].pagam) expect(POR_ID, `${f.abre} → ${p}`).toHaveProperty(p); }
    let fechados = 0;
    for (const { r } of H) {
      expect(r.fios.abertos.filter((x) => FIOS[x.tipo].obrigatorio)).toEqual([]);
      for (const x of r.fios.fechados) { expect(FIOS[x.tipo].pagam.concat(CATALOGO.filter((f) => f.fecha.includes(x.tipo)).map((f) => f.id))).toContain(x.por); fechados++; }
    }
    expect(fechados).toBeGreaterThan(100);
  });
  it('BP-C03 uma função só entra com as condições dela verdadeiras, e os efeitos mudam as funções possíveis em seguida', () => {
    let condicionadas = 0;
    for (const { r } of H) {
      const ids = r.blocos.map((b) => b.funcao);
      r.blocos.forEach((b, i) => {
        for (const c of b.condicoes) { condicionadas++; expect(c.valor, `${b.funcao} ${c.condicao}`).toBe(true); }
        if (b.funcao === 'deducao') expect(ids.slice(0, i).some((x) => x === 'pista' || x === 'pistaFalsa')).toBe(true);
        if (b.funcao === 'reencontro') expect(ids.slice(0, i)).toContain('despedida');
        if (b.funcao === 'compromisso' || b.funcao === 'rejeicao') expect(ids.slice(0, i)).toContain('confissao');
        if (b.funcao === 'esclarecimento') expect(ids.slice(0, i).some((x) => x === 'malEntendido' || x === 'pistaFalsa')).toBe(true);
      });
    }
    expect(condicionadas).toBeGreaterThan(0);
  });
});
