// v5.42 · P09-C: morfologia estrutural — concordância e regência pela árvore; desambiguação de sentidos.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const SN = (nome, g, o = {}) => ({ nome, g, det: 'def', ...o }); const NP = (nome, g) => ({ proprio: true, nome, g });
describe('morfologia estrutural', () => {
  it('concordância e regência estruturais (não por regex)', () => {
    // corpus de casos difíceis
    const CORPUS = [
      [{ sujeito: { tipo: 'coord', itens: [NP('Shoko', 'f'), NP('Gojo', 'm')] }, verbo: 'ficar', predicativo: 'cansado' }, 'Shoko e Gojo ficaram cansados.'], // coordenação mista
      [{ sujeito: { tipo: 'coord', itens: [NP('Shoko', 'f'), NP('Utahime', 'f')] }, verbo: 'ficar', predicativo: 'cansado' }, 'Shoko e Utahime ficaram cansadas.'],
      [{ sujeito: SN('turma', 'f', { coletivo: true }), verbo: 'chegar', adjunto: 'cedo' }, 'A turma chegou cedo.'], // coletivo
      [{ sujeito: { aGente: true, gReal: 'f' }, verbo: 'ficar', predicativo: 'cansado' }, 'A gente ficou cansada.'], // "a gente"
      [{ sujeito: SN('carta', 'f', { n: 'pl', adjs: ['antigo'] }), verbo: 'chegar', posposto: true }, 'Chegaram as cartas antigas.'], // sujeito posposto
      [{ sujeito: SN('mão', 'f', { n: 'pl' }), verbo: 'tremer' }, 'As mãos tremeram.'], // plural em -ão
      [{ sujeito: NP('Gojo', 'm'), verbo: 'gostar', objeto: SN('chuva', 'f', { adjs: ['frio'] }) }, 'Gojo gostou da chuva fria.'], // regência + contração
      [{ sujeito: NP('Gojo', 'm'), verbo: 'obedecer', objeto: SN('ordem', 'f', { n: 'pl', de: SN('mestre', 'm') }) }, 'Gojo obedeceu às ordens do mestre.'], // crase no plural
      [{ sujeito: NP('Toji', 'm'), verbo: 'pensar', objeto: SN('barco', 'm', { det: 'indef' }) }, 'Toji pensou num barco.'],
      [{ sujeito: SN('viajante', 'f', { adjs: ['espanhol'] }), verbo: 'abrir', objeto: SN('porta', 'f') }, 'A viajante espanhola abriu a porta.'], // feminino irregular; verbo sem regência
      [{ sujeito: SN('papel', 'm', { n: 'pl', adjs: ['velho'] }), verbo: 'cair' }, 'Os papéis velhos caíram.'],
      [{ sujeito: SN('irmã', 'f', { adjAntes: ['bom'], adjs: ['maior'] }), verbo: 'chegar' }, 'A boa irmã maior chegou.'], // "bom" → "boa"; "maior" invariável
      [{ sujeito: { tipo: 'pron', forma: 'nós', g: 'm', n: 'pl', p: 1 }, verbo: 'chegar' }, 'Nós chegamos.'],
    ];
    for (const [arv, esperado] of CORPUS) expect(M.realizarOracao(arv).texto).toBe(esperado);
    // estrutural: trocar só o gênero e o número do núcleo muda determinante, adjetivos, predicativo e verbo juntos
    const base = { sujeito: SN('guarda', 'm', { adjs: ['velho', 'espanhol'] }), verbo: 'ficar', predicativo: 'cansado' };
    expect(M.realizarOracao(base).texto).toBe('O guarda velho espanhol ficou cansado.');
    expect(M.realizarOracao({ ...base, sujeito: { ...base.sujeito, g: 'f', n: 'pl' } }).texto).toBe('As guardas velhas espanholas ficaram cansadas.');
    // os traços vêm da árvore: coordenação plural, coletivo singular, "a gente" 3ª do singular com gênero real
    expect(M.tracosDe({ tipo: 'coord', itens: [NP('A', 'f'), NP('B', 'f'), NP('C', 'm')] })).toEqual({ g: 'm', n: 'pl', p: 3 });
    expect(M.tracosDe(SN('multidão', 'f', { coletivo: true, n: 'pl' })).n).toBe('sg');
    // regência do léxico, não do texto: o mesmo objeto muda de preposição conforme o verbo
    const obj = SN('mestre', 'm');
    expect(['gostar', 'obedecer', 'confiar', 'encontrar'].map((v) => M.realizarOracao({ sujeito: NP('Gojo', 'm'), verbo: v, objeto: obj }).texto))
      .toEqual(['Gojo gostou do mestre.', 'Gojo obedeceu ao mestre.', 'Gojo confiou no mestre.', 'Gojo encontrou o mestre.']);
    expect(M.flexionarAdjetivo('espanhol', 'f', 'pl')).toBe('espanholas'); expect(M.flexionarAdjetivo('melhor', 'f', 'sg')).toBe('melhor');
  });

  it('desambiguação de sentidos com identificadores', () => {
    const d = (p, c, o) => M.desambiguarSentido(p, c, o).id;
    expect(d('banco', 'Gojo sentou no banco da praça e esperou.')).toBe('banco#assento');
    expect(d('banco', 'O gerente do banco negou o empréstimo.')).toBe('banco#instituicao');
    expect(d('banco', 'O barco encalhou num banco de areia na maré baixa.')).toBe('banco#areia');
    expect(d('manga', 'Ela comeu uma manga madura na feira.')).toBe('manga#fruta');
    expect(d('manga', 'Ele arregaçou a manga da camisa.')).toBe('manga#roupa');
    expect(d('pena', 'O juiz aumentou a pena do crime.')).toBe('pena#punicao');
    expect(d('vela', 'O vento encheu a vela e o barco saiu.')).toBe('vela#barco');
    expect(d('vela', 'Acendeu a vela no escuro.')).toBe('vela#cera');
    // sem pista: fica o padrão, e o motivo diz isso; um sentido por discurso: a escolha anterior desempata
    const r = M.desambiguarSentido('manga', 'Ele olhou para a manga.'); expect(r).toMatchObject({ id: 'manga#fruta', ambiguo: true, motivo: 'nenhuma pista no contexto: ficou o sentido padrão' });
    expect(d('manga', 'Ele olhou para a manga.', { anteriores: { manga: 'manga#roupa' } })).toBe('manga#roupa');
    expect(M.desambiguarSentido('banco', 'O gerente do banco negou o empréstimo.').motivo).toBe('pistas: empréstimo, gerente');
    expect(M.desambiguarSentido('mesa', 'qualquer coisa')).toBeNull();
    // ids estáveis e únicos
    const ids = Object.values(M.SENTIDOS).flat().map((s) => s.id); expect(new Set(ids).size).toBe(ids.length); expect(ids.every((i) => /^[a-z]+#[a-z]+$/.test(i))).toBe(true);
  });
});

