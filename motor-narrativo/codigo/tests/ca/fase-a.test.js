// Programa CA · fase A (cadeia causal narrativa)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const ok = () => ({ id: 'c1', nos: [
  { etapa: 'gatilho', texto: 'a vila é atacada' }, { etapa: 'percepcao', texto: 'ele vê a fumaça' }, { etapa: 'avaliacao', texto: 'medo e raiva' },
  { etapa: 'motivo', texto: 'proteger quem ama', raiz: 'valor' }, { etapa: 'objetivo', texto: 'tirar a irmã da vila', nivel: 'sequencia' },
  { etapa: 'conflito', momento: 'antecipado', tipo: 'mundo', texto: 'a ponte caiu' }, { etapa: 'plano', texto: 'atravessar pelo rio' },
  { etapa: 'acao', texto: 'nada contra a correnteza' }, { etapa: 'conflito', momento: 'encontrado', tipo: 'pessoal', texto: 'um saqueador o segura' },
  { etapa: 'desfecho', valor: 'simMas', texto: 'chega, mas ferido' }, { etapa: 'resultado', texto: 'a irmã está segura; ele perdeu sangue' },
  { etapa: 'consequencias', itens: [{ texto: 'febre no dia seguinte', dimensao: 'fisica', prazo: 'adiado', gatilhoDe: 'c2' }] }, { etapa: 'reacao', texto: 'decide caçar o saqueador', revisao: 'mudarObjetivo' } ] });
describe('CA-A', () => {
  it('CA-A01 ANALISE_CADEIA_CAUSAL.md diz o que fica, o que entra, o que muda e o que sai, com o módulo do motor de cada etapa', () => {
    const t = readFileSync(new URL('../../docs/desenvolvimento/ANALISE_CADEIA_CAUSAL.md', import.meta.url), 'utf8');
    for (const s of ['## O que fica', '## O que entra', '## O que muda', '## O que sai', '## A cadeia ajustada', '## Gatilhos em níveis']) expect(t).toContain(s);
    for (const m of ['fontes.js', 'motivos.js', 'objetivos.js', 'causal.js', 'deliberador.js', 'obstaculos.js', 'epistemico.js', 'emocao-avaliada.js']) { expect(t).toContain(m); }
    for (const m of ['fontes', 'motivos', 'objetivos', 'causal', 'deliberador', 'obstaculos', 'epistemico', 'emocao-avaliada']) expect(() => readFileSync(new URL(`../../engine/src/${m}.js`, import.meta.url))).not.toThrow();
    expect(M.ETAPAS_CADEIA).toHaveLength(12);
  });
  it('CA-A02 cadeia válida aceita; cadeia sem raiz, com ciclo ou com etapa fora de ordem recusada com o motivo', () => {
    expect(M.validarCadeiaNarrativa(ok())).toEqual({ ok: true, erros: [] });
    const semRaiz = ok(); semRaiz.nos[3] = { etapa: 'motivo', texto: 'do nada' }; expect(M.validarCadeiaNarrativa(semRaiz).erros.join()).toMatch(/sem raiz na disposição/);
    const ciclo = ok(); ciclo.nos[11].itens[0].gatilhoDe = 'c1'; expect(M.validarCadeiaNarrativa(ciclo).erros.join()).toMatch(/gatilho de si mesma/);
    const fora = ok(); [fora.nos[7], fora.nos[4]] = [fora.nos[4], fora.nos[7]]; expect(M.validarCadeiaNarrativa(fora).erros.join()).toMatch(/ordem/);
    const falta = ok(); falta.nos.splice(9, 1); expect(M.validarCadeiaNarrativa(falta).erros.join()).toMatch(/falta a etapa obrigatória: desfecho/);
    const desf = ok(); desf.nos[9].valor = 'talvez'; expect(M.validarCadeiaNarrativa(desf).ok).toBe(false);
    const conf = ok(); delete conf.nos[5].momento; expect(M.validarCadeiaNarrativa(conf).erros.join()).toMatch(/momento/);
    /* rede: a consequência de c1 é o gatilho de c2, que precisa dizer de onde veio */
    const c2 = ok(); c2.id = 'c2'; c2.nos[0] = { etapa: 'gatilho', texto: 'a febre', vemDe: 'c1' }; c2.nos[11].itens = [];
    expect(M.validarRedeDeCadeias([ok(), c2]).ok).toBe(true);
    const c2b = structuredClone(c2); delete c2b.nos[0].vemDe; expect(M.validarRedeDeCadeias([ok(), c2b]).erros.join()).toMatch(/não diz que vem de c1/);
    expect(M.validarRedeDeCadeias([ok()]).erros.join()).toMatch(/inexistente c2/);
  });
  it('CA-A03 um evento real do piloto devolve a cadeia do gatilho às consequências; os textos de controle não mudam', () => {
    const o = M.escreverObra({ universo: 'jujutsu', semente: 'ca-a03', capitulos: 2, palavras: 1200 }); const N = o.nucleoAPI;
    const acoes = N.eventos.filter((e) => e.tipo === 'resolver_cena' && e.papeis?.objetivo); expect(acoes.length).toBeGreaterThan(0);
    for (const a of acoes) {
      const r = M.explicarEvento(N, a.id, { objetivos: o.objetivos.lista });
      expect(r.validacao.erros).toEqual([]);
      const etapas = r.cadeia.nos.map((n) => n.etapa); expect(etapas[0]).toBe('gatilho'); expect(etapas).toContain('consequencias');
      for (const n of r.cadeia.nos) { expect(['registrada', 'inferida', 'ausente']).toContain(n.origem); if (n.origem === 'inferida') expect(n.regra).toBeTruthy(); if (n.origem === 'ausente') expect(n.motivo).toBeTruthy(); }
      expect(r.contagem.registrada).toBeGreaterThanOrEqual(5);
    }
    const c = N.eventos.find((e) => e.tipo === 'consequencia' && e.causas?.length); const rc = M.explicarEvento(N, c.id, { objetivos: o.objetivos.lista });
    expect(rc.cadeia.nos.find((n) => n.etapa === 'consequencias').itens.map((i) => i.evento)).toContain(c.id);
    expect(M.lerCadeiaNarrativa(rc.cadeia)).toMatch(/^gatilho: /);
    expect(() => M.explicarEvento(N, 'ev_inexistente')).toThrow(/não existe/);
  }, 300000);
});
