// Programa MN · MN-H10 (equivalência entre eventos previstos, realizados e texto)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import * as F from '../../tools/mn/fixtures.mjs';

describe('MN-H10', () => {
  it('MN-H10 Retirar frase de entrega do objeto invalida cena salvo elipse autorizada e rastreada', () => {
    const t0 = performance.now(); const obras = [M.escreverObra({ universo: 'jujutsu', semente: 'h10', capitulos: 4, palavras: 900 }), M.escreverObra({ universo: 'ilhas-de-sal', semente: 'h10', capitulos: 4, palavras: 900 }), M.escreverObra({ pacote: F.pacoteMaresDeVidro(M), semente: 'h10', capitulos: 4, palavras: 600 })];
    /* no gerador real, nos pilotos e no mundo livre, todo capítulo é equivalente */
    for (const o of obras) for (const c of o.capitulos) { const r = M.verificarEquivalencia(c, o.nucleoAPI); expect(r.valido, `${o.universo?.nome ?? o.universo} cap ${c.numero}`).toBe(true); expect(r.eventosVerificados).toBeGreaterThan(0); }
    const ms = performance.now() - t0;
    /* a frase que conta a posse de um objeto (pegar) sai do texto: a cena fica inválida, com o evento e o motivo */
    const o = obras[0]; const N = o.nucleoAPI; let alvo = null, cap = null;
    for (const c of o.capitulos) { for (const f of c.frases) { const e = f.ev?.length === 1 ? N.eventoPorId(f.ev[0]) : null; if (e?.tipo === 'pegar' && (e.efeitos || []).some((x) => x.tipo === 'dono') && c.frases.filter((g) => g.ev?.includes(e.id)).length === 1) { alvo = f; cap = c; break; } } if (alvo) break; }
    expect(alvo).toBeTruthy(); const semFrase = cap.texto.replace(alvo.texto, '');
    const r1 = M.verificarEquivalencia(cap, N, { texto: semFrase }); expect(r1.valido).toBe(false); expect(r1.invalidas).toEqual([alvo.idxCena]);
    expect(r1.cenas.find((c) => c.cena === alvo.idxCena).problemas).toEqual([expect.objectContaining({ tipo: 'evento-sem-frase', evento: alvo.ev[0], acao: 'pegar', efeitos: expect.arrayContaining(['dono']) })]);
    /* elipse autorizada e rastreada: válida, e a elipse fica no relatório com o motivo */
    const r2 = M.verificarEquivalencia(cap, N, { texto: semFrase, elipses: [{ evento: alvo.ev[0], motivo: 'o leitor já viu o objeto passar de mão na cena anterior' }] });
    expect(r2.valido).toBe(true); expect(r2.cenas.find((c) => c.cena === alvo.idxCena).elipses).toEqual([{ evento: alvo.ev[0], tipo: 'pegar', motivo: 'o leitor já viu o objeto passar de mão na cena anterior' }]);
    /* elipse sem motivo não é autorizada */
    expect(M.verificarEquivalencia(cap, N, { texto: semFrase, elipses: [{ evento: alvo.ev[0] }] }).valido).toBe(false);
    /* frase que aponta evento que não aconteceu também invalida */
    const falsa = { ...cap, frases: [...cap.frases, { texto: 'Ela entregou a chave a ele.', idxCena: 0, ev: ['ev_inexistente'] }], texto: cap.texto + ' Ela entregou a chave a ele.' };
    expect(M.verificarEquivalencia(falsa, N).cenas.find((c) => c.cena === 0).problemas).toEqual([expect.objectContaining({ tipo: 'frase-sem-evento', evento: 'ev_inexistente' })]);
    /* tirar uma frase sem evento material (abrir cena) não invalida nada */
    const leve = cap.frases.find((f) => f.ev?.length && !(N.eventoPorId(f.ev[0])?.efeitos || []).length && cap.frases.filter((g) => g.ev?.includes(f.ev[0])).length === 1);
    if (leve) expect(M.verificarEquivalencia(cap, N, { texto: cap.texto.replace(leve.texto, '') }).valido).toBe(true);
    expect(ms).toBeLessThan(60000);
  }, 120000);
});
