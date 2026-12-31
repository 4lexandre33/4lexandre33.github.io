/** P00-B · gera REQUISITOS.json, GRAFO_TAREFAS.json e MATRIZ_RASTREABILIDADE.json, preservando estados e evidências. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { MACRO, BUGS, SECOES, INVARIANTES, INV_TAREFA } from './definicao-grafo.mjs';
import { DECOMPOSICAO, PRIORIDADE, PRIORIDADE_MACRO } from './decomposicao.mjs';
import { tarefasMN, requisitosMN } from './definicao-mn.mjs';
import { tarefasCA, requisitosCA } from './definicao-ca.mjs';
import { tarefasCB, requisitosCB } from './definicao-cb.mjs';
import { tarefasCC, requisitosCC } from './definicao-cc.mjs';
import { tarefasCD, requisitosCD } from './definicao-cd.mjs';
import { tarefasCE, requisitosCE } from './definicao-ce.mjs';
import { tarefasBL, requisitosBL } from './definicao-bl.mjs';
import { tarefasBP, requisitosBP } from './definicao-bp.mjs';
import { tarefasUC, requisitosUC } from './definicao-uc.mjs';
import { tarefasEN, requisitosEN } from './definicao-en.mjs';
import { tarefasVA, requisitosVA } from './definicao-va.mjs';
const D = new URL('../../docs/desenvolvimento/', import.meta.url).pathname;
const espec = readFileSync(D + 'ESPECIFICACAO_MESTRA.md', 'utf8');
const titulos = Object.fromEntries([...espec.matchAll(/^## (\d+)\. (.+)$/gm)].map((m) => [+m[1], m[2].trim()]));
const anterior = existsSync(D + 'GRAFO_TAREFAS.json') ? JSON.parse(readFileSync(D + 'GRAFO_TAREFAS.json', 'utf8')) : { tarefas: [] };
const ant = new Map(anterior.tarefas.map((t) => [t.id, t]));
const req = [];
for (const [s, ts] of Object.entries(SECOES)) req.push({ id: `REQ-SEC-${String(s).padStart(3, '0')}`, origem: `seção ${s}`, titulo: titulos[s] || `seção ${s}`, tarefas: ts, obrigatorio: true });
for (const [id, d, t] of BUGS) req.push({ id: 'REQ-' + id, origem: 'seção 14', titulo: d, tarefas: ['P01-' + id], obrigatorio: true });
INVARIANTES.forEach((x, i) => req.push({ id: `REQ-INV-${String(i + 1).padStart(2, '0')}`, origem: 'seção 127', titulo: x, tarefas: [INV_TAREFA[i], 'P16-A'], obrigatorio: true }));
const tarefas = [];
const base = (id, extra) => { const a = ant.get(id); return { estado: 'pendente', evidencias: [], ...extra, ...(a ? { estado: a.estado, evidencias: a.evidencias, notas: a.notas } : {}) }; };
for (const [id, titulo, deps, categoria, classificacao, arquivos] of MACRO) tarefas.push(base(id, { id, fase: id.split('-')[0], titulo, categoria, tipo: 'macrotarefa', classificacaoAuditoria: classificacao, dependencias: deps, arquivosAfetados: arquivos, requisitos: req.filter((r) => r.tarefas.includes(id)).map((r) => r.id), subtarefas: BUGS.filter((b) => b[2] === id).map((b) => 'P01-' + b[0]) }));
for (const [id, d, dono] of BUGS) tarefas.push(base('P01-' + id, { id: 'P01-' + id, fase: 'P01', titulo: `Corrigir ${id}: ${d}`, categoria: 'defeito', tipo: 'correcao', dependencias: ['P00-D'], pai: dono, requisitos: ['REQ-' + id], testesObrigatorios: [`tests/adversariais/defeitos-v4.test.js › ${id}`], arquivosAfetados: [] }));
// seção 6/137: macrotarefas abertas decompostas em subtarefas verificáveis (decomposicao.mjs); o pai depende delas
const invDe = (id) => INVARIANTES.filter((_, i) => INV_TAREFA[i] === id);
const TOCA_TEXTO = /^(P0[3-9]|P1[0-3])/; const PERSISTE = /^(P02|P16-D|P14-C)/;
for (const macro of tarefas.filter((t) => t.tipo === 'macrotarefa' || (t.tipo === 'correcao' && DECOMPOSICAO[t.id]))) { // correções grandes também se decompõem
  const dec = DECOMPOSICAO[macro.id]; macro.prioridade ||= PRIORIDADE_MACRO[macro.id] || PRIORIDADE[macro.fase] || 'P1'; macro.invariantes = invDe(macro.id);
  macro.descricao ||= `${macro.titulo} — requisitos: ${macro.requisitos.map((r) => req.find((x) => x.id === r)?.titulo || r).join('; ')}`;
  if (!dec || (macro.estado === 'concluida' && !ant.has(macro.id + '-01'))) continue; // concluída sem subtarefas registradas não se decompõe; com elas, mantém (histórico e evidências)
  const externas = [...macro.dependencias]; const ids = dec.itens.map((_, i) => `${macro.id}-${String(i + 1).padStart(2, '0')}`);
  dec.itens.forEach(([titulo, crit, cx, deps], i) => {
    const locais = deps === undefined ? (i ? [ids[i - 1]] : []) : deps.map((d) => (typeof d === 'number' ? ids[d - 1] : d));
    const texto = TOCA_TEXTO.test(macro.id); const persiste = PERSISTE.test(macro.id);
    tarefas.push(base(ids[i], { id: ids[i], fase: macro.fase, titulo, descricao: `${macro.titulo}: ${titulo}.`, categoria: macro.categoria, tipo: 'subtarefa', prioridade: macro.prioridade, pai: macro.id,
      requisitos: macro.requisitos, dependencias: [...new Set([...externas, ...locais])], arquivosAfetados: macro.arquivosAfetados, subtarefas: [], invariantes: invDe(macro.id),
      criteriosAceitacao: crit.split(' | '), testesObrigatorios: [`${dec.teste} › ${titulo}`],
      riscos: [texto ? 'muda o texto gerado: exige A/B com o mesmo avaliador (melhorar sem piorar)' : 'regressão de desempenho ou de memória: medir antes e depois'],
      migracao: persiste ? 'formato persistido muda: subir VERSAO_CHECKPOINT e recusar ou migrar o antigo com mensagem clara' : null,
      rollback: texto ? 'atrás de opção experimento até o A/B aprovar; reverter o commit se a suíte ou o A/B regredirem' : 'reverter o commit; dados persistidos antigos continuam legíveis',
      estimativaComplexidade: cx }));
  });
  macro.subtarefas = [...new Set([...(macro.subtarefas || []), ...ids])];
}
// programa MN (2026-12-24, fontes/Grafo-Claude-Motor.json): entra depois da decomposição do legado; preserva estado e evidências
for (const t of tarefas) t.programa ||= 'V6';
const invLegado = (ids) => [...new Set(ids.flatMap((l) => invDe(l)))];
for (const t of tarefasMN()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: invLegado(t.legado), ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
const reqMN = requisitosMN(tarefas.filter((t) => t.programa === 'MN')); req.push(...reqMN);
for (const r of req) if (r.id === 'REQ-SEC-155') r.tarefas = ['MN-S03'];
for (const t of tarefas.filter((x) => x.programa === 'MN')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa CA (2026-12-26, fontes/Grafo-Canone-Animes.json): base canônica de animes, gatilhos em níveis, cadeia causal
for (const t of tarefasCA()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosCA(tarefas.filter((t) => t.programa === 'CA')));
for (const t of tarefas.filter((x) => x.programa === 'CA')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa CB (2026-12-27, fontes/Grafo-Canone-Expansao.json): expansão da base canônica e regras do mundo
for (const t of tarefasCB()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosCB(tarefas.filter((t) => t.programa === 'CB')));
for (const t of tarefas.filter((x) => x.programa === 'CB')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa CC (2026-12-28, fontes/Grafo-Canone-Luta.json): jogos de luta e mangás de artes marciais
for (const t of tarefasCC()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosCC(tarefas.filter((t) => t.programa === 'CC')));
for (const t of tarefas.filter((x) => x.programa === 'CC')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa CD (2026-12-28 14:00, fontes/Grafo-Canone-Lista38.json): a lista de 38 animes do dono
for (const t of tarefasCD()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosCD(tarefas.filter((t) => t.programa === 'CD')));
for (const t of tarefas.filter((x) => x.programa === 'CD')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa CE (2026-12-28 21:33, fontes/Grafo-Canone-Lista46.json): a segunda lista de animes do dono
for (const t of tarefasCE()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosCE(tarefas.filter((t) => t.programa === 'CE')));
for (const t of tarefas.filter((x) => x.programa === 'CE')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa BL (2026-12-29, fontes/Grafo-Motor-Blocos.json): o motor de blocos
for (const t of tarefasBL()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosBL(tarefas.filter((t) => t.programa === 'BL')));
for (const t of tarefas.filter((x) => x.programa === 'BL')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa BP (2026-12-30, fontes/Grafo-Blocos-Procedurais.json): blocos procedurais
for (const t of tarefasBP()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosBP(tarefas.filter((t) => t.programa === 'BP')));
for (const t of tarefas.filter((x) => x.programa === 'BP')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa UC (2026-12-30, fontes/Grafo-Universo-Coerente.json): universo coerente no motor procedural
for (const t of tarefasUC()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosUC(tarefas.filter((t) => t.programa === 'UC')));
for (const t of tarefas.filter((x) => x.programa === 'UC')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa EN (2026-12-30, fontes/Grafo-Entidades-Narrativas.json): entidades narrativas no motor procedural
for (const t of tarefasEN()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosEN(tarefas.filter((t) => t.programa === 'EN')));
for (const t of tarefas.filter((x) => x.programa === 'EN')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// programa VA (2026-12-31, fontes/Grafo-Variaveis-Automaticas.json): variáveis preenchidas pela aplicação
for (const t of tarefasVA()) { const ant0 = ant.get(t.id); tarefas.push({ ...t, invariantes: [], ...(ant0 ? { estado: ant0.estado, evidencias: ant0.evidencias } : {}) }); }
req.push(...requisitosVA(tarefas.filter((t) => t.programa === 'VA')));
for (const t of tarefas.filter((x) => x.programa === 'VA')) t.requisitos = req.filter((r) => r.tarefas.includes(t.id)).map((r) => r.id);
// o pai só conclui depois das correções e subtarefas que lhe pertencem (dependência real)
for (const t of tarefas) if (t.subtarefas?.length) for (const s of t.subtarefas) if (!t.dependencias.includes(s)) t.dependencias = [...t.dependencias, s];
// seção 6: todos os campos obrigatórios em toda tarefa (macro e correção herdam das partes)
const porIdT = new Map(tarefas.map((t) => [t.id, t]));
for (const t of tarefas) {
  const partes = (t.subtarefas || []).map((s) => porIdT.get(s)).filter(Boolean);
  t.prioridade ||= t.tipo === 'correcao' ? 'P0' : PRIORIDADE[t.fase] || 'P1';
  t.descricao ||= t.titulo; t.subtarefas ||= []; t.invariantes ||= [];
  t.criteriosAceitacao ||= t.tipo === 'correcao' ? [`o teste adversarial de ${t.id.slice(4)} deixa de ser it.fails e passa`, 'A/B não piora quando o texto muda'] : partes.length ? ['todas as subtarefas concluídas com evidência', 'requisitos da tarefa satisfeitos'] : ['requisitos da tarefa satisfeitos com teste'];
  t.testesObrigatorios ||= partes.flatMap((p) => p.testesObrigatorios || []);
  t.riscos ||= [...new Set(partes.flatMap((p) => p.riscos || []))]; t.migracao ??= partes.find((p) => p.migracao)?.migracao ?? null; t.rollback ??= partes.find((p) => p.rollback)?.rollback ?? 'reverter o commit';
  t.estimativaComplexidade ??= partes.length ? partes.reduce((a, p) => a + (p.estimativaComplexidade || 2), 0) : 3;
}
// requisito → tarefa da correção também é coberto
const G = { versao: 1, gerado: new Date().toISOString(), estados: ['pendente', 'pronta', 'em_implementacao', 'implementada', 'integrada', 'em_validacao', 'validada', 'concluida', 'bloqueada', 'falhou', 'requer_correcao', 'requer_migracao', 'requer_integracao', 'regressao_detectada', 'reaberta', 'dispensada'], tarefas };
writeFileSync(D + 'REQUISITOS.json', JSON.stringify({ versao: 1, requisitos: req }, null, 1));
writeFileSync(D + 'GRAFO_TAREFAS.json', JSON.stringify(G, null, 1));
const matriz = req.map((r) => ({ requisito: r.id, titulo: r.titulo, tarefas: r.tarefas, estados: r.tarefas.map((t) => tarefas.find((x) => x.id === t)?.estado || 'inexistente'), evidencias: r.tarefas.flatMap((t) => tarefas.find((x) => x.id === t)?.evidencias || []) }));
writeFileSync(D + 'MATRIZ_RASTREABILIDADE.json', JSON.stringify(matriz, null, 1));
console.log(`requisitos ${req.length} · tarefas ${tarefas.length}`);
