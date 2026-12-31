#!/usr/bin/env node
/**
 * Programa VA: documentos gerados pelos dados (não edite os .md à mão).
 *   ANALISE_VARIAVEIS.md (VA-A01) · COMPARACAO_VARIAVEIS.md (VA-F02, VA-F03) · MANUAL_VARIAVEIS.md e RELATORIO_FINAL_VA.md (VA-F04)
 *   node tools/procedural/relatorios-va.mjs [analise|comparacao|manual|final]   (sem argumento: todos)
 */
import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  escreverProcedural, avaliarQualidade, auditarEntidades, FUNCOES_INFORMATIVAS, AMBIENTACOES, LEXICO, CATEGORIAS_LEXICAS, ANACRONISMOS_VA, gerarFichaAutomatica,
} from '../../engine/src/index.js';
import { quadrigramas } from '../../engine/src/procedural/montagem.js';
import * as MOV from '../../engine/src/procedural/movimentos.js';
import { NUCLEOS } from '../../engine/src/procedural/nucleos.js';
import { DESDOBRAMENTO_ENTIDADES } from '../../engine/src/procedural/movimentos-entidades.js';
import { DETALHE_LEXICO, PONTE_LEXICO } from '../../engine/src/procedural/movimentos-lexicos.js';
import { FICHA_PADRAO } from './relatorios-bp.mjs';
import { fichaEN } from './relatorios-en.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const D = (n) => RAIZ + 'docs/desenvolvimento/' + n;
const r1 = (x) => Math.round(x * 10) / 10;
const media = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
const h16 = (t) => createHash('sha1').update(t).digest('hex').slice(0, 16);
export const AMBIENTACOES_VA = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
export const PARTIDA_VA = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/va-ponto-de-partida.json', 'utf8'));
export const AB_ANTES_VA = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/va-ab-antes.json', 'utf8'));

/** VA-A01: as variáveis dos blocos, quem as preenche e com que regra (antes e agora). */
export const VARIAVEIS = Object.freeze([
  { var: 'A, P', tarefa: 'VA-B02, VA-B03', tipo: 'pessoa', antes: 'ficha (protagonista)', agora: 'ficha; sem elenco, a aplicação gera protagonista com nome da ambientação', regra: 'o protagonista; P = quem é apresentado' },
  { var: 'B', tarefa: 'VA-B03', tipo: 'pessoa', antes: 'ficha (antagonista)', agora: 'ficha ou gerado', regra: 'antagonista vivo, apresentado e presente' },
  { var: 'C', tarefa: 'VA-B03', tipo: 'pessoa', antes: 'ficha (aliado/mentor)', agora: 'ficha ou gerado', regra: 'aliado ou mentor vivo, presente, não longe' },
  { var: 'O', tarefa: 'VA-B03', tipo: 'pessoa', antes: 'ficha', agora: 'ficha ou gerado', regra: 'outra pessoa presente, a menos usada' },
  { var: 'L, L2', tarefa: 'VA-B03', tipo: 'lugar', antes: 'ficha (ou vila, estrada)', agora: 'ficha; sem elenco, rota gerada pelo papel (habitado → passagem/selvagem → sagrado/habitado)', regra: 'lugar atual e o próximo da rota' },
  { var: 'X', tarefa: 'VA-C03', tipo: 'objeto', antes: 'ficha (ou amuleto)', agora: 'ficha ou objeto central da ambientação, registrado também como entidade', regra: 'o objeto central; com quem está decide o objetivo' },
  { var: 'V K Q G R N T E Y M', tarefa: 'VA-B04', tipo: 'entidade', antes: 'só as declaradas', agora: 'declaradas, do cânone, ou geradas coerentes com lugares e ambientação', regra: 'letra por tipo, presença, situação (EN)' },
  { var: 'objetivo', tarefa: 'VA-C03', tipo: 'valor', antes: 'pelo dono do objeto', agora: 'igual (estado)', regra: 'proteger, tomar de volta, encontrar' },
  { var: 'aposta, motivo, perigo', tarefa: 'VA-C01, VA-C02', tipo: 'valor', antes: 'uma frase fixa por tom', agora: 'variantes pela semente entre as que o estado permite (quem vive, quem está, lugar, objeto, criatura, organização, entidade, pacto)', regra: 'valoresCoerentes + conferirValores' },
  { var: 'decisao', tarefa: 'VA-C01', tipo: 'valor', antes: 'deliberador', agora: 'deliberador', regra: 'escolha da sequela' },
  { var: 'segredo, emocao', tarefa: 'VA-C01', tipo: 'valor', antes: 'estado', agora: 'estado', regra: 'antagonista vivo; emoção do protagonista' },
  { var: 'origem, universo', tarefa: 'VA-A02', tipo: 'valor', antes: 'opção fanfic ou padrão', agora: 'igual', regra: 'viajante entre mundos' },
  { var: 'mundo, regiao, poder, org, marco, noticia, era, ameaca', tarefa: 'VA-A02', tipo: 'valor', antes: 'cânone (UC)', agora: 'cânone (UC)', regra: 'universo coerente' },
  { var: '{~categoria}', tarefa: 'VA-B05, VA-B06, VA-B07', tipo: 'léxico', antes: 'não existia (palavra fixa no movimento)', agora: 'substantivo pela ambientação; adjetivo, advérbio e locução pelo tom; pela semente do bloco', regra: 'a forma padrão é a palavra antiga' },
]);

/** VA-F01: histórias geradas do zero nas quatro ambientações. */
export function medirMassaVA({ por = 75 } = {}) {
  const out = { historias: 0, erros: 0, cruas: 0, fora: 0, blocos: 0, violacoesEntidade: 0, problemasValor: 0, anacronismos: 0, lexicoAlheio: 0, recusadosPorEpoca: 0, semProcedencia: 0, exemplos: [] };
  const alheias = palavrasExclusivas(); const proprias = Object.fromEntries(AMBIENTACOES_VA.map((a) => [a, CATEGORIAS_LEXICAS.flatMap((c) => (LEXICO[c].classe === 'sub' ? (LEXICO[c][a] || []).map((e) => e.s) : []))]));
  for (const amb of AMBIENTACOES_VA) for (let s = 1; s <= por; s++) {
    const r = escreverProcedural({ semente: String(s) }, { ambientacao: amb, temperatura: s % 5 ? 1 : 0 });
    if (r.erro) { out.erros++; out.exemplos.push(`${amb} ${s}: ${r.erro}`); continue; }
    out.historias++; if (r.erros.length) { out.erros++; out.exemplos.push(`${amb} ${s}: ${r.erros[0]}`); }
    out.recusadosPorEpoca += r.gerado.anacronismosRecusados;
    for (const b of r.blocos) {
      out.blocos++; if (b.palavras < 70 || b.palavras > 150) out.fora++; if (/[{}]|undefined|null/.test(b.texto)) { out.cruas++; out.exemplos.push(`${amb} ${s}: variável crua em ${b.funcao}`); }
      if (b.problemasValores?.length) { out.problemasValor++; out.exemplos.push(`${amb} ${s}: ${b.problemasValores[0]}`); }
      if (!b.procedencia || ['A', 'L', ...Object.keys(b.vinc || {})].some((k) => !b.procedencia[k])) out.semProcedencia++;
    }
    const re = ANACRONISMOS_VA[r.gerado.epoca]; if (re && re.test(r.texto)) { out.anacronismos++; out.exemplos.push(`${amb} ${s}: fora da época — ${r.texto.match(re)[0]}`); }
    for (const [outra, palavras] of Object.entries(alheias)) if (outra !== amb) for (const w of palavras) if (!proprias[amb].some((x) => x.includes(w)) && new RegExp(`(^|[^\\p{L}])${w}($|[^\\p{L}])`, 'u').test(r.texto)) { out.lexicoAlheio++; out.exemplos.push(`${amb} ${s}: palavra de ${outra} — ${w}`); }
    if (r.entidades) { const a = auditarEntidades(r, { informativas: FUNCOES_INFORMATIVAS }); if (a.violacoes.length) { out.violacoesEntidade++; out.exemplos.push(`${amb} ${s}: ${a.violacoes[0]}`); } }
  }
  out.exemplos = out.exemplos.slice(0, 20); return out;
}
/** VA-C05: os substantivos léxicos que só uma ambientação tem e que nenhum texto fixo usa (para conferir que não vazam). */
const achatar = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(achatar) : x && typeof x === 'object' ? Object.values(x).flatMap(achatar) : []);
/** Todo texto fixo dos blocos genéricos (movimentos e núcleos), sem as variáveis léxicas. */
export const TEXTOS_GENERICOS = () => [...achatar(MOV), ...achatar(NUCLEOS), ...achatar(DESDOBRAMENTO_ENTIDADES), ...DETALHE_LEXICO, ...achatar(PONTE_LEXICO)];
export function palavrasExclusivas() {
  const fixo = TEXTOS_GENERICOS().join(' ').toLowerCase() + ' ' + achatar(AMBIENTACOES).join(' ').toLowerCase();
  const por = Object.fromEntries(AMBIENTACOES_VA.map((a) => [a, new Set()]));
  for (const cat of CATEGORIAS_LEXICAS) { const C = LEXICO[cat]; if (C.classe !== 'sub') continue; for (const a of AMBIENTACOES_VA) for (const e of C[a] || []) por[a].add(e.s); }
  const out = {};
  for (const a of AMBIENTACOES_VA) out[a] = [...por[a]].filter((w) => AMBIENTACOES_VA.every((b) => b === a || !por[b].has(w)) && w.split(' ').length >= 1 && !/^(tempo|dia|cheiro)$/.test(w)).filter((w) => w.length > 5 && !fixo.includes(w.toLowerCase()));
  return out;
}
/**
 * VA-B07: auditoria de versatilidade — nenhum texto genérico (movimentos, núcleos, léxico, ambientações) cita nome de obra,
 * personagem, lugar ou organização da base canônica. Compara nomes inteiros com fronteira de palavra; palavras comuns que
 * também são nome de algo numa franquia ("Aurora", "Guarda Real") só contam se a mesma grafia, com maiúscula, aparecer no texto.
 */
export function nomesDeFranquia() {
  const nomes = new Set(); const dir = RAIZ + 'canone/franquias/';
  for (const id of readdirSync(dir)) for (const [arq, chave] of [['personagens', 'personagens'], ['lugares', 'lugares'], ['organizacoes', 'organizacoes'], ['franquia', null]]) {
    let j; try { j = JSON.parse(readFileSync(`${dir}${id}/${arq}.json`, 'utf8')); } catch { continue; }
    for (const it of chave ? j[chave] || [] : [j]) if (typeof it?.nome === 'string' && /^\p{Lu}/u.test(it.nome) && it.nome.length >= 4) nomes.add(it.nome.replace(/\s*\(.*\)$/, '').trim());
  }
  return nomes;
}
export function auditarVersatilidade() {
  const textos = [...TEXTOS_GENERICOS(), ...achatar(LEXICO), ...achatar(AMBIENTACOES)].filter((t) => typeof t === 'string');
  const tudo = textos.join('\n'); const achados = [];
  /* nomes próprios comuns em português (os das listas das ambientações) e palavras que abrem frase ("Numa", "Deusa") não são de obra nenhuma */
  const comuns = new Set([...Object.values(AMBIENTACOES).flatMap((A) => [...(A.nomes.proprios?.m || []), ...(A.nomes.proprios?.f || [])]), 'Numa', 'Deusa']);
  for (const n of nomesDeFranquia()) { if (n.length < 4 || comuns.has(n)) continue; const esc = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); if (new RegExp(`(^|[^\\p{L}])${esc}($|[^\\p{L}])`, 'u').test(tudo)) achados.push(n); }
  return { textos: textos.length, nomes: nomesDeFranquia().size, achados: achados.sort() };
}
/** VA-D02 e VA-F02: a mesma semente repete; sementes diferentes mudam elenco, lugares e entidades. */
export function medirVariedadeVA({ sementes = 100, ambientacao = 'fantasia' } = {}) {
  const el = new Set(); const lu = new Set(); const en = new Set(); let repete = 0;
  for (let s = 1; s <= sementes; s++) {
    const g = gerarFichaAutomatica({ semente: String(s) }, { ambientacao }).ficha; el.add(g.personagens.map((p) => p.nome).join(',')); lu.add(g.lugares.join(',')); en.add((g.entidades || []).map((e) => e.nome).join(','));
    if (s <= 10 && escreverProcedural({ semente: String(s) }, { ambientacao }).texto === escreverProcedural({ semente: String(s) }, { ambientacao }).texto) repete++;
  }
  return { sementes, ambientacao, elencos: el.size, lugares: lu.size, entidades: en.size, repeteEm10: repete };
}
/** VA-F03: léxico ligado e desligado; ficha gerada contra ficha manual (mesmas sementes e réguas); auto:false contra a v5.101. */
export function medirComparacaoVA({ sementes = 8 } = {}) {
  const rep = (t) => { const q = quadrigramas(t); return 1 - new Set(q).size / Math.max(1, q.length); };
  const lex = {};
  for (const lexico of [false, true]) { let r0 = 0; let anac = 0; const voc = new Set(); let n = 0;
    for (const amb of AMBIENTACOES_VA) for (let i = 1; i <= sementes; i++) { const r = escreverProcedural({ semente: String(i) }, { ambientacao: amb, lexico }); r0 += rep(r.texto); anac += r.gerado.anacronismosRecusados; for (const w of r.texto.toLowerCase().match(/[a-zà-ú]+/g)) voc.add(w); n++; }
    lex[lexico ? 'com' : 'sem'] = { repeticao: Math.round((r0 / n) * 10000) / 10000, recusadosPorEpoca: anac, vocabulario: voc.size }; }
  const mesma = {};
  for (const amb of AMBIENTACOES_VA) { const a = []; const b = []; for (let s = 1; s <= sementes; s++) { const f = { ...FICHA_PADRAO, semente: String(s), ambientacao: amb }; a.push(avaliarQualidade(escreverProcedural(f, { lexico: false }).texto).nota); b.push(avaliarQualidade(escreverProcedural(f).texto).nota); } mesma[amb] = { sem: r1(media(a)), com: r1(media(b)) }; }
  const nota = (l) => ({ nota: r1(media(l.map((x) => x.nota))), medidas: Object.fromEntries(l[0].itens.map((it) => [it.medida, { nome: it.nome, nota: Math.round(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).nota))) }])) });
  const gerada = []; const manual = [];
  for (let s = 1; s <= sementes; s++) { gerada.push(avaliarQualidade(escreverProcedural({ semente: String(s), tom: FICHA_PADRAO.tom }, { ambientacao: 'fantasia' }).texto)); manual.push(avaliarQualidade(escreverProcedural({ ...FICHA_PADRAO, semente: String(s) }).texto)); }
  let iguais = 0; let total = 0;
  for (let s = 1; s <= 12; s++) {
    const f = { ...FICHA_PADRAO, semente: String(s) }; total += 3;
    if (h16(escreverProcedural(f).texto) === AB_ANTES_VA.ficha[s]) iguais++; if (h16(escreverProcedural(f, { auto: false }).texto) === AB_ANTES_VA.ficha[s]) iguais++; if (h16(escreverProcedural(fichaEN(s, true)).texto) === AB_ANTES_VA.entidades[s]) iguais++;
  }
  return { sementes, lexico: lex, mesma, gerada: nota(gerada), manual: nota(manual), hashes: { iguais, total } };
}

export function textoAnalise() {
  const P = PARTIDA_VA;
  return `# Análise das variáveis dos blocos (VA-A01)

Gerado por \`tools/procedural/relatorios-va.mjs\`. O ponto de partida foi medido na v${P.versao} (cópia publicada), em \`fontes/va-ponto-de-partida.json\`.

## Ponto de partida (v${P.versao})

- Ficha vazia: recusada ("${P.fichaVazia}").
- Ficha só com um personagem: lugares ${P.lugaresPadrao.join(' e ')}, objeto "${P.objetoPadrao}", entidades: ${P.fichaSoComUmPersonagem.entidades === null ? 'nenhuma' : 'algumas'}.
- Entidades: ${P.entidades}.
- Valores: ${P.valores}.
- Lacunas e tarefas: ficha vazia → VA-B03 e VA-E01; entidades só declaradas → VA-B04; valores fixos por tom → VA-C01 e VA-C02; objeto padrão fixo → VA-C03; palavras de época → VA-B05 a VA-B07 e VA-C04.
- Palavras de época nos ${P.textosGenericos} textos genéricos: ${P.palavrasDeEpocaNosMovimentos} (relógio, calçada, letreiro, fotografia, vidro, vela, mensagem, garrafa, cavalo).

## Cada variável, antes e agora

| variável | tipo | antes | agora | regra | tarefa |
|---|---|---|---|---|---|
${VARIAVEIS.map((v) => `| ${v.var} | ${v.tipo} | ${v.antes} | ${v.agora} | ${v.regra} | ${v.tarefa} |`).join('\n')}

## Procedência (VA-A02)

Cada bloco traz \`procedencia\`: para cada letra (pessoa, lugar, objeto, entidade), \`ficha\`, \`cânone\` ou \`gerado\`; para cada valor (\`valor:aposta\`…), \`estado\`, \`cânone\`, \`ficha\` ou \`padrão\`.
`;
}
export function textoComparacao(c, v) {
  return `# Comparação: variáveis automáticas (VA-F02, VA-F03)

Gerado por \`tools/procedural/relatorios-va.mjs\` com as mesmas sementes nos dois lados.

## Léxico contextual ligado e desligado (fichas geradas, ${c.sementes} sementes × 4 ambientações)

| | repetição de quadrigramas | blocos recusados por época | vocabulário |
|---|---|---|---|
| sem léxico | ${c.lexico.sem.repeticao} | ${c.lexico.sem.recusadosPorEpoca} | ${c.lexico.sem.vocabulario} |
| com léxico | ${c.lexico.com.repeticao} | ${c.lexico.com.recusadosPorEpoca} | ${c.lexico.com.vocabulario} |

## A mesma ficha manual com ambientação: léxico desligado × ligado (nota das réguas, ${c.sementes} sementes)

| ambientação | sem léxico | com léxico |
|---|---|---|
${Object.entries(c.mesma).map(([a, x]) => `| ${a} | ${x.sem} | ${x.com} |`).join('\n')}

## Ficha gerada contra ficha manual (réguas de qualidade, ${c.sementes} sementes, tom aventura)

Fichas diferentes: os lugares gerados têm nome composto ("castelo de Miine"), o que repete trechos de três e quatro palavras a cada menção; a comparação justa do léxico é a tabela acima.

| régua | ficha gerada (fantasia) | ficha manual |
|---|---|---|
| nota | ${c.gerada.nota} | ${c.manual.nota} |
${Object.entries(c.gerada.medidas).map(([k, m]) => `| ${m.nome} | ${m.nota} | ${c.manual.medidas[k]?.nota ?? '—'} |`).join('\n')}

## Determinismo e variedade (${v.sementes} sementes, ${v.ambientacao})

- A mesma semente repetiu o texto em ${v.repeteEm10} de 10.
- Elencos distintos: ${v.elencos}; rotas de lugares: ${v.lugares}; conjuntos de entidades: ${v.entidades}.

## Sem preenchimento automático

Com \`auto: false\` (e com fichas completas sem ambientação) o texto é o da v5.101: ${c.hashes.iguais} de ${c.hashes.total} hashes iguais aos de \`fontes/va-ab-antes.json\`.
`;
}
export function textoManual() {
  const amb = Object.entries(AMBIENTACOES).map(([id, A]) => `- **${id}** (${A.nome}; época ${A.epoca}${A.temPoder ? '; com poderes' : ''}): lugares ${A.lugares.map((l) => l.molde.replace('{N}', '…')).join(', ')}.`).join('\n');
  const cats = CATEGORIAS_LEXICAS.map((c) => `\`{~${c}}\` (${LEXICO[c].classe})`).join(', ');
  return `# Manual: a aplicação preenche as variáveis

## Como pedir

- Site, painel do motor procedural: marque "deixar a aplicação preencher (ficha vazia)" e, se quiser, escolha a ambientação.
- Linha de comando: \`node tools/procedural/escrever.mjs --auto --ambientacao fantasia --semente 4\`.
- Código: \`escreverProcedural({}, { ambientacao: 'moderno' })\`; \`r.gerado\` traz a ficha que a aplicação montou.
- \`auto: false\` desliga; \`entidades: []\` desliga só as entidades; \`auto: true\` preenche também uma ficha parcial.

## O que a aplicação decide, e como

1. Tom: o da ficha; sem ele, um dos que combinam com a ambientação.
2. Ambientação: a pedida; sem ela, a do tom (aventura → fantasia, terror → sobrenatural, os outros → moderno).
3. Elenco: protagonista, antagonista, aliado e mentor, com nomes da ambientação e gênero sorteado; nenhum nome se repete nem é palavra comum.
4. Lugares: uma rota pelo papel de cada lugar (onde se vive, passagem, lugar selvagem, lugar sagrado).
5. Objeto central: da lista da ambientação; vira também entidade com o antagonista como dono.
6. Entidades: criatura no lugar selvagem, entidade no lugar sagrado, técnica só onde há poder e com dono, grupo com líder do elenco, evento onde se vive.
7. Valores: aposta, motivo e perigo entre variantes que o estado permite, pela semente da história.
8. Palavras: as variáveis léxicas escolhem substantivos pela ambientação e adjetivos, advérbios e locuções pelo tom, pela semente do bloco.
9. Verificação: bloco com palavra fora da época é recusado e trocado; valor que cite morto, ausente, criatura domada ou entidade selada é apontado.

Tudo pela semente: a mesma semente dá a mesma ficha e o mesmo texto; o sorteio só escolhe entre opções que já passaram pelos filtros.

## Ambientações

${amb}

## Variáveis léxicas

${cats}. Formas: \`{~cat.o}\` com artigo, \`.um\`, \`.num\`, \`.no\`, \`.do\`, \`.ao\`, \`.pelo\`, \`.para\`; \`{~cat/A}\` adjetivo concordando com a letra; \`{~@:frio|fria}\` concorda com o último substantivo léxico.
`;
}
export function textoFinal(m, c, v) {
  let G = null; try { G = JSON.parse(readFileSync(D('GRAFO_TAREFAS.json'), 'utf8')); } catch { /* sem grafo */ }
  const ts = G ? G.tarefas.filter((t) => t.programa === 'VA') : []; const feitas = ts.filter((t) => ['concluida', 'validada'].includes(t.estado)).length;
  return `# Relatório final do programa VA (variáveis preenchidas pela aplicação)

Gerado por \`tools/procedural/relatorios-va.mjs\`. Fonte do grafo: docs/desenvolvimento/fontes/Grafo-Variaveis-Automaticas.json.

- Tarefas: ${feitas} de ${ts.length || 22} concluídas.

- Histórias geradas do zero: ${m.historias} (4 ambientações), ${m.blocos} blocos.
- Erros: ${m.erros}; variáveis cruas: ${m.cruas}; blocos fora da faixa: ${m.fora}; violações de entidade: ${m.violacoesEntidade}; problemas de valor: ${m.problemasValor}; anacronismos no texto: ${m.anacronismos}; palavra léxica de outra ambientação: ${m.lexicoAlheio}; blocos sem procedência: ${m.semProcedencia}.
- Blocos recusados e trocados por época durante a escrita: ${m.recusadosPorEpoca}.
- Léxico: repetição ${c.lexico.sem.repeticao} → ${c.lexico.com.repeticao}; recusados por época ${c.lexico.sem.recusadosPorEpoca} → ${c.lexico.com.recusadosPorEpoca}; vocabulário ${c.lexico.sem.vocabulario} → ${c.lexico.com.vocabulario}.
- Réguas na mesma ficha, sem → com léxico: ${Object.entries(c.mesma).map(([a, x]) => `${a} ${x.sem} → ${x.com}`).join('; ')}. Ficha gerada ${c.gerada.nota}, ficha manual ${c.manual.nota} (fichas diferentes).
- Variedade: ${v.elencos} elencos distintos em ${v.sementes} sementes; a mesma semente repetiu ${v.repeteEm10} de 10.
- Auditoria de versatilidade: ${auditarVersatilidade().achados.length} nome de franquia nos textos genéricos.
- Texto antigo: ${c.hashes.iguais} de ${c.hashes.total} hashes iguais aos da v5.101.
- Limites: os nomes vêm de sílabas e listas próprias; a ambientação não muda os movimentos de ambiente escritos por tom (uma trilha entre árvores pode aparecer numa colônia); idiomas como "uma vela num quarto escuro" ficam em qualquer época.
${m.exemplos.length ? '\nExemplos de problema:\n' + m.exemplos.map((e) => '- ' + e).join('\n') + '\n' : ''}`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const q0 = process.argv[2]; const tudo = !q0;
  if (tudo || q0 === 'analise') writeFileSync(D('ANALISE_VARIAVEIS.md'), textoAnalise());
  const c = tudo || ['comparacao', 'final'].includes(q0) ? medirComparacaoVA() : null; const v = c ? medirVariedadeVA() : null;
  if (tudo || q0 === 'comparacao') writeFileSync(D('COMPARACAO_VARIAVEIS.md'), textoComparacao(c, v));
  if (tudo || q0 === 'manual') writeFileSync(D('MANUAL_VARIAVEIS.md'), textoManual());
  if (tudo || q0 === 'final') { const m = medirMassaVA(); writeFileSync(D('RELATORIO_FINAL_VA.md'), textoFinal(m, c, v)); console.log(JSON.stringify({ ...m, exemplos: m.exemplos.slice(0, 5) })); }
  if (c) console.log(JSON.stringify({ lexico: c.lexico, gerada: c.gerada.nota, manual: c.manual.nota, hashes: c.hashes }), JSON.stringify(v));
}
