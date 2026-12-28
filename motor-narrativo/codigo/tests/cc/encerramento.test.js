// Programa CC · fase H (auditoria, consistência, relatório, manual e encerramento).
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { listarFranquias, carregarFranquia, franquiasCC } from '../../tools/canone/lib-canone.mjs';
import { consistenciaDaBase, verificarConsistencia } from '../../tools/canone/consistencia.mjs';
import { relatorioFinalCC, ARQUIVO_RELATORIO_CC } from '../../tools/canone/relatorio-final-cc.mjs';
import { amostraAuditoriaCC } from '../../tools/canone/amostra-auditoria-cc.mjs';
import { validarFranquia, listaDe, MODULOS_CANONE, PERGUNTAS_REGRAS } from '../../engine/src/canone-base.js';
import { carregar, evidenciaExiste } from '../../tools/desenvolvimento/lib-grafo.mjs';
const R = (p) => new URL('../../' + p, import.meta.url);
const ler = (p) => JSON.parse(readFileSync(R(p), 'utf8'));
const chave = (i) => `${i.franquia}/${i.modulo}/${i.id}`;
describe('programa CC · fase H', () => {
  it('CC-H01 amostra de cada franquia conferida; erros corrigidos e taxa registrada', () => {
    const A = ler('canone/auditoria/auditoria-cc-h01.json'); expect(A.revisor).toMatch(/separad/);
    const amostra = ler('canone/auditoria/amostra-cc-h01.json'); expect(amostraAuditoriaCC(amostra.semente).map(chave)).toEqual(amostra.itens.map(chave));
    expect(A.itens.map(chave)).toEqual(amostra.itens.map(chave));
    for (const f of franquiasCC()) for (const m of ['eventos', 'personagens', 'regras']) expect(A.itens.filter((i) => i.franquia === f && i.modulo === m).length, `${f}/${m}`).toBe(3);
    for (const i of A.itens) {
      expect(['confirmada', 'parcial', 'nao-confirmada', 'fonte-inacessivel'], i.id).toContain(i.veredito); expect(i.nota, i.id).toBeTruthy();
      if (i.veredito !== 'confirmada') { expect(i.correcao, `${chave(i)} sem correção registrada`).toBeTruthy(); expect(i.correcao.acao).toMatch(/^(corrigida|removida|fonte-trocada|reconferida)$/); }
      if (i.correcao?.acao === 'removida' && i.modulo !== 'regras') expect(listaDe(carregarFranquia(i.franquia), i.modulo).some((r) => r.id === i.id)).toBe(false);
    }
    const n = A.itens.length, ok = A.itens.filter((i) => i.veredito === 'confirmada').length;
    expect(A.taxa).toEqual({ itens: n, confirmadas: ok, taxaConfirmacao: Math.round((ok / n) * 1000) / 10, corrigidas: A.itens.filter((i) => i.correcao).length });
  });
  it('CC-H02 verificador sem contradição em todas as franquias', () => {
    const C = consistenciaDaBase(listarFranquias()); expect(C.franquias.length).toBe(listarFranquias().length);
    expect(C.franquias.filter((f) => f.contradicoes.length).map((f) => [f.id, f.contradicoes])).toEqual([]);
    const G = JSON.parse(JSON.stringify(carregarFranquia('baki'))); const u = G.eventos.eventos.at(-1);
    G.eventos.eventos.push({ id: 'ev-morre-teste', titulo: 'teste', ordem: u.ordem + 1, era: u.era, participantes: ['kizaki'], causas: [], gatilhos: [], muda: [{ personagem: 'kizaki', campo: 'vivo', valor: false }], fontes: u.fontes });
    G.eventos.eventos.push({ id: 'ev-age-teste', titulo: 'teste', ordem: u.ordem + 2, era: u.era, participantes: ['kizaki'], causas: [], gatilhos: [], muda: [], fontes: u.fontes });
    expect(verificarConsistencia(G).some((c) => c.tipo === 'age-depois-de-morto')).toBe(true);
  }, 300000);
  it('CC-H03 relatório gerado pelos dados, sem número escrito à mão', () => {
    const t = relatorioFinalCC(); expect(readFileSync(ARQUIVO_RELATORIO_CC, 'utf8')).toBe(t);
    expect(t).toContain('Franquias do programa CC: 5'); for (const f of franquiasCC()) expect(t).toContain(carregarFranquia(f).franquia.nome);
    expect(t).toMatch(/## Lacunas/); expect(t).toMatch(/0 contradições em \d+ franquias/); expect(t).toMatch(/auditoria-cc-h01/);
  }, 300000);
  it('CC-H04 manual com exemplo que roda em uma franquia nova', async () => {
    const md = readFileSync(R('docs/desenvolvimento/MANUAL_AUTOR_CANONE.md'), 'utf8'); for (const s of ['## 13. Jogos de luta e mangás de artes marciais', 'validarCatalogoJogos', 'exemplos/canone/manual-autor-cc.mjs']) expect(md).toContain(s);
    const { exemploManualCC } = await import('../../exemplos/canone/manual-autor-cc.mjs'); const r = exemploManualCC({ palavras: 200 });
    expect(r.ordemDifere).toBe(true); expect(r.erros).toEqual([]); expect(Object.keys(r.regras).sort()).toEqual(Object.keys(PERGUNTAS_REGRAS).sort());
    expect(r.entrada.corpo).toBe('ryu'); expect(r.marcos).toBeGreaterThan(0); expect(r.capitulo.palavras).toBeGreaterThan(50); expect(r.crossover.regra).toBe('enfraquecer'); expect(r.crossover.motivo).toMatch(/Na origem/);
  }, 180000);
  it('CC-H05 teste de encerramento passa', () => {
    const { G } = carregar(); const cc = G.tarefas.filter((t) => t.programa === 'CC'); const ids = new Set(cc.map((t) => t.id)); expect(cc.length).toBe(25);
    for (const t of cc) { for (const d of t.dependencias || []) if (d.startsWith('CC-')) expect(ids.has(d), `${t.id} → ${d}`).toBe(true);
      if (t.id === 'CC-H05') continue; expect(t.estado, t.id).toBe('concluida'); expect(t.evidencias?.length, t.id).toBeGreaterThan(0); for (const e of t.evidencias) expect(evidenciaExiste(e), `${t.id}: ${e.ref}`).toBe(true); }
    for (const f of franquiasCC()) { const F = carregarFranquia(f); expect(validarFranquia(F).erros, f).toEqual([]); const fontes = new Set(F.franquia.fontes.map((x) => x.id));
      for (const m of MODULOS_CANONE) if (!['franquia', 'cosmologia'].includes(m)) for (const r of listaDe(F, m)) { expect(r.fontes?.length, `${f}/${m}/${r.id}`).toBeGreaterThan(0); for (const x of r.fontes) expect(fontes.has(x), `${f}/${m}/${r.id}: ${x}`).toBe(true); }
      for (const m of ['eras', 'planos', 'leis']) for (const r of F.cosmologia[m] || []) expect(r.fontes?.length).toBeGreaterThan(0); }
    for (const c of readdirSync(R('canone/catalogos-cc/'))) expect(JSON.stringify(ler('canone/catalogos-cc/' + c)).length).toBeGreaterThan(100);
  }, 300000);
});
