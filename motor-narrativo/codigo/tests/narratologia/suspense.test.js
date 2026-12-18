// v4.79 · P07-D-01 (seção 66): suspense, curiosidade e surpresa como medidas informacionais separadas
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const res = (id, objetivo, resultado, causas = ['antes']) => ({ id, tipo: 'resolver_cena', papeis: { objetivo, resultado }, causas, instante: { cena: 0 } });

describe('modelo informacional do leitor', () => {
  it('suspense, curiosidade e surpresa como medidas separadas', () => {
    // as fórmulas
    expect(M.entropia([1, 1])).toBeCloseTo(1, 6); expect(M.entropia([1, 1, 1, 1])).toBeCloseTo(2, 6); expect(M.entropia([1, 0])).toBe(0); expect(M.surpresaDe(0.25)).toBeCloseTo(2, 6);
    // o leitor espera o pior na crise e aprende com o que vê no arco
    expect(M.preverLeitor('crise').naoEPior).toBeGreaterThan(M.preverLeitor('desenvolvimento').naoEPior); expect(M.preverLeitor('climax').sim).toBeGreaterThan(M.preverLeitor('crise').sim);
    expect(M.preverLeitor('desenvolvimento', { nao: 6 }).nao).toBeGreaterThan(M.preverLeitor('desenvolvimento').nao);

    // SURPRESA = −log2 P(e | o que o leitor esperava), com a crença de antes do evento
    const L = M.criarLeitorInformacional(); const arco = () => 'o1'; const A = [{ objetivo: 'o1', fase: 'desenvolvimento', nivel: 'arco' }];
    L.observar(1, { arcos: A }); // o leitor fica sabendo da fase
    for (let c = 2; c <= 5; c++) L.observar(c, { eventos: [res('e' + c, 'x', 'sim')], arcoDe: arco, arcos: A });
    const esperado = L.observar(6, { eventos: [res('e6', 'x', 'sim')], arcoDe: arco, arcos: A }).surpresas[0];
    const reviravolta = L.observar(7, { eventos: [res('e7', 'x', 'naoEPior')], arcoDe: arco, arcos: A }).surpresas[0];
    expect(reviravolta.bits).toBeGreaterThan(esperado.bits + 1.5); expect(reviravolta.bits).toBeCloseTo(M.surpresaDe(reviravolta.p), 1);
    // sem causa, a surpresa fundamentada vale 0,4 da bruta (não se recompensa o improvável por ser improvável)
    const semCausa = L.observar(8, { eventos: [res('e8', 'x', 'naoEPior', [])], arcoDe: arco, arcos: A }); expect(semCausa.surpresas[0].plausibilidade).toBe(0.4);
    expect(semCausa.surpresaMaxBits).toBeCloseTo(semCausa.surpresas[0].bits * 0.4, 2);
    // revelação: mais surpresa quando o leitor apostava em outro suspeito
    const rev = (revelado) => M.criarLeitorInformacional().observar(5, { misterios: [{ id: 'm', suspeitos: { a: 0.8, b: 0.1, c: 0.1 }, revelacaoFinal: { cap: 5, revelado }, consistente: true, pistasVerdadeiras: [] }] }).surpresas[0];
    expect(rev('b').bits).toBeGreaterThan(rev('a').bits + 2);

    // SUSPENSE: incerteza sobre o sucesso do que está em jogo, mais forte perto da resolução e em arcos grandes
    const susp = (arcos) => M.criarLeitorInformacional().observar(1, { arcos }).suspense;
    expect(susp([{ objetivo: 'a', fase: 'crise', nivel: 'arco' }])).toBeGreaterThan(susp([{ objetivo: 'a', fase: 'estabelecimento', nivel: 'arco' }]));
    expect(susp([{ objetivo: 'a', fase: 'crise', nivel: 'volume' }])).toBeGreaterThan(susp([{ objetivo: 'a', fase: 'crise', nivel: 'subarco' }]));
    expect(susp([{ objetivo: 'a', fase: 'crise', nivel: 'arco' }, { objetivo: 'b', fase: 'escalada', nivel: 'arco' }])).toBeGreaterThan(susp([{ objetivo: 'a', fase: 'crise', nivel: 'arco' }]));
    // um arco cujo desfecho o leitor já dá como certo (só viu vitórias) tem menos suspense
    const certo = M.criarLeitorInformacional(); certo.observar(1, { arcos: [{ objetivo: 'a', fase: 'desenvolvimento', nivel: 'arco' }] });
    for (let c = 2; c <= 12; c++) certo.observar(c, { eventos: [res('s' + c, 'x', 'sim')], arcoDe: () => 'a', arcos: [{ objetivo: 'a', fase: 'desenvolvimento', nivel: 'arco' }] });
    expect(certo.ultimo().arcos[0].bits).toBeLessThan(0.7); expect(certo.ultimo().suspense).toBeLessThan(susp([{ objetivo: 'a', fase: 'desenvolvimento', nivel: 'arco' }]));

    // CURIOSIDADE: entropia das explicações; pistas que concentram a suspeita a baixam; mistério revelado sai
    const cur = (misterios, questoes = []) => M.criarLeitorInformacional().observar(1, { misterios, questoes });
    const m = (suspeitos, extra = {}) => ({ id: 'm', suspeitos, pistasVerdadeiras: [{ narrada: 1 }], ...extra });
    expect(cur([m({ a: 1, b: 1, c: 1 })]).entropiaMisterios).toBeCloseTo(Math.log2(3), 3);
    expect(cur([m({ a: 8, b: 1, c: 1 })]).curiosidade).toBeLessThan(cur([m({ a: 1, b: 1, c: 1 })]).curiosidade);
    expect(cur([m({ a: 1, b: 1 }, { revelacaoFinal: { cap: 0, revelado: 'a' } })]).curiosidade).toBe(0);
    // entropia das perguntas abertas: todas contam nela; só as de conhecimento contam na curiosidade
    const resultado = { desfecho: null, pergunta: 'vencer o torneio', cena: 'luta' }, conhecimento = { desfecho: null, pergunta: 'descobrir quem queimou o arquivo', cena: 'investigacao' };
    expect(cur([], [resultado]).entropiaPerguntas).toBeGreaterThan(0.5); expect(cur([], [resultado]).curiosidade).toBe(0); expect(cur([], [conhecimento]).curiosidade).toBeGreaterThan(0.1);
    // separadas: a pergunta de resultado não mexe na curiosidade; o mistério não mexe no suspense
    expect(M.criarLeitorInformacional().observar(1, { misterios: [m({ a: 1, b: 1 })] }).suspense).toBe(0);

    // na obra: o diretor usa estas medidas, e elas se mexem de forma independente
    const o = M.escreverObra({ capitulos: 24, semente: 'susp', palavras: 1200, leve: true }); const LI = o.leitorInformacional.capitulos; const D = o.dimensoes.capitulos;
    for (let i = 0; i < D.length; i++) { expect(D[i].suspense).toBe(LI[i].suspense); expect(D[i].curiosidade).toBe(LI[i].curiosidade); expect(D[i].surpresa).toBe(LI[i].surpresa); }
    for (const c of LI) for (const s of c.surpresas) expect(s.bits).toBeCloseTo(M.surpresaDe(s.p), 1);
    expect(o.leitorInformacional.obra.surpresas).toBeGreaterThan(20); expect(LI.some((c) => c.entropiaMisterios > 0)).toBe(true);
    const corr = (a, b) => { const n = a.length, ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let c = 0, va = 0, vb = 0; for (let i = 0; i < n; i++) { c += (a[i] - ma) * (b[i] - mb); va += (a[i] - ma) ** 2; vb += (b[i] - mb) ** 2; } return c / Math.sqrt(va * vb); };
    const d = (k) => D.slice(1).map((x, i) => x[k] - D[i][k]);
    expect(Math.abs(corr(d('suspense'), d('curiosidade')))).toBeLessThan(0.6); expect(Math.abs(corr(d('suspense'), d('surpresa')))).toBeLessThan(0.6); expect(Math.abs(corr(d('curiosidade'), d('surpresa')))).toBeLessThan(0.6);
  }, 300000);
});
