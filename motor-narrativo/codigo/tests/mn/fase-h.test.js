// Programa MN · fase H (linguagem escrita e montagem)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { contarIndependente } from '../../tools/mn/contador-independente.mjs';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-H', () => {
  it('MN-H11 Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos', () => {
    // a regra escrita, caso a caso, nos dois contadores
    const casos = [['Título\n\nO guarda-chuva ficou.', 'Título', 3], ['Cap\n— Vem — disse ela.', 'Cap', 3], ['X\n—Vem!', 'X', 1], ['T\n3,5 litros e 1.000 moedas às 12h30 de 2026.', 'T', 9], ['T\n" … "', 'T', 0], ['T\nd\'água fá-lo', 'T', 2], ['T\nfim.\u00a0Outra', 'T', 2]];
    for (const [t, ti, n] of casos) { expect(M.contarPalavrasCorpo(t, ti), t).toBe(n); expect(contarIndependente(t, ti), t).toBe(n); }
    expect(Object.keys(M.REGRA_CONTAGEM)).toEqual(['corpo', 'palavra', 'hifen', 'numeral', 'travessaoSozinho']);
    // 50 capítulos reais: 25 do piloto e 25 de um universo livre
    const caps = [...M.escreverObra({ semente: 'mn-h11', capitulos: 25, palavras: 1000 }).capitulos, ...M.escreverObra({ semente: 'mn-h11', capitulos: 25, palavras: 1000, pacote: pacoteMaresDeVidro(M) }).capitulos];
    expect(caps).toHaveLength(50);
    for (const c of caps) { const a = M.contarPalavrasCorpo(c.texto, c.titulo); expect(a, `cap ${c.numero}`).toBe(contarIndependente(c.texto, c.titulo)); expect(a).toBeGreaterThan(100); }
  }, 240000);
});

describe('MN-H01', () => {
  it('MN-H01 Negação, tentativa e sucesso produzem três leituras distintas', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); N.emitir('mover', { agente: 'A', local: 'sala' }); N.definirInstante({ cap: 2, cena: 1 });
    const id = N.emitir('pegar', { agente: 'A', objeto: { lugar: 'sala', nome: 'chave' } }); const ev = N.eventoPorId(id);
    const leituras = ['sucesso', 'tentativa', 'negado'].map((r) => M.compilarEvento(N, ev, { resultado: r }));
    const frases = leituras.map((x) => M.lerProposicao(x.principal)); expect(new Set(frases).size).toBe(3);
    expect(frases).toEqual(['Ana pegou chave.', 'Ana tentou pegar chave.', 'Ana não pegou chave.']);
    expect(leituras.map((x) => [x.principal.polaridade, x.principal.modalidade])).toEqual([[true, 'realizado'], [true, 'tentado'], [false, 'negado']]);
    // só o sucesso vira fato no mundo; tentativa, fracasso e negação não
    expect(leituras[0].efeitos).toHaveLength(1); expect(leituras[0].efeitos[0]).toMatchObject({ sujeito: 'chave', predicado: 'dono', valor: 'Ana', modalidade: 'realizado', fonte: id });
    expect(M.validarDominio('Fato', leituras[0].efeitos[0]).ok ?? M.validarDominio('Fato', leituras[0].efeitos[0]).length === 0).toBeTruthy();
    expect(leituras[1].efeitos).toEqual([]); expect(leituras[2].efeitos).toEqual([]); const fr = M.compilarEvento(N, ev, { resultado: 'falha' }); expect(fr.efeitos).toEqual([]); expect(M.lerProposicao(fr.principal)).toBe('Ana tentou pegar chave, sem conseguir.');
    // tempo relativo à narração: narrado de antes (prolepse) vira futuro; narrado de depois, passado
    const fut = M.compilarEvento(N, ev, { narracao: { cap: 1, cena: 0 } }); expect(fut.principal.tempo.relacao).toBe('posterior'); expect(M.lerProposicao(fut.principal)).toBe('Ana vai pegar chave.');
    expect(M.compilarEvento(N, ev, { narracao: { cap: 5, cena: 0 } }).principal.tempo.relacao).toBe('anterior');
    // foco no objeto troca a ordem (voz passiva) sem trocar o fato
    const pas = M.compilarEvento(N, ev, { foco: 'paciente', generos: { chave: 'f' } }); expect(M.lerProposicao(pas.principal)).toBe('Chave foi pega por Ana.'); expect(M.lerProposicao(M.compilarEvento(N, ev, { foco: 'paciente' }).principal)).toBe('Chave foi pego por Ana.'); /* sem gênero informado, masculino (limitação registrada) */ expect(pas.efeitos).toEqual(leituras[0].efeitos);
    expect(() => M.compilarEvento(N, ev, { resultado: 'talvez' })).toThrow(/resultado/);
  });
});
