// v5.46 · P16-B-01: corpus de casos linguísticos difíceis — concordância, regência, crase e colocação, com casos rotulados.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { criticoConcordancia } from '../../engine/src/criticos.js';

const C = JSON.parse(readFileSync(new URL('../dados/corpus-linguistico.json', import.meta.url), 'utf8')).casos;
const acerto = (casos) => { const r = {}; const falhas = []; for (const c of casos) { const o = M.VERIFICADORES[c.categoria](c.frase); const ok = (o.length > 0) === c.erro; (r[c.categoria] ||= { ok: 0, n: 0 }).n++; if (ok) r[c.categoria].ok++; else falhas.push(c.frase); } return { r, falhas }; };

describe('corpus linguístico', () => {
  it('corpus de casos linguísticos difíceis', () => {
    // o corpus: quatro categorias, casos certos e errados em cada uma, em duas partes
    for (const cat of ['concordancia', 'regencia', 'crase', 'colocacao']) for (const parte of ['desenvolvimento', 'validacao']) {
      const cs = C.filter((c) => c.categoria === cat && c.parte === parte); expect(cs.some((c) => c.erro)).toBe(true); expect(cs.some((c) => !c.erro)).toBe(true);
    }
    // parte de desenvolvimento (usada para ajustar): tudo certo
    const dev = acerto(C.filter((c) => c.parte === 'desenvolvimento')); expect(dev.falhas).toEqual([]);
    // parte de validação (escrita depois, não usada para ajustar): medido 24/26; as duas falhas ficam registradas aqui
    const val = acerto(C.filter((c) => c.parte === 'validacao'));
    expect(val.falhas).toEqual(['Chegaram a cidade baixa.', 'Entregou a carta a ele.']); // crase: "chegar a" + nome com adjetivo; "entregar a carta" (artigo, não preposição)
    const tot = Object.values(val.r).reduce((a, x) => ({ ok: a.ok + x.ok, n: a.n + x.n }), { ok: 0, n: 0 }); expect(tot.ok / tot.n).toBeGreaterThanOrEqual(0.9);
    // comparação: o crítico de concordância antigo acerta metade dos casos de desenvolvimento; o verificador estrutural, todos
    const cc = C.filter((c) => c.categoria === 'concordancia' && c.parte === 'desenvolvimento'); expect(cc.filter((c) => (criticoConcordancia(c.frase).length > 0) === c.erro).length).toBe(7); expect(cc.length).toBe(14);
    // as correções sugeridas
    expect(M.verificarColocacao('Me disse a verdade.')[0].correcao).toBe('Disse-me'); expect(M.verificarColocacao('Ele não disse-me nada.')[0].correcao).toBe('não me disse');
    expect(M.verificarRegencia('Gojo gostou o filme.')[0].correcao).toBe('gostar de'); expect(M.verificarCrase('Eles foram a escola.')[0].correcao).toBe('foram à escola');
    // e a geração coloca o pronome do jeito certo
    expect(M.colocarPronome('disse', 'me')).toBe('Disse-me'); expect(M.colocarPronome('disse', 'me', { atrator: 'não' })).toBe('não me disse');
  });
});
