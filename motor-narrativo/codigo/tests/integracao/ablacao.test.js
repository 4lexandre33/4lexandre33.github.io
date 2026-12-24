// v5.47 · P17-A-01: ablação de cada subsistema mostra influência real — desligar muda a medida que ele deveria mudar.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('ablação', () => {
  it('ablação de cada subsistema mostra influência real', () => {
    const r = M.ablar({ escreverObra: M.escreverObra, opcoes: { capitulos: 4, semente: 'abl', palavras: 900 } });
    // efeitos que só aparecem com mais capítulos: saturação, mentiras e diversidade (semente com uma mentira e recusas)
    const r2 = M.ablar({ escreverObra: M.escreverObra, opcoes: { capitulos: 8, semente: 'm4', palavras: 900 }, subsistemas: M.SUBSISTEMAS_JANELA });
    const tudo = [...r, ...r2]; const falhas = tudo.filter((x) => !x.ok).map((x) => `${x.flag}: ${x.medida} ${x.com} → ${x.sem} (esperado: ${x.espera})`);
    expect(falhas).toEqual([]); expect(tudo).toHaveLength(12);
    // cada subsistema, desligado, também muda o texto — exceto os que só filtram e cujos substitutos saem iguais (registrado)
    const textoIgual = tudo.filter((x) => !x.textoMudou).map((x) => x.flag); expect(textoIgual.every((f) => ['semDiversidade', 'semSaturacao'].includes(f))).toBe(true); // achado: filtros cujas recusas, nesta amostra, foram trocadas por frases equivalentes
    // exemplos medidos
    expect(r.find((x) => x.flag === 'semNucleo').sem).toBeLessThan(r.find((x) => x.flag === 'semNucleo').com / 2);
    expect(r.find((x) => x.flag === 'semRevisao')).toMatchObject({ sem: 0 });
  }, 900000);
});
