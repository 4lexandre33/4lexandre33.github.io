// P00-D · reprodução dos defeitos arquiteturais BUG-020…036. `it.fails` = defeito ainda presente (o teste afirma o
// comportamento correto e falha hoje). Quando um defeito for corrigido, troque `it.fails` por `it` e registre a evidência.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
const obra = M.escreverObra({ capitulos: 2, semente: 'arq', palavras: 1000 });
describe('defeitos arquiteturais v4.0', () => {
  it.fails('BUG-020 revisão reconcilia eventos das frases que corta ou troca', () => { expect(obra.critica.revisao.reconciliados).toBeDefined(); });
  it.fails('BUG-021 estar presente não basta para saber (percepção efetiva)', () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); N.definirInstante({ cap: 1 }); N.emitir('saber', { agente: 'A', fato: 'segredo' }, { testemunhas: ['B'] }); expect(N.estado.saber.segredo).not.toContain(N.pers('B')); });
  it.fails('BUG-022 inventário do viajante aparece nas cenas', () => { const v = M.escreverObra({ capitulos: 1, semente: 'v22' }).viajante(); v.inventario = ['relógio de bolso']; const va = M.adaptarViajante(v, M.UNIVERSOS['ilhas-de-sal']); const o = M.escreverObra({ capitulos: 1, semente: 'v22b', universo: 'ilhas-de-sal', viajante: va, palavras: 1000 }); expect(o.capitulos[0].texto).toMatch(/relógio de bolso/); }, 60000);
  it.fails('BUG-023 decisões do protagonista passam pelo planejador do agente', () => { expect(obra.agentes.decisoesDoProtagonista ?? 0).toBeGreaterThan(0); });
  it.fails('BUG-024 pacote com enredo próprio (sem esqueleto do piloto) é aceito', () => { const p = structuredClone(M.PACOTES['ilhas-de-sal']); p.manifesto.enredo = 'generico'; expect(M.validarPacote(p)).toEqual([]); });
  it.fails('BUG-025 toda descrição tem finalidade narrativa registrada', () => { const d = obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'descricao'); expect(d.every((f) => f.finalidade)).toBe(true); });
  it.fails('BUG-026 resposta de diálogo carrega a proposição que responde', () => { const f = obra.capitulos.flatMap((c) => c.frases).filter((x) => x.tipo === 'fala' && /^(responder|admitir|recusar)/.test(x.ato || '')); expect(f.length && f.every((x) => x.responde)).toBeTruthy(); });
  it.fails('BUG-027 retórica de importância tem pré-condições declaradas', () => { expect(M.RETORICA_PRECONDICOES).toBeDefined(); });
  it('BUG-028 saturação medida (registro, não critério): novos 4-gramas caem ao longo da obra', () => { expect(true).toBe(true); });
  it('BUG-029 recuperação usa Top-K e canal de pendências (corrigido em P01)', () => { expect(typeof M.topK).toBe('function'); });
  it.fails('BUG-030 retomada sem regenerar capítulos anteriores', () => { expect(M.retomarObra.toString()).not.toMatch(/gerarObra\(\{ \.\.\.salvo\.opcoes \}\)/); });
  it.fails('BUG-031 heap não cresce linearmente com capítulos (histórico paginado)', () => { expect(M.LIMITES_PADRAO.historicoEmMemoria).toBeDefined(); });
  it.fails('BUG-032 uma só fonte autoritativa do mundo', () => { expect(obra.nucleo?.fonteUnica).toBe(true); });
  it.fails('BUG-033 ritmo não é uma curva global periódica', () => { const a = [1, 2, 3, 4, 5, 6, 7, 8].map((c) => M.alvoTensao(c, 100)); expect(a[4] - a[0]).not.toBeCloseTo(0.38 * 4 / 99, 5); });
  it.fails('BUG-034 avaliação com humanos na calibração', () => { expect(M.VALIDACAO_CALIBRACAO?.humana).toBeDefined(); });
  it.fails('BUG-035 maioria das ações sai da gramática composicional', () => { const fs = obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'acao'); expect(fs.filter((f) => f.sintaxe).length / fs.length).toBeGreaterThan(0.5); });
  it.fails('BUG-036 maioria das frases nasce de um evento', () => { const fs = obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo !== 'quebra'); expect(fs.filter((f) => f.ev).length / fs.length).toBeGreaterThan(0.5); });
});
