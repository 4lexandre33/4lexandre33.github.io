/**
 * KB-A-01 · inventário das bases de conhecimento: cada arquivo de dados com origem, licença, tamanho, registros,
 * cobertura (o que dá para medir pelo cabeçalho) e onde o motor o usa. Gera docs/desenvolvimento/INVENTARIO_BASES.{json,md}.
 * Uso: node tools/desenvolvimento/inventario-bases.mjs
 */
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = new URL('../../', import.meta.url).pathname;
const D = RAIZ + 'docs/desenvolvimento/';

// origem e licença declaradas (conferidas contra o cabeçalho de cada arquivo quando ele tem #fontes)
const DECL = {
  'lexico/lexico.txt': { origem: 'VERO (Hunspell pt-BR) + dicionário de Portugal (UMinho) + OpenWordNet-PT', licenca: 'CC BY-SA 4.0 (combinação; verbetes também LGPLv3/MPL)', funcao: 'classe gramatical, sentido, lugar no catálogo do mundo, gênero' },
  'lexico/afixos.txt': { origem: 'VERO + dicionário de Portugal (UMinho)', licenca: 'LGPLv3/MPL e GPL/LGPL/MPL', funcao: 'regras de flexão e derivação (reconhecer e gerar formas)' },
  'lexico/relacoes.txt': { origem: 'OpenWordNet-PT + antônimos do WordNet de Princeton', licenca: 'CC BY-SA 4.0 / WordNet License', funcao: 'sinônimos, antônimos, hiperônimos, partes, causa (recuperação e desambiguação)' },
  'lexico/combinacoes.txt': { origem: 'UD Portuguese (GSD, Porttinari, PetroGold, PUD, Bosque-Folha) + Machado de Assis (NLTK) — só contagens', licenca: 'CC BY-SA 4.0 / CC BY 4.0; domínio público', funcao: 'combinações sintáticas observadas (verbo-objeto, nome-adjetivo…)' },
  'lexico/ngramas.txt': { origem: 'UD Portuguese + Machado de Assis — só contagens', licenca: 'CC BY-SA 4.0 / CC BY 4.0; domínio público', funcao: 'modelo de trigramas com Kneser-Ney (naturalidade, modelo opcional do site)' },
  'lexico/formas.txt': { origem: 'gerado por tools/contar-formas.py', licenca: 'derivado das bases acima', funcao: 'total de formas reconhecidas (número)' },
  'engine/src/dados/colocacoes.js': { origem: 'gerado de lexico/combinacoes.txt por tools/construir-colocacoes.mjs', licenca: 'derivado (só contagens)', funcao: 'colocações verbo→objeto com logDice; sentido típico de objetos' },
  'engine/src/dados/preferencias-calibradas.js': { origem: 'gerado por tools/mn/calibrar-preferencias.mjs (MN-K01: comparação cega com leitores; hoje vazia, resultado nulo)', licenca: 'próprio', funcao: 'preferências calibradas por gênero e narrador (vazia: nada adotado)' },
  'engine/src/dados/gatilhos-g0g1.js': { origem: 'gerado de canone/gatilhos/g0.json e g1.json por tools/canone/construir-gatilhos.mjs (CA-B02, CA-B03)', licenca: 'próprio (escrito para o motor; teorias citadas em ANALISE_CADEIA_CAUSAL.md)', funcao: 'gatilhos primitivos (G0) e situações arquetípicas (G1)' },
  'engine/src/dados/gatilhos-g2.js': { origem: 'gerado de canone/gatilhos/g2.json por tools/canone/construir-gatilhos.mjs (CA-B04)', licenca: 'próprio (escrito para o motor)', funcao: 'gatilhos de gênero e tropo (G2)' },
  'engine/src/dados/universo-one-piece.js': { origem: 'gerado de canone/franquias/one-piece por tools/procedural/gerar-universos-site.mjs (UC-B04)', licenca: 'próprio (fatos de enredo com fonte, escritos com palavras próprias)', funcao: 'pacote compacto do cânone para escrever com universo no site' },
  'engine/src/dados/universo-naruto.js': { origem: 'gerado de canone/franquias/naruto por tools/procedural/gerar-universos-site.mjs (UC-B04)', licenca: 'próprio (fatos de enredo com fonte, escritos com palavras próprias)', funcao: 'pacote compacto do cânone para escrever com universo no site' },
  'engine/src/dados/universo-jujutsu-kaisen.js': { origem: 'gerado de canone/franquias/jujutsu-kaisen por tools/procedural/gerar-universos-site.mjs (UC-B04)', licenca: 'próprio (fatos de enredo com fonte, escritos com palavras próprias)', funcao: 'pacote compacto do cânone para escrever com universo no site' },
  'engine/src/dados/universo-bleach.js': { origem: 'gerado de canone/franquias/bleach por tools/procedural/gerar-universos-site.mjs (UC-B04)', licenca: 'próprio (fatos de enredo com fonte, escritos com palavras próprias)', funcao: 'pacote compacto do cânone para escrever com universo no site' },
  'engine/src/dados/universos-procedurais.js': { origem: 'gerado por tools/procedural/gerar-universos-site.mjs (UC-B04)', licenca: 'próprio', funcao: 'índice das franquias que o site oferece para escrever com universo' },
  'engine/src/dados/calibracao.js': { origem: 'gerado por tools/calibrar.mjs (estragos sintéticos)', licenca: 'próprio', funcao: 'pesos calibrados do avaliador' },
  'engine/src/dados/validacao-humana.js': { origem: 'gerado por tools/avaliacao-humana/analisar.mjs (respostas de avaliadores humanos; hoje nenhuma)', licenca: 'próprio', funcao: 'estado da validação humana do avaliador' },
  'engine/src/dados/valencias.js': { origem: 'gerado de lexico/combinacoes.txt por tools/construir-valencias.mjs (só contagens de dependências)', licenca: 'CC BY-SA 4.0 (contagens das UD) e domínio público (Machado de Assis)', funcao: 'valência e regência dos 600 verbos mais usados (KB-B-01)' },
  'engine/src/dados/valencias-2.js': { origem: 'gerado de lexico/combinacoes.txt por tools/construir-valencias.mjs (só contagens de dependências)', licenca: 'CC BY-SA 4.0 (contagens das UD) e domínio público (Machado de Assis)', funcao: '(segunda metade) valência e regência dos 600 verbos mais usados (KB-B-01)' },
  'engine/src/dados/camadas-composicao.js': { origem: 'gerado de generos/, premissas/, sistemas/ e estilos/ por tools/construir-pacotes.mjs', licenca: 'próprio (escrito para o motor)', funcao: 'camadas da composição declarativa (gênero, premissa, sistema, estilo)' },
  'engine/src/dados/calibracao-humana.js': { origem: 'gerado por tools/calibrar-humano.mjs a partir de docs/desenvolvimento/validacao/prosa-humana.json (trechos de Machado de Assis) e de capítulos do motor', licenca: 'próprio (números); trechos em domínio público', funcao: 'pesos de naturalidade e diálogo revistos com prosa humana (não usados por padrão)' },
  'engine/src/dados/pacotes.js': { origem: 'gerado de universos/<id>/*.json por tools/construir-pacotes.mjs', licenca: 'próprio (frases originais)', funcao: 'universos (elenco, lugares, poderes, regras, ações)' },
  'engine/src/dados/atributos.js': { origem: 'escrito para o motor (P18-I-01; cada dimensão provada por ablação em engine/src/atributos.js)', licenca: 'próprio', funcao: 'registro de atributos do agente em dez famílias, com efeito causal declarado' },
};

const contarLinhas = (txt) => { let n = 0; for (let i = 0; i < txt.length; i++) if (txt.charCodeAt(i) === 10) n++; return n; };
function cabecalho(txt) { const h = {}; for (const l of txt.slice(0, 20000).split('\n')) { if (!l.startsWith('#')) continue; const [k, ...v] = l.slice(1).split(' '); if (k && !(k in h)) h[k] = v.join(' ').slice(0, 300); } return h; }
function quemUsa(nome) {
  const base = nome.split('/').pop(); const usa = [];
  for (const dir of ['engine/src', 'engine/src/dados', 'tools', 'userscript']) /* v5.47: um gerado pode ser importado por outro (valencias-2) */ { const p = RAIZ + dir; if (!existsSync(p)) continue;
    for (const f of readdirSync(p)) { if (!/\.(m?js)$/.test(f)) continue; const t = readFileSync(join(p, f), 'utf8'); if (t.includes(base.replace(/\.js$/, '.js')) || t.includes(base.replace(/\.js$/, ''))) usa.push(`${dir}/${f}`); } }
  return usa.filter((u) => !u.endsWith(nome) && !u.includes('inventario-bases'));
}

const bases = [];
for (const [dir, filtro] of [['lexico', /\.txt$/], ['engine/src/dados', /\.js$/]]) for (const f of readdirSync(RAIZ + dir).sort()) {
  if (!filtro.test(f) || f.startsWith('LICENCA')) continue;
  const nome = `${dir}/${f}`; const txt = readFileSync(RAIZ + nome, 'utf8'); const h = cabecalho(txt); const decl = DECL[nome] || {};
  const usa = quemUsa(nome); const motor = usa.filter((u) => u.startsWith('engine/src/'));
  bases.push({ arquivo: nome, bytes: statSync(RAIZ + nome).size, linhas: contarLinhas(txt), origem: decl.origem || h.fontes || 'NÃO DECLARADA', licenca: decl.licenca || 'NÃO DECLARADA',
    fontesNoArquivo: h.fontes || null, funcao: decl.funcao || null, cobertura: Object.fromEntries(Object.entries(h).filter(([k, v]) => /^\d+$/.test(v.trim()))), usadaPor: usa, usadaNoMotor: motor.length > 0 });
}
// universos (conteúdo próprio)
for (const u of readdirSync(RAIZ + 'universos').sort()) { const arqs = readdirSync(RAIZ + 'universos/' + u).filter((f) => f.endsWith('.json')); bases.push({ arquivo: `universos/${u}/`, bytes: arqs.reduce((a, f) => a + statSync(RAIZ + `universos/${u}/${f}`).size, 0), linhas: null, origem: 'escrito para o motor', licenca: 'próprio', fontesNoArquivo: null, funcao: `pacote de universo (${arqs.length} arquivos: ${arqs.map((x) => x.replace('.json', '')).join(', ')})`, cobertura: { arquivos: arqs.length }, usadaPor: ['engine/src/dados/pacotes.js'], usadaNoMotor: true }); }

const problemas = bases.filter((b) => b.origem === 'NÃO DECLARADA' || b.licenca === 'NÃO DECLARADA' || !b.usadaNoMotor && !b.arquivo.endsWith('formas.txt')).map((b) => b.arquivo);
const inv = { gerado: new Date().toISOString().slice(0, 10), bases, totalBytes: bases.reduce((a, b) => a + b.bytes, 0), problemas };
writeFileSync(D + 'INVENTARIO_BASES.json', JSON.stringify(inv, null, 1));
const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + ' MB' : (n / 1e3).toFixed(0) + ' KB');
let md = `# Inventário das bases de conhecimento (KB-A)\n\nGerado por \`tools/desenvolvimento/inventario-bases.mjs\` em ${inv.gerado}. Total: ${fmt(inv.totalBytes)}.\n\n| Arquivo | Tamanho | Linhas | Origem | Licença | Função | Usada no motor por |\n|---|---|---|---|---|---|---|\n`;
for (const b of bases) md += `| \`${b.arquivo}\` | ${fmt(b.bytes)} | ${b.linhas ?? '—'} | ${b.origem} | ${b.licenca} | ${b.funcao || '—'} | ${b.usadaPor.filter((u) => u.startsWith('engine/')).join(', ') || (b.usadaNoMotor ? 'sim' : '**não usada pelo motor**')} |\n`;
md += `\n## Cobertura declarada nos cabeçalhos\n\n` + bases.filter((b) => Object.keys(b.cobertura).length).map((b) => `- \`${b.arquivo}\`: ${Object.entries(b.cobertura).map(([k, v]) => `${k} ${v}`).join(' · ')}`).join('\n') + '\n';
md += `\n## Pendências\n\n${problemas.length ? problemas.map((p) => `- \`${p}\`: origem/licença não declarada ou não usada pelo motor`).join('\n') : '- nenhuma: toda base tem origem, licença e uso no motor'}\n`;
writeFileSync(D + 'INVENTARIO_BASES.md', md);
console.log(JSON.stringify({ bases: bases.length, totalBytes: inv.totalBytes, problemas }));
