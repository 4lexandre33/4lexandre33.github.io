import { describe, it, expect } from 'vitest';
import { validarMovimento, contarNaFaixa, moldesDe, CAMADAS } from '../../engine/src/procedural/escalas.js';
import { AMBIENTE, DESDOBRAMENTO, INTERIOR, FECHO, PONTE, DETALHE, PERFIL } from '../../engine/src/procedural/movimentos.js';
import { GRUPOS_DE_NUCLEOS, NUCLEOS } from '../../engine/src/procedural/nucleos.js';
import { CATALOGO, POR_ID, EMOCOES_PROCEDURAIS } from '../../engine/src/procedural/catalogo.js';
import { montarBloco, reservasDe, contarBlocos } from '../../engine/src/procedural/montagem.js';
import { contagemPorFuncao, contextosDeMedida } from '../../tools/procedural/relatorios-bp.mjs';
import { preencher } from '../../engine/src/blocos/variaveis.js';
import { resolverLexico } from '../../engine/src/procedural/lexico-contextual.js';
import { contarPalavrasCorpo } from '../../engine/src/contagem.js';
const CTX = contextosDeMedida();
const palavras = (t, c) => contarPalavrasCorpo(preencher(resolverLexico(t, c), c)); /* VA-B06: as variáveis léxicas saem antes (forma padrão sem ctx.lexico) */
function conferirGrupo(g, familias) {
  const N = GRUPOS_DE_NUCLEOS[g]; const fs = CATALOGO.filter((f) => familias.includes(f.familia));
  expect(Object.keys(N).sort()).toEqual(fs.map((f) => f.id).sort());
  for (const f of fs) {
    const ns = NUCLEOS[f.id]; expect(ns.length, f.id).toBeGreaterThanOrEqual(3);
    const papeis = ['A', ...f.papeis.split('')];
    ns.forEach((t, i) => {
      expect(validarMovimento(t, { camada: 'nucleo', papeis, onde: `${f.id}#${i}` })).toEqual([]);
      for (const c of CTX) { const R = reservasDe(f.id); const apoio = (cam) => R[cam].map((m) => palavras(m.texto, c)); const ms = moldesDe(f.familia); const n = palavras(t, c);
        const cabe = ms.some((m) => { const mn = m.filter((x) => x !== 'nucleo').reduce((a, x) => a + Math.min(...apoio(x)), n); const mx = m.filter((x) => x !== 'nucleo').reduce((a, x) => a + Math.max(...apoio(x)), n); return mn <= 150 && mx >= 70; });
        expect(cabe, `${f.id}#${i}`).toBe(true); }
    });
  }
}
describe('programa BP · fase B', () => {
  it('BP-B01 o validador recusa movimento sem camada, variável sem papel ou molde sem núcleo, e a contagem de blocos na faixa é exata, feita pela soma das palavras de cada movimento', () => {
    expect(validarMovimento('Uma frase qualquer, bem escrita e completa.', { camada: 'voo' }).join()).toMatch(/sem camada/);
    expect(validarMovimento('{B} olhou para tudo com muita calma, sem dizer nada.', { camada: 'ambiente', papeis: ['A'] }).join()).toMatch(/papel B/);
    expect(validarMovimento('Uma frase sem ponto final e que segue sem parar', { camada: 'fecho' }).join()).toMatch(/fim de frase/);
    for (const m of [...moldesDe(1), ...moldesDe(7), ...moldesDe(3)]) expect(m).toContain('nucleo');
    expect(contarNaFaixa([[10, 20], [30, 60]], { min: 40, max: 70 })).toEqual({ total: 4, cabem: 3, min: 40, max: 80 });
    const c = CTX[0]; const R = reservasDe('luta'); const molde = moldesDe(5, { ambiente: false, fecho: false })[0];
    let cabem = 0; const idx = molde.map((cam) => R[cam]);
    const rec = (i, esc) => { if (i === molde.length) { const b = montarBloco('luta', { molde, ...esc }, c); if (b.cabe) cabem++; expect(b.palavras).toBe(molde.reduce((a, cam) => a + palavras(esc[cam].texto, c), 0)); return; } for (const m of idx[i].slice(0, 3)) rec(i + 1, { ...esc, [molde[i]]: m }); };
    rec(0, {});
    const conta = contarNaFaixa(molde.map((cam) => idx[molde.indexOf(cam)].slice(0, 3).map((m) => palavras(m.texto, c))));
    expect(conta.cabem).toBe(cabem);
  });
  it('BP-B02 cada emoção, família, sentido de tensão e tom tem pelo menos 6 variantes, todas sem papéis além do foco, do lugar e do objeto', () => {
    for (const e of EMOCOES_PROCEDURAIS) { expect(INTERIOR[e].length, e).toBeGreaterThanOrEqual(6); INTERIOR[e].forEach((t, i) => expect(validarMovimento(t, { camada: 'interior', papeis: ['A'], onde: `${e}#${i}` })).toEqual([])); }
    for (const [fam, l] of Object.entries(DESDOBRAMENTO)) { expect(l.length).toBeGreaterThanOrEqual(6); l.forEach((t, i) => expect(validarMovimento(t, { camada: 'desdobramento', papeis: fam === '3' ? ['P'] : ['A'], onde: `${fam}#${i}` })).toEqual([])); }
    for (const [k, l] of [...Object.entries(FECHO), ...Object.entries(PONTE)]) { expect(l.length, k).toBeGreaterThanOrEqual(6); l.forEach((t, i) => expect(validarMovimento(t, { camada: 'fecho', papeis: ['A'], onde: `${k}#${i}` })).toEqual([])); }
    for (const [k, l] of [...Object.entries(AMBIENTE), ...Object.entries(DETALHE)]) { expect(l.length, k).toBeGreaterThanOrEqual(6); l.forEach((t, i) => expect(validarMovimento(t, { camada: 'ambiente', papeis: ['A'], onde: `${k}#${i}` })).toEqual([])); }
    PERFIL.forEach((t, i) => expect(validarMovimento(t, { camada: 'perfil', papeis: ['P'], onde: `perfil#${i}` })).toEqual([]));
    expect(Object.keys(CAMADAS)).toEqual(['ambiente', 'nucleo', 'desdobramento', 'interior', 'perfil', 'detalhe', 'ponte', 'fecho']);
  });
  it('BP-B03 cada função do grupo tem pelo menos 3 núcleos escritos para o motor, com os papéis do catálogo, e os blocos montados com eles ficam na faixa de palavras com qualquer elenco de medida', () => conferirGrupo('B03', [1, 2, 3]));
  it('BP-B04 cada função do grupo tem pelo menos 3 núcleos escritos para o motor, com os papéis do catálogo, e os blocos montados com eles ficam na faixa de palavras com qualquer elenco de medida', () => conferirGrupo('B04', [4, 5, 6]));
  it('BP-B05 cada função do grupo tem pelo menos 3 núcleos escritos para o motor, com os papéis do catálogo, e os blocos montados com eles ficam na faixa de palavras com qualquer elenco de medida', () => conferirGrupo('B05', [7, 8]));
  it('BP-B06 cada função do grupo tem pelo menos 3 núcleos escritos para o motor, com os papéis do catálogo, e os blocos montados com eles ficam na faixa de palavras com qualquer elenco de medida', () => conferirGrupo('B06', [9, 10, 11]));
  it('BP-B07 cada função do grupo tem pelo menos 3 núcleos escritos para o motor, com os papéis do catálogo, e os blocos montados com eles ficam na faixa de palavras com qualquer elenco de medida', () => conferirGrupo('B07', [12, 13, 14, 15]));
  it('BP-B08 as 226 funções têm, cada uma, pelo menos 1.000 combinações distintas dentro da faixa de 70 a 150 palavras com os quatro elencos de medida', () => {
    const c = contagemPorFuncao(); expect(c.length).toBe(226);
    for (const x of c) { expect(x.meio, x.funcao).toBeGreaterThanOrEqual(1000); expect(x.livre).toBeGreaterThanOrEqual(x.meio); }
    expect(contarBlocos('luta', CTX[0]).cabem).toBeGreaterThanOrEqual(1000); expect(POR_ID.luta).toBeTruthy();
  }, 300000);
});
