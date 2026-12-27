// Programa CA · fase H (verificação e entrega).
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { listarFranquias, carregarFranquia, franquiasCA } from '../../tools/canone/lib-canone.mjs';
import { consistenciaDaBase, verificarConsistencia } from '../../tools/canone/consistencia.mjs';
import { relatorioFinalCA, ARQUIVO_RELATORIO_CA } from '../../tools/canone/relatorio-final-ca.mjs';
import { amostraAuditoria } from '../../tools/canone/amostra-auditoria.mjs';
import { validarFranquia, listaDe, MODULOS_CANONE } from '../../engine/src/canone-base.js';
import { carregar, evidenciaExiste } from '../../tools/desenvolvimento/lib-grafo.mjs';

const R = (p) => new URL('../../' + p, import.meta.url);
const ler = (p) => JSON.parse(readFileSync(R(p), 'utf8'));

describe('programa CA · fase H', () => {
  it('CA-H01 amostra de cada franquia conferida; erros corrigidos e taxa registrada', () => {
    const A = ler('canone/auditoria/auditoria-h01.json'); const franquias = franquiasCA();
    expect(A.revisor).toMatch(/separad/);
    for (const f of franquias) expect(A.itens.filter((i) => i.franquia === f).length, f).toBeGreaterThanOrEqual(3);
    const amostra = ler('canone/auditoria/amostra-h01.json'); expect(A.itens.map((i) => `${i.franquia}/${i.modulo}/${i.id}`)).toEqual(amostra.itens.map((i) => `${i.franquia}/${i.modulo}/${i.id}`));
    for (const i of A.itens) {
      expect(['confirmada', 'parcial', 'nao-confirmada', 'fonte-inacessivel'], i.id).toContain(i.veredito); expect(i.nota, i.id).toBeTruthy();
      if (i.veredito !== 'confirmada') { expect(i.correcao, `${i.franquia}/${i.id} sem correção registrada`).toBeTruthy(); expect(i.correcao.acao, i.id).toMatch(/^(corrigida|removida|fonte-trocada|reconferida)$/); }
      if (i.correcao?.acao === 'removida') expect(listaDe(carregarFranquia(i.franquia), i.modulo).some((r) => r.id === i.id), `${i.id} deveria ter saído`).toBe(false);
    }
    const n = A.itens.length; const ok = A.itens.filter((i) => i.veredito === 'confirmada').length;
    expect(A.taxa).toEqual({ itens: n, confirmadas: ok, taxaConfirmacao: Math.round((ok / n) * 1000) / 10, corrigidas: A.itens.filter((i) => i.correcao).length });
  });

  it('CA-H02 verificador sem contradição em todas as franquias', () => {
    const C = consistenciaDaBase(franquiasCA()); expect(C.franquias).toHaveLength(40);
    expect(C.franquias.filter((f) => f.contradicoes.length).map((f) => [f.id, f.contradicoes])).toEqual([]);
    /* o verificador pega o que deve pegar: alguém que age depois de morrer numa continuidade herdada, genealogia em ciclo e afiliação repetida */
    const F = carregarFranquia('yu-yu-hakusho'); const G = JSON.parse(JSON.stringify(F));
    G.eventos.eventos.push({ id: 'ev-teste', titulo: 'teste', ordem: 999, era: G.eventos.eventos.at(-1).era, participantes: ['toguro'], causas: [], gatilhos: [], muda: [], fontes: G.eventos.eventos[0].fontes, cont: 'anime' });
    const p0 = G.personagens.personagens[0]; const p1 = G.personagens.personagens[1];
    p0.familia = [...p0.familia, { rel: 'pai', id: p1.id }]; p1.familia = [...p1.familia, { rel: 'pai', id: p0.id }];
    p0.afiliacoes = [...p0.afiliacoes, { org: 'org-x' }, { org: 'org-x' }];
    const tipos = new Set(verificarConsistencia(G).map((c) => c.tipo));
    for (const t of ['age-depois-de-morto', 'genealogia-em-ciclo', 'afiliacao-repetida']) expect(tipos.has(t), t).toBe(true);
  });

  it('CA-H03 relatório gerado pelos dados, sem número escrito à mão', () => {
    const texto = relatorioFinalCA(); expect(readFileSync(ARQUIVO_RELATORIO_CA, 'utf8')).toBe(texto);
    expect(texto).toContain('com dados: 40'); for (const f of franquiasCA()) expect(texto).toContain(carregarFranquia(f).franquia.nome);
    expect(texto).toMatch(/## Lacunas/); expect(texto).toMatch(/0 contradições/);
  });

  it('CA-H04 manual com exemplo que roda', async () => {
    const md = readFileSync(R('docs/desenvolvimento/MANUAL_AUTOR_CANONE.md'), 'utf8');
    for (const s of ['## 1. Franquia', '## 2. Continuidade', '## 3. Ponto de corte', '## 4. Modo de entrada', '## 5. Crossover', 'exemplos/canone/manual-autor.mjs']) expect(md).toContain(s);
    const { exemploManual } = await import('../../exemplos/canone/manual-autor.mjs');
    const r = exemploManual({ palavras: 200 });
    expect(r.continuidades.some((c) => c.includes('divergente'))).toBe(true); expect(r.vivosNoCorte).toBeGreaterThan(10);
    expect(r.entrada.modo).toBe('transmigracao'); expect(r.entrada.corpo).toBe('kuwabara'); expect(r.marcos).toBeGreaterThan(0);
    expect(r.capitulo.palavras).toBeGreaterThan(50); expect(r.crossover.poderes.ativos.length + r.crossover.poderes.selados.length).toBeGreaterThan(0);
  }, 120000);

  it('CA-H05 teste de encerramento passa', () => {
    const { G } = carregar(); const ca = G.tarefas.filter((t) => t.programa === 'CA'); const ids = new Set(ca.map((t) => t.id));
    expect(ca.length).toBe(114);
    for (const t of ca) {
      for (const d of t.dependencias || []) if (d.startsWith('CA-')) expect(ids.has(d), `${t.id} → ${d}`).toBe(true);
      if (t.id === 'CA-H05') continue;
      expect(t.estado, t.id).toBe('concluida'); expect(t.evidencias?.length, t.id).toBeGreaterThan(0);
      for (const e of t.evidencias) expect(evidenciaExiste(e), `${t.id}: ${e.ref}`).toBe(true);
    }
    /* nenhuma afirmação sem fonte: todo registro de todo módulo cita ao menos uma fonte que existe no manifesto */
    for (const f of franquiasCA()) {
      const F = carregarFranquia(f); expect(validarFranquia(F).erros, f).toEqual([]); const fontes = new Set(F.franquia.fontes.map((x) => x.id));
      for (const m of MODULOS_CANONE) if (!['franquia', 'cosmologia'].includes(m)) for (const r of listaDe(F, m)) { expect(r.fontes?.length, `${f}/${m}/${r.id}`).toBeGreaterThan(0); for (const x of r.fontes) expect(fontes.has(x), `${f}/${m}/${r.id}: ${x}`).toBe(true); }
      for (const m of ['eras', 'planos', 'leis']) for (const r of F.cosmologia[m] || []) expect(r.fontes?.length, `${f}/cosmologia/${r.id}`).toBeGreaterThan(0);
    }
    expect(amostraAuditoria('ca-h01', franquiasCA()).length).toBe(120); expect(existsSync(R('docs/desenvolvimento/MANUAL_AUTOR_CANONE.md'))).toBe(true);
  }, 300000);
});
