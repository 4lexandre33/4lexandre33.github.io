/**
 * MN-A03 · reconcilia os 206 requisitos do legado (especificação mestra v6). Para cada requisito separa:
 *  - unidade: evidências em testes que não rodam o gerador;
 *  - integração: evidências em testes que rodam o gerador (escreverObra, gerarObra, gerarLote);
 *  - efeito na geração: algum módulo afetado é alcançado a partir de obra.js (INVENTARIO.json) e há teste de integração;
 *  - pendência: módulo afetado fora da geração, ou tarefa MN que reabre a capacidade (vínculo em definicao-mn.mjs).
 * Grava docs/desenvolvimento/mn/RECONCILIACAO_LEGADO.json e .md. `--verificar` confere sem gravar.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { LEGADO } from '../desenvolvimento/definicao-mn.mjs';
const R0 = new URL('../../', import.meta.url).pathname; const D = R0 + 'docs/desenvolvimento/';
const G = JSON.parse(readFileSync(D + 'GRAFO_TAREFAS.json', 'utf8')); const R = JSON.parse(readFileSync(D + 'REQUISITOS.json', 'utf8')).requisitos;
const I = JSON.parse(readFileSync(D + 'INVENTARIO.json', 'utf8')).modulos; const por = new Map(G.tarefas.map((t) => [t.id, t]));
const reabre = {}; for (const [mn, ls] of Object.entries(LEGADO)) for (const l of ls) (reabre[l] ||= []).push('MN-' + mn);
const cacheArq = new Map(); const rodaGerador = (arq) => { if (!cacheArq.has(arq)) cacheArq.set(arq, existsSync(R0 + arq) && /\b(escreverObra|gerarObra|gerarLote|retomarObra)\(/.test(readFileSync(R0 + arq, 'utf8'))); return cacheArq.get(arq); };
const familia = (id) => { const t = por.get(id); return t ? [t, ...(t.subtarefas || []).flatMap(familia)] : []; };
const linhas = [];
for (const r of R.filter((x) => !x.id.startsWith('REQ-MN') && !x.id.startsWith('REQ-CA') && !x.id.startsWith('REQ-CB') && !x.id.startsWith('REQ-CC') && !x.id.startsWith('REQ-CD') && !x.id.startsWith('REQ-CE') && !x.id.startsWith('REQ-BL') && !x.id.startsWith('REQ-BP') && !x.id.startsWith('REQ-UC') && !x.id.startsWith('REQ-EN') && !x.id.startsWith('REQ-VA') && x.id !== 'REQ-SEC-155')) { /* só o legado: os programas MN, CA, CB, CC e CD têm critérios próprios */
  const ts = [...new Map(r.tarefas.flatMap(familia).map((t) => [t.id, t])).values()];
  const evs = ts.flatMap((t) => (t.evidencias || []).map((e) => e.ref.split(' › ')[0].trim()));
  const integ = [...new Set(evs.filter(rodaGerador))], unid = [...new Set(evs.filter((a) => !rodaGerador(a)))];
  const mods = [...new Set(ts.flatMap((t) => t.arquivosAfetados || []).filter((a) => a.startsWith('engine/src/') && a.endsWith('.js')).map((a) => a.slice(11)))];
  const fora = mods.filter((m) => I[m] && !I[m].naGeracao); const naGer = mods.filter((m) => I[m]?.naGeracao);
  const mn = [...new Set(r.tarefas.flatMap((t) => [t, ...(por.get(t)?.subtarefas || [])]).flatMap((t) => reabre[t] || []))].sort();
  const efeito = naGer.length > 0 && integ.length > 0;
  const pend = [...(fora.length ? [`fora da geração: ${fora.join(', ')}`] : []), ...(mn.length ? [`reaberto por ${mn.join(', ')}`] : []), ...(!efeito ? ['efeito na geração não demonstrado'] : [])];
  linhas.push({ requisito: r.id, titulo: r.titulo, tarefas: r.tarefas, unidade: unid.length, integracao: integ.length, efeitoNaGeracao: efeito, modulosNaGeracao: naGer, modulosForaDaGeracao: fora, reabertoPor: mn, pendencias: pend });
}
const tot = { requisitos: linhas.length, comUnidade: linhas.filter((l) => l.unidade).length, comIntegracao: linhas.filter((l) => l.integracao).length, comEfeitoNaGeracao: linhas.filter((l) => l.efeitoNaGeracao).length, comModuloForaDaGeracao: linhas.filter((l) => l.modulosForaDaGeracao.length).length, reabertosPorMN: linhas.filter((l) => l.reabertoPor.length).length, semPendencia: linhas.filter((l) => !l.pendencias.length).length };
const json = JSON.stringify({ regra: 'ver cabeçalho de tools/mn/reconciliar-legado.mjs', totais: tot, requisitos: linhas }, null, 1);
let md = `# Reconciliação do grafo legado (MN-A03)\n\nGerado por \`node tools/mn/reconciliar-legado.mjs\`. O legado terminou em 417/417 tarefas e 206/206 requisitos pelos critérios dele. Esta tabela separa o que cada requisito tem de fato.\n\n| Indicador | Requisitos |\n|---|---:|\n${Object.entries(tot).map(([k, v]) => `| ${k} | ${v} |`).join('\n')}\n\n| Requisito | Título | Unidade | Integração | Efeito na geração | Pendências |\n|---|---|---:|---:|---|---|\n`;
for (const l of linhas) md += `| ${l.requisito} | ${l.titulo.replace(/\|/g, '/')} | ${l.unidade} | ${l.integracao} | ${l.efeitoNaGeracao ? 'sim' : 'não'} | ${l.pendencias.join('; ').replace(/\|/g, '/') || '—'} |\n`;
if (process.argv.includes('--verificar')) { const ok = readFileSync(D + 'mn/RECONCILIACAO_LEGADO.json', 'utf8') === json; console.log(ok ? 'RECONCILIACAO_LEGADO confere' : 'RECONCILIACAO_LEGADO diverge'); if (!ok) process.exit(1); }
else { writeFileSync(D + 'mn/RECONCILIACAO_LEGADO.json', json); writeFileSync(D + 'mn/RECONCILIACAO_LEGADO.md', md); console.log(JSON.stringify(tot)); }
