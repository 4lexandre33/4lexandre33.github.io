/**
 * Obstáculos passivos, oposição ativa e gatilhos (Parte 23, faixas 156–158).
 *
 * Obstáculo passivo: não tem vontade (físico, recursos, regras, interno, informação, acaso).
 * Oposição ativa: um agente com motivo próprio que age contra o objetivo (antagonista, rival, oposição por cuidado,
 * instituição), com graus de ação que sobem quando ele perde (adaptação).
 * Cada obstáculo tem ficha: classe, força, como se vence (contornar, superar, aceitar), custo e o que revela.
 * Gatilho: o que põe a cena em movimento (prazo, ameaça, informação nova, chegada, consequência, lembrança…).
 * Textos escritos para o motor.
 */

import { exporEstado, escalarRng } from './serializacao.js';
export const CLASSES = {
  P1: 'físico', P2: 'recursos', P3: 'regras', P4: 'interno', P5: 'informação', P6: 'acaso',
  A1: 'antagonista', A2: 'rival', A3: 'oposição por cuidado', A4: 'instituição',
};

// [classe, força 1–3, apresentação, {como: texto da vitória}, texto da derrota, o que revela]
const O = (classe, forca, texto, vence, falha, revela) => ({ classe, forca, ativo: classe.startsWith('A'), texto, vence, falha, revela });
export const OBSTACULOS = {
  treino: [
    O('P4', 2, 'O cansaço chegou antes da técnica: as mãos já não obedeciam direito.', { superar: 'insistiu mais uma vez, e depois outra, até o corpo ceder primeiro', aceitar: 'parou, respirou e recomeçou mais devagar' }, 'o cansaço ganhou dessa vez', 'teimosia'),
    O('P3', 2, 'A técnica tinha um limite que ninguém explicava: passava de certo ponto e se desfazia.', { contornar: 'mudou o jeito de segurar a energia, em vez de forçar mais', aceitar: 'trabalhou dentro do limite e o empurrou só um pouco' }, 'o limite continuou onde estava', 'inteligência'),
    O('P4', 2, 'O medo de errar diante do professor travava cada movimento.', { superar: 'fingiu que ninguém olhava e fez assim mesmo', aceitar: 'errou na frente de todos e continuou' }, 'o medo segurou as mãos dele', 'orgulho'),
    O('A3', 2, 'Yaga proibiu o exercício mais perigoso, para o próprio bem dele.', { contornar: 'treinou a parte permitida até ela virar a proibida', superar: 'provou que aguentava, e Yaga cedeu um palmo' }, 'a proibição ficou de pé', 'respeito'),
  ],
  investigacao: [
    O('P1', 2, 'A porta do arquivo estava trancada, e a chave ficava com o conselho.', { contornar: 'entrou pela janela dos fundos, que ninguém lembrava de fechar', superar: 'esperou a troca dos guardas e passou' }, 'a porta continuou fechada', 'ousadia'),
    O('P5', 2, 'Os registros tinham páginas arrancadas, justo nos anos que importavam.', { contornar: 'achou a mesma informação nas contas da cozinha', superar: 'reconstruiu as datas pelas marcas que sobraram' }, 'as páginas que faltavam levaram a resposta', 'paciência'),
    O('P5', 3, 'Todo mundo que sabia de alguma coisa tinha motivo para mentir.', { contornar: 'comparou as mentiras e achou o ponto em que elas não batiam', superar: 'pressionou o mais fraco até ele falar' }, 'as mentiras se sustentaram', 'astúcia'),
    O('A4', 2, 'O clã vigiava cada passo do herdeiro fora do horário.', { contornar: 'usou a hora do banho dos guardas', superar: 'saiu à vista de todos, como se tivesse permissão' }, 'os vigias o mandaram de volta', 'audácia'),
  ],
  percepcao: [O('P6', 1, 'Um barulho no corredor quebrou a concentração bem na hora.', { superar: 'fechou os olhos e voltou a procurar o fio da energia' }, 'a concentração não voltou', 'foco')],
  conversa: [
    O('P4', 2, 'As palavras certas não vinham: falar do que sentia nunca tinha sido fácil.', { superar: 'disse do jeito torto mesmo', contornar: 'falou de outra coisa até chegar onde queria' }, 'a conversa ficou na superfície', 'vulnerabilidade'),
    O('A3', 2, 'O outro não queria falar daquilo, e deixou isso bem claro.', { contornar: 'esperou o silêncio fazer o trabalho', superar: 'insistiu com cuidado' }, 'a conversa não foi adiante', 'paciência'),
  ],
  pausa: [O('P2', 1, 'Não havia tempo: alguém sempre chamava antes de a conversa engrenar.', { contornar: 'arrumou um canto onde ninguém procurava' }, 'chamaram antes da hora', 'cuidado')],
  alianca: [
    O('P4', 2, 'A desconfiança era dos dois lados, e nenhum queria ceder primeiro.', { superar: 'cedeu primeiro', contornar: 'propôs uma tarefa pequena, para testar' }, 'cada um voltou para o seu lado', 'confiança'),
    O('A4', 2, 'O clã não aprovava amizades fora da família.', { contornar: 'encontrou o outro longe da casa', superar: 'disse ao conselho que a escolha era dele' }, 'o clã cortou o encontro', 'independência'),
  ],
  politica: [
    O('A4', 3, 'O conselho já tinha decidido antes de ouvi-lo; a reunião era só formalidade.', { contornar: 'falou com cada ancião separado, antes da votação', superar: 'levantou a voz na sala e obrigou todos a ouvir' }, 'o conselho votou como planejado', 'coragem'),
    O('P3', 3, 'A tradição dizia que um herdeiro daquela idade não tinha voz.', { contornar: 'usou uma regra mais antiga ainda', superar: 'quebrou a tradição diante de todos' }, 'a tradição falou mais alto', 'rebeldia'),
  ],
  segredo: [O('P5', 2, 'Guardar o segredo exigia mentir para quem ele gostava.', { aceitar: 'mentiu, e o gosto ruim ficou', contornar: 'contou só a metade verdadeira' }, 'o segredo escapou', 'lealdade')],
  proposta: [O('A1', 2, 'Geto sabia exatamente o que dizer, e cada palavra fazia sentido.', { superar: 'segurou a recusa mesmo sem ter resposta melhor', contornar: 'mudou de assunto antes de ceder' }, 'a ideia ficou plantada', 'convicção')],
  ameaca: [O('A1', 2, 'A ameaça vinha de alguém que tinha poder para cumpri-la.', { superar: 'não abaixou os olhos', contornar: 'deixou o outro acreditar que tinha vencido' }, 'a ameaça fez efeito', 'firmeza')],
  luta: [
    O('A1', 3, 'O inimigo era mais rápido do que qualquer coisa que ele já tinha visto.', { superar: 'aguentou até achar o ritmo do outro', contornar: 'mudou o terreno para onde a velocidade não ajudava' }, 'a velocidade do outro decidiu', 'coragem'),
    O('P1', 2, 'O lugar era estreito demais para usar a técnica sem derrubar tudo.', { contornar: 'atraiu o inimigo para o pátio', aceitar: 'lutou pequeno, sem a técnica grande' }, 'o espaço apertado o prendeu', 'controle'),
  ],
  portal: [
    O('P3', 3, 'A fenda não obedecia a regra nenhuma conhecida.', { contornar: 'observou até achar um padrão nas aberturas', superar: 'forçou os Seis Olhos até doer' }, 'a fenda fechou sem explicação', 'curiosidade'),
    O('P2', 2, 'Faltava energia para manter a passagem aberta mais que um instante.', { contornar: 'dividiu o esforço com os outros', superar: 'gastou tudo o que tinha' }, 'a energia acabou antes', 'sacrifício'),
  ],
  viagem: [
    O('P1', 2, 'A chuva transformou a estrada num rio de lama.', { superar: 'seguiu a pé, com a água pela canela', contornar: 'cortou caminho pelo morro' }, 'a estrada os fez voltar', 'persistência'),
    O('P2', 1, 'O dinheiro não dava para a passagem de todos.', { contornar: 'trocou um favor pela viagem', aceitar: 'dividiu a viagem em duas levas' }, 'alguém ficou para trás', 'generosidade'),
  ],
  cura: [O('P4', 2, 'Ele não queria admitir o quanto estava machucado.', { superar: 'deixou Shoko ver o ferimento inteiro', aceitar: 'admitiu, a contragosto' }, 'o ferimento piorou escondido', 'orgulho')],
};

/** Graus de ação da oposição ativa (A5) — sobem quando o oponente perde (adaptação, A6). */
export const GRAUS = ['vigiar de longe', 'atrasar', 'esconder o que sabe', 'enganar', 'ameaçar', 'coagir', 'sabotar', 'atacar', 'atacar sem aviso, onde ele se sentia seguro'];
const ADAPTA = {
  A2: ['Toji tinha mudado de tática: agora vinha quando ninguém esperava.', 'Depois da última vez, Toji passou a estudar os horários da casa.', 'Toji já não atacava de frente; preferia cansar a presa antes.'],
  A: ['Geto mudou o tom: já não convidava, mostrava o que acontecia com quem ficava sozinho.', 'Depois da recusa, Geto passou a falar com os outros, não com ele.'],
  X: ['Kiyoshi parou de discutir no conselho e começou a decidir pelas costas.', 'Depois da derrota na sala, Kiyoshi passou a mexer com quem estava perto do herdeiro.'],
};

/** Gatilhos (G2/G3): tipo, origem e uma frase opcional. */
export const GATILHOS = {
  prazo: { origem: 'externo', frases: ['O prazo estava perto, e ele contava os dias sem querer.', 'Faltava pouco tempo, e isso empurrava tudo para a frente.'] },
  ameaca: { origem: 'externo', frases: ['O perigo da véspera ainda estava solto por aí.', 'Ninguém dizia em voz alta, mas a ameaça continuava de pé.'] },
  informacao: { origem: 'externo', frases: ['A pista nova não o deixava em paz.', 'O que tinha descoberto mudava a ordem das coisas.'] },
  chegada: { origem: 'externo', frases: ['{O} apareceu sem avisar, e o dia mudou de rumo.', 'Foi a chegada de {O} que pôs tudo em movimento.'] },
  consequencia: { origem: 'externo', frases: ['Depois do que tinha acontecido, não dava para ficar parado.', 'O que dera errado antes cobrava uma resposta.'] },
  decisao: { origem: 'interno', frases: ['Tinha decidido de noite, sozinho; agora era fazer.', 'A decisão já estava tomada, só faltava coragem.'] },
  lembranca: { origem: 'interno', frases: ['Uma lembrança da outra vida tinha voltado de manhã e não ia embora.'] },
  convite: { origem: 'externo', frases: ['O convite veio de quem ele menos esperava.'] },
};

export function criarObstaculos(rnd, esc) {
  const usados = []; const graus = {}; const gatilhos = []; const FORA = { chaves: [], n: 0, ativos: 0, passivos: 0, vencidos: 0, porClasse: {}, gatilhos: 0, porGatilho: {}, internos: 0 }; // v4.14 · BUG-031: o que já foi para o frio
  /** Escolhe um obstáculo para a cena (por tipo; oposição ativa quando há oponente). */
  function para(tipo, contra) {
    const L = OBSTACULOS[tipo]; if (!L) return null;
    let c = L; if (contra) { const at = L.filter((o) => o.ativo); if (at.length) c = at; }
    const o = esc(c, 'obst' + tipo);
    return { ...o, tipo, contra: contra || null };
  }
  /** Resolve: como foi vencido (ou não), conforme o desfecho da cena. */
  function resolver(o, resultado, cap) {
    const venceu = resultado === 'sim' || resultado === 'simMas';
    const comos = Object.keys(o.vence); const como = esc(comos, 'como' + o.classe);
    const texto = venceu ? o.vence[como] : o.falha;
    usados.push({ cap, tipo: o.tipo, classe: o.classe, nome: CLASSES[o.classe], ativo: o.ativo, forca: o.forca, venceu, como: venceu ? como : null, revela: o.revela, contra: o.contra });
    return { venceu, como, texto };
  }
  /** Oposição que aprende (A6): cada derrota do oponente sobe um grau e pode render uma frase de adaptação. */
  function adaptar(id) { graus[id] = (graus[id] || 0) + 1; const L = ADAPTA[id]; return { grau: GRAUS[Math.min(GRAUS.length - 1, graus[id])], frase: L ? esc(L, 'adapta' + id) : null }; }
  const grau = (id) => GRAUS[Math.min(GRAUS.length - 1, graus[id] || 0)];
  function gatilho(tipo, cap, cena, vars = {}) { const g = GATILHOS[tipo]; if (!g) return null; gatilhos.push({ cap, cena, tipo, origem: g.origem }); return esc(g.frases, 'gat' + tipo).replace('{O}', vars.O || 'alguém'); }
  function resumo() {
    const porClasse = { ...FORA.porClasse }; let ativos = FORA.ativos, passivos = FORA.passivos, vencidos = FORA.vencidos;
    for (const u of usados) { porClasse[u.nome] = (porClasse[u.nome] || 0) + 1; u.ativo ? ativos++ : passivos++; if (u.venceu) vencidos++; }
    const porGatilho = { ...FORA.porGatilho }; for (const g of gatilhos) porGatilho[g.tipo] = (porGatilho[g.tipo] || 0) + 1;
    return { obstaculos: FORA.n + usados.length, ativos, passivos, vencidos, porClasse, graus: Object.fromEntries(Object.entries(graus).map(([k, v]) => [k, GRAUS[Math.min(GRAUS.length - 1, v)]])), gatilhos: FORA.gatilhos + gatilhos.length, porGatilho, internos: FORA.internos + gatilhos.filter((g) => g.origem === 'interno').length };
  }
  /** v4.14 · BUG-031: obstáculos e gatilhos de capítulos ≤ ateCap vão para o frio (o resumo fica pelas somas; a lista volta por todos()). */
  function compactar(ateCap, frio) {
    if (!frio) return 0; let a = 0; while (a < usados.length && usados[a].cap <= ateCap) a++; let b = 0; while (b < gatilhos.length && gatilhos[b].cap <= ateCap) b++;
    if (!a && !b) return 0; const u = usados.splice(0, a), g = gatilhos.splice(0, b);
    for (const x of u) { FORA.n++; FORA.porClasse[x.nome] = (FORA.porClasse[x.nome] || 0) + 1; x.ativo ? FORA.ativos++ : FORA.passivos++; if (x.venceu) FORA.vencidos++; }
    for (const x of g) { FORA.gatilhos++; FORA.porGatilho[x.tipo] = (FORA.porGatilho[x.tipo] || 0) + 1; if (x.origem === 'interno') FORA.internos++; }
    const k = String(ateCap); frio.gravar('obst', k, { u, g }); FORA.chaves.push(k); return a + b;
  }
  const todos = (frio) => { const u = [], g = []; for (const k of FORA.chaves) { const x = frio.ler('obst', k); u.push(...x.u); g.push(...x.g); } return { usados: [...u, ...usados], gatilhos: [...g, ...gatilhos] }; };
  /** Obstáculo do catálogo grande (Parte 24): ficha com classe, força e modos de vencer. */
  function doCatalogo(it, tipo) {
    const V = { contornar: 'achou outro jeito de passar', superar: 'insistiu até passar', aceitar: 'aceitou o limite e seguiu com o que tinha' };
    return { classe: it.classe, forca: it.forca, ativo: it.ativo, texto: it.texto.charAt(0).toUpperCase() + it.texto.slice(1) + '.', vence: Object.fromEntries(it.vencer.map((k) => [k, V[k]])), falha: esc(['o obstáculo venceu dessa vez', 'não houve jeito de passar', 'o caminho continuou fechado'], 'falhaCat'), revela: '', tipo, contra: null, id: it.id };
  }
  return exporEstado({ doCatalogo, graus, para, resolver, adaptar, grau, gatilho, resumo, usados, lista: gatilhos, compactar, todos }, { usados, graus, gatilhos, FORA }, {});
}
