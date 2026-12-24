// v5.44 · P18-J: do JSON ao livro — exportação anotada, premissa em outro gênero, benchmark de agência.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('do JSON ao livro', () => {
  it('exportação anotada para pós-edição com IA', () => {
    const sem = [...M.gerarObra({ capitulos: 3, semente: 'an', palavras: 800 })]; const com = [...M.gerarObra({ capitulos: 3, semente: 'an', palavras: 800, anotar: true })];
    expect(com.map((c) => c.texto)).toEqual(sem.map((c) => c.texto)); // anotar não muda o texto
    const { pacote, jsonl } = M.exportarAnotado(com, { universo: 'jujutsu' });
    // formato documentado
    expect(pacote.formato).toBe('motor-narrativo/anotado@1'); for (const k of ['acontecimento', 'intencao', 'cadeiaDeMotivos', 'funcaoDoNarrador', 'quemSabe']) expect(pacote.campos[k]).toEqual(expect.any(String));
    // alinhamento frase a frase
    for (const [k, c] of pacote.capitulos.entries()) { expect(c.frases).toHaveLength(com[k].frases.length); c.frases.forEach((f, i) => { expect(f.i).toBe(i); expect(f.texto).toBe(com[k].frases[i].texto); }); }
    const todas = pacote.capitulos.flatMap((c) => c.frases); const n = todas.length;
    // cobertura: a maioria das frases tem acontecimento, quem sabe e intenção; cadeia de motivos até uma raiz conhecida
    expect(todas.filter((f) => f.acontecimento.length).length / n).toBeGreaterThan(0.7);
    expect(todas.filter((f) => f.quemSabe.length).length / n).toBeGreaterThan(0.7);
    expect(todas.filter((f) => f.funcaoDoNarrador).length / n).toBeGreaterThan(0.9);
    const comCadeia = todas.filter((f) => f.cadeiaDeMotivos); expect(comCadeia.length / todas.filter((f) => f.quem && f.quem !== 'figurante').length).toBeGreaterThan(0.7);
    for (const f of comCadeia) expect(f.cadeiaDeMotivos).toMatch(/ ← (valor|identidade|necessidade básica|instinto|pressão externa): ./);
    for (const f of todas.filter((x) => x.tipo === 'fala')) expect(f.intencao).toMatch(/^ato de fala: /);
    // os eventos anotados existem e o agente nomeado bate com quem sabe
    for (const f of todas) for (const e of f.acontecimento) { expect(e.id).toMatch(/^ev_/); if (e.agente) expect(f.quemSabe).toContain(e.agente); }
    // JSONL: uma linha por frase, com o capítulo
    const linhas = jsonl.trim().split('\n'); expect(linhas).toHaveLength(n); expect(JSON.parse(linhas[0])).toMatchObject({ cap: 1, i: 0 });
    // sem anotar, a exportação recusa (em vez de exportar vazio)
    expect(() => M.exportarAnotado(sem)).toThrow('capítulo 1 sem anotações: gere com { anotar: true }');
  }, 300000);

  it('premissa e fichas em JSON geram obra completa em outro gênero', () => {
    // só JSON: fichas de Ilhas de Sal + gênero mistério + premissa vingança + sistema sem poderes (nenhum código novo)
    const c = M.comporObra({ universo: 'ilhas-de-sal', genero: 'misterio', premissa: 'vinganca', sistema: 'sem-poderes' }); expect(c.erros).toEqual([]);
    expect(c.opcoes.generoNarrativo).toBe('misterio'); expect(c.pacote.manifesto.premissa).toMatch(/quer que pague/);
    const o = M.escreverObra({ ...c.opcoes, capitulos: 12, semente: 'j3', palavras: 900, anotar: true });
    expect(o.capitulos).toHaveLength(12); expect(o.capitulos.every((x) => x.palavras > 500)).toBe(true);
    const G = c.pacote.personagens.find((p) => p.papel === 'protagonista'); expect(G.metas[0]).toBe('descobrir quem tirou dele o que não volta');
    // relatório dos motivos de cada virada: condição, motivo no capítulo e intenção do protagonista naquele ponto
    const r = M.relatorioDeViradas(o); expect(r.capitulos).toBe(12);
    expect(r.viradas.map((v) => v.virada)).toEqual(['incidente', 'naoRetorno', 'pontoMedio', 'reversao', 'reconhecimento', 'crise']);
    for (const v of r.viradas) { expect(v.motivo).toEqual(expect.any(String)); expect(v.motivo.length).toBeGreaterThan(5); expect(v.intencaoDoProtagonista).toEqual(expect.any(String)); }
    const caps = r.viradas.filter((v) => v.virada !== 'reversao').map((v) => v.cap); for (let i = 1; i < caps.length; i++) expect(caps[i]).toBeGreaterThan(caps[i - 1]);
    // achado honesto: o clímax (confronto depois da crise) não acontece nesta obra — o relatório diz o que falta em vez de inventar
    expect(r.faltando).toEqual(['climax']);
  }, 600000);
});

