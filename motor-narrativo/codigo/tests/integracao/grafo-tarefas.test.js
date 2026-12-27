import { readFileSync, readdirSync } from 'node:fs';
// P00-A/P00-B · o inventário e o grafo de tarefas existem, são válidos e cobrem 100% das seções da especificação
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
const rodar = (f) => execFileSync('node', ['tools/desenvolvimento/' + f], { encoding: 'utf8' });
describe('grafo de tarefas', () => {
  it('inventário dos módulos gera totais', () => { const t = JSON.parse(rodar('inventario.mjs')); expect(t.modulos).toBeGreaterThan(60); expect(t.foraDaGeracao).toBeInstanceOf(Array); });
  it('grafo sem ciclos, sem dependência inexistente e sem tarefa sem requisito', () => { const r = JSON.parse(rodar('validar-grafo.mjs').split('\n')[0]); expect(r.erros).toBe(0); expect(r.avisos).toBe(0); });
  it('cobertura documental de 100% das seções', () => { const c = JSON.parse(rodar('validar-cobertura.mjs')); expect(c.coberturaDocumental).toBe(100); expect(c.secoesSemRequisito).toEqual([]); });
  it('a ferramenta recusa concluir tarefa sem evidência', () => { expect(() => execFileSync('node', ['tools/desenvolvimento/atualizar-tarefa.mjs', 'P17-D', 'concluida', 'tests/nao-existe.test.js › teste que não existe'], { stdio: 'pipe' })).toThrow(); }); // v5.47: com o grafo completo, toda tarefa já tem evidência; a recusa é conferida com uma evidência que não existe
  it('decomposição completa: subtarefas existem (inclusive das macrotarefas já concluídas) e têm os campos da seção 6', () => {
    const G = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/GRAFO_TAREFAS.json', import.meta.url), 'utf8')); const por = new Map(G.tarefas.map((t) => [t.id, t]));
    for (const t of G.tarefas) for (const s of t.subtarefas || []) expect(por.has(s), `${t.id} → ${s}`).toBe(true);
    const campos = ['descricao', 'prioridade', 'requisitos', 'dependencias', 'invariantes', 'criteriosAceitacao', 'testesObrigatorios', 'riscos', 'migracao', 'rollback', 'estimativaComplexidade'];
    for (const t of G.tarefas) for (const c of campos) expect(t[c] !== undefined, `${t.id}.${c}`).toBe(true);
    expect(G.tarefas.filter((t) => t.tipo === 'subtarefa' && t.estado === 'concluida').length).toBeGreaterThan(10);
  });

  // v5.47 · P17-B/C/D: verificação de cobertura, pendências com dono e relatório final reproduzível
  const P17 = new Set(['P17-B', 'P17-B-01', 'P17-C', 'P17-C-01', 'P17-D', 'P17-D-01']);
  const lerTestes = (d) => readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? lerTestes(d + '/' + x.name) : x.name.endsWith('.test.js') ? [readFileSync(d + '/' + x.name, 'utf8')] : [])).join('\n');
  const TESTES = lerTestes('tests'); const OUTRO_NOME = JSON.parse(readFileSync('docs/desenvolvimento/EVIDENCIAS_COM_OUTRO_NOME.json', 'utf8')).itens;
  it('cobertura de 100% dos requisitos com evidência', () => {
    const G = JSON.parse(readFileSync('docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); const R = JSON.parse(readFileSync('docs/desenvolvimento/REQUISITOS.json', 'utf8')); const req = R.requisitos || R;
    const porId = new Map(G.tarefas.map((t) => [t.id, t])); const feita = (t) => t && ['concluida', 'concluída'].includes(t.estado);
    // toda evidência registrada aponta para um teste que existe (arquivo e nome do teste)
    expect(rodar('verificar-evidencias.mjs')).toMatch(/evidências ausentes: 0/);
    // toda tarefa concluída tem pelo menos uma evidência, e toda macrotarefa concluída cita os testes obrigatórios
    for (const t of G.tarefas.filter(feita)) { expect((t.evidencias || []).length, t.id).toBeGreaterThan(0); for (const o of t.testesObrigatorios || []) { const nome = o.split(' › ')[1].trim(); expect(t.evidencias.some((e) => (e.ref.split(' › ')[1] || '').trim().startsWith(nome)) || TESTES.includes(`it('${nome}`) || TESTES.includes(`'${nome} `) || OUTRO_NOME.some((x) => x.tarefa === t.id && x.obrigatorio === o && x.cumpridoPor.length > 0), `${t.id}: ${o}`).toBe(true); } } // o teste obrigatório existe, ou está registrado como cumprido por um teste com outro nome
    // todo requisito obrigatório está satisfeito, exceto os que dependem só da própria verificação final (P17-B/C/D)
    const MN = (id) => ['MN', 'CA', 'CB'].includes(porId.get(id)?.programa); // programas MN (2026-12-24), CA (2026-12-26) e CB (2026-12-27) têm critérios próprios: tests/integracao/grafo-mn.test.js e tests/ca/
    const pend = req.filter((r) => r.obrigatorio && !r.tarefas.some(MN) && !r.tarefas.every((id) => feita(porId.get(id)) || P17.has(id)));
    expect(pend.map((r) => r.id)).toEqual([]);
    // quando o grafo estiver completo, verificar-conclusao diz concluído (senão, lista só P17)
    const abertas = G.tarefas.filter((t) => !feita(t) && !['MN', 'CA', 'CB'].includes(t.programa)).map((t) => t.id); expect(abertas.every((id) => P17.has(id))).toBe(true);
  });
  it('pendências finais corrigidas ou registradas', () => {
    for (const arq of ['docs/desenvolvimento/BLOQUEIOS.md', 'docs/desenvolvimento/LIMITACOES_CONHECIDAS.md']) {
      const md = readFileSync(arq, 'utf8'); const atuais = md.split('## Atuais')[1]?.split(/\n## /)[0]; expect(atuais, arq).toBeTruthy();
      const itens = atuais.split('\n').filter((l) => l.startsWith('- ')); expect(itens.length, arq).toBeGreaterThan(0);
      for (const i of itens) { expect(i, i.slice(0, 60)).toMatch(/\*\*Dono:\*\* \S/); expect(i, i.slice(0, 60)).toMatch(/\*\*Próximo passo:\*\* \S/); }
    }
    // o que a v5.47 resolveu não aparece mais como limitação atual
    const lim = readFileSync('docs/desenvolvimento/LIMITACOES_CONHECIDAS.md', 'utf8').split('## Histórico')[0]; expect(lim).not.toMatch(/obra\.js. continua grande/);
  });
  it('relatório final com números reproduzíveis', () => {
    // o relatório é gerado dos arquivos de estado e confere com eles; cada número tem comando e fonte
    expect(execFileSync('node', ['tools/desenvolvimento/gerar-relatorio-final.mjs', '--verificar'], { encoding: 'utf8' })).toMatch(/confere/);
    const md = readFileSync('docs/desenvolvimento/RELATORIO_FINAL.md', 'utf8'); const linhas = md.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| número'));
    expect(linhas.length).toBeGreaterThanOrEqual(9);
    for (const l of linhas) { const [numero, valor, comando, fonte] = l.replace(/^\| /, '').replace(/ \|$/, '').split(' | '); expect(comando, numero).toMatch(/^`(node|npx) /); const f = fonte.trim(); if (f !== 'saída do comando') expect(readFileSync(f, 'utf8').length, f).toBeGreaterThan(0); const cmd = comando.replace(/`/g, ''); const arq = cmd.split(' ').find((x) => /\.(m?js)$/.test(x)); if (arq) expect(readFileSync(arq, 'utf8').length, arq).toBeGreaterThan(0); expect(valor.length).toBeGreaterThan(0); }
    // um número conferido ao vivo: as tarefas do grafo
    const G = JSON.parse(readFileSync('docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); const c = G.tarefas.filter((t) => t.estado === 'concluida').length;
    expect(md).toContain(`| tarefas concluídas | ${c} / ${G.tarefas.length} |`);
  });
});

