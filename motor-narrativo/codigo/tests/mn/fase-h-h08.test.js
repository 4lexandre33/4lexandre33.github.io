// Programa MN · MN-H08 (orçamento de palavras por função e desenvolvimento da cena)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import * as F from '../../tools/mn/fixtures.mjs';
import { avaliarGenerico } from '../../tools/mn/avaliar-generico.mjs';
import { PESO_FUNCAO } from '../../engine/src/enredo-generico.js';

describe('MN-H08', () => {
  it('MN-H08 Crescer por decisão, reação e consequência, sem loop de adereços', async () => {
    expect(PESO_FUNCAO.confrontar).toBeGreaterThan(PESO_FUNCAO.descansar); expect(PESO_FUNCAO.revelar).toBeGreaterThan(PESO_FUNCAO.contextualizar);
    const op = { pacote: F.pacoteMaresDeVidro(M), semente: 'mn-h08', capitulos: 5, palavras: 500 };
    const t0 = performance.now(); const B = M.escreverObra(op); const msB = performance.now() - t0; const t1 = performance.now(); const A = M.escreverObra({ ...op, semDesenvolvimento: true }); const msA = performance.now() - t1;
    const fr = B.capitulos.flatMap((c) => c.frases); const dev = fr.filter((f) => f.desenvolvimento); const N = B.nucleoAPI;
    expect(dev.length).toBeGreaterThan(0);
    /* cada passo de desenvolvimento é um evento com causa; a ordem é decisão → reação → consequência dentro da cena */
    for (const f of dev) { const e = N.eventoPorId(f.ev[0]); expect(e.causas.length, f.texto).toBeGreaterThan(0); expect(e.intencao).toMatch(/^desenvolvimento: /); }
    const porCena = new Map(); for (const f of dev) { const k = f.idxCena + '|' + B.capitulos.findIndex((c) => c.frases.includes(f)); (porCena.get(k) || porCena.set(k, []).get(k)).push(f.movimento); }
    for (const seq of porCena.values()) { expect(seq[0]).toBe('decidir'); expect(seq.filter((x) => x === 'decidir').length).toBe(1); if (seq.includes('consequencia')) expect(seq.at(-1)).toBe('consequencia'); }
    const conseq = dev.filter((f) => f.movimento === 'consequencia').map((f) => N.eventoPorId(f.ev[0])); expect(conseq.length).toBeGreaterThan(0);
    for (const e of conseq) expect(e.causas.map((c) => N.eventoPorId(c)?.tipo)).toEqual(expect.arrayContaining(['escolher'])); /* a consequência aponta a decisão */
    /* descanso e contexto não crescem; sem adereço a mais */
    expect(dev.every((f) => !['descansar', 'contextualizar'].includes(f.funcao))).toBe(true);
    const ad = (o) => o.capitulos.flatMap((c) => c.frases).filter((f) => ['descrever', 'perceber'].includes(f.movimento) || ['descrever', 'perceber', 'situar'].includes(f.tipo)).length; expect(ad(B)).toBe(ad(A));
    /* compatibilidade: semDesenvolvimento reproduz o texto anterior; os pilotos não usam o planejador genérico */
    expect(A.capitulos.every((c) => c.frases.every((f) => !f.desenvolvimento))).toBe(true);
    /* A/B com o mesmo avaliador, três sementes e os dois mundos livres: melhora sem piorar nenhuma linha */
    const Mvel = { ...M, escreverObra: (o) => M.escreverObra({ ...o, semDesenvolvimento: true }) };
    const a = await avaliarGenerico({ M: Mvel, F, sementes: ['h08a', 'h08b', 'h08c'], capitulos: 4, palavras: 500 }); const b = await avaliarGenerico({ M, F, sementes: ['h08a', 'h08b', 'h08c'], capitulos: 4, palavras: 500 });
    expect(b.media.razaoAlvo).toBeGreaterThan(a.media.razaoAlvo + 0.15); expect(b.media.comEvento).toBeGreaterThan(a.media.comEvento);
    for (let i = 0; i < a.linhas.length; i++) { const x = a.linhas[i], y = b.linhas[i]; for (const k of ['razaoAlvo', 'comEvento', 'distintas']) expect(y[k], `${x.mundo}/${x.semente} ${k}`).toBeGreaterThanOrEqual(x[k]); expect(y.aderecosPorCap).toBe(x.aderecosPorCap); expect(y.devComCausa).toBe(1); }
    expect(msB).toBeLessThan(msA * 3 + 200); /* custo medido: o desenvolvimento não muda a ordem de grandeza */
    expect(M.negociarOpcoes({ semDesenvolvimento: true, capitulos: 2 }, { ambiente: 'cli', capacidades: { fs: true } }).ignoradas).toEqual([]);
  }, 240000);
});
