// Programa CD · fase G (matriz ampliada às 111 franquias, geração nas 14 franquias novas e a demonstração Frieren → Solo Leveling → One-Punch Man).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia, franquiasCA, franquiasCB, franquiasCC, franquiasCD, listarFranquias } from '../../tools/canone/lib-canone.mjs';
import { demoCD } from '../../tools/canone/demo-cd.mjs';

const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));
const FAM = ler('canone/crossover/familias-cd.json'); const MATRIZ = ler('canone/crossover/compatibilidade-cd.json');
const novas = () => [...franquiasCD()].sort(); const escopo = () => [...franquiasCA(), ...franquiasCB(), ...franquiasCC(), ...franquiasCD()];

describe('programa CD · fase G', () => {
  it('CD-G01 todo par de franquias tem regra (converter, enfraquecer ou proibir) com motivo tirado das regras do mundo', () => {
    const ids = escopo().sort(); expect(ids).toHaveLength(111); expect(novas()).toHaveLength(14); for (const i of ids) expect(listarFranquias()).toContain(i); /* a base cresce em programas seguintes; o CC olha o próprio escopo */
    expect(Object.keys(FAM.franquias).sort()).toEqual(ids);
    const CC = ler('canone/crossover/familias-cc.json'); expect(Object.keys(CC.franquias)).toHaveLength(97); for (const [k, v] of Object.entries(CC.franquias)) expect(FAM.franquias[k]).toEqual(v); /* as 97 do CC não mudam */
    for (const [, [familia]] of Object.entries(FAM.franquias)) expect(Object.keys(FAM.familias)).toContain(familia);
    expect(MATRIZ.pares).toBe(111 * 110);
    const chave = new Map(MATRIZ.regras.map((r) => [`${r.origem}>${r.destino}`, r]));
    for (const a of ids) { const ra = Object.fromEntries(carregarFranquia(a).regras.regras.map((x) => [x.id, x]));
      for (const b of ids) { if (a === b) continue; const r = chave.get(`${a}>${b}`); expect(r, `${a} → ${b}`).toBeTruthy();
        expect(['converter', 'enfraquecer', 'proibir']).toContain(r.regra);
        if (a !== 'matrix') expect(r.regra).toBe(M.regraDeConversao(FAM, a, b).regra);
        expect(r.regrasDoMundo.origem.fontes.length).toBeGreaterThan(0); expect(r.regrasDoMundo.destino.fontes.length).toBeGreaterThan(0);
        expect(ra['fonte-do-poder'].resposta.startsWith(r.regrasDoMundo.origem.resposta.replace(/…$/, ''))).toBe(true);
        expect(r.motivo).toContain(r.regrasDoMundo.destino.resposta); } }
    /* casos que precisam sair assim */
    expect(chave.get('frieren>fairy-tail').regra).toBe('converter'); /* magia com magia */
    expect(chave.get('frieren>black-lagoon').regra).toBe('enfraquecer'); /* Black Lagoon não tem sobrenatural */
    expect(chave.get('black-lagoon>cowboy-bebop').regra).toBe('converter'); /* armas sem poder dos dois lados */
    expect(chave.get('ghost-in-the-shell>evangelion').regra).toBe('converter'); /* tecnologia com tecnologia */
    expect(chave.get('matrix>frieren').regra).toBe('proibir');
  });

  it('CD-G02 todas as franquias novas geram sem erro, respeitando os marcos do ponto de corte', () => {
    const falhas = [];
    for (const id of novas()) {
      const F = carregarFranquia(id); const ent = M.listaDoCanone(F, 'entradas');
      const e = ent.find((x) => x.modos.includes('transmigracao') && x.corpo) || ent.find((x) => x.modos.includes('reencarnacao'));
      if (!e) { falhas.push(`${id}: sem entrada de transmigração ou reencarnação`); continue; }
      const modo = e.modos.includes('transmigracao') && e.corpo ? 'transmigracao' : 'reencarnacao';
      const evq = M.listaDoCanone(F, 'eventos').find((x) => x.id === e.quando); const cont = evq?.cont || null;
      let p; try { p = M.compilarPacote(F, { apos: e.quando, cont, modo, corpo: modo === 'transmigracao' ? e.corpo : null, viajante: { nome: 'Ren', genero: 'm' } }); } catch (err) { falhas.push(`${id}: ${err.message}`); continue; }
      const erros = M.validarPacote(p); if (erros.length) { falhas.push(`${id}: ${erros.join('; ')}`); continue; }
      const ordem = new Map(M.listaDoCanone(F, 'eventos').map((x) => [x.id, x.ordem])); const corte = ordem.get(e.quando);
      for (const m of p.manifesto.canone.marcos) if (!(m.ordemNoCanone > corte)) falhas.push(`${id}: marco ${m.id} não vem depois do corte`);
      const est = M.estadoNoPonto(F, { apos: e.quando, cont }); for (const q of p.personagens) if (q.id !== 'viajante' && !est.personagens[q.id]?.vivo) falhas.push(`${id}: ${q.id} não está vivo no corte`);
      const o = M.escreverObra({ pacote: p, semente: `cd-g02-${id}`, capitulos: 1, palavras: 600 });
      if (o.capitulos.length !== 1 || o.capitulos[0].texto.length < 500) falhas.push(`${id}: capítulo não saiu`);
    }
    expect(falhas).toEqual([]);
  }, 900000);

  it('CD-G03 obra de demonstração gerada com as conversões explicadas', () => {
    const E = demoCD({ capitulos: 1, palavras: 700, semente: 'cd-g03-teste' });
    expect(E.map((e) => e.mundo)).toEqual(['frieren', 'solo-leveling', 'one-punch-man']);
    expect(E[0].conversao).toBeNull(); expect(E[1].conversao.regra).toBe('enfraquecer'); expect(E[2].conversao.regra).toBe('enfraquecer');
    for (const e of E.slice(1)) { expect(e.conversao.regrasDoMundo.origem.pergunta).toBe('fonte-do-poder'); expect(e.conversao.regrasDoMundo.destino.pergunta).toBe('sobrenatural'); expect(e.conversao.motivo).toMatch(/Na origem, .*; no destino, /); expect(e.viagem.poderes.regra).toBe(e.conversao.regra); }
    expect(E.map((e) => e.viagem.memoria.length)).toEqual([0, 1, 2]); expect(E.map((e) => e.viagem.inventario.length)).toEqual([1, 2, 3]);
    for (const e of E) { expect(e.capitulos).toHaveLength(1); expect(e.capitulos[0].texto).toMatch(/Ren/); }
  }, 600000);
});
