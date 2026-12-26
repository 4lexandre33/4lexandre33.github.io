/**
 * Motor narrativo — v1.8 · Enredo por objetivos (esqueleto do piloto; termos canônicos em piloto.js).
 *
 * Liga o simulador ao modelo de objetivos (objetivos.js):
 *  - objetivo longo (o que ele QUER) e necessidade interna (o que ele PRECISA);
 *  - objetivos médios por arco (dominar técnicas, sobreviver ao assassino, descobrir o mandante,
 *    expor o mandante, conquistar aliados, entender e atravessar a fenda);
 *  - objetivos dos antagonistas (Toji: cumprir o contrato; Kiyoshi: controlar o herdeiro; Geto: recrutá-lo);
 *  - objetivo curto por cena, com desfecho sim / não / sim, mas / não, e pior (Swain);
 *  - promessas com prazo (cumpridas ou quebradas), pistas em cadeia (nunca a mesma duas vezes);
 *  - diretor: o próximo arco sai do objetivo mais urgente.
 * Todo texto aqui foi escrito para o motor.
 */
import { PROTAGONISTA_PILOTO, FAMILIA_PILOTO } from './piloto.js';
import { Objetivos, narrarTransicao, FINAIS } from './objetivos.js';
import { fabricar } from './serializacao.js';
import { exporEstado, escalarRng } from './serializacao.js';

const NUM = ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];
// pistas em cadeia: cada uma leva à próxima; a quinta revela o mandante
export const PISTAS = [
  ['uma marca de mão queimada na pedra do templo', 'alguém sem energia amaldiçoada esteve ali, e isso só um homem conseguia'],
  ['um recibo de casa de penhores com um nome falso', 'o assassino tinha recebido adiantado, em dinheiro vivo'],
  ['um selo de cera com o brasão de um ramo do próprio clã', 'o dinheiro tinha saído de dentro da família'],
  ['uma carta queimada pela metade, com a caligrafia de um ancião', 'só três pessoas na mansão escreviam daquele jeito'],
  ['o livro de contas do conselho, com uma retirada sem explicação', 'o mandante era o ancião Kiyoshi'],
];
const TECNICAS = ['Infinito', 'Azul', 'Vermelho'];
const PROMESSAS = { B: ['levar doces da cidade', 'deixar cuidar do ombro sem reclamar', 'guardar o segredo de Shoko', 'não esconder mais nenhum ferimento'], B2: ['ensinar o truque da moeda', 'não lutar sozinho da próxima vez', 'ajudar com a lição de caligrafia', 'levar Megumi junto na próxima investigação'], M: ['voltar antes do toque de recolher', 'treinar mesmo sem vontade', 'não usar o Vermelho dentro da escola', 'contar a verdade sobre o treino'] };
const ALIADOS = ['B2', 'B', 'M'];

export function criarEnredo(P, rnd, escolher, opcoes = {}) {
  const GANCHO = {}; // v4.87: quem a obra avisa quando o enredo muda uma relação (promessa cumprida → confiança, com causa)
  const O = new Objetivos();
  // v4.3 · condições de objetivo nomeadas (fábrica + argumentos): entram no checkpoint e são recriadas na retomada
  const FABRICAS = {
    nunca: () => () => false,
    verdade: (k) => (w) => !!w[k],
    minimo: (k, n) => (w) => w[k] >= n,
    imposicoes: (n) => (w) => w.imposicoes >= n,
    expostoOuTojiFora: () => (w) => w.exposto || w.toji !== 'ativo',
    getoRompeu: () => (w) => w.geto.rompeu,
    confiar: () => (w) => w.aliados.size >= 2 && ALIADOS.filter((x) => rel('G', x).confianca >= 7).length >= 3,
    controle: (t) => (w) => w.controle[t] >= ALVO_TEC,
    tojiFora: () => (w) => w.toji !== 'ativo',
    pistas: () => (w) => w.pistas >= PISTAS.length,
    aliado: (x) => (w) => w.aliados.has(x),
    imperio: () => (w) => w.aliados.size >= 3 && w.passagem && w.exposto && (w.getoContido || !w.geto.rompeu),
    promessa: (desc) => (w) => w.promessasCumpridas.has(desc),
  };
  const cf = (nome, ...a) => fabricar(FABRICAS, nome, ...a);
  const nomes = Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.nome]));
  const destinoToji = opcoes.decisoes?.toji || 'derrota';
  // ritmo: obras longas espaçam os avanços (40 capítulos = 1; 120 = 3)
  const ritmo = Math.max(1, Math.round((Number(opcoes.capitulos) || 10) / 40)); // escolha do autor: derrota | tregua | conversao
  const m = {
    cap: 1, controle: { Infinito: 2, Azul: 0, Vermelho: 0 }, pistas: 0, exposto: false, toji: 'ativo', tojiEncontros: 0,
    geto: { propostas: 0, rompeu: false }, maldicoes: 0, ondaMaldicoes: 0, megumi: 0, preparo: 0, aliados: new Set(), fenda: 0, passagem: false, imposicoes: 0, suspeita: 0,
    promessasCumpridas: new Set(), ultimoAgente: null, longoCriado: false,
    ultimo: { pista: -9, controle: -9, imposicao: -9, fenda: -9 }, // ritmo: no máximo um avanço por capítulo (pistas a cada 3)
  };
  const rel = (a, b) => (P[a].rel[b] ||= { afeto: 0, confianca: 0, medo: 0, respeito: 0, rivalidade: 0 });
  const transicoes = []; // a narrar
  const reg = (ts) => { for (const t of ts) transicoes.push(t); return ts; };
  const criar = (o, cap, causa) => { const g = O.criar(o, cap, causa); transicoes.push(O.log[O.log.length - 1]); return g; };

  // ── objetivos fixos dos antagonistas e a necessidade do protagonista (nascem no capítulo 1, sem narração)
  O.criar({ chave: 'contrato', dono: 'A2', escala: 'medio', tipo: 'ameaca', descricao: `cumprir o contrato e matar o herdeiro dos ${FAMILIA_PILOTO}`, condicao: cf('nunca'), impossivel: cf('expostoOuTojiFora'), prioridade: 8, valor: 9 }, 1, 'contrato aceito antes da história');
  O.criar({ chave: 'controlarHerdeiro', dono: 'X', escala: 'longo', descricao: 'controlar o herdeiro e, com ele, o clã', condicao: cf('imposicoes', 10), impossivel: cf('verdade', 'exposto'), prioridade: 7, valor: 9 }, 1, 'ambição antiga');
  O.criar({ chave: 'recrutar', dono: 'A', escala: 'longo', descricao: `trazer ${PROTAGONISTA_PILOTO} para o lado dele`, condicao: cf('nunca'), impossivel: cf('getoRompeu'), prioridade: 6, valor: 8, checarAutor: false }, 1, 'plano próprio');
  const necessidade = O.criar({ chave: 'confiar', dono: 'G', escala: 'longo', tipo: 'necessidade', descricao: 'aprender a confiar em alguém de novo', condicao: cf('confiar'), prioridade: 4, valor: 10 }, 1, 'falha interna: na outra vida, ninguém o esperava em casa');

  const ALVO_TEC = 8;
  const tecAtual = () => TECNICAS.find((t) => m.controle[t] < ALVO_TEC);
  const pode = (k, gap = 1) => m.cap - (m.ultimo[k] ?? -99) >= gap * ritmo;
  const marca = (k) => { m.ultimo[k] = m.cap; };
  const garantirMedios = (cap, gatilho = null) => {
    // dominar técnicas, uma de cada vez (escalada)
    const t = tecAtual();
    if (t && !O.porChave('dom' + t)) criar({ chave: 'dom' + t, dono: 'G', escala: 'medio', descricao: `dominar o ${t}`, condicao: cf('controle', t), prioridade: 5, valor: 7, semAbandono: true }, cap, t === 'Infinito' ? 'o poder ainda escapava' : `o ${TECNICAS[TECNICAS.indexOf(t) - 1]} já obedecia`);
    if (m.tojiEncontros > 0 && m.toji === 'ativo' && !O.existeChave('toji')) criar({ chave: 'toji', dono: 'G', escala: 'medio', descricao: 'sobreviver ao assassino contratado e acabar com a caçada', condicao: cf('tojiFora'), prioridade: 9, valor: 9, oponentes: ['A2'], semAbandono: true }, cap, 'o primeiro encontro com aquele homem');
    if (m.tojiEncontros > 0 && !O.existeChave('mandante')) criar({ chave: 'mandante', dono: 'G', escala: 'medio', descricao: 'descobrir quem pagou o assassino', condicao: cf('pistas'), prioridade: 8, valor: 8, semAbandono: true }, cap, 'alguém tinha pago por aquilo');
    for (const x of ALIADOS) if (rel('G', x).afeto >= 2 && !O.existeChave('aliado' + x) && O.abertos((g) => g.chave?.startsWith('aliado')).length < 1) criar({ chave: 'aliado' + x, dono: 'G', escala: 'medio', descricao: `conquistar a confiança de ${nomes[x]}`, condicao: cf('aliado', x), prioridade: 5, valor: 7, aliados: [x] }, cap, `${nomes[x]} já não era um estranho`);
    if (m.fenda > 0 && !O.existeChave('fenda')) criar({ chave: 'fenda', dono: 'G', escala: 'medio', descricao: 'entender o que era a fenda no ar', condicao: cf('minimo', 'fenda', 4), prioridade: 6, valor: 8, semAbandono: true }, cap, 'a fenda tinha aparecido de novo');
    // proteger a cidade: sempre há uma onda de maldições a conter (com escalada)
    if (cap > 8 && !O.porChave('maldicoes')) { const k = ++m.ondaMaldicoes; const alvo = m.maldicoes + 2 + k; criar({ chave: 'maldicoes', dono: 'G', escala: 'medio', descricao: k === 1 ? 'limpar as maldições que surgiam na cidade' : `conter a ${['', '', 'segunda', 'terceira', 'quarta', 'quinta', 'sexta', 'sétima', 'oitava'][Math.min(8, k)] || 'nova'} onda de maldições`, condicao: cf('minimo', 'maldicoes', alvo), prioridade: 4 + Math.min(4, k), valor: 6, semAbandono: true }, cap, k === 1 ? 'as maldições estavam mais ousadas' : 'outra onda começou'); }
    // mentor: depois de conquistar Megumi, ensinar o que aprendeu (o arco de confiança se paga)
    if ((O._porChave().get('aliadoB2') || []).some((g) => g.chave === 'aliadoB2' && g.estado === 'concluido') && m.controle.Infinito >= ALVO_TEC && !O.existeChave('mentor')) criar({ chave: 'mentor', dono: 'G', escala: 'medio', descricao: 'ensinar Megumi a não lutar sozinho', condicao: cf('minimo', 'megumi', 4), prioridade: 5, valor: 8, semAbandono: true }, cap, 'alguém tinha feito isso por ele');
    // depois da travessia: preparar os aliados para atravessar juntos
    if (m.passagem && m.aliados.size >= 2 && !O.existeChave('preparo')) criar({ chave: 'preparo', dono: 'G', escala: 'medio', descricao: 'preparar os aliados para atravessar juntos', condicao: cf('minimo', 'preparo', 4), prioridade: 6, valor: 9, semAbandono: true }, cap, 'sozinho, a travessia não bastava');
    if ((O._porChave().get('fenda') || []).some((g) => g.chave === 'fenda' && g.estado === 'concluido') && !O.existeChave('atravessar')) criar({ chave: 'atravessar', dono: 'G', escala: 'medio', descricao: 'atravessar a fenda e voltar vivo', semAbandono: true, condicao: cf('verdade', 'passagem'), pre: cf('controle', 'Infinito'), motivoPre: 'sem o Infinito firme, atravessar seria suicídio', prioridade: 7, valor: 10 }, cap, 'entender já não bastava');
  };
  const criarLongo = (cap) => {
    if (m.longoCriado) return null;
    m.longoCriado = true;
    return criar({ chave: 'imperio', dono: 'G', escala: 'longo', descricao: 'construir um lugar onde ninguém seja peça de ninguém', condicao: cf('imperio'), prioridade: 6, valor: 10 }, cap, 'cansado de ser peça do clã');
  };

  // ── objetivo curto da cena (com pai) e seu desfecho
  const CURTOS = {
    treino: () => { if (O.porChave('mentor') && (!tecAtual() || rnd() < 0.5)) return { descricao: 'treinar Megumi a pedir ajuda no meio da luta', pai: O.porChave('mentor'), mentor: true }; const t = tecAtual() || 'Infinito'; return { descricao: `segurar o ${t} por mais tempo do que ontem`, pai: O.porChave('dom' + t), tec: t }; },
    investigacao: () => ({ descricao: m.pistas < PISTAS.length ? 'achar a próxima pista sobre o contrato' : 'confirmar o que as pistas diziam', pai: O.porChave('mandante') || O.porChave('expor') }),
    percepcao: () => ({ descricao: 'seguir o rastro de energia até o fim', pai: O.porChave('mandante') || O.porChave('fenda') }),
    conversa: (o) => { const p = paiConversa(); return { descricao: p ? `pedir ajuda a ${nomes[o]} para ${p.descricao}` : `entender o que ${nomes[o]} pensava de verdade`, pai: p, com: o }; },
    pausa: (o) => ({ descricao: `passar um tempo com ${nomes[o]} sem falar do clã`, pai: O.porChave('aliado' + o) || necessidade, com: o }),
    politica: () => ({ descricao: O.porChave('expor') ? 'expor o mandante diante do conselho' : 'recusar a nova imposição do conselho', pai: O.porChave('expor'), oponente: 'X' }),
    segredo: () => ({ descricao: 'esconder do ancião que não era o mesmo garoto de antes', oponente: 'X' }),
    alianca: (o) => ({ descricao: `selar um pacto com ${nomes[o]}`, pai: O.porChave('aliado' + o), com: o }),
    proposta: () => ({ descricao: 'recusar a proposta de Geto sem perder a amizade', oponente: 'A' }),
    ameaca: () => ({ descricao: 'não ceder ao medo diante do assassino', oponente: 'A2' }),
    luta: (o, contra) => ({ descricao: contra === 'A2' ? 'sair vivo do encontro com o assassino' : contra === 'A' ? 'deter Geto antes que alguém morresse' : 'derrotar a maldição antes que alguém se ferisse', pai: contra === 'A2' ? O.porChave('toji') : contra === 'A' ? O.porChave('conterGeto') : O.porChave('maldicoes'), oponente: contra }),
    portal: () => (O.porChave('preparo') ? { descricao: 'levar um aliado até a beira da fenda', pai: O.porChave('preparo'), preparo: true } : { descricao: O.porChave('atravessar') && m.controle.Infinito >= ALVO_TEC ? 'atravessar a fenda' : 'chegar perto da fenda sem ser engolido', pai: O.porChave('atravessar') || O.porChave('fenda') }),
    viagem: () => ({ descricao: 'chegar ao destino sem ser seguido', pai: null }),
    cura: () => ({ descricao: 'recuperar as forças', pai: null }),
    decisao: () => ({ descricao: 'decidir o próximo passo', pai: null }),
    interior: () => null,
  };
  const paiConversa = () => {
    const ab = O.abertos((g) => g.dono === 'G' && g.escala === 'medio');
    ab.sort((a, b) => O.urgencia(b, m.cap) - O.urgencia(a, m.cap));
    return ab[0] || null;
  };

  /** Prepara a cena: cria o objetivo curto. Devolve { g, orientacao } (orientação = frase de Labov). */
  function iniciarCena(tipo, cap, outro, contra) {
    m.cap = cap;
    const f = CURTOS[tipo];
    const d = f && f(outro, contra);
    if (!d) return { g: null };
    const g = O.criar({ dono: 'G', escala: 'curto', valor: 3, prioridade: 3, condicao: cf('nunca'), ...d, pai: d.pai?.id || null, paiDesc: d.pai?.descricao || null }, cap, `cena de ${tipo}`);
    const orientacao = escolher([`${nomes.G} tinha um motivo para estar ali: ${g.descricao}.`, `O plano daquele dia era simples, pelo menos no papel: ${g.descricao}.`, `Naquela hora, só uma coisa importava: ${g.descricao}.`, `${nomes.G} queria ${g.descricao}${d.pai ? ', um passo a mais para ' + d.pai.descricao : ''}.`], 'orient');
    return { g, orientacao };
  }

  /** Resolve a cena: sorteia o desfecho pelo estado do mundo, aplica consequências, devolve os textos. */
  function resolverCena(tipo, g, cap, outro, contra, protegidos) {
    if (!g) return { resultado: null, textos: [] };
    m.cap = cap; m.ultimoAgente = 'G';
    const sorteio = (pSim, pSimMas, pNao) => { const d = opcoes.vies?.() || 0; if (d) { pSim = Math.max(0.03, Math.min(0.9, pSim + d)); pNao = Math.max(0.03, Math.min(0.8, pNao - d * 0.6)); } const r = rnd(); const res = r < pSim ? 'sim' : r < pSim + pSimMas ? 'simMas' : r < pSim + pSimMas + pNao ? 'nao' : 'naoEPior';
      // v4.80 · P07-D-02: o resultado improvável para o leitor E sem sustentação no mundo é vetado (troca pelo mais plausível)
      if (!opcoes.vetarResultado) return res; const dist = { sim: pSim, simMas: pSimMas, nao: pNao, naoEPior: Math.max(0, 1 - pSim - pSimMas - pNao) };
      return opcoes.vetarResultado({ tipo, g, res, dist, cap, contra: !!contra, outro: !!outro }) || res; };
    const T = [];
    let res = 'sim';
    const ferir = (causa) => { if (!P.G.ferido && !protegidos.has('G')) { P.G.ferido = true; return true; } return false; };
    const muda = (a, b, campo, d) => { if (d > 0 && campo === 'confianca') { if (!pode('conf' + a + b)) return; marca('conf' + a + b); } const r = rel(a, b); r[campo] = Math.max(-10, Math.min(10, r[campo] + d)); };
    switch (tipo) {
      case 'treino': {
        if (g.mentor) { res = sorteio(0.45, 0.3, 0.2); if ((res === 'sim' || res === 'simMas') && pode('megumi')) { m.megumi++; marca('megumi'); } T.push(res === 'sim' ? 'Megumi chamou as sombras e, pela primeira vez, pediu ajuda antes de cair — e ganhou o exercício.' : res === 'simMas' ? 'Megumi aguentou, mas teimou em fazer tudo sozinho até o fim; ainda faltava.' : 'Megumi se fechou de novo; o exercício acabou em silêncio.'); muda('B2', 'G', 'respeito', 1); break; }
        const t = g.tec, n = m.controle[t];
        res = sorteio(0.4, 0.25, 0.25);
        if (res === 'sim' && !pode('controle')) res = 'simMas';
        if (res === 'sim') { m.controle[t]++; marca('controle'); T.push(`Deu certo: o ${t} aguentou ${NUM[Math.min(12, 3 + m.controle[t])]} respirações inteiras sem tremer.`); }
        else if (res === 'simMas') { if (pode('controle')) { m.controle[t]++; marca('controle'); } P.G.energia = Math.max(10, P.G.energia - 30); T.push(`O ${t} aguentou, mas o nariz sangrou no fim e Yaga mandou parar.`); }
        else if (res === 'nao') T.push(`Não deu: o ${t} se desfez antes da ${['primeira', 'segunda', 'terceira', 'quarta', 'quinta', 'sexta', 'sétima', 'oitava', 'nona', 'décima'][Math.min(9, n)]} respiração, como fumaça.`);
        else { T.push(`Não deu, e foi pior: o ${t} falhou no meio do exercício e a pedra acertou o ombro dele em cheio.`); if (ferir()) T.push('O ombro inchou na hora.'); }
        muda('M', 'G', 'respeito', res === 'sim' || res === 'simMas' ? 1 : 0);
        break;
      }
      case 'investigacao': case 'percepcao': {
        if (m.pistas >= PISTAS.length) { res = 'sim'; T.push('Tudo o que encontrou confirmava o que ele já sabia; não havia mais dúvida.'); break; }
        res = sorteio(0.45, 0.2, 0.25);
        if ((res === 'sim' || res === 'simMas') && (!pode('pista', 3) || !O.porChave('mandante'))) res = 'nao';
        if (res === 'sim' || res === 'simMas') {
          marca('pista');
          const [p, implica] = PISTAS[m.pistas++];
          T.push(`${nomes.G} encontrou ${p}.`, `Só podia querer dizer uma coisa: ${implica}.`);
          P.G.saber.add('pista: ' + p);
          if (res === 'simMas') { m.suspeita++; T.push('Mas alguém tinha visto, e a notícia ia chegar aos anciãos.'); }
        } else if (res === 'nao') T.push(escolher(['Não havia nada ali além de poeira e silêncio.', 'O rastro terminava numa parede lisa; a pista, se existiu, já não estava lá.', 'Horas de procura, e nenhuma resposta nova.'], 'invNao'));
        else { T.push('Alguém tinha chegado antes: o lugar estava revirado e o que havia ali fora levado.'); m.suspeita++; }
        break;
      }
      case 'conversa': case 'pausa': {
        const o = g.com;
        res = sorteio(rel(o, 'G').confianca >= 3 ? 0.5 : 0.35, 0.25, 0.18);
        if (res === 'sim') { muda(o, 'G', 'confianca', 1); muda(o, 'G', 'afeto', 1); muda('G', o, 'confianca', 1); muda('G', o, 'afeto', 1); T.push(tipo === 'pausa' ? escolher([`Por algumas horas, ${nomes.G} e ${nomes[o]} foram só duas crianças, e isso bastou.`, `${nomes[o]} riu de verdade, pela primeira vez em semanas, e ${nomes.G} guardou aquele som.`, `Ninguém falou do clã; ${nomes[o]} contou uma história boba, e o dia ficou mais leve.`, `No fim da tarde, ${nomes[o]} dividiu o último doce sem pensar duas vezes.`], 'pzSim') : escolher([`${nomes[o]} aceitou ajudar, sem pedir nada em troca.`, `${nomes[o]} pensou um pouco e disse que sim${g.paiDesc ? ': ia ajudar a ' + g.paiDesc : ''}.`, `${nomes[o]} topou na hora, como se estivesse esperando o pedido.`, `Com um aceno curto, ${nomes[o]} se ofereceu para ir junto.`], 'cvSim')); }
        else if (res === 'simMas') { muda(o, 'G', 'confianca', 1); muda(o, 'G', 'afeto', 1); muda('G', o, 'afeto', 1); T.push(`${nomes[o]} ${escolher(['aceitou, mas com uma condição', 'disse que sim, com uma exigência', 'topou, mas impôs uma regra'], 'cvMasA')}: ${escolher(['nada de mentiras daqui para frente', 'ninguém do clã podia saber', 'ele teria de pedir desculpas primeiro', 'a próxima vez seria do jeito dela'], 'cond')}.`); }
        else if (res === 'nao') { muda(o, 'G', 'confianca', -1); T.push(escolher([`${nomes[o]} recusou; não era a hora, e talvez nunca fosse.`, `${nomes[o]} disse não, sem explicar, e mudou de assunto.`, `${nomes[o]} ouviu tudo e balançou a cabeça: daquele jeito, não.`, `A resposta de ${nomes[o]} foi um silêncio comprido, que valia como recusa.`], 'cvNao')); }
        else { muda(o, 'G', 'confianca', -2); muda(o, 'G', 'afeto', -2); muda('G', o, 'afeto', -1); T.push(escolher([`A conversa azedou: ${nomes[o]} saiu sem olhar para trás, e as palavras ficaram no ar.`, `${nomes[o]} se ofendeu com uma frase mal colocada e passou o resto do dia sem falar com ele.`, `Uma brincadeira fora de hora, e ${nomes[o]} bateu a porta.`, `${nomes[o]} acusou ${nomes.G} de esconder coisas — e não estava errado.`], 'cvPior')); }
        break;
      }
      case 'alianca': {
        const o = g.com;
        res = rel(o, 'G').confianca >= 3 ? (rnd() < 0.7 ? 'sim' : 'simMas') : sorteio(0.2, 0.3, 0.4);
        if (res === 'sim' || res === 'simMas') { m.aliados.add(o); muda(o, 'G', 'confianca', 3); muda('G', o, 'confianca', 3); T.push(`${nomes[o]} estendeu a mão, e ${nomes.G} apertou: dali em diante, eram aliados.`); if (res === 'simMas') T.push('O pacto tinha um preço, e os dois sabiam.'); }
        else { muda(o, 'G', 'confianca', -1); T.push(`${nomes[o]} hesitou e, no fim, disse que ainda não; ${nomes.G} teria de provar mais.`); }
        break;
      }
      case 'politica': {
        if (O.porChave('expor') && m.pistas >= PISTAS.length) {
          res = 'sim'; m.exposto = true; m.ultimoAgente = 'G';
          T.push(`${nomes.G} pôs o livro de contas sobre a mesa do conselho e leu a retirada em voz alta.`, `Kiyoshi não negou. Naquela noite, o contrato foi cancelado, e o ancião perdeu o assento.`);
          muda('X', 'G', 'medo', 3); muda('G', 'X', 'confianca', -3);
          break;
        }
        res = sorteio(0.3, 0.3, 0.3);
        if (res === 'sim') T.push('O conselho recuou; a imposição ficou para outro dia.');
        else if (res === 'simMas') { if (pode('imposicao')) { m.imposicoes++; marca('imposicao'); } T.push('Recusaram a proposta mais dura, mas aprovaram um guarda novo para o herdeiro — um espião com outro nome.'); }
        else { if (pode('imposicao')) { m.imposicoes++; marca('imposicao'); } T.push('O conselho decidiu sem ouvi-lo: a imposição valia a partir do dia seguinte.'); muda('G', 'X', 'confianca', -1); }
        if (res === 'naoEPior') { T.push('E pior: as saídas do herdeiro passariam a ser vigiadas.'); }
        break;
      }
      case 'segredo': {
        res = sorteio(0.4, 0.3, 0.2);
        if (res === 'sim') T.push('Kiyoshi pareceu convencido, ao menos por enquanto.');
        else { m.suspeita += res === 'simMas' ? 1 : 2; T.push(res === 'simMas' ? 'O ancião deixou passar, mas anotou alguma coisa num caderno.' : 'O ancião sorriu do jeito de quem acabou de confirmar uma suspeita.'); }
        break;
      }
      case 'proposta': {
        m.geto.propostas++;
        const gg = O.porChave('recrutar');
        if (gg) O.tentativa(gg, 'nao', cap, 2, `${PROTAGONISTA_PILOTO} recusou`);
        res = m.geto.propostas >= 3 ? 'naoEPior' : sorteio(0.5, 0.3, 0.2);
        if (res === 'naoEPior') { m.geto.rompeu = true; muda('A', 'G', 'rivalidade', 4); muda('G', 'A', 'afeto', -3); T.push('Na terceira recusa, Geto parou de sorrir. Disse que o caminho deles se separava ali — e foi embora sem olhar para trás.'); }
        else if (res === 'sim') T.push('Geto aceitou a recusa com um sorriso calmo e disse que a porta continuaria aberta.');
        else T.push('Geto ouviu a recusa em silêncio; a amizade continuava, mas com uma rachadura nova.');
        break;
      }
      case 'ameaca': {
        m.tojiEncontros++;
        res = sorteio(0.5, 0.3, 0.15);
        T.push(res === 'sim' ? `${nomes.G} não recuou um passo, e o assassino foi embora com um meio sorriso.` : 'O medo ficou; demorou horas para as mãos pararem de tremer.');
        break;
      }
      case 'luta': {
        if (contra === 'A2') {
          m.tojiEncontros++;
          const pronto = m.controle.Infinito >= ALVO_TEC;
          res = pronto ? (rnd() < 0.55 ? 'sim' : 'simMas') : sorteio(0.05, 0.4, 0.35);
          const ultimo = O.porChave('contrato');
          if (res === 'sim' && m.toji === 'ativo') {
            m.toji = m.exposto ? 'tregua' : destinoToji === 'tregua' ? 'tregua' : destinoToji === 'conversao' ? 'convertido' : 'derrotado';
            T.push(m.toji === 'derrotado' ? 'O Infinito segurou o último golpe, e o Vermelho fez o resto: o assassino caiu e não levantou mais.' : m.toji === 'tregua' ? 'Quando os dois pararam, sem fôlego, Toji guardou a arma: sem contrato, não havia por que continuar.' : 'Derrotado, Toji riu de si mesmo e disse que, se era para lutar, preferia estar do lado de quem ganhava.');
            if (m.toji === 'derrotado') { P.A2.vivo = false; }
          } else if (res === 'simMas') { T.push('O garoto sobreviveu; o assassino recuou ferido, prometendo voltar.'); }
          else { T.push('O assassino foi mais rápido.'); if (ferir()) T.push('Um corte fundo abriu no ombro do garoto.'); if (res === 'naoEPior') T.push('Só não terminou ali porque alguém gritou do portão e o homem sumiu.'); }
          if (ultimo && res !== 'sim') O.tentativa(ultimo, 'nao', cap, 1, 'o herdeiro sobreviveu');
        } else if (contra === 'A') {
          const pronto = m.controle.Azul >= ALVO_TEC;
          res = pronto ? (rnd() < 0.6 ? 'sim' : 'simMas') : sorteio(0.05, 0.35, 0.4);
          if (res === 'sim') { m.getoContido = true; T.push('O Azul prendeu as maldições de Geto num ponto só, e o Vermelho fez o resto. Geto ficou de joelhos, sem invocar mais nada.', 'Não houve morte: houve um amigo vencido, que aceitou ir embora da cidade e não voltar.'); }
          else if (res === 'simMas') T.push('As maldições de Geto recuaram, mas ele escapou, e alguém da cidade pagou o preço.');
          else { T.push('Geto era mais forte do que parecia; as maldições cercaram o garoto por todos os lados.'); if (ferir()) T.push('Um golpe acertou as costelas dele.'); }
        } else {
          res = rnd() < 0.7 ? 'sim' : 'simMas';
          if (pode('maldicao')) { m.maldicoes++; marca('maldicao'); }
          T.push(res === 'sim' ? 'A maldição se desfez em fumaça escura, e o silêncio voltou de uma vez.' : 'A maldição se desfez, mas não antes de derrubar metade da parede.');
        }
        break;
      }
      case 'portal': {
        if (g.preparo) { res = sorteio(0.45, 0.3, 0.2); if ((res === 'sim' || res === 'simMas') && pode('preparo', 2)) { m.preparo++; marca('preparo'); } T.push(res === 'sim' ? `${[...m.aliados].map((x) => nomes[x]).slice(0, 1)[0] || 'Um aliado'} chegou à beira da fenda, olhou o outro céu e não teve medo.` : res === 'simMas' ? 'Chegaram perto, mas a fenda puxou com força, e foi preciso recuar às pressas.' : 'A fenda não apareceu; a espera foi longa e inútil.'); }
        else if (g.descricao === 'atravessar a fenda') { res = rnd() < 0.6 ? 'sim' : 'nao'; if (res === 'sim') { m.passagem = true; T.push('Do outro lado, o céu tinha outra cor. Ele contou até dez, olhou tudo o que pôde e voltou — vivo, e com a certeza de que havia mundos esperando.'); } else T.push('A fenda se fechou um palmo antes da mão dele; ficaria para outra noite.'); }
        else { res = sorteio(0.5, 0.25, 0.2); if ((res === 'sim' || res === 'simMas') && !pode('fenda', 2)) res = 'nao';
          if (res === 'sim' || res === 'simMas') { m.fenda++; marca('fenda'); T.push(`Desta vez ele viu mais: ${['a fenda respirava, abrindo e fechando', 'havia vento do outro lado', 'a fenda reagia aos Seis Olhos', 'a fenda obedecia ao Infinito'][Math.min(3, m.fenda - 1)]}.`); } else T.push('A fenda sumiu antes que ele chegasse perto.'); }
        break;
      }
      case 'viagem': { res = sorteio(0.5, 0.2, 0.25); T.push(res === 'sim' ? escolher(['Ninguém o seguiu; pela primeira vez em dias, ele respirou fundo.', 'O caminho estava limpo, e ele chegou antes do previsto.', 'Trocou de rua três vezes; ninguém veio atrás.'], 'vgSim') : escolher(['A mesma silhueta apareceu duas vezes no caminho: alguém o seguia.', 'Um corvo pousou em cada esquina por onde ele passou, sempre o mesmo.', 'Passos repetiam os dele, meio segundo atrasados.'], 'vgNao')); if (res !== 'sim') m.suspeita++; break; }
      case 'cura': { res = 'sim'; if (P.G.ferido) { P.G.ferido = false; T.push('O ombro fechou sob as mãos de Shoko; só ia ficar a marca.'); } else T.push(escolher(['Descansou, e o corpo agradeceu.', 'Dormiu a tarde inteira, sem sonhar.', 'Shoko o obrigou a ficar deitado; não reclamou tanto quanto queria.'], 'curaSim')); break; }
      case 'decisao': { res = 'sim'; break; }
    }
    O.tentativa(g, res, cap, 1, T.join(' '));
    O.transicao(g, res === 'sim' || res === 'simMas' ? 'concluido' : 'frustrado', cap, `desfecho da cena: ${({ sim: 'sim', simMas: 'sim, mas', nao: 'não', naoEPior: 'não, e pior' })[res]}`);
    if (g.pai) { const pai = O.porId(g.pai); if (pai && !FINAIS.has(pai.estado)) O.tentativa(pai, res, cap, res === 'sim' ? 0 : 1, T[0] || ''); }
    // reavalia tudo: concluído, impossível, suspenso, alterado…
    reg(O.atualizar(m, cap, `${tipo}`));
    // alterações (informação nova muda o objetivo): mandante descoberto → expor
    const md = (O._porChave().get('mandante') || []).find((x) => x.chave === 'mandante' && x.estado === 'concluido') /* MN-L07: pelo índice por chave, na ordem da lista */;
    if (md && !O.existeChave('expor')) { const n = criar({ chave: 'expor', dono: 'G', escala: 'medio', descricao: 'expor o ancião Kiyoshi diante do conselho', condicao: cf('verdade', 'exposto'), prioridade: 9, valor: 9, oponentes: ['X'], semAbandono: true }, cap, 'o mandante tinha nome'); n.substitui = md.id; }
    if ((O._porChave().get('imperio') || []).some((x) => x.chave === 'imperio' && x.estado === 'concluido') && !O.existeChave('imperio2')) criar({ chave: 'imperio2', dono: 'G', escala: 'longo', descricao: 'levar esse lugar para outros mundos', condicao: cf('nunca'), prioridade: 6, valor: 10 }, cap, 'o primeiro lugar estava de pé');
    const kx = (O._porChave().get('controlarHerdeiro') || []).find((x) => x.chave === 'controlarHerdeiro' && x.estado === 'concluido');
    if (kx && !O.existeChave('liberdade')) criar({ chave: 'liberdade', dono: 'G', escala: 'medio', descricao: 'recuperar a liberdade diante do conselho', condicao: cf('verdade', 'exposto'), prioridade: 9, valor: 9, oponentes: ['X'], semAbandono: true }, cap, 'o conselho tinha conseguido o que queria');
    // Geto rompeu: o rival passa a ter um objetivo oposto, e o herói, um objetivo de impedir
    if (m.geto.rompeu && !O.existeChave('getoOposto')) { criar({ chave: 'getoOposto', dono: 'A', escala: 'longo', descricao: 'provar, à força, que estava certo sobre o mundo', condicao: cf('verdade', 'getoVenceu'), impossivel: cf('verdade', 'getoContido'), prioridade: 7, valor: 9 }, cap, 'a terceira recusa'); criar({ chave: 'conterGeto', dono: 'G', escala: 'medio', descricao: 'impedir que Geto machuque alguém', condicao: cf('verdade', 'getoContido'), prioridade: 7, valor: 9, oponentes: ['A'], semAbandono: true }, cap, 'o amigo virou ameaça'); }
    garantirMedios(cap);
    return { resultado: res, textos: T };
  }

  /** Promessa feita numa conversa (vira objetivo com prazo e testemunha). */
  function prometer(o, cap) {
    if (O.abertos((g) => g.tipo === 'promessa').length >= 1 || !PROMESSAS[o] || !pode('promessa', 2)) return null;
    marca('promessa');
    // v2.6 · 4.3: a quem se prometeu fica num campo próprio e entra na frase com regência ("prometeu a Yaga não usar…"), não entre parênteses
    const desc = escolher(PROMESSAS[o], 'prom' + o);
    return criar({ tipo: 'promessa', dono: 'G', para: o, paraNome: nomes[o], escala: 'curto', descricao: desc, condicao: cf('promessa', desc), prazo: cap + 2 + Math.floor(rnd() * 3), prioridade: 6, valor: 5 }, cap, 'dito em voz alta, diante de testemunha');
  }
  /** No começo de cada capítulo: promessas podem ser cumpridas; as vencidas são cobradas. */
  function inicioCapitulo(cap) {
    m.cap = cap;
    for (const p of O.abertos((g) => g.tipo === 'promessa')) {
      if (cap <= p.prazo && rnd() < (P.G.ferido ? 0.2 : 0.45)) { m.promessasCumpridas.add(p.descricao); if (GANCHO.cumprida) GANCHO.cumprida(p, cap); else rel(p.para, 'G').confianca = Math.min(10, rel(p.para, 'G').confianca + 2); } // v4.87 · P05-F-01: com o gancho, a mudança passa pelo registro com causa
    }
    const ts = reg(O.atualizar(m, cap, 'o tempo passou'));
    for (const t of ts) if (t.tipo === 'promessa' && t.para === 'frustrado') { const p = O.porId(t.id); const r = rel(p.para, 'G'); r.confianca = Math.max(-10, r.confianca - 2); r.afeto = Math.max(-10, r.afeto - 1); }
    garantirMedios(cap);
  }
  /** Decisão (sequela): reação → dilema → decisão; cria o objetivo longo uma única vez, depois escolhe o foco. */
  function decidir(cap) {
    const longo = criarLongo(cap);
    if (longo) return { textos: [] };
    garantirMedios(cap);
    const foco = paiConversa();
    return { textos: foco ? [`Pesou as opções uma por uma e escolheu: antes de tudo, ${foco.descricao}.`] : [] };
  }
  /** Sequela de uma cena: reação, dilema e decisão a partir do desfecho. */
  function sequela(g, res) {
    if (!g) return [];
    const bom = res === 'sim' || res === 'simMas';
    const reacao = bom ? escolher(['Sentiu um alívio que não esperava.', 'Por dentro, alguma coisa ficou mais leve.', 'Quase sorriu.'], 'reacB') : escolher(['A frustração ficou presa na garganta.', 'Ficou com raiva — de si mesmo, mais do que de qualquer um.', 'O peso voltou para os ombros.'], 'reacM');
    const pai = g.pai && O.porId(g.pai); /* MN-L07: busca binária, mesmo objetivo */
    if (!pai || FINAIS.has(pai.estado)) return [reacao];
    const dilema = bom ? `Podia parar ali e comemorar, ou aproveitar o embalo para ${pai.descricao}.` : `Podia desistir de ${pai.descricao}, ou tentar de outro jeito.`;
    const decisao = bom ? 'Escolheu seguir em frente.' : pai.falhas >= 2 ? 'Decidiu mudar de método; o de sempre já não servia.' : 'Decidiu tentar de novo, com mais cuidado.';
    return [reacao, dilema, decisao];
  }

  /** Diretor: tipo de arco do próximo capítulo pelo objetivo mais urgente (D4), sem repetir os 2 últimos. */
  let viesRitmo = null; // Fase 5: o diretor de ritmo puxa a escolha do arco para a curva-alvo
  function arcoUrgente(ultimos, decisor = null) {
    const cand = [];
    // variedade: arcos repetidos nos últimos capítulos perdem prioridade (os 2 últimos ficam de fora)
    const add = (tipo, u) => { if (!ultimos.slice(-2).includes(tipo)) cand.push([tipo, u - 1.5 * ultimos.filter((x) => x === tipo).length + (viesRitmo ? viesRitmo(tipo) : 0)]); };
    const ab = O.abertos((g) => g.dono === 'G' && g.escala !== 'curto');
    for (const g of ab) {
      const u = O.urgencia(g, m.cap);
      if (g.chave === 'toji') add('dano', u + 1);
      else if (g.chave === 'mandante') add('investigacao', u);
      else if (g.chave === 'expor' || g.chave === 'liberdade') add(g.chave === 'liberdade' && m.pistas < PISTAS.length ? 'investigacao' : 'politica', u + 2);
      else if (g.chave === 'conterGeto') add('contencao', u + 1);
      else if (g.chave === 'maldicoes') add('luta', u);
      else if (g.chave === 'mentor') add('treino', u);
      else if (g.chave === 'preparo') add('reino', u);
      else if (g.chave?.startsWith('dom')) add('treino', u);
      else if (g.chave?.startsWith('aliado')) add('aliado', u);
      else if (g.chave === 'fenda' || g.chave === 'atravessar') add('reino', u);
    }
    if (O.porChave('recrutar')) add('ardil', 5);
    add('conversa', 3);
    if (m.toji === 'ativo' && m.tojiEncontros === 0) add('dano', 7);
    cand.sort((a, b) => b[1] - a[1] + (rnd() - 0.5) * 2);
    if (decisor && cand.length) return decisor(cand) || cand[0][0]; // v4.23 · BUG-023: quem decide é o protagonista (deliberador dos agentes)
    return cand[0]?.[0] || 'conversa';
  }

  /** Assuntos vivos para as falas e os pensamentos (D1: fatos do capítulo e objetivos em aberto). */
  function assuntos() {
    const L = [];
    if (m.tojiEncontros > 0 && m.toji === 'ativo') L.push(['m', 'contrato', [`ainda está valendo`, `já trouxe aquele homem ${m.tojiEncontros === 1 ? 'uma vez' : NUM[Math.min(12, m.tojiEncontros)] + ' vezes'}`, `tem o nome do herdeiro`, m.pistas ? `deixou ${NUM[m.pistas]} pistas pelo caminho` : 'não deixou pista nenhuma ainda']]);
    if (m.pistas > 0 && m.pistas <= PISTAS.length) L.push(['f', 'última pista', [`aponta para dentro da família`, `foi achada ${m.pistas === 1 ? 'no templo' : 'longe do templo'}`, `diz que ${PISTAS[m.pistas - 1][1]}`]]);
    const t = tecAtual(); if (t) L.push(['m', t, [`já aguenta ${NUM[Math.min(12, 3 + m.controle[t])]} respirações`, `ainda falha quando o cansaço chega`, `está mais firme do que na semana passada`]]);
    if (O.porChave('recrutar')) L.push(['f', 'proposta do Geto', [`continua de pé`, m.geto.propostas ? `já foi recusada ${m.geto.propostas === 1 ? 'uma vez' : NUM[m.geto.propostas] + ' vezes'}` : 'ainda nem foi feita direito', 'parece gentil demais para ser só gentileza']]);
    for (const p of O.abertos((g) => g.tipo === 'promessa')) L.push(['f', `promessa de ${p.descricao}${p.paraNome ? ' a ' + p.paraNome : ''}`, [`vence em poucos dias`, `ainda está de pé`, `foi feita diante de testemunha`]]);
    if (m.suspeita >= 2 && !m.exposto) L.push(['f', 'desconfiança do ancião', [`cresce a cada dia`, `já virou anotação num caderno`, `vai virar problema`]]);
    if (m.fenda > 0) L.push(['f', 'fenda no ar', [`aparece mais vezes agora`, `reage aos Seis Olhos`, m.passagem ? 'já foi atravessada uma vez' : 'ainda não foi atravessada']]);
    return L;
  }
  // antagonistas só falam do que é deles (Toji: o contrato; Geto: a proposta; Kiyoshi: o clã e a desconfiança)
  const DE = { A2: ['contrato'], A: ['proposta do Geto', 'fenda no ar'], X: ['desconfiança do ancião', 'contrato', 'última pista'] };
  function falaDeFato(quem) { let L = assuntos(); if (DE[quem]) L = L.filter((x) => DE[quem].includes(x[1])); return L.length ? escolher(L, 'assuntoVivo', { efemero: true }) : null; } // os assuntos são listas novas a cada fala

  /** Narra as transições pendentes (concluído, suspenso, alterado…) e limpa a fila. */
  function narrarPendentes() {
    const out = [];
    while (transicoes.length) { const t = transicoes.shift(); if (t.escala === 'curto' && t.tipo !== 'promessa') continue; const f = narrarTransicao(t, nomes, escolher); if (f) out.push({ texto: f, t }); }
    return out;
  }
  /** Objetivo em foco para um tipo de arco (para o título e a orientação). */
  function foco(tipo) {
    const mapa = { luta: ['maldicoes'], contencao: ['conterGeto'], dano: ['toji'], investigacao: ['mandante'], politica: ['expor'], treino: ['domInfinito', 'domAzul', 'domVermelho', 'mentor'], aliado: ['aliadoB2', 'aliadoB', 'aliadoM'], reino: ['preparo', 'atravessar', 'fenda'] }[tipo] || [];
    for (const k of mapa) { const g = O.porChave(k); if (g) return g; }
    return paiConversa();
  }
  function alvoAliado() { const g = O.abertos((x) => x.chave?.startsWith('aliado'))[0]; return g ? g.chave.slice(6) : ALIADOS.find((x) => !m.aliados.has(x)) || 'B2'; }
  function inicializar() { garantirMedios(1); transicoes.length = 0; }

  return exporEstado({ definirGancho: (k, f) => { GANCHO[k] = f; }, FABRICAS, nomes, criar, registrar: (...ts) => { for (const t of ts) if (t) transicoes.push(t); }, O, mundo: m, foco, alvoAliado, iniciarCena, resolverCena, prometer, inicioCapitulo, decidir, sequela, arcoUrgente, definirViesRitmo: (f) => { viesRitmo = f; }, assuntos, falaDeFato, narrarPendentes, criarLongo, garantirMedios, inicializar, necessidade, rel }, { O, m, transicoes, necessidade, nomes }, { /* v4.44: nomes dos personagens gerados pela saga entram no checkpoint */ viesRitmo: [() => viesRitmo, (x) => { viesRitmo = x; }] });
}
