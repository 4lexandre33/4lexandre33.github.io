/**
 * O narrador como diretor dramático (seção 150, P18-G-01).
 *
 * O narrador não é personagem: não tem necessidades, emoções nem teoria da mente sobre si. Tem objetivos sobre a
 * experiência do leitor, em ordem de prioridade — clareza, tensão, curiosidade, empatia, surpresa justa, pagamento de
 * promessas, tema, ritmo e voz — e restrições que nunca quebra: coerência do mundo e coerência dos personagens.
 *
 * Cada decisão do diretor (como tratar a próxima cena, o que contar ou calar, onde cortar) passa pelo deliberador único
 * (deliberador.js, tipo 'narrador'):
 *  - os objetivos viram critérios declarativos lidos da opção (cada opção diz quanto serve a cada objetivo, 0..1);
 *  - o peso de cada um é a prioridade (a ordem acima) vezes a urgência dada pelo estado do leitor: o leitor confuso pede
 *    clareza, a tensão parada há muito pede tensão, a promessa velha pede pagamento, a repetição pede ritmo;
 *  - a restrição de coerência é dever absoluto: a opção que a fere nunca vence por pontos (vai para o fim), e se todas
 *    ferem, o diretor não escolhe nenhuma (devolve a recusa) — coerência não se troca por efeito;
 *  - o conflito entre objetivos (surpresa × clareza, tensão × ritmo) se resolve pela soma pesada, com o objetivo que
 *    decidiu e o que foi sacrificado registrados.
 * Estado só na instância (o registro das decisões).
 */
import { estenderCriterios } from './criterios.js';
import { deliberar } from './deliberador.js';

const r3 = (x) => +x.toFixed(3);

/** Os objetivos do diretor, na ordem de prioridade, com o campo da opção que cada um lê. */
export const OBJETIVOS_DIRETOR = Object.freeze([
  { id: 'clareza', nome: 'clareza', entrada: 'clareza', definicao: 'o leitor entende o que aconteceu e quem fez' },
  { id: 'tensao', nome: 'tensão', entrada: 'tensao', definicao: 'o leitor sente o que está em jogo' },
  { id: 'curiosidade', nome: 'curiosidade', entrada: 'curiosidade', definicao: 'o leitor quer saber o que vem' },
  { id: 'empatia', nome: 'empatia', entrada: 'empatia', definicao: 'o leitor se importa com quem age' },
  { id: 'surpresaJusta', nome: 'surpresa justa', entrada: 'surpresa', definicao: 'surpreende com o que foi preparado' },
  { id: 'pagamento', nome: 'pagamento de promessas', entrada: 'pagamento', definicao: 'cumpre o que a história prometeu' },
  { id: 'tema', nome: 'tema', entrada: 'tema', definicao: 'a cena toca a pergunta da história' },
  { id: 'ritmo', nome: 'ritmo', entrada: 'ritmo', definicao: 'alterna e não repete o que acabou de fazer' },
  { id: 'voz', nome: 'voz', entrada: 'voz', definicao: 'soa como este narrador' },
]);
/** Restrições que o diretor nunca quebra. */
export const RESTRICOES_DIRETOR = Object.freeze(['coerencia_mundo', 'coerencia_personagens']);

/** Peso pela prioridade: o primeiro vale 1,4 e cada seguinte um pouco menos, até 0,6. */
export const pesoDaPrioridade = (i, n = OBJETIVOS_DIRETOR.length) => r3(1.4 - (0.8 * i) / Math.max(1, n - 1));

/**
 * Urgência de cada objetivo pelo estado do leitor (todos opcionais):
 *   confusao (0..1), tensaoParadaHa (cenas), promessasVelhas (quantas), repeticao (0..1), empatiaBaixa (0..1),
 *   surpresasSemPreparo (quantas: pedem cautela com surpresa).
 */
export function urgencias(leitor = {}) {
  const u = Object.fromEntries(OBJETIVOS_DIRETOR.map((o) => [o.id, 1]));
  const porque = [];
  const sobe = (id, f, motivo) => { if (f > 1.001) { u[id] = r3(u[id] * f); porque.push(`${OBJETIVOS_DIRETOR.find((o) => o.id === id).nome} ×${r3(f)}: ${motivo}`); } };
  if (leitor.confusao) sobe('clareza', 1 + 1.5 * Math.min(1, leitor.confusao), 'o leitor pode estar perdido');
  if (leitor.tensaoParadaHa) sobe('tensao', 1 + 0.25 * Math.min(4, leitor.tensaoParadaHa), `a tensão está parada há ${leitor.tensaoParadaHa} cenas`);
  if (leitor.promessasVelhas) sobe('pagamento', 1 + 0.3 * Math.min(4, leitor.promessasVelhas), `${leitor.promessasVelhas} promessas esperando`);
  if (leitor.repeticao) sobe('ritmo', 1 + 1.5 * Math.min(1, leitor.repeticao), 'a história está se repetindo');
  if (leitor.empatiaBaixa) sobe('empatia', 1 + Math.min(1, leitor.empatiaBaixa), 'o leitor está longe do protagonista');
  if (leitor.surpresasSemPreparo) { u.surpresaJusta = r3(u.surpresaJusta / (1 + 0.5 * leitor.surpresasSemPreparo)); porque.push(`surpresa justa ÷${r3(1 + 0.5 * leitor.surpresasSemPreparo)}: já houve surpresa sem preparo`); }
  return { urgencias: u, porque };
}

/** Os critérios do diretor para um estado do leitor (prioridade × urgência). */
export function criteriosDoDiretor(leitor = {}, { prioridades = OBJETIVOS_DIRETOR.map((o) => o.id) } = {}) {
  const { urgencias: u } = urgencias(leitor); const ordem = prioridades.filter((id) => OBJETIVOS_DIRETOR.some((o) => o.id === id));
  const extra = {};
  for (const o of OBJETIVOS_DIRETOR) { const i = ordem.indexOf(o.id); extra[o.id] = { nome: o.nome, definicao: o.definicao, entrada: o.entrada, peso: r3((i < 0 ? 0.3 : pesoDaPrioridade(i, ordem.length)) * u[o.id]), alto: `serve à ${o.nome}`, baixo: `pouco faz pela ${o.nome}` }; }
  return estenderCriterios(extra, {});
}

/**
 * Cria o diretor de uma obra. `prioridades` (ordem dos objetivos) pode vir do gênero; `restricoes` são as que ele nunca
 * quebra (padrão: coerência do mundo e dos personagens). `coerencia(opcao)` (opcional) devolve as restrições que a opção
 * fere — quem chama sabe conferir o mundo (morto não age, ninguém está em dois lugares, traço sem motivo).
 */
export function criarDiretor({ prioridades, restricoes = RESTRICOES_DIRETOR, coerencia = null, nome = 'o narrador' } = {}) {
  const registro = []; const cont = { decisoes: 0, recusadasPorCoerencia: 0, semOpcaoCoerente: 0, conflitos: 0, porObjetivo: {} };
  function decidir(opcoes, { leitor = {}, cap = null, sobre = 'a próxima cena' } = {}) {
    const crit = criteriosDoDiretor(leitor, { prioridades }); const { porque: urg } = urgencias(leitor);
    const ops = opcoes.map((o) => ({ ...o, viola: [...new Set([...(o.viola || []), ...(coerencia ? coerencia(o) || [] : [])])].filter((v) => restricoes.includes(v)) }));
    const d = deliberar({ nome, deveres: [...restricoes] }, ops, { tipo: 'narrador', criterios: crit, empate: 0.02 });
    cont.decisoes++; cont.recusadasPorCoerencia += d.recusadasPorDever.length;
    if (d.todasViolam) { cont.semOpcaoCoerente++; const r = { cap, sobre, escolha: null, recusa: 'todas as opções ferem a coerência', recusadas: d.recusadasPorDever, urgencias: urg }; registro.push(r); return r; }
    // o objetivo que decidiu: o critério com maior diferença pesada a favor da escolhida contra a segunda
    const x = d.avaliacoes[d.indice]; const y = d.ranking[1] ? d.avaliacoes[d.ranking[1].indice] : null; let decidiu = null, sacrificado = null;
    if (y) {
      const dif = Object.keys(x.criterios).map((k) => [k, (x.criterios[k].nota - y.criterios[k].nota) * x.criterios[k].peso]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      decidiu = dif[0][1] > 0 ? dif[0][0] : null; sacrificado = dif.at(-1)[1] < 0 ? dif.at(-1)[0] : null; if (decidiu && sacrificado) cont.conflitos++;
    } else decidiu = Object.entries(x.criterios).sort((a, b) => b[1].nota * b[1].peso - a[1].nota * a[1].peso)[0][0];
    if (decidiu) cont.porObjetivo[decidiu] = (cont.porObjetivo[decidiu] || 0) + 1;
    const nomeObj = (k) => OBJETIVOS_DIRETOR.find((o) => o.id === k)?.nome ?? k;
    const r = { cap, sobre, escolha: d.escolha, objetivo: decidiu ? nomeObj(decidiu) : null, sacrificado: sacrificado ? nomeObj(sacrificado) : null, deixou: d.sacrificio?.descricao ?? null, dilema: !!d.dilema, recusadas: d.recusadasPorDever, urgencias: urg, pontos: d.ranking.map((o) => [o.descricao, o.pontos]),
      motivo: `${d.escolha}${decidiu ? `, pela ${nomeObj(decidiu)}` : ''}${sacrificado ? `, sacrificando a ${nomeObj(sacrificado)}` : ''}${d.recusadasPorDever.length ? `; recusou ${d.recusadasPorDever.map((o) => o.descricao + ' (fere ' + o.viola.join(', ') + ')').join('; ')}` : ''}` };
    registro.push(r); if (registro.length > 40) registro.shift(); return r;
  }
  return { decidir, get registro() { return registro.map((r) => ({ ...r })); }, get contagem() { return JSON.parse(JSON.stringify(cont)); }, restricoes: [...restricoes], prioridades: prioridades || OBJETIVOS_DIRETOR.map((o) => o.id) };
}

// ───────── P18-G-02 (seção 150): as 8 funções do narrador escolhidas por deliberação ─────────

/** A que objetivo do diretor cada função do narrador serve (0..1 por objetivo; o que falta conta 0,3). */
export const FUNCAO_SERVE = Object.freeze({
  representar: { tensao: 0.85, clareza: 0.6, ritmo: 0.55, curiosidade: 0.5 },
  enunciar: { empatia: 0.65, voz: 0.7, clareza: 0.45, tensao: 0.5 },
  descrever: { clareza: 0.55, voz: 0.65, tema: 0.35, ritmo: 0.4 },
  interiorizar: { empatia: 0.9, tema: 0.55, curiosidade: 0.35 },
  expor: { clareza: 0.9, pagamento: 0.5 },
  estruturar: { ritmo: 0.85, clareza: 0.5 },
  focalizar: { curiosidade: 0.75, empatia: 0.5, surpresa: 0.45 },
  avaliar: { tema: 0.85, voz: 0.55, pagamento: 0.4 },
});
const CAMPOS = ['clareza', 'tensao', 'curiosidade', 'empatia', 'surpresa', 'pagamento', 'tema', 'ritmo', 'voz'];
/** A opção de deliberação de uma função (os campos que os critérios do diretor leem). */
export const opcaoDaFuncao = (fn, fator = 1) => ({ descricao: fn, ...Object.fromEntries(CAMPOS.map((k) => [k, +((FUNCAO_SERVE[fn]?.[k] ?? 0.3) * fator).toFixed(3)])) });

/**
 * O estado do leitor estimado pelo capítulo que acabou (todos 0..1 ou contagens):
 *   contagem: { função: frases }, novosNomes (quantos personagens apareceram pela primeira vez), capsSemConflito.
 */
export function leitorDoCapitulo({ contagem = {}, novosNomes = 0, capsSemConflito = 0 } = {}) {
  const tot = Object.values(contagem).reduce((a, b) => a + b, 0) || 1; const share = (f) => (contagem[f] || 0) / tot;
  const topo = Math.max(...Object.values(contagem).map((v) => v / tot), 0);
  return { confusao: +Math.min(1, novosNomes / 4).toFixed(3), tensaoParadaHa: capsSemConflito, repeticao: +Math.max(0, (topo - 0.5) * 2).toFixed(3), empatiaBaixa: +Math.max(0, 1 - share('interiorizar') / 0.05).toFixed(3) };
}

/**
 * O diretor no fim de cada capítulo: explica a distribuição das funções (cada função → o objetivo a que mais serviu,
 * com os pesos daquele momento) e decide o que o próximo capítulo pede (a ordem das 8 funções, deliberada), com motivo.
 */
export function deliberarFuncoes(diretor, { cap = null, contagem = {}, leitor = {} } = {}) {
  const crit = criteriosDoDiretor(leitor, { prioridades: diretor.prioridades }); const tot = Object.values(contagem).reduce((a, b) => a + b, 0) || 1;
  const explica = {};
  for (const [fn, n] of Object.entries(contagem)) { if (!FUNCAO_SERVE[fn]) continue; const o = opcaoDaFuncao(fn); const melhor = Object.entries(crit).map(([id, c]) => [id, c.nome, o[c.entrada] * c.peso]).sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0]))[0]; explica[fn] = { frases: n, parte: +(100 * n / tot).toFixed(1), serve: melhor[1] }; }
  const d = diretor.decidir(Object.keys(FUNCAO_SERVE).map((fn) => opcaoDaFuncao(fn, 1 - 0.5 * ((contagem[fn] || 0) / tot))), { leitor, cap, sobre: 'as funções do próximo capítulo' });
  return { cap, explica, pede: d.pontos.map(([fn]) => fn), primeiro: d.escolha, objetivo: d.objetivo, motivo: d.motivo, urgencias: d.urgencias, leitor };
}
