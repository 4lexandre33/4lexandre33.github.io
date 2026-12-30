#!/usr/bin/env node
/**
 * Programa EN: documentos gerados pelos dados (não edite os .md à mão).
 *   ANALISE_ENTIDADES.md (EN-A01) · FUNCOES_DE_ENTIDADE.md (EN-D08, EN-C01) · COMPARACAO_ENTIDADES.md (EN-G03)
 *   MANUAL_ENTIDADES.md e RELATORIO_FINAL_EN.md (EN-G04)
 *   node tools/procedural/relatorios-en.mjs [analise|funcoes|comparacao|manual|final]   (sem argumento: todos)
 */
import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import {
  escreverProcedural, avaliarQualidade, lerEntidadesTexto, auditarEntidades, FUNCOES_INFORMATIVAS, TIPOS_ENTIDADE, LETRAS_ENTIDADE, CATALOGO_ENTIDADES, FAMILIAS_ENTIDADES,
  FIOS_ENTIDADES, classificarTermo, contarBlocosCompostos, TONS_PROCEDURAIS, prepararUniverso,
} from '../../engine/src/index.js';
import { contextosDeMedida, FICHA_PADRAO } from './relatorios-bp.mjs';
import { carregarFranquia } from './relatorios-uc.mjs';
import { NUCLEOS } from '../../engine/src/procedural/nucleos.js';
import { FONTE_EN } from '../desenvolvimento/definicao-en.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const D = (n) => RAIZ + 'docs/desenvolvimento/' + n;
const r1 = (x) => Math.round(x * 10) / 10;
const media = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
export const PARTIDA_EN = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/en-ponto-de-partida.json', 'utf8'));
export const ROTULOS = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/en-glossario-rotulado.json', 'utf8')).rotulos;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];

/** Entidades de medida: todos os tipos, com estados que abrem as cadeias (navio avariado, grupo do foco, criatura hostil). */
export const ENTIDADES_DE_MEDIDA = `objeto: espada antiga @ vila
objeto: mapa rasgado (Ren)
objeto: relógio @ vila [quebrado]
navio: Corvo Negro
navio: Barca Velha [avariado]
criatura: lobo de prata @ floresta
criatura: corvo falante (Yuki)
criatura: javali furioso @ montanha [hostil]
espécie: elfos
grupo: Irmandade da Lua [líder: Ren]
grupo: Bando do Corvo [líder: Yuki]
organização: Guarda Real
entidade: Deus do Lago @ templo
entidade: Sombra Antiga
técnica: Lâmina do Vento (Yuki)
técnica: Escudo de Luz
festival: Festival das Lanternas
título: capitã da guarda
recurso: moedas de ouro`;
export const fichaEN = (s, todas = false) => {
  const { entidades } = lerEntidadesTexto(ENTIDADES_DE_MEDIDA);
  return { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', papel: 'antagonista' }, { nome: 'Ren', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], semente: String(s), cenas: 3 + (s % 6), tom: TONS[s % 6], destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'][s % 4], entidades: todas ? entidades : entidades.filter((_, i) => (i + s) % 3 !== 0) };
};

/** EN-C01: o classificador contra os rótulos dados à mão, e a distribuição na base inteira. */
export function medirClassificador() {
  let ok = 0, n = 0; const erros = []; const porTipo = {}; let total = 0;
  for (const [id, rs] of Object.entries(ROTULOS)) { const g = carregarFranquia(id).glossario.termos; for (const [t, lab] of Object.entries(rs)) { const x = g.find((y) => y.termo === t); if (!x) continue; n++; const c = classificarTermo(x); if (c === lab) ok++; else erros.push(`${t} (${id}): ${c || 'conceito'} em vez de ${lab || 'conceito'}`); } }
  for (const d of readdirSync(RAIZ + 'canone/franquias')) for (const t of JSON.parse(readFileSync(`${RAIZ}canone/franquias/${d}/glossario.json`, 'utf8')).termos) { total++; const k = classificarTermo(t) || 'conceito'; porTipo[k] = (porTipo[k] || 0) + 1; }
  return { acertos: ok, rotulados: n, taxa: r1((ok / Math.max(1, n)) * 100), erros, porTipo, total };
}
/** EN-D08: blocos distintos na faixa por função nova (meio da sequência, sem ambiente nem fecho), com nomes curtos e longos. */
export function contagemEntidades() {
  const ENTS = [{ X: 'mapa', V: 'Corvo', K: 'lobo', Q: 'elfos', G: 'Irmandade', R: 'Guarda', N: 'Sombra', T: 'Escudo', E: 'festa', Y: 'cargo', M: 'ouro' }, { X: 'espada de lâmina negra do rei antigo', V: 'Corvo Negro dos Mares do Sul', K: 'lobo de prata da floresta antiga', Q: 'elfos das montanhas geladas', G: 'Irmandade da Lua Vermelha', R: 'Guarda Real do Reino de Prata', N: 'Deus do Lago das Sombras', T: 'Lâmina do Vento Cortante', E: 'Festival das Lanternas de Outono', Y: 'capitã da guarda do norte', M: 'moedas de ouro do império' }];
  const gen = { X: 'm', V: 'm', K: 'm', Q: 'm', G: 'f', R: 'f', N: 'm', T: 'f', E: 'm', Y: 'f', M: 'f' }; const plu = { Q: true, M: true };
  return CATALOGO_ENTIDADES.map((f) => {
    let meio = Infinity, livre = Infinity;
    contextosDeMedida().forEach((c, ci) => { const papeis = { ...c.papeis }; for (const [l, nome] of Object.entries(ENTS[ci % 2])) papeis[l] = { tipo: LETRAS_ENTIDADE[l], nome, genero: gen[l], plural: !!plu[l] };
      for (const tom of TONS_PROCEDURAIS) { const ctx = { papeis, valores: c.valores }; meio = Math.min(meio, contarBlocosCompostos(f.id, ctx, { tom, ambiente: false, fecho: false }).cabem); livre = Math.min(livre, contarBlocosCompostos(f.id, ctx, { tom }).cabem); } });
    return { funcao: f.id, familia: f.familia, nucleos: NUCLEOS[f.id].length, meio, livre };
  });
}
/** EN-G01 e EN-G02: histórias em massa com entidades, auditadas; quantas vezes cada função nova aparece. */
export function medirEntidades({ sementes = 300, todas = false } = {}) {
  const out = { historias: 0, erros: 0, violacoes: 0, fora: 0, cruas: 0, blocos: 0, blocosDeEntidade: 0, usos: 0, exemplos: [], vezes: Object.fromEntries(CATALOGO_ENTIDADES.map((f) => [f.id, 0])) };
  for (let s = 1; s <= sementes; s++) {
    const r = escreverProcedural(fichaEN(s, todas), { temperatura: s % 5 ? 1 : 0, fanfic: s % 4 === 0 });
    if (r.erro) { out.erros++; out.exemplos.push(r.erro); continue; }
    out.historias++; if (r.erros.length) { out.erros++; out.exemplos.push(`semente ${s}: ${r.erros[0]}`); }
    for (const b of r.blocos) { out.blocos++; if (b.palavras < 70 || b.palavras > 150) out.fora++; if (/[{}]|undefined|null/.test(b.texto)) out.cruas++; if (out.vezes[b.funcao] != null) { out.vezes[b.funcao]++; out.blocosDeEntidade++; } }
    const a = auditarEntidades(r, { informativas: FUNCOES_INFORMATIVAS }); out.usos += a.usos; if (a.violacoes.length) { out.violacoes++; out.exemplos.push(`semente ${s}: ${a.violacoes[0]}`); }
  }
  return out;
}
/** EN-G01 no universo: One Piece com as entidades do cânone. */
export function medirEntidadesNoUniverso({ sementes = 60 } = {}) {
  const F = carregarFranquia('one-piece'); const ents = F.entradas.entradas.map((e) => e.id); const out = { historias: 0, erros: 0, violacoes: 0, usos: 0, exemplos: [], tipos: new Set() };
  for (let s = 1; s <= sementes; s++) {
    const U = prepararUniverso(F, { entrada: ents[s % ents.length], protagonista: { nome: 'Kaito' }, poder: s % 2 ? 'a Mera Mera no Mi' : undefined, cenas: 5 }); for (const e of U.entidades) out.tipos.add(e.tipo);
    const r = escreverProcedural({ semente: String(s), cenas: 5, tom: TONS[s % 6] }, { universo: U }); out.historias++;
    if (r.erros.length) { out.erros++; out.exemplos.push(`semente ${s}: ${r.erros[0]}`); }
    const a = auditarEntidades(r, { informativas: FUNCOES_INFORMATIVAS }); out.usos += a.usos; if (a.violacoes.length) { out.violacoes++; out.exemplos.push(`semente ${s}: ${a.violacoes[0]}`); }
  }
  out.tipos = [...out.tipos].sort(); return out;
}
/** EN-G03: réguas com e sem entidades, nas mesmas sementes e com o mesmo elenco. */
export function medirQualidadeEN({ sementes = 8 } = {}) {
  const com = []; const sem = [];
  for (let s = 1; s <= sementes; s++) { const f = fichaEN(s, true); com.push(avaliarQualidade(escreverProcedural(f).texto)); sem.push(avaliarQualidade(escreverProcedural({ ...f, entidades: undefined }).texto)); }
  const resumo = (l) => ({ nota: r1(media(l.map((x) => x.nota))), medidas: Object.fromEntries(l[0].itens.map((it) => [it.medida, { nome: it.nome, nota: Math.round(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).nota))) }])) });
  return { sementes, com: resumo(com), sem: resumo(sem) };
}

export function textoAnalise(cl) {
  const p = PARTIDA_EN; const tipos = Object.entries(TIPOS_ENTIDADE);
  const linha = (t, x) => {
    const antes = { personagem: 'ficha, cânone, estado, funções', lugar: 'ficha, cânone, rota (UC)', objeto: 'um só na ficha; quem tem (objeto.com)', organizacao: 'só a palavra {org} no universo' }[t] || 'nada';
    return `| ${x.nome} | ${x.letra ? '{' + x.letra + '}' : 'A, B, C, O, P'} | ${antes} | ${x.presenca} | ${x.situacoes.join(', ') || '—'} |`;
  };
  return `# Análise: entidades narrativas no motor procedural (programa EN)

Gerado por \`tools/procedural/relatorios-en.mjs\`. Pedido de 2026-12-30: ver se o motor tem entrada de personagens, lugares, objetos, criaturas, grupos, entidades e organizações, e se faltam funções de outras coisas.

## Ponto de partida (v5.100.0)

- Ficha do motor procedural: ${p.fichaProcedural.join(', ')}.
- Funções: ${p.funcoes} em ${p.familias} famílias; papéis nas funções: ${p.papeisNasFuncoes.join(', ')} (só pessoas). Funções que falam de coisas (${p.funcoesQueFalamDeCoisas.map((f) => f.id).join(', ')}) não tinham variável para a coisa: só o foco.
- Variáveis: ${p.variaveis.join(', ')}. Efeitos do estado: ${p.efeitosDoEstado.join(', ')}. Estado das coisas: ${p.estadoDeCoisas}.
- Cânone: ${p.canone.franquias} franquias com ${p.canone.organizacoes} organizações, ${p.canone.especies} espécies, ${p.canone.itens} itens e ${p.canone.glossario} termos de glossário. No universo: ${p.universo}.
- Verificador: ${p.verificador}.

## Tipos de entidade e o que existia de cada um

| tipo | variável | antes | presença | situações |
|---|---|---|---|---|
${tipos.map(([t, x]) => linha(t, x)).join('\n')}

## Lacunas e tarefas

| lacuna | tarefa |
|---|---|
| tipos de coisa sem lugar na ficha | EN-A02, EN-B01, EN-B02 |
| coisas sem estado (dono, situação, membros) | EN-B03 |
| coisas aparecendo longe de onde estão | EN-B04, EN-E03 |
| organizações, espécies, poderes e termos do cânone fora da história | EN-C01, EN-C02 |
| letras de variável só para pessoas | EN-C03 |
| nenhuma função com objeto, veículo, criatura, grupo, entidade, técnica, evento, título ou recurso como papel | EN-D01 a EN-D08 |
| famílias novas sem relação com as outras | EN-E01 |
| planejador sem entidades | EN-E02 |

## Termos do glossário classificados (EN-C01)

${cl.total} termos: ${Object.entries(cl.porTipo).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ')}. Acerto contra ${cl.rotulados} termos rotulados à mão: ${cl.taxa}%.
`;
}
export function textoFuncoes(c, cl) {
  const fam = Object.entries(FAMILIAS_ENTIDADES);
  return `# Funções de entidade (famílias 16 a 22)

Gerado por \`tools/procedural/relatorios-en.mjs\`. Funções novas: ${c.length}. Menor contagem no meio da sequência: ${Math.min(...c.map((x) => x.meio)).toLocaleString('pt-BR')}. Funções abaixo de 1.000: ${c.filter((x) => x.meio < 1000).length}.

| família | função | papéis | núcleos | blocos no meio da sequência | blocos com tudo liberado |
|---|---|---|---|---|---|
${fam.flatMap(([n, nome]) => c.filter((x) => x.familia === Number(n)).map((x) => `| ${n} ${nome} | ${x.funcao} | ${CATALOGO_ENTIDADES.find((f) => f.id === x.funcao).papeis || '—'} | ${x.nucleos} | ${x.meio.toLocaleString('pt-BR')} | ${x.livre.toLocaleString('pt-BR')} |`)).join('\n')}

## Fios novos

${Object.entries(FIOS_ENTIDADES).map(([k, v]) => `- ${k}: pago por ${v.pagam.join(', ')}${v.obrigatorio ? ' (obrigatório)' : ''}`).join('\n')}

## Erros do classificador nos termos rotulados

${cl.erros.map((e) => `- ${e}`).join('\n')}
`;
}
export function textoComparacao(q) {
  const ks = Object.keys(q.com.medidas);
  return `# Com e sem entidades: réguas de qualidade

Gerado por \`tools/procedural/relatorios-en.mjs\`. Mesmas ${q.sementes} sementes e mesmo elenco; "com" usa as 19 entidades de medida.

| medida | sem entidades | com entidades |
|---|---|---|
| nota geral | ${q.sem.nota} | ${q.com.nota} |
${ks.map((k) => `| ${q.com.medidas[k].nome} | ${q.sem.medidas[k].nota} | ${q.com.medidas[k].nota} |`).join('\n')}

Sem entidades, o texto do motor procedural é o mesmo da v5.100.0: as funções de entidade não entram e nenhum sorteio muda.
`;
}
export function textoManual() {
  return `# Manual: entidades na história procedural

Gerado por \`tools/procedural/relatorios-en.mjs\`.

## Como declarar

No site (seção Motor procedural) ou num arquivo para a linha de comando (\`--entidades arquivo.txt\`), uma por linha:

\`\`\`
${ENTIDADES_DE_MEDIDA}
\`\`\`

\`tipo: nome @ lugar (dono) [líder: nome] [situação]\`. O lugar precisa estar na ficha; dono e líder, entre os personagens. Pela API: \`escreverProcedural(ficha, { entidades: [{ tipo, nome, lugar, dono, lider, situacao }] })\`.

## Tipos

| tipo | variável | presença | situações |
|---|---|---|---|
${Object.entries(TIPOS_ENTIDADE).filter(([t]) => t !== 'personagem' && t !== 'lugar').map(([, x]) => `| ${x.nome} | {${x.letra}} | ${x.presenca} | ${x.situacoes.join(', ') || '—'} |`).join('\n')}

Presença: um objeto com dono só está onde o dono está; uma criatura domada segue o foco; organização, espécie, título e recurso estão em toda parte; um grupo está onde o líder está (ou em toda parte, sem líder nem lugar); entidade e evento ficam no lugar deles (ou em toda parte, sem lugar).

## Como entram na história

1. Logo depois das apresentações, cada entidade que está na cena entra pela função de apresentação do seu tipo; ao chegar num lugar novo, as que estão ali entram também.
2. A cada sequência, um interlúdio de entidade escolhem entre as 60 funções novas as que cabem no estado (dono, situação, membros, pacto, recompensa).
3. Os efeitos mudam o estado: objeto perdido fica no lugar onde caiu; roubado passa para o oponente; criatura domada segue o foco; entidade selada não age; técnica anulada só volta ao evoluir.
4. Todo bloco é conferido: entidade citada tem de estar vinculada ou presente. A auditoria (auditarEntidades) relê o rastro e confere presença, apresentação, situação e dono.

## No universo do cânone

prepararUniverso traz o poder do protagonista, as técnicas do elenco, os grupos e organizações das afiliações válidas na época, as espécies do elenco e os termos do glossário classificados (objetos, veículos, criaturas, entidades e eventos sem lugar conhecido ficam distantes: só entram em funções de informação). Avisa quando o poder escolhido já é de alguém do elenco.
`;
}
export function textoFinal(m, mu, c, cl, q) {
  let G = null; try { G = JSON.parse(readFileSync(D('GRAFO_TAREFAS.json'), 'utf8')); } catch { /* sem grafo */ }
  const ts = G ? G.tarefas.filter((t) => t.programa === 'EN') : []; const feitas = ts.filter((t) => ['concluida', 'validada'].includes(t.estado)).length;
  const vistas = Object.values(m.vezes).filter((v) => v > 0).length;
  return `# Relatório final do programa EN (entidades narrativas)

Gerado por \`tools/procedural/relatorios-en.mjs\`. Fonte do grafo: docs/desenvolvimento/fontes/Grafo-Entidades-Narrativas.json.

- Tarefas: ${feitas} de ${FONTE_EN.tarefas.length} concluídas.
- Tipos de entidade: ${Object.keys(TIPOS_ENTIDADE).length}. Funções: 226 do documento e ${c.length} novas (${Object.keys(FAMILIAS_ENTIDADES).length} famílias), cada nova com pelo menos ${Math.min(...c.map((x) => x.meio)).toLocaleString('pt-BR')} blocos no caso mais restrito.
- Teste em massa com entidades: ${m.historias} histórias, ${m.erros} com erro, ${m.violacoes} com violação, ${m.fora} blocos fora da faixa, ${m.cruas} com variável crua; ${vistas} de ${c.length} funções novas apareceram; ${m.blocosDeEntidade} de ${m.blocos} blocos são de entidade.
- No universo (One Piece): ${mu.historias} histórias, ${mu.erros} com erro e ${mu.violacoes} com violação; tipos trazidos do cânone: ${mu.tipos.join(', ')}.
- Classificador do glossário: ${cl.taxa}% de acerto em ${cl.rotulados} termos rotulados.
- Réguas de qualidade: ${q.com.nota} com entidades e ${q.sem.nota} sem.
- Limites: os núcleos das funções novas são três a cinco por função; o classificador erra termos sem palavra-chave na definição; entidades do cânone sem lugar conhecido só aparecem em funções de informação.
`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const q0 = process.argv[2]; const tudo = !q0;
  const cl = medirClassificador();
  if (tudo || q0 === 'analise') writeFileSync(D('ANALISE_ENTIDADES.md'), textoAnalise(cl));
  const c = tudo || ['funcoes', 'final'].includes(q0) ? contagemEntidades() : null;
  if (tudo || q0 === 'funcoes') writeFileSync(D('FUNCOES_DE_ENTIDADE.md'), textoFuncoes(c, cl));
  const q = tudo || ['comparacao', 'final'].includes(q0) ? medirQualidadeEN() : null;
  if (tudo || q0 === 'comparacao') writeFileSync(D('COMPARACAO_ENTIDADES.md'), textoComparacao(q));
  if (tudo || q0 === 'manual') writeFileSync(D('MANUAL_ENTIDADES.md'), textoManual());
  if (tudo || q0 === 'final') { const m = medirEntidades({ sementes: 300 }); const mu = medirEntidadesNoUniverso(); writeFileSync(D('RELATORIO_FINAL_EN.md'), textoFinal(m, mu, c, cl, q)); console.log(m.historias, m.erros, m.violacoes, mu.violacoes); }
  if (q) console.log(`qualidade: com ${q.com.nota}, sem ${q.sem.nota}`); console.log(`classificador: ${cl.taxa}%`);
}
