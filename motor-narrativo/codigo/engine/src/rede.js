/**
 * Parte 28 · a rede: a camada 1 (operações narrativas) dentro do gerador.
 *
 * O átomo comum é o acontecimento: cada frase pode carregar uma operação (N1–N11) e um papel,
 * além da função do narrador que já tinha. A pergunta da história é o fio que liga as operações:
 *
 *   Perturbação abre · Direcionamento persegue · Oposição tensiona · Revelação informa
 *   Seleção escolhe · Resolução fecha · Consequência abre a próxima
 *
 * Este módulo guarda as perguntas (abertas, fechadas, pendentes, abandonadas), sabe qual operação
 * cada tipo de frase realiza e traz os textos de seleção, consequência, vantagem na luta e reação
 * à revelação. Os textos são escritos para este motor.
 */

/** Operação (camada 1) e papel (camada 2) de uma frase do gerador, pelo que ela faz na cena. */
import { exporEstado, escalarRng } from './serializacao.js';
export function operacaoDe(meta = {}, texto = '') {
  if (meta.op) return meta.op;
  // o texto da frase corrige o tipo quando diz uma escolha ou uma alternativa de forma explícita
  if (['sequela', 'interior', 'nucleo'].includes(meta.tipo) && /\b(escolheu|preferiu|optou|decidiu|descartou)\b/i.test(texto)) return 'N6.escolha';
  if (meta.tipo === 'sequela' && /^Podia\b.*\bou\b/i.test(texto)) return 'N6.delimitacao';
  switch (meta.tipo) {
    case 'quebra': case 'transicao': case 'sumario': return null;
    case 'exposicao': return meta.fonte?.startsWith('ironia') ? 'N5.segredo' : 'N1.identidade';
    case 'descricao': return null; // cenário é satélite: a função do narrador (descrever) basta
    case 'orientacao': return meta.gatilho ? (meta.gatilho === 'ameaca' ? 'N2.ameaca' : meta.gatilho === 'informacao' ? 'N5.pista' : 'N2.gatilho') : meta.oposicao ? 'N4.confronto' : meta.objetivo ? 'N3.objetivo' : 'N1.condicao';
    case 'incidente': return 'N2.gatilho';
    case 'obstaculo': return meta.vencido === true ? 'N7.sucesso' : meta.vencido === false ? 'N7.fracasso' : meta.ativo ? 'N4.confronto' : 'N4.obstaculo';
    case 'nucleo': return { sim: 'N7.sucesso', simMas: 'N7.sucesso', nao: 'N7.fracasso', naoEPior: 'N7.fracasso' }[meta.resultado] || (meta.objetivo ? 'N6.decisao' : 'N7.sucesso');
    case 'sequela': return meta.dilema ? 'N4.dilema' : 'N8.alteracao';
    case 'selecao': return 'N6.escolha';
    case 'consequencia': return 'N8.' + (meta.papel || 'alteracao');
    case 'pendencia': return meta.papel === 'abandono' ? 'N11.dissolucao' : meta.papel === 'adiamento' ? 'N3.objetivo' : 'N7.sucesso'; // v4.74: adiar reafirma o objetivo
    case 'vantagem': return 'N4.confronto';
    case 'aposta': return 'N3.objetivo';
    case 'pressao': return 'N2.escalacao';
    case 'interferencia': return 'N4.sabotagem';
    case 'memoria': return 'N5.descoberta';
    case 'fala': return meta.fonte === 'mentira' ? 'N9.mentira' : null;
    case 'interior': return meta.fonte?.startsWith('mentira') ? 'N5.desmistificacao' : meta.reacao ? 'N8.alteracao' : meta.escolha ? 'N6.escolha' : null;
    case 'acao': return meta.central ? 'N2.intrusao' : null;
    default: return null;
  }
}

// G5 · as duas vias de cada tipo de cena: [a escolhida quando tudo vai bem, a outra]
const VIAS = {
  treino: [['insistir até o fim', 'parar e descansar'], ['tentar sozinho', 'pedir que o mestre mostrasse de novo'], ['forçar o Infinito', 'ir com calma']],
  luta: [['enfrentar de frente', 'recuar e esperar uma brecha'], ['gastar a energia de uma vez', 'poupar força para depois'], ['proteger quem estava atrás', 'ir atrás do inimigo']],
  investigacao: [['seguir a pista sozinho', 'voltar e contar a alguém'], ['entrar logo', 'esperar a noite cair'], ['confiar no que viu', 'procurar mais provas']],
  conversa: [['dizer a verdade', 'guardar para si'], ['perguntar de uma vez', 'deixar a conversa correr'], ['ouvir até o fim', 'cortar o assunto']],
  politica: [['engolir a ordem', 'desafiar o ancião na frente de todos'], ['responder com calma', 'responder à altura'], ['ceder agora', 'cobrar depois']],
  segredo: [['contar só uma parte', 'mentir mais uma vez'], ['mudar de assunto', 'enfrentar a pergunta']],
  ameaca: [['ignorar a provocação', 'responder no mesmo tom'], ['ficar', 'sair dali']],
  proposta: [['ouvir a oferta até o fim', 'recusar logo de cara'], ['aceitar com condições', 'recusar de vez']],
  cura: [['ficar quieto', 'levantar antes da hora'], ['aceitar a ajuda', 'fingir que não doía']],
  alianca: [['confiar', 'manter a guarda alta'], ['dividir o que sabia', 'esconder o principal']],
  viagem: [['pegar o caminho mais curto', 'dar a volta pelo mais seguro']],
  _: [['seguir em frente', 'esperar mais um dia'], ['agir agora', 'pensar melhor']],
};
const MOLDE_SEL = [
  (s, a, b) => `Entre ${a} e ${b}, ${s} escolheu ${a}.`,
  (s, a, b) => `${s} pesou as duas coisas e preferiu ${a} a ${b}.`,
  (s, a, b) => `Podia ${b}; ${s} decidiu ${a}, sabendo o que deixava para trás.`,
  (s, a, b) => `${s} descartou a ideia de ${b} e optou por ${a}.`,
  (s, a, b) => `Ficou entre ${a} e ${b} por um instante, até que ${s} escolheu.`,
  (s, a, b) => `A escolha era simples de dizer e difícil de fazer: ${a} ou ${b}. Ficou com a primeira.`,
  (s, a, b) => `Deixou de lado a ideia de ${b}; ia ${a}.`,
];

// G6 · consequências pelo desfecho: [papel da camada 2, moldes]
const CONSEQ = {
  sim: ['recompensa', [
    (s, o, g) => `Com isso, ${s} saiu dali com algo que não tinha antes: ${g}.`,
    (s, o, g) => `Por causa disso, ${o ? o + ' passou a olhar para ele de outro jeito' : 'alguma coisa nele ficou mais firme'}.`,
    (s, o, g) => `Daquilo ficou ${g}, e ${s} sabia que ia precisar.`,
    (s, o, g) => `Não era muito, mas era alguma coisa: ${g}.`,
    (s, o, g) => `Saiu dali com ${g} — e isso mudava o dia seguinte.`,
  ]],
  simMas: ['custo', [
    (s, o, g, c) => `Com isso veio um preço: ${c}.`,
    (s, o, g, c) => `Deu certo, mas custou ${c}.`,
    (s, o, g, c) => `Por causa disso, ${s} pagou com ${c}.`,
    (s, o, g, c) => `A conta chegou logo depois: ${c}.`,
  ]],
  nao: ['pendencia', [
    (s, o, g, c, p) => `Por causa disso, ${p} ficou para depois, e não ia esperar muito.`,
    (s, o, g, c, p) => `Com isso, ${p} continuou em aberto.`,
    (s, o, g, c, p) => `O que restou foi uma conta pendente: ${p}.`,
    (s, o, g, c, p) => `Ficou para outro dia, e ${s} não gostava de deixar coisas para outro dia.`,
  ]],
  naoEPior: ['propagacao', [
    (s, o, g, c, p) => `Por causa disso, tudo ficou mais difícil, e ${p} parecia mais longe do que nunca.`,
    (s, o, g, c, p) => `O erro se espalhou depressa; ${p} ficou ainda mais distante.`,
    (s, o, g, c, p) => `Com isso, ${s} perdeu mais do que a cena: perdeu terreno.`,
  ]],
};
const GANHO = { treino: 'um pouco mais de controle', luta: 'tempo para respirar', investigacao: 'uma direção', conversa: 'a confiança de quem estava ali', politica: 'espaço para se mexer', segredo: 'mais alguns dias de silêncio', proposta: 'uma resposta clara', cura: 'o corpo de volta', alianca: 'um aliado', ameaca: 'a última palavra', _: 'uma certeza a mais' };
const CUSTO = ['a energia que sobrava', 'uma noite inteira de sono', 'a paciência de quem estava perto', 'um corte novo no braço', 'mais do que ele queria admitir'];
const PEND = { treino: 'o controle da técnica', luta: 'o inimigo', investigacao: 'a pista', conversa: 'o que não foi dito', politica: 'a disputa com o conselho', segredo: 'o segredo', proposta: 'a oferta', cura: 'o ferimento', alianca: 'a aliança', ameaca: 'a ameaça', _: 'aquilo' };
// I5 · reação a uma revelação
const REACAO = [
  (s) => `A notícia demorou a assentar; ${s} ficou um tempo sem saber o que fazer com ela.`,
  (s) => `Alguma coisa mudou no jeito como ${s} via as pessoas da casa.`,
  (s) => `A raiva veio depois, devagar, e ${s} não fez questão de esconder.`,
  (s) => `${s} guardou aquilo e decidiu que, da próxima vez, ia conferir antes de acreditar.`,
];
// L2 · vantagem que muda de lado
const VANT = {
  G: [(s, a) => `${s} ganhava terreno; ${a} já recuava a cada troca.`, (s, a) => `Pela primeira vez, ${a} hesitou antes de atacar.`, (s, a) => `A luta tinha virado: agora era ${s} quem ditava o ritmo.`],
  A: [(s, a) => `${s} precisou recuar um passo, depois outro.`, (s, a) => `${a} encontrou uma brecha, e ${s} sentiu que perdia o controle da luta.`, (s, a) => `A vantagem tinha mudado de lado, e ${s} sabia disso.`],
};
// pendência resolvida mais tarde (I6) ou abandonada no prazo
const FECHO_PEND = [
  (p, cap) => `Enfim se resolveu o que tinha ficado em aberto no capítulo ${cap}: ${p}.`,
  (p) => `Desta vez, a pendência de antes (${p}) teve um fim.`,
];
// v4.74 · P07-A-03: a pendência de um arco ainda aberto não se apaga — fica guardada, e o texto diz que ela vai voltar
const ADIAMENTO = [(s, p) => `${s} deixou para depois a ideia de ${p}, mas não tinha esquecido: aquilo ainda ia voltar.`, (s, p) => `A ideia de ${p} ficou guardada para outra hora; não tinha acabado.`];
const ABANDONO = [(s, p) => `${s} acabou deixando de lado a ideia de ${p}; insistir não valia mais o que custava.`, (s, p) => `Com o tempo, a ideia de ${p} perdeu a força e se apagou sozinha.`];

const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** O registro das perguntas e a contagem da rede para uma obra. */
export function criarRede({ rnd, prazoPendencia = 5 }) {
  const pick = (l) => l[Math.floor(rnd() * l.length)];
  const questoes = [];
  /* MN-L07: abertas (sem desfecho) em ordem de inserção; acompanha o fim de `questoes` e se refaz se ela mudar por fora (compactação, importação) */
  let qAb = [], qVisto = 0, qUlt = null;
  const abertasQ = () => { if (questoes.length < qVisto || (qVisto && questoes[qVisto - 1] !== qUlt)) { qAb = []; qVisto = 0; } for (; qVisto < questoes.length; qVisto++) qAb.push(questoes[qVisto]); qUlt = questoes[qVisto - 1] ?? null; let k = 0; for (const q of qAb) if (!q.desfecho) qAb[k++] = q; qAb.length = k; return qAb; };
  // v4.5 · BUG-031: perguntas fechadas até ateCap saem da memória; o relatório usa as contagens (por capítulo e no total)
  const QF = { obj: 0, objFechadas: 0, pend: 0, pendResolvidas: 0, pendAbandonadas: 0, porCap: {}, nSelecoes: 0, nConsequencias: 0 };
  const pc = (c) => (QF.porCap[c] ||= { abertas: 0, fechadasNoCap: 0, entra: 0, sai: 0 });
  const selecoes = [];
  const consequencias = [];
  const vantagens = [];
  const reacoes = [];
  let id = 0;
  return exporEstado({
    questoes, selecoes, consequencias, vantagens, reacoes,
    totalQuestoes: () => QF.obj + QF.pend + questoes.length, // inclui as que já saíram da memória
    compactar(ateCap) {
      const saem = []; let k = 0;
      for (const q of questoes) { if (q.desfecho && q.fechou != null && q.fechou <= ateCap) { saem.push(q); if (q.origem === 'objetivo') { QF.obj++; QF.objFechadas++; } if (q.origem === 'pendência') { QF.pend++; if (q.desfecho === 'resolvida') QF.pendResolvidas++; if (q.desfecho === 'abandonada') QF.pendAbandonadas++; pc(q.cap).entra++; pc(q.fechou).sai++; } pc(q.cap).abertas++; pc(q.fechou).fechadasNoCap++; } else questoes[k++] = q; }
      questoes.length = k;
      const corta = (l, chave) => { const n = Math.max(0, l.length - 40); let m = 0; while (m < n && l[m].cap <= ateCap) m++; QF[chave] += m; return l.splice(0, m); };
      return { questoes: saem, selecoes: corta(selecoes, 'nSelecoes'), consequencias: corta(consequencias, 'nConsequencias') };
    },
    /** R2 · toda cena com objetivo abre uma pergunta */
    abrir(cap, cena, pergunta, origem = 'objetivo', objetivo = null, arco = null) { const q = { id: ++id, cap, cena, pergunta, origem, desfecho: null, fechou: null }; if (objetivo) q.objetivo = objetivo; if (arco) q.arco = arco; questoes.push(q); return q; }, // arco: objetivo médio ou longo a que a pergunta pertence, decidido quando ela nasce // v4.74 · P07-A-03: objetivo = de que objetivo a pergunta nasceu (liga a pergunta ao arco)
    fechar(q, desfecho, cap) { if (q && !q.desfecho) { q.desfecho = desfecho; q.fechou = cap; } },
    /** G5 · seleção visível: as duas vias, a escolhida e a descartada */
    selecao(tipo, sujeito, { sozinho = false, cap } = {}) {
      let [a, b] = pick(VIAS[tipo] || VIAS._);
      if (sozinho && /sozinho/.test(b)) [a, b] = [b, a];
      const t = cap1(pick(MOLDE_SEL)(sujeito, a, b));
      return { texto: t, escolhida: a, descartada: b, registrar: () => selecoes.push({ cap, tipo, escolhida: a, descartada: b }) };
    },
    /** G6 · consequência do desfecho: papel, texto e efeito no mundo (aplicado por quem chama) */
    consequencia(resultado, tipo, sujeito, outro, { cap, q, desc } = {}) {
      const [papel, moldes] = CONSEQ[resultado] || CONSEQ.sim;
      const t = cap1(pick(moldes)(sujeito, outro, GANHO[tipo] || GANHO._, pick(CUSTO), desc || PEND[tipo] || PEND._));
      return { texto: t, papel, registrar: () => consequencias.push({ cap, tipo, resultado, papel, questao: q?.id ?? null }) };
    },
    /** pendências (nao / naoEPior) viram perguntas em aberto com prazo */
    pendente(cap, tipo, desc, objetivo = null, arco = null) { const p = desc || PEND[tipo] || PEND._; return abertasQ().find((q) => q.origem === 'pendência' && q.pergunta === p) || this.abrir(cap, tipo, p, 'pendência', objetivo, arco); },
    pendenciaPara(tipo, cap) { return abertasQ().find((q) => q.origem === 'pendência' && q.cena === tipo && q.cap < cap); },
    /** pendências vencidas; `preservar(q)` segura as que pertencem a um arco ainda aberto (v4.74 · P07-A-03) */
    vencidas(cap, preservar = null) { return abertasQ().filter((q) => q.origem === 'pendência' && cap - q.cap >= prazoPendencia && !(preservar && preservar(q))); },
    abertasDe: (objetivos) => abertasQ().filter((q) => q.objetivo && objetivos.has(q.objetivo)),
    textoFechoPendencia: (q) => cap1(pick(FECHO_PEND)(q.pergunta, q.cap)),
    textoAbandono: (s, q) => cap1(pick(ABANDONO)(s, q.pergunta)),
    textoAdiamento: (s, q) => cap1(pick(ADIAMENTO)(s, q.pergunta)),
    vantagem(lado, s, a, cap) { vantagens.push({ cap, lado }); return cap1(pick(VANT[lado])(s, a)); },
    reacao(s, cap, oque) { reacoes.push({ cap, oque }); return cap1(pick(REACAO)(s)); },
    exportar(frases) {
      // as que saíram contam pelo acumulado (pendente ao fim do capítulo c: abriu em ≤ c e fechou depois de c)
      const porCapitulo = () => { const caps = [...new Set([...questoes.map((q) => q.cap), ...Object.keys(QF.porCap).map(Number).filter((c) => QF.porCap[c].abertas)])].sort((x, y) => x - y);
        const fora = Object.entries(QF.porCap).map(([c, v]) => [+c, v]).sort((a, b) => a[0] - b[0]);
        let pf = 0, j = 0; return caps.map((cap) => { for (; j < fora.length && fora[j][0] <= cap; j++) pf += fora[j][1].entra - fora[j][1].sai; return { cap, abertas: (QF.porCap[cap]?.abertas || 0) + questoes.filter((q) => q.cap === cap).length, fechadasNoCap: (QF.porCap[cap]?.fechadasNoCap || 0) + questoes.filter((q) => q.fechou === cap).length, pendentesAoFim: pf + questoes.filter((q) => q.origem === 'pendência' && q.cap <= cap && (!q.fechou || q.fechou > cap)).length }; }); };
      let porOperacao = {}, matriz = {};
      let comOp = 0, total = 0;
      if (!Array.isArray(frases)) ({ porOperacao, matriz, comOp, total } = frases); // v4.4: contagens já agregadas pela obra
      else for (const f of frases) {
        if (f.tipo === 'quebra') continue; total++;
        const op = f.op; if (!op) continue; comOp++;
        const n = op.split('.')[0]; porOperacao[n] = (porOperacao[n] || 0) + 1;
        (matriz[n] ||= {})[f.funcao || '—'] = (matriz[n][f.funcao || '—'] || 0) + 1;
      }
      const obj = questoes.filter((q) => q.origem === 'objetivo'), pend = questoes.filter((q) => q.origem === 'pendência');
      return {
        frasesComOperacao: comOp, frases: total, porOperacao, matriz,
        questoes: { abertas: QF.obj + obj.length, fechadas: QF.objFechadas + obj.filter((q) => q.desfecho).length, pendencias: QF.pend + pend.length, pendenciasResolvidas: QF.pendResolvidas + pend.filter((q) => q.desfecho === 'resolvida').length, pendenciasAbandonadas: QF.pendAbandonadas + pend.filter((q) => q.desfecho === 'abandonada').length, emAberto: pend.filter((q) => !q.desfecho).map((q) => ({ cap: q.cap, pergunta: q.pergunta })) },
        selecoes: selecoes.slice(-40), nSelecoes: QF.nSelecoes + selecoes.length,
        consequencias: consequencias.slice(-40), nConsequencias: QF.nConsequencias + consequencias.length,
        vantagens: vantagens.length, reacoes: reacoes.length,
        // S5: o estado das perguntas no fim de cada capítulo
        porCapitulo: porCapitulo(),
      };
    },
  }, { questoes, selecoes, consequencias, vantagens, reacoes, QF }, { id: [() => id, (x) => { id = x; }] });
}
