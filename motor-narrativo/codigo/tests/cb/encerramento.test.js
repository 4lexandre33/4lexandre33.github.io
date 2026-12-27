// Programa CB · fase H (auditoria, consistência, relatório, manual e encerramento).
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { listarFranquias, carregarFranquia, franquiasCA } from '../../tools/canone/lib-canone.mjs';
import { consistenciaDaBase, verificarConsistencia } from '../../tools/canone/consistencia.mjs';
import { relatorioFinalCB, ARQUIVO_RELATORIO_CB } from '../../tools/canone/relatorio-final-cb.mjs';
import { amostraAuditoriaCB } from '../../tools/canone/amostra-auditoria-cb.mjs';
import { validarFranquia, listaDe, MODULOS_CANONE, PERGUNTAS_REGRAS } from '../../engine/src/canone-base.js';
import { validarGrupo } from '../../tools/canone/lib-grupos.mjs';
import { carregar, evidenciaExiste } from '../../tools/desenvolvimento/lib-grafo.mjs';

const R = (p) => new URL('../../' + p, import.meta.url);
const ler = (p) => JSON.parse(readFileSync(R(p), 'utf8'));
const novas = () => { const ca = new Set(franquiasCA()); return listarFranquias().filter((i) => !ca.has(i)); };

describe('programa CB · fase H', () => {
  it('CB-H01 amostra de cada franquia nova e das regras do mundo conferida; erros corrigidos e taxa registrada', () => {
    const A = ler('canone/auditoria/auditoria-cb-h01.json'); expect(A.revisor).toMatch(/separad/);
    const amostra = ler('canone/auditoria/amostra-cb-h01.json'); expect(amostraAuditoriaCB(amostra.semente).map((i) => `${i.franquia}/${i.modulo}/${i.id}`).length).toBe(amostra.itens.length);
    expect(A.itens.map((i) => `${i.franquia}/${i.modulo}/${i.id}`)).toEqual(amostra.itens.map((i) => `${i.franquia}/${i.modulo}/${i.id}`));
    for (const f of novas()) for (const m of ['eventos', 'personagens', 'regras']) expect(A.itens.some((i) => i.franquia === f && i.modulo === m), `${f}/${m}`).toBe(true);
    for (const f of franquiasCA()) expect(A.itens.some((i) => i.franquia === f && i.modulo === 'regras'), `${f}/regras`).toBe(true);
    for (const i of A.itens) {
      expect(['confirmada', 'parcial', 'nao-confirmada', 'fonte-inacessivel'], i.id).toContain(i.veredito); expect(i.nota, i.id).toBeTruthy();
      if (i.veredito !== 'confirmada') { expect(i.correcao, `${i.franquia}/${i.id} sem correção registrada`).toBeTruthy(); expect(i.correcao.acao, i.id).toMatch(/^(corrigida|removida|fonte-trocada|reconferida)$/); }
      if (i.correcao?.acao === 'removida' && i.modulo !== 'regras') expect(listaDe(carregarFranquia(i.franquia), i.modulo).some((r) => r.id === i.id), `${i.id} deveria ter saído`).toBe(false);
    }
    const n = A.itens.length; const ok = A.itens.filter((i) => i.veredito === 'confirmada').length;
    expect(A.taxa).toEqual({ itens: n, confirmadas: ok, taxaConfirmacao: Math.round((ok / n) * 1000) / 10, corrigidas: A.itens.filter((i) => i.correcao).length });
  });

  it('CB-H02 verificador sem contradição em todas as franquias', () => {
    const C = consistenciaDaBase(listarFranquias()); expect(C.franquias).toHaveLength(92);
    expect(C.franquias.filter((f) => f.contradicoes.length).map((f) => [f.id, f.contradicoes])).toEqual([]);
    /* numa franquia de tokusatsu: alguém que age depois de morrer é pego */
    const G = JSON.parse(JSON.stringify(carregarFranquia('kamen-rider-ghost'))); const ultimo = G.eventos.eventos.at(-1); const quem = G.personagens.personagens.at(-1).id;
    G.eventos.eventos.push({ id: 'ev-morre-teste', titulo: 'teste', ordem: ultimo.ordem + 1, era: ultimo.era, participantes: [quem], causas: [], gatilhos: [], muda: [{ personagem: quem, campo: 'vivo', valor: false }], fontes: ultimo.fontes });
    G.eventos.eventos.push({ id: 'ev-age-teste', titulo: 'teste', ordem: ultimo.ordem + 2, era: ultimo.era, participantes: [quem], causas: [], gatilhos: [], muda: [], fontes: ultimo.fontes });
    expect(verificarConsistencia(G).some((c) => c.tipo === 'age-depois-de-morto')).toBe(true);
    for (const f of readdirSync(R('canone/grupos/'))) expect(validarGrupo(ler('canone/grupos/' + f)).erros || [], f).toEqual([]);
  }, 300000);

  it('CB-H03 relatório gerado pelos dados, sem número escrito à mão', () => {
    const texto = relatorioFinalCB(); expect(readFileSync(ARQUIVO_RELATORIO_CB, 'utf8')).toBe(texto);
    expect(texto).toContain('Franquias na base: 92 (52 do programa CB e 40 do programa CA)'); for (const f of listarFranquias()) expect(texto).toContain(carregarFranquia(f).franquia.nome);
    expect(texto).toMatch(/## Lacunas/); expect(texto).toMatch(/0 contradições em 92 franquias/); expect(texto).toMatch(/\| R \|/);
  }, 300000);

  it('CB-H04 manual com exemplo que roda em uma franquia nova', async () => {
    const md = readFileSync(R('docs/desenvolvimento/MANUAL_AUTOR_CANONE.md'), 'utf8');
    for (const s of ['## 8. Regras do mundo', '## 9. Grupos de franquias', '## 10. Quadrinhos', '## 11. Livros', '## 12. Tokusatsu', 'exemplos/canone/manual-autor-cb.mjs']) expect(md).toContain(s);
    const { exemploManualCB } = await import('../../exemplos/canone/manual-autor-cb.mjs');
    const r = exemploManualCB({ palavras: 200 }); expect(novas()).toContain('kamen-rider-decade');
    expect(Object.keys(r.regras).sort()).toEqual(Object.keys(PERGUNTAS_REGRAS).sort()); expect(r.tipoObra).toBe('tokusatsu');
    expect(r.pontes.length).toBeGreaterThan(5); expect(r.terras.some((t) => t.includes('principal'))).toBe(true); expect(r.livros.length).toBeGreaterThan(0);
    expect(r.entrada.modo).toBe('transmigracao'); expect(r.entrada.corpo).toBe('tsukasa'); expect(r.marcos).toBeGreaterThan(0);
    expect(r.capitulo.palavras).toBeGreaterThan(50); expect(r.crossover.motivo).toMatch(/Na origem/); expect(r.crossover.poderes.ativos.length + r.crossover.poderes.selados.length).toBeGreaterThan(0);
  }, 180000);

  it('CB-H05 teste de encerramento passa', () => {
    const { G } = carregar(); const cb = G.tarefas.filter((t) => t.programa === 'CB'); const ids = new Set(cb.map((t) => t.id));
    expect(cb.length).toBe(166);
    for (const t of cb) {
      for (const d of t.dependencias || []) if (d.startsWith('CB-')) expect(ids.has(d), `${t.id} → ${d}`).toBe(true);
      if (t.id === 'CB-H05') continue;
      expect(t.estado, t.id).toBe('concluida'); expect(t.evidencias?.length, t.id).toBeGreaterThan(0);
      for (const e of t.evidencias) expect(evidenciaExiste(e), `${t.id}: ${e.ref}`).toBe(true);
    }
    /* nenhuma afirmação sem fonte: em todas as 92 franquias, todo registro cita uma fonte do manifesto; o mesmo nos grupos e catálogos do CB */
    for (const f of listarFranquias()) {
      const F = carregarFranquia(f); expect(validarFranquia(F).erros, f).toEqual([]); const fontes = new Set(F.franquia.fontes.map((x) => x.id));
      for (const m of MODULOS_CANONE) if (!['franquia', 'cosmologia'].includes(m)) for (const r of listaDe(F, m)) { expect(r.fontes?.length, `${f}/${m}/${r.id}`).toBeGreaterThan(0); for (const x of r.fontes) expect(fontes.has(x), `${f}/${m}/${r.id}: ${x}`).toBe(true); }
      for (const m of ['eras', 'planos', 'leis']) for (const r of F.cosmologia[m] || []) expect(r.fontes?.length, `${f}/cosmologia/${r.id}`).toBeGreaterThan(0);
    }
    for (const f of readdirSync(R('canone/grupos/'))) for (const p of ler('canone/grupos/' + f).pontes || []) expect(p.fontes?.length, p.id).toBeGreaterThan(0);
    for (const c of ['one-piece-ohara', 'harry-potter', 'mushoku-tensei']) expect(ler(`canone/catalogos-cb/${c}.json`).fontes.every((x) => x.url)).toBe(true);
    expect(existsSync(R('docs/desenvolvimento/RELATORIO_FINAL_CB.md'))).toBe(true);
  }, 300000);
});
