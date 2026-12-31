import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const AMBS = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
describe('programa VA · fase C', () => {
  it('VA-C01 cada valor tem várias formas escolhidas pela semente entre as que o estado permite (objeto com quem está, perdido ou quebrado; criatura hostil por perto; organização caçando; pacto aberto)', () => {
    const base = { tom: 'aventura', A: 'Ana', Ln: 'na vila', Ld: 'da vila', papelLugar: 'habitado', X: 'a chave' };
    const formas = new Set(); for (let s = 1; s <= 40; s++) formas.add(M.valoresCoerentes(base, String(s)).perigo); expect(formas.size).toBeGreaterThan(1);
    const com = (d) => new Set(Array.from({ length: 60 }, (_, s) => Object.values(M.valoresCoerentes({ ...base, ...d }, String(s))).join('|')).join('|').split('|'));
    expect([...com({ objeto: 'comAlguem' })].some((v) => /mãos erradas/.test(v))).toBe(true);
    expect([...com({ objeto: 'perdido' })].some((v) => /achar a chave/.test(v))).toBe(true);
    expect([...com({ objeto: 'quebrado' })].some((v) => /consertar a chave/.test(v))).toBe(true);
    expect([...com({ K: 'o lobo' })].some((v) => /o lobo que rondava/.test(v))).toBe(true);
    expect([...com({ R: 'a Guarda' })].some((v) => /a gente de a Guarda|a Guarda/.test(v))).toBe(true);
    expect([...com({ pacto: 'o Espírito' })].some((v) => /pacto feito com o Espírito/.test(v))).toBe(true);
    expect([...com({})].some((v) => /rondava|pacto|mãos erradas/.test(v))).toBe(false);
  });
  it('VA-C02 nenhum valor cita morto como vivo, ausente como presente, objeto perdido como em mãos, criatura domada como ameaça ou entidade selada como desperta, e conferirValores aponta o valor errado', () => {
    expect(M.conferirValores({ aposta: 'a vida de Rui' }, { mortos: ['Rui'] })).toEqual(['aposta: cita Rui, que morreu']);
    expect(M.conferirValores({ motivo: 'porque Lia pediu' }, { ausentes: ['Lia'] })[0]).toMatch(/não está em cena/);
    expect(M.conferirValores({ perigo: 'o lobo que rondava' }, { domadas: ['lobo'] })[0]).toMatch(/domada/);
    expect(M.conferirValores({ perigo: 'a Sombra, que despertava' }, { seladas: ['Sombra'] })[0]).toMatch(/selada/);
    expect(M.conferirValores({ aposta: 'a chave, antes que caísse nas mãos erradas' }, { perdidos: ['chave'] })[0]).toMatch(/perdido/);
    expect(M.conferirValores({ aposta: 'o celular' }, { epoca: 'medieval' })[0]).toMatch(/fora da época/);
    for (const amb of AMBS) for (let s = 1; s <= 10; s++) for (const b of M.escreverProcedural({ semente: String(s) }, { ambientacao: amb }).blocos) expect(b.problemasValores, `${amb} ${s} ${b.funcao}`).toBeUndefined();
  }, 300000);
  it('VA-C03 com preenchimento automático, {X} em qualquer função é o objeto central, e o objetivo acompanha o estado dele', () => {
    for (const amb of AMBS) for (let s = 1; s <= 6; s++) {
      const r = M.escreverProcedural({ semente: String(s) }, { ambientacao: amb }); const obj = r.gerado.ficha.objeto;
      for (const b of r.blocos) if (b.vinc.X) expect(r.entidades.find((e) => e.id === b.vinc.X).nome, b.funcao).toBe(obj);
      expect(r.estadoFinal.objeto.nome).toBe(obj);
      const central = r.entidades.find((e) => e.nome === obj && e.tipo === 'objeto'); expect(central).toBeTruthy();
    }
  }, 120000);
  it('VA-C04 numa história de fantasia nenhum bloco cita coisa de época moderna (celular, carro, televisão...), e o bloco recusado é trocado', () => {
    for (let s = 1; s <= 20; s++) { const r = M.escreverProcedural({ semente: String(s) }, { ambientacao: 'fantasia' }); expect(M.temAnacronismoVA(r.texto, 'medieval'), r.texto.match(M.ANACRONISMOS_VA.medieval)?.[0]).toBe(false); }
    let recusados = 0; for (let s = 1; s <= 8; s++) { const r = M.escreverProcedural({ semente: String(s) }, { ambientacao: 'fantasia', lexico: false }); recusados += r.gerado.anacronismosRecusados; expect(M.temAnacronismoVA(r.texto, 'medieval')).toBe(false); expect(r.erros).toEqual([]); }
    expect(recusados).toBeGreaterThan(0);
  }, 300000);
  it('VA-C05 em cada ambientação, as palavras léxicas dos blocos pertencem a ela (nenhuma tocha na ficção científica, nenhum celular na fantasia), o registro acompanha o tom e o adjetivo concorda com o substantivo', () => {
    const lexDe = (amb) => new Set(M.CATEGORIAS_LEXICAS.flatMap((c) => (M.LEXICO[c].classe === 'sub' ? (M.LEXICO[c][amb] || []).map((e) => e.s) : [])));
    expect(lexDe('ficcaoCientifica').has('tocha')).toBe(false); expect(lexDe('fantasia').has('celular')).toBe(false);
    for (const amb of AMBS) { const o = M.opcoesLexicas('montaria', { ambientacao: amb, tom: 'drama' }); expect(o).toEqual(M.LEXICO.montaria[amb]); }
    expect(M.opcoesLexicas('modoDeMover', { ambientacao: 'fantasia', tom: 'terror' })).toEqual(M.LEXICO.modoDeMover.terror);
    expect(M.resolverLexico('{A} estava {~estadoDeAnimo/A}.', { papeis: { A: { nome: 'Ana', genero: 'f' } }, lexico: { ambientacao: 'moderno', tom: 'drama', chave: '1' } })).toMatch(/^\{A\} estava (cansada|abatida|calada)\.$/);
  });
});
