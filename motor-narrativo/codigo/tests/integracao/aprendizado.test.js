// v5.36 · P14-A-01: bandits e atualização bayesiana de estratégias — a melhor estratégia medida ganha frequência, e a
// exploração tem limite.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const rndDe = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function simular({ semente = 7, rodadas = 2000, verdade = { lenta: 0.2, direta: 0.5, tensa: 0.8 }, exploracaoMax = 0.2 } = {}) {
  const rnd = rndDe(semente), mundo = rndDe(semente + 1); const B = M.criarBanditDeEstrategias({ estrategias: Object.keys(verdade), rnd, exploracaoMax });
  const hist = []; for (let i = 0; i < rodadas; i++) { const e = B.escolher(); B.atualizar(e, mundo() < verdade[e]); hist.push(e); }
  return { B, hist, x: B.exportar() };
}

describe('aprendizado', () => {
  it('bandits e atualização bayesiana de estratégias', () => {
    const { hist, x } = simular();
    // a melhor estratégia medida ganha frequência: no fim, quase só ela
    const fim = hist.slice(-500); expect(fim.filter((e) => e === 'tensa').length / 500).toBeGreaterThan(0.8);
    expect(hist.slice(0, 100).filter((e) => e === 'tensa').length).toBeLessThan(fim.filter((e) => e === 'tensa').length / 5 + 100); // começa explorando
    expect(x.estrategias.tensa.puxadas).toBeGreaterThan(x.estrategias.direta.puxadas); expect(x.estrategias.direta.puxadas).toBeGreaterThan(0); expect(x.estrategias.lenta.puxadas).toBeGreaterThan(0);
    // atualização bayesiana: a média posterior da estratégia mais usada se aproxima da taxa real
    expect(x.estrategias.tensa.media).toBeCloseTo(0.8, 1); expect(x.estrategias.tensa.a + x.estrategias.tensa.b - 2).toBe(x.estrategias.tensa.puxadas);
    // exploração limitada: a fração de escolhas fora da melhor média não passa do limite
    expect(x.fracaoExploracao).toBeLessThanOrEqual(0.2);
    for (const lim of [0.05, 0.1]) { const r = simular({ exploracaoMax: lim }); expect(r.x.fracaoExploracao).toBeLessThanOrEqual(lim + 1e-9); expect(r.x.contidas).toBeGreaterThan(0); }
    // determinístico com a mesma semente; prior desloca o começo
    expect(simular().hist.join()).toBe(hist.join());
    const P = M.criarBanditDeEstrategias({ estrategias: ['a', 'b'], rnd: rndDe(3), prior: { a: { a: 30, b: 2 } } }); expect(P.melhorMedia()).toBe('a');
    // se a realidade muda (a "tensa" passa a falhar), a evidência nova move a escolha
    const { B } = simular({ rodadas: 600 }); const mundo = rndDe(99); for (let i = 0; i < 3000; i++) { const e = B.escolher(); B.atualizar(e, mundo() < ({ lenta: 0.2, direta: 0.5, tensa: 0.1 })[e]); }
    expect(B.melhorMedia()).toBe('direta');
    expect(() => M.criarBanditDeEstrategias({ estrategias: [] })).toThrow(/sem estratégias/); expect(() => B.atualizar('outra', true)).toThrow(/desconhecida/);
  });

  it('aprendizado separado por obra, estilo, personagem e usuário', () => {
    const A = M.criarAprendizadoEscopado();
    const ruim = (texto) => ({ texto, tipo: 'acao', fonte: 'gesto', nota: -1 }); const bom = (texto) => ({ texto, tipo: 'acao', fonte: 'gesto', nota: 1 });
    // o usuário Ana detesta "suspirou fundo"; isso vale para ela, não para o global nem para outro usuário
    A.avaliar('usuario', 'ana', [ruim('Ele suspirou fundo e saiu.'), ruim('Ela suspirou fundo, cansada.')]);
    A.preferir('usuario', 'ana', { frasesCurtas: true });
    expect(A.efetivo({ usuario: 'ana' }).bigramas['suspirou fundo']).toEqual({ ruim: 2, bom: 0 }); expect(A.efetivo({ usuario: 'ana' }).preferencias.frasesCurtas).toBe(true);
    expect(A.efetivo({}).bigramas['suspirou fundo']).toBeUndefined(); expect(A.efetivo({ usuario: 'bia' }).bigramas['suspirou fundo']).toBeUndefined();
    expect(() => A.promoverAoGlobal('usuario', 'ana')).toThrow(/não é promovido ao global/); expect(A.exportar().global.bigramas['suspirou fundo']).toBeUndefined();
    // personagem: a voz do Toji pede frases secas — só nas falas dele
    A.preferir('personagem', 'Toji', { secura: 0.9 }); expect(A.efetivo({ personagem: 'Toji' }).preferencias.secura).toBe(0.9); expect(A.efetivo({ personagem: 'Gojo' }).preferencias?.secura).toBeUndefined();
    expect(() => A.promoverAoGlobal('personagem', 'Toji')).toThrow();
    // obra: evidência com repetição é promovida ao global; o que tem só uma avaliação não sobe
    A.avaliar('obra', 'saga-1', [ruim('Gojo coçou a nuca devagar.'), ruim('Shoko coçou a nuca sem jeito.'), bom('A porta rangeu baixo.')]);
    A.promoverAoGlobal('obra', 'saga-1'); const G = A.exportar().global;
    expect(G.bigramas['coçou a'] || G.bigramas['coçou nuca'] || G.bigramas['a nuca']).toBeTruthy(); expect(G.bigramas['porta rangeu']).toBeUndefined();
    // estilo e a cascata: o mais específico vence nas correções; a evidência se soma
    A.corrigir('estilo', 'cronica', [{ antes: 'ele olhou pra rua', depois: 'ele olhou para a rua', confirmada: true }]);
    A.corrigir('usuario', 'ana', [{ antes: 'ele olhou pra rua', depois: 'ele espiou a rua', confirmada: true }]);
    const ef = A.efetivo({ estilo: 'cronica', usuario: 'ana' }); expect(ef.correcoes[0].para).toBe('espiou a'); expect(ef.correcoes.length).toBeGreaterThanOrEqual(1);
    expect(A.efetivo({ estilo: 'cronica' }).correcoes[0].para).toBe('para a');
    expect(() => A.avaliar('planeta', 'x', [])).toThrow(/escopo desconhecido/); expect(() => A.avaliar('obra', null, [])).toThrow(/precisa de id/);
  });

  it('parâmetros versionados e congeláveis', () => {
    const gerar = (aprendizado) => { let t = ''; for (const c of M.gerarObra({ capitulos: 2, semente: 'cong', palavras: 500, aprendizado })) t += c.texto; return t; };
    const R = M.criarRegistroDeParametros();
    const v1 = M.registrarCorrecoes(M.configVazia('obra'), [{ antes: 'com uma calma estranha', depois: 'com uma calma esquisita', confirmada: true }]);
    const id1 = R.registrar(v1, { nome: 'saga-1@1' }); R.congelar('saga-1@1'); const obraAntiga = gerar(R.obter('saga-1@1'));
    expect(obraAntiga).toContain('calma esquisita');
    // o aprendizado evolui (outra correção) e muda o texto
    const v2 = M.registrarCorrecoes(v1, [{ antes: 'de um jeito distraído', depois: 'sem prestar atenção', confirmada: true }]);
    const id2 = R.registrar(v2, { nome: 'saga-1@2' }); expect(id2).not.toBe(id1); expect(gerar(v2)).not.toBe(obraAntiga);
    // a versão congelada reproduz a obra antiga byte a byte
    expect(gerar(R.obter(id1))).toBe(obraAntiga); expect(gerar(R.obter('saga-1@1'))).toBe(obraAntiga);
    // congelada não muda: gravar outro conteúdo com o mesmo nome é recusado; a cópia entregue não altera o registro
    expect(() => R.registrar(v2, { nome: 'saga-1@1' })).toThrow('a versão "saga-1@1" está congelada e tem outro conteúdo');
    const copia = R.obter(id1); copia.correcoes.push({ de: 'x', para: 'y' }); expect(R.obter(id1).correcoes).toHaveLength(1);
    // a impressão ignora a data de atualização, mas não o conteúdo
    expect(M.impressaoDosParametros({ ...v1, atualizadoEm: '2030-01-01' })).toBe(id1); expect(R.congelada(id1)).toBe(true); expect(R.congelada(id2)).toBe(false);
    // o registro exportado e reimportado continua reproduzindo
    const R2 = M.criarRegistroDeParametros(R.exportar()); expect(gerar(R2.obter('saga-1@1'))).toBe(obraAntiga);
    expect(R.versoes().map((v) => [v.congelada, v.nomes])).toEqual([[true, ['saga-1@1']], [false, ['saga-1@2']]]);
  }, 120000);
});

