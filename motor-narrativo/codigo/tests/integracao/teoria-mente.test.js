// v4.41 · P05-E: teoria da mente — crenças sobre crenças com profundidade configurável, o que dizer, mal-entendidos
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

function cena() {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); N.definirInstante({ cap: 1, cena: 0 });
  const t = (...ks) => ks.map((k) => N.pers(k));
  const ev = {};
  ev.barco = N.emitir('contar', { agente: 'A', paciente: 'B', fato: 'o barco partiu' }, { testemunhas: t('A', 'B') });
  ev.mapa = N.emitir('saber', { agente: 'A', fato: 'o mapa é falso' }); // Ana descobre sozinha
  ev.ponte = N.emitir('contar', { agente: 'A', paciente: 'C', fato: 'a ponte caiu' }, { testemunhas: t('A', 'C') });
  N.definirInstante({ cap: 2, cena: 0 }); ev.bia = N.emitir('saber', { agente: 'B', fato: 'o mapa é falso' }); // Bia descobre também, sem Ana saber
  return { N, ev };
}

describe('P05-E', () => {
  it('crenças de segunda ordem com profundidade configurável', () => {
    const { N, ev } = cena(); const T = M.criarTeoriaDaMente(N);
    expect(T.cre(['A'], 'o barco partiu')).toEqual({ valor: 'sabe', evento: ev.barco });
    expect(T.cre(['A', 'B'], 'o barco partiu').valor).toBe('sabe'); expect(T.cre(['B', 'A'], 'o barco partiu').valor).toBe('sabe'); // viram-se contando e ouvindo
    expect(T.cre(['C', 'A'], 'o barco partiu').valor).toBe('não sabe'); expect(T.cre(['C'], 'o barco partiu').valor).toBe('não sabe'); // Caio não estava
    expect(T.cre(['A', 'B'], 'a ponte caiu').valor).toBe('não sabe'); expect(T.cre(['C', 'A'], 'a ponte caiu').valor).toBe('sabe');
    expect(T.cre(['A', 'B'], 'o mapa é falso').valor).toBe('não sabe'); expect(T.cre(['B'], 'o mapa é falso').valor).toBe('sabe'); // ninguém viu Bia descobrir
    // profundidade: 2 por padrão; a 3ª ordem existe com profundidade 3
    expect(T.cre(['A', 'B', 'A'], 'o barco partiu').valor).toBe('fora da profundidade');
    const T3 = M.criarTeoriaDaMente(N, { profundidade: 3 }); expect(T3.cre(['A', 'B', 'A'], 'o barco partiu').valor).toBe('sabe'); expect(T3.cre(['C', 'A', 'B'], 'a ponte caiu').valor).toBe('não sabe');
    // custo limitado: cresce com a profundidade, e o limite corta
    expect(T.tamanho).toBeLessThan(T3.tamanho); expect(T.tamanho).toBeLessThanOrEqual(3 * 3 + 3 * 2 * 3);
    const Tl = M.criarTeoriaDaMente(N, { profundidade: 3, limite: 5 }); expect(Tl.tamanho).toBe(5); expect(Tl.custo.descartadasPorLimite).toBeGreaterThan(0);
    // mentira: quem ouviu crê no falso; quem mentiu crê que o outro crê
    N.emitir('mentir', { agente: 'C', paciente: 'B', fato: 'a ponte caiu', falso: 'a ponte está de pé' }); const T2 = M.criarTeoriaDaMente(N);
    expect(T2.cre(['B'], 'a ponte caiu', 'a ponte está de pé').valor).toBe('cre falso'); expect(T2.cre(['C', 'B'], 'a ponte caiu', 'a ponte está de pé').valor).toBe('cre falso');
  });
  it('teoria da mente escolhe o que dizer', () => {
    const { N } = cena(); const T = M.criarTeoriaDaMente(N);
    const r = T.escolherFala('A', 'B', [
      { fato: 'o mapa é falso', interesse: 'esconder' }, { fato: 'o barco partiu', interesse: 'revelar' }, { fato: 'a ponte caiu', interesse: 'revelar' },
      { fato: 'o mapa é falso', interesse: 'enganar', falso: 'o mapa é verdadeiro' }, { fato: 'o barco partiu', interesse: 'enganar', falso: 'o barco afundou' }, { fato: 'o farol apagou', interesse: 'revelar' },
    ]);
    expect(r.map((x) => x.acao)).toEqual(['ocultar', 'não repetir', 'contar', 'mentir', 'calar', 'nada a dizer']);
    expect(r[3].diz).toBe('o mapa é verdadeiro'); expect(r[4].porque).toMatch(/a mentira seria pega/);
    // a escolha depende do ouvinte: para Caio, o barco é novidade
    expect(T.escolherFala('A', 'C', [{ fato: 'o barco partiu' }])[0].acao).toBe('contar');
  });
  it('crença falsa sobre crença alheia', () => {
    const { N, ev } = cena(); const T = M.criarTeoriaDaMente(N);
    const m = T.malEntendidos('A', 'B', ['o mapa é falso', 'o barco partiu']);
    expect(m).toEqual([expect.objectContaining({ tipo: 'acha que não sabe', fato: 'o mapa é falso', quem: 'Ana', sobre: 'Bia', desde: ev.bia })]);
    expect(m[0].narracao).toBe('Ana agia como se Bia não soubesse que o mapa é falso; Bia sabia desde o capítulo 2.');
    // o erro vira acontecimento: Ana mente achando que Bia não sabe; Bia percebe, e a relação cai, com a mentira como causa
    expect(T.escolherFala('A', 'B', [{ fato: 'o mapa é falso', interesse: 'enganar', falso: 'o mapa é verdadeiro' }])[0].acao).toBe('mentir');
    const d = M.mentiraDescoberta(N, T, 'A', 'B', 'o mapa é falso', 'o mapa é verdadeiro');
    expect(d.descoberta).toBe(true); expect(N.eventoPorId(d.reacao).causas).toEqual([d.evento]); expect(N.relacaoDe('B', 'A', 'afeto')).toBe(-3);
    expect(d.malEntendido.desde).toBe(ev.bia);
    // com Caio, que não sabia, a mentira passa
    expect(M.mentiraDescoberta(N, T, 'A', 'C', 'o mapa é falso', 'o mapa é verdadeiro').descoberta).toBe(false);
  });
});
