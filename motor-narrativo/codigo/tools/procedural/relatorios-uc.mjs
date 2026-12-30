#!/usr/bin/env node
/**
 * Programa UC: documentos gerados pelos dados (não edite os .md à mão).
 *   ANALISE_COERENCIA_UNIVERSO.md (UC-A01) · COERENCIA_UNIVERSO.md (UC-F01, UC-F02) · COMPARACAO_UNIVERSO.md (UC-F03)
 *   MANUAL_UNIVERSO.md e RELATORIO_FINAL_UC.md (UC-F04)
 *   node tools/procedural/relatorios-uc.mjs [analise|coerencia|comparacao|manual|final]   (sem argumento: todos)
 */
import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { escreverProcedural, prepararUniverso, auditarCoerencia, avaliarQualidade, NUCLEOS_UNIVERSO, VALORES_UNIVERSO, UNIVERSOS_PROCEDURAIS } from '../../engine/src/index.js';
import { listaDe } from '../../engine/src/canone-base.js';
import { FONTE_UC } from '../desenvolvimento/definicao-uc.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const D = (n) => RAIZ + 'docs/desenvolvimento/' + n;
const r1 = (x) => Math.round(x * 10) / 10;
const media = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
export const carregarFranquia = (id) => { const d = `${RAIZ}canone/franquias/${id}/`; const F = {}; for (const f of readdirSync(d)) if (f.endsWith('.json')) F[f.slice(0, -5)] = JSON.parse(readFileSync(d + f, 'utf8')); return F; };
export const PARTIDA = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/uc-ponto-de-partida.json', 'utf8'));
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const DESTINOS = ['sucesso', 'fracasso', 'acordo', 'sacrificio'];

/** Lacunas de dados da franquia agora (as mesmas medidas do ponto de partida). */
export function medirDados(F) {
  const L = listaDe(F, 'lugares'); const E = listaDe(F, 'eventos'); const P = listaDe(F, 'personagens');
  return { lugares: L.length, lugaresComMar: L.filter((l) => l.dentro).length, lugaresComRota: L.filter((l) => (l.liga || []).length).length, eventos: E.length, eventosComLugar: E.filter((e) => e.lugar).length, eventosComLugarDeIlha: E.filter((e) => e.lugar && !['mar', 'regiao'].includes(L.find((l) => l.id === e.lugar)?.tipo)).length, eventosQueMudamEstado: E.filter((e) => (e.muda || []).length).length, personagens: P.length, personagensComOrigem: P.filter((p) => p.origem).length };
}

/**
 * UC-F01 e UC-F02: histórias em massa com universo, auditadas. Para cada semente varia entrada, arco de destino, tom,
 * destino, número de cenas, gênero, poder e temperatura.
 */
export function medirCoerencia(id, { sementes = 300, F = carregarFranquia(id) } = {}) {
  const ents = listaDe(F, 'entradas').map((e) => e.id); const arcos = listaDe(F, 'arcos').map((a) => a.id);
  const out = { franquia: id, historias: 0, erros: 0, violacoes: 0, chegaram: 0, blocos: 0, recusas: 0, marcosMudados: 0, motivos: {}, exemplos: [], porEntrada: {} };
  for (let s = 1; s <= sementes; s++) {
    const ent = ents.length ? ents[s % ents.length] : undefined; const alvo = arcos.length && s % 3 === 0 ? arcos[s % arcos.length] : undefined; const cenas = 3 + (s % 6);
    let U; try { U = prepararUniverso(F, { entrada: ent, alvo, protagonista: { nome: s % 2 ? 'Kaito' : 'Aiko', genero: s % 2 ? 'm' : 'f' }, poder: s % 4 ? 'o poder daquele mundo' : undefined, origem: 'o Brasil de 2026', cenas }); } catch (e) { out.erros++; out.exemplos.push(`semente ${s}: ${e.message}`); continue; }
    const r = escreverProcedural({ semente: String(s), cenas, tom: TONS[s % 6], destino: DESTINOS[s % 4] }, { universo: U, temperatura: s % 5 === 0 ? 0 : 1 });
    out.historias++; out.blocos += r.blocos.length; if (r.erros.length) { out.erros++; out.exemplos.push(`semente ${s}: ${r.erros[0]}`); }
    if (r.universo.chegouAoDestino) out.chegaram++;
    out.marcosMudados += r.universo.invalidados.length > 0 ? 1 : 0;
    for (const x of r.universo.recusas) for (const m of x.motivos) { out.recusas++; const k = m.replace(/:.*/, ''); out.motivos[k] = (out.motivos[k] || 0) + 1; }
    const a = auditarCoerencia(U, r); if (a.violacoes.length) { out.violacoes++; out.exemplos.push(`semente ${s}: ${a.violacoes[0]}`); }
    const pe = (out.porEntrada[ent || '-'] ||= { historias: 0, rota: U.itinerario.map((i) => U.lugares[i].nome).join(' → ') }); pe.historias++;
  }
  return out;
}

/** UC-F03: réguas de qualidade com e sem universo, nas mesmas sementes. */
export function medirQualidade({ sementes = 8 } = {}) {
  const F = carregarFranquia('one-piece'); const com = []; const sem = [];
  for (let s = 1; s <= sementes; s++) {
    const U = prepararUniverso(F, { entrada: 'irmao-de-dadan', protagonista: { nome: 'Kaito' }, origem: 'o Brasil de 2026', cenas: 5 });
    const fichaSem = { personagens: U.elenco.map((p) => ({ nome: p.nome, genero: p.genero, papel: p.papel })), lugares: U.itinerario.map((i) => U.lugares[i].nome), objeto: 'mapa', semente: String(s), cenas: 5, tom: 'aventura', destino: DESTINOS[s % 4] };
    com.push(avaliarQualidade(escreverProcedural(fichaSem, { universo: U }).texto)); sem.push(avaliarQualidade(escreverProcedural(fichaSem, { fanfic: { origem: 'o Brasil de 2026', universo: 'o mundo de One Piece' } }).texto));
  }
  const resumo = (l) => ({ nota: r1(media(l.map((x) => x.nota))), medidas: Object.fromEntries(l[0].itens.map((it) => [it.medida, { nome: it.nome, nota: Math.round(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).nota))) }])) });
  return { sementes, com: resumo(com), sem: resumo(sem) };
}

export function textoAnalise(agora) {
  const p = PARTIDA; const l = (a, b) => `${a} → ${b}`;
  return `# Análise: coerência do universo no motor procedural (programa UC)

Gerado por \`tools/procedural/relatorios-uc.mjs\`. Pedido de 2026-12-30: fanfic (reencarnação em One Piece) feita só com os recursos da aplicação, com o máximo de coerência — por exemplo, nada de ilha do North Blue enquanto o personagem está no East Blue.

## Ponto de partida (v5.99.0)

- ${p.procedural}.
- Cânone de One Piece: ${p.lugares} lugares, só ${p.lugaresComMar} com mar (dentro) e ${p.lugaresComRota} com rota; ${p.eventos} eventos, ${p.eventosComLugar} com lugar (${p.eventosComLugarDeIlha} numa ilha); ${p.eventosQueMudamEstado} mudam o estado; ${p.personagens} personagens, ${p.personagensComOrigem} com lugar de origem.

## Recursos da aplicação usados

| recurso | onde | papel na coerência |
|---|---|---|
| base canônica (147 franquias) | canone/franquias/<id> | elenco, lugares, eras, eventos, regras, organizações e entradas |
| estado no ponto de corte | canone-base.js (estadoNoPonto, eventosDaContinuidade) | quem existe e está vivo na época da entrada |
| modos de entrada | entradas do cânone (reencarnação, transmigração, inserção, regressão) | onde e quando a história começa; transmigração usa o corpo do personagem |
| causas entre eventos | eventos.causas | o que cai quando o protagonista muda um marco (divergência) |
| sistemas e regras do mundo | sistemas, regras (programa CB) | restrições como condição do bloco |
| validador do cânone | validarFranquia | recusa rota para lugar inexistente |
| motor procedural | procedural/planejador.js | arco, sequências, fios, memória, deliberador |
| linguagem de variáveis | blocos/variaveis.js | concordância e contrações nos valores do universo |

## Lacunas e tarefas

| lacuna | tarefa | agora |
|---|---|---|
| lugares sem mar | UC-B01 | ${l(p.lugaresComMar + ' de ' + p.lugares, agora.lugaresComMar + ' de ' + agora.lugares)} |
| sem rotas | UC-B02 | ${l(p.lugaresComRota, agora.lugaresComRota)} lugares com ligação de navegação |
| personagens sem lugar no começo da obra | UC-B03 | eventos com lugar numa ilha: ${l(p.eventosComLugarDeIlha, agora.eventosComLugarDeIlha)} |
| história sem elenco, época e lugar do cânone | UC-C01, UC-C03, UC-D01 | elenco e rota pela entrada |
| transição podia saltar de mar ou voltar ao começo | UC-C02, UC-D02 | itinerário pela rota; no fim da rota não há transição |
| personagem agindo longe de onde está | UC-D03 | presença na vinculação |
| futuro do cânone sem consequência da mudança | UC-C04, UC-C05 | invalidação pelas causas; notícias só do passado |
| regras do mundo ignoradas | UC-C06 | restrições conferidas em cada bloco |
| "em o", "de o" antes de valores | UC-D06 | contração dentro do movimento |
| nenhuma conferência final | UC-D05, UC-F01 | verificador por bloco e auditoria independente |
`;
}
export function textoCoerencia(ms) {
  const linha = (m) => `| ${m.franquia} | ${m.historias} | ${m.erros} | ${m.violacoes} | ${m.chegaram} | ${r1(m.blocos / Math.max(1, m.historias))} | ${m.recusas} | ${m.marcosMudados} |`;
  return `# Coerência do universo: teste em massa

Gerado por \`tools/procedural/relatorios-uc.mjs\`. Cada história varia entrada, arco de destino, tom, destino, cenas, gênero, poder e temperatura. A auditoria (auditarCoerencia) relê o rastro sem confiar no planejador: lugar fora do itinerário, salto na rota, trecho sem ligação, personagem agindo fora do lugar, lugar ou personagem citado fora de alcance, regra quebrada, marco invalidado citado e clímax fora do lugar do antagonista.

| franquia | histórias | com erro | com violação | chegaram ao destino | blocos por história | blocos recusados pelo verificador | histórias com marco mudado |
|---|---|---|---|---|---|---|---|
${ms.map(linha).join('\n')}

## Motivos das recusas do verificador (antes de o bloco entrar)

${ms.map((m) => `- ${m.franquia}: ${Object.entries(m.motivos).map(([k, v]) => `${k} (${v})`).join(', ') || 'nenhuma'}`).join('\n')}

## Rotas por entrada

${ms.map((m) => Object.entries(m.porEntrada).map(([e, x]) => `- ${m.franquia} · ${e}: ${x.rota}`).join('\n')).join('\n')}
${ms.some((m) => m.exemplos.length) ? '\n## Problemas\n\n' + ms.flatMap((m) => m.exemplos.slice(0, 5).map((x) => `- ${m.franquia}: ${x}`)).join('\n') + '\n' : ''}`;
}
export function textoComparacao(q) {
  const ks = Object.keys(q.com.medidas);
  return `# Com e sem universo: réguas de qualidade

Gerado por \`tools/procedural/relatorios-uc.mjs\`. Mesmas ${q.sementes} sementes, mesmo elenco e mesmos lugares (os do cânone); "sem universo" é o motor procedural lendo só a ficha, com viajante.

| medida | sem universo | com universo |
|---|---|---|
| nota geral | ${q.sem.nota} | ${q.com.nota} |
${ks.map((k) => `| ${q.com.medidas[k].nome} | ${q.sem.medidas[k].nota} | ${q.com.medidas[k].nota} |`).join('\n')}

As réguas medem o texto (repetição, variedade, ritmo), não a coerência com o cânone. A coerência é medida à parte, em COERENCIA_UNIVERSO.md.

Sem universo e sem viajante, o texto do motor procedural é o mesmo da v5.99.0 (hashes em \`docs/desenvolvimento/fontes/uc-ab-antes.json\`). Com viajante, muda nas contrações ("lembrava do Japão" em vez de "lembrava de o Japão") e, como o número de palavras do bloco muda, às vezes na escolha das camadas.
`;
}
export function textoManual() {
  const fun = Object.entries(NUCLEOS_UNIVERSO);
  return `# Manual: escrever com o universo do cânone

Gerado por \`tools/procedural/relatorios-uc.mjs\`.

## No site

Seção "Motor procedural": escolha o universo do cânone (${Object.values(UNIVERSOS_PROCEDURAIS).map((F) => F.franquia.nome).join(', ')}), a entrada, o arco de destino, o nome, o gênero e o poder. O resultado mostra a rota, o antagonista, os marcos mudados e a auditoria de coerência.

## Linha de comando

\`\`\`
node tools/procedural/escrever.mjs --franquia one-piece --entrada irmao-de-dadan --alvo saga-alabasta --nome Kaito --poder 'a Mera Mera no Mi' --origem 'o Brasil de 2026' --auditar --rastro
\`\`\`

Qualquer franquia de \`canone/franquias\` serve. Sem rotas na base, a ordem dos acontecimentos do cânone faz o papel de caminho.

## API

\`\`\`js
const U = prepararUniverso(F, { entrada, alvo, protagonista: { nome, genero }, poder, origem, cenas });
const r = escreverProcedural({ semente, cenas, tom, destino }, { universo: U });
auditarCoerencia(U, r).violacoes; /* [] quando tudo é coerente */
\`\`\`

## Como a coerência é garantida

1. **Começo**: a entrada aponta o ponto de corte; o estado no ponto diz quem existe e está vivo e a era.
2. **Rota**: o itinerário vai do lugar inicial ao lugar do antagonista do arco pelas ligações de navegação (liga), mantendo as passagens obrigatórias. Uma transição avança um passo; no fim da rota não há transição.
3. **Presença**: cada personagem está no lugar do acontecimento do cânone mais próximo do corte. Só age quem está no lugar atual (ou na região que o contém), quem viaja com o protagonista ou quem virou aliado. Ao chegar a um lugar, quem está ali é apresentado.
4. **Distância**: o antagonista que está longe entra por boato ou notícia; o clímax só acontece no lugar dele.
5. **Marcos**: a lembrança da obra fala do próximo marco válido; o ponto de divergência invalida o marco e tudo o que depende dele pelas causas.
6. **Regras**: com poder na ficha e uma regra que proíbe nadar, nenhum bloco mostra o protagonista nadando ou mergulhando.
7. **Verificador**: cada bloco é conferido antes de entrar (lugar, personagem, regra, marco); o recusado é trocado, e o motivo fica no rastro. O que entra por valor (objetivo, ameaça, notícia) é menção, não presença.

## Valores do universo

${VALORES_UNIVERSO.map((v) => `\`{${v}}\``).join(' · ')}

## Núcleos do universo (${fun.reduce((a, [, l]) => a + l.length, 0)} em ${fun.length} funções)

${fun.map(([f, l]) => `- ${f}: ${l.length}`).join('\n')}
`;
}
export function textoFinal(ms, q, agora) {
  let G = null; try { G = JSON.parse(readFileSync(D('GRAFO_TAREFAS.json'), 'utf8')); } catch { /* sem grafo */ }
  const ts = G ? G.tarefas.filter((t) => t.programa === 'UC') : []; const feitas = ts.filter((t) => ['concluida', 'validada'].includes(t.estado)).length;
  const tot = ms.reduce((a, m) => a + m.historias, 0); const viol = ms.reduce((a, m) => a + m.violacoes, 0); const err = ms.reduce((a, m) => a + m.erros, 0);
  return `# Relatório final do programa UC (universo coerente)

Gerado por \`tools/procedural/relatorios-uc.mjs\`. Fonte do grafo: docs/desenvolvimento/fontes/Grafo-Universo-Coerente.json.

- Tarefas: ${feitas} de ${FONTE_UC.tarefas.length} concluídas.
- Dados de One Piece: ${agora.lugares} lugares (${agora.lugaresComMar} com mar, ${agora.lugaresComRota} com rota); ${agora.eventosComLugarDeIlha} eventos numa ilha.
- Teste em massa: ${tot} histórias em ${ms.length} franquias, ${err} com erro e ${viol} com violação de coerência.
- Réguas de qualidade (One Piece): ${q.com.nota} com universo e ${q.sem.nota} sem.
- Limites: as camadas de apoio continuam genéricas; a presença usa o acontecimento do cânone mais próximo do corte, não uma agenda completa de cada personagem; sem rotas na base, o caminho é a ordem dos acontecimentos.
`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const q0 = process.argv[2]; const tudo = !q0;
  const agora = medirDados(carregarFranquia('one-piece'));
  if (tudo || q0 === 'analise') writeFileSync(D('ANALISE_COERENCIA_UNIVERSO.md'), textoAnalise(agora));
  let ms = null; let q = null;
  const precisaMs = tudo || ['coerencia', 'final'].includes(q0); const precisaQ = tudo || ['comparacao', 'final'].includes(q0);
  if (precisaMs) ms = [medirCoerencia('one-piece', { sementes: 300 }), ...['naruto', 'jujutsu-kaisen', 'bleach'].map((id) => medirCoerencia(id, { sementes: 60 }))];
  if (precisaQ) q = medirQualidade();
  if (tudo || q0 === 'coerencia') writeFileSync(D('COERENCIA_UNIVERSO.md'), textoCoerencia(ms));
  if (tudo || q0 === 'comparacao') writeFileSync(D('COMPARACAO_UNIVERSO.md'), textoComparacao(q));
  if (tudo || q0 === 'manual') writeFileSync(D('MANUAL_UNIVERSO.md'), textoManual());
  if (tudo || q0 === 'final') writeFileSync(D('RELATORIO_FINAL_UC.md'), textoFinal(ms, q, agora));
  if (ms) console.log(ms.map((m) => `${m.franquia}: ${m.historias} histórias, ${m.erros} erros, ${m.violacoes} violações`).join('\n'));
  if (q) console.log(`qualidade: com ${q.com.nota}, sem ${q.sem.nota}`);
}
