// Programa CA · fase G (crossover e geração por franquia)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { listarFranquias, carregarFranquia , franquiasCA} from '../../tools/canone/lib-canone.mjs';

const FAM = JSON.parse(readFileSync(new URL('../../canone/crossover/familias.json', import.meta.url), 'utf8'));
const MATRIZ = JSON.parse(readFileSync(new URL('../../canone/crossover/compatibilidade.json', import.meta.url), 'utf8'));

describe('programa CA · fase G', () => {
  it('CA-G01 todo par de franquias tem compatibilidade e regra (converter, enfraquecer ou proibir) com motivo', () => {
    const ids = franquiasCA().sort(); expect(ids).toHaveLength(40); /* as franquias novas entram na matriz pelo programa CB (CB-G01) */
    expect(Object.keys(FAM.franquias).sort()).toEqual(ids);
    for (const [, [familia]] of Object.entries(FAM.franquias)) expect(Object.keys(FAM.familias)).toContain(familia);
    expect(MATRIZ.pares).toBe(40 * 39);
    const chave = new Map(MATRIZ.regras.map((r) => [`${r.origem}>${r.destino}`, r]));
    for (const a of ids) for (const b of ids) { if (a === b) continue; const r = chave.get(`${a}>${b}`);
      expect(r, `${a} → ${b}`).toBeTruthy(); expect(['converter', 'enfraquecer', 'proibir']).toContain(r.regra); expect(r.motivo.length).toBeGreaterThan(10);
      expect(r).toEqual({ origem: a, destino: b, ...M.regraDeConversao(FAM, a, b) }); }
    /* casos que precisam sair assim */
    expect(M.regraDeConversao(FAM, 'naruto', 'hunter-x-hunter').regra).toBe('converter');
    expect(M.regraDeConversao(FAM, 'mirai-nikki', 'naruto').regra).toBe('proibir');
    expect(M.regraDeConversao(FAM, 'dragon-ball', 'prison-school').regra).toBe('enfraquecer');
    expect(M.regraDeConversao(FAM, 'spy-x-family', 'bleach').regra).toBe('converter');
    expect(() => M.regraDeConversao(FAM, 'naruto', 'inexistente')).toThrow(/sem família/);
  });

  it('CA-G02 crossover compilado passa no validador e gera capítulos', () => {
    const mundos = [{ F: carregarFranquia('naruto'), apos: 'ev-time-7-formado' }, { F: carregarFranquia('demon-slayer'), apos: 'ev-selecao-final' }, { F: carregarFranquia('hunter-x-hunter'), apos: 'ev-exame' }];
    const p = M.compilarCrossover(mundos, { familias: FAM, viajante: { nome: 'Ren', genero: 'm', poderes: ['Rasengan'] } });
    expect(M.validarPacote(p)).toEqual([]);
    const x = p.manifesto.crossover; expect(x.mundos).toEqual(['naruto', 'demon-slayer', 'hunter-x-hunter']);
    expect(x.relogios.map((r) => r.apos)).toEqual(['ev-time-7-formado', 'ev-selecao-final', 'ev-exame']);
    expect(x.conversoes.map((c) => c.para)).toEqual(['demon-slayer', 'hunter-x-hunter']); for (const c of x.conversoes) expect(c.regra).toBe('converter');
    expect(x.pontes.length).toBeGreaterThan(0); for (const b of x.pontes) expect(b.gatilho).not.toBe(b.equivalente);
    const nomes = p.personagens.map((q) => q.nome); expect(nomes).toContain('Tanjiro Kamado'); expect(nomes).toContain('Gon Freecss'); expect(nomes[0]).toBe('Ren');
    /* relógio próprio: em Demon Slayer, logo depois da Seleção Final, Rengoku ainda vive; em Hunter x Hunter, Kite também */
    expect(p.personagens.every((q) => q.id === 'viajante' || q.id.includes('--'))).toBe(true);
    expect(() => M.compilarCrossover(mundos.slice(0, 1), { familias: FAM })).toThrow(/dois mundos/);
    expect(() => M.compilarCrossover(mundos, {})).toThrow(/famílias/);
    const o = M.escreverObra({ pacote: p, semente: 'ca-g02', capitulos: 2, palavras: 900 });
    expect(o.capitulos).toHaveLength(2); expect(o.capitulos.map((c) => c.texto).join(' ')).toMatch(/Ren/);
  }, 300000);

  it('CA-G03 todas as franquias geram sem erro, respeitando os marcos do ponto de corte', () => {
    const falhas = [];
    for (const id of listarFranquias().sort()) {
      const F = carregarFranquia(id); const ent = M.listaDoCanone(F, 'entradas');
      const e = ent.find((x) => x.modos.includes('transmigracao') && x.corpo) || ent.find((x) => x.modos.includes('reencarnacao'));
      if (!e) { falhas.push(`${id}: sem entrada de transmigração ou reencarnação`); continue; }
      const modo = e.modos.includes('transmigracao') && e.corpo ? 'transmigracao' : 'reencarnacao';
      const evq = M.listaDoCanone(F, 'eventos').find((x) => x.id === e.quando); const cont = evq?.cont || null;
      let p; try { p = M.compilarPacote(F, { apos: e.quando, cont, modo, corpo: modo === 'transmigracao' ? e.corpo : null, viajante: { nome: 'Ren', genero: 'm' } }); } catch (err) { falhas.push(`${id}: ${err.message}`); continue; }
      const erros = M.validarPacote(p); if (erros.length) { falhas.push(`${id}: ${erros.join('; ')}`); continue; }
      /* marcos: só eventos depois do corte, em ordem; elenco: ninguém morto no ponto de corte */
      const ordem = new Map(M.listaDoCanone(F, 'eventos').map((x) => [x.id, x.ordem])); const corte = ordem.get(e.quando);
      for (const m of p.manifesto.canone.marcos) if (!(m.ordemNoCanone > corte)) falhas.push(`${id}: marco ${m.id} não vem depois do corte`);
      const est = M.estadoNoPonto(F, { apos: e.quando, cont }); for (const q of p.personagens) if (q.id !== 'viajante' && !est.personagens[q.id]?.vivo) falhas.push(`${id}: ${q.id} não está vivo no corte`);
      const o = M.escreverObra({ pacote: p, semente: `ca-g03-${id}`, capitulos: 1, palavras: 600 });
      if (o.capitulos.length !== 1 || o.capitulos[0].texto.length < 500) falhas.push(`${id}: capítulo não saiu`);
    }
    expect(falhas).toEqual([]);
  }, 600000);

  it('CA-G05 nas obras geradas, eventos canônicos aparecem com o gatilho e a cadeia completa', () => {
    for (const [fid, apos] of [['naruto', 'ev-time-7-formado'], ['demon-slayer', 'ev-selecao-final'], ['hunter-x-hunter', 'ev-gon-parte']]) {
      const F = carregarFranquia(fid); const extras = M.listaDoCanone(F, 'gatilhos'); const p = M.compilarPacote(F, { apos, marcos: 4 });
      const sem = M.escreverObra({ pacote: p, semente: `ca-g05-${fid}`, capitulos: 5, palavras: 900 }); expect(sem.marcosRealizados).toBeUndefined();
      const o = M.escreverObra({ pacote: p, semente: `ca-g05-${fid}`, capitulos: 5, palavras: 900, marcosCanonicos: true, gatilhosCatalogo: { extras } });
      const marcos = p.manifesto.canone.marcos.filter((m) => m.capituloSugerido <= 5); expect(o.marcosRealizados.map((m) => m.marco)).toEqual(marcos.map((m) => m.id));
      const porEv = new Map(o.gatilhos.map((g) => [g.evento, g])); const C = M.criarCatalogoGatilhos({ extras });
      for (const mr of o.marcosRealizados) {
        expect(mr.evento, `${fid} ${mr.marco}`).toBeTruthy(); const g = porEv.get(mr.evento); expect(g?.marco).toBe(mr.marco);
        const doCanone = mr.gatilhos.map((x) => x.replace(/^@/, '')).filter((x) => { try { C.obter(x); return true; } catch { return false; } });
        if (doCanone.length) { expect(doCanone).toContain(g.gatilho); expect(g.nivel).toBeGreaterThanOrEqual(1); expect(g.origem).toBe('marco canônico'); }
        const r = M.explicarEvento(o.nucleoAPI, mr.evento, { objetivos: o.objetivos?.lista || [] }); expect(r.validacao.erros).toEqual([]);
        const etapas = r.cadeia.nos; for (const e of ['gatilho', 'objetivo', 'acao', 'resultado', 'consequencias']) expect(etapas.find((n) => n.etapa === e)?.origem, `${fid} ${e}`).not.toBe('ausente');
        expect(o.capitulos[mr.capitulo - 1].texto.length).toBeGreaterThan(200);
      }
      expect(o.gatilhos.some((g) => g.origem === 'marco canônico')).toBe(true);
    }
  }, 600000);

  it('CA-G04 obra de demonstração com memória, inventário e poderes convertidos entre os três mundos', async () => {
    const { demoViajante } = await import('../../tools/canone/demo-viajante.mjs'); const E = demoViajante({ capitulos: 2 });
    expect(E.map((e) => e.mundo)).toEqual(['naruto', 'demon-slayer', 'mirai-nikki']);
    /* memória e inventário crescem de um mundo para o outro e aparecem no texto */
    expect(E.map((e) => e.viagem.memoria.length)).toEqual([0, 1, 2]); expect(E[2].viagem.memoria.map((m) => m.mundo)).toEqual(['naruto', 'demon-slayer']);
    expect(E.map((e) => e.viagem.inventario.length)).toEqual([1, 2, 3]); for (const e of E) expect(e.capitulos.map((c) => c.texto).join(' ')).toMatch(/bandana de Konoha/);
    expect(E[1].capitulos.map((c) => c.texto).join(' ')).toMatch(new RegExp(E[1].viagem.memoria[0].oque.split(' ').slice(0, 3).join(' ').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    /* poderes: convertido onde a família é a mesma, enfraquecido onde não há equivalente */
    expect(E.map((e) => e.viagem.poderes.regra)).toEqual(['converter', 'converter', 'enfraquecer']); for (const e of E) expect(e.viagem.poderes.ativos).toEqual(['Rasengan']);
    for (const e of E) expect(e.capitulos).toHaveLength(2);
  }, 600000);
});

