/**
 * E1–E9 · Acontecimentos (eventos) da história.
 *
 * Um acontecimento é "algo que muda" na história: alguém faz, diz, descobre, chega, morre,
 * ou o mundo muda sozinho (a chuva começa, o chão treme). O motor acha cada um e responde:
 *
 *   o quê      tipo e subtipo (combate, chegada, morte, revelação, decisão...)
 *   quem       agente (quem faz) e alvo (com quem ou com o quê)
 *   onde       o lugar citado na frase ou o lugar em vigor na cena
 *   quando     a marca de tempo ("naquela noite", "três dias depois") e a ordem:
 *              agora, antes (analepse, Genette) ou depois (prolepse)
 *   como       modo de existência (Bremond): aconteceu, negado, tentado, possível,
 *              planejado, iminente; frequência: uma vez ou repetido por hábito
 *   por quê    ligações de causa e consequência entre acontecimentos
 *   peso       núcleo (muda o rumo, Barthes/Chatman) ou catálise (preenche a cena)
 *
 * Acontecimentos ditos por uma personagem dentro da fala saem como "relatados".
 * Acontecimentos nomeados por substantivo ("a batalha", "o funeral") vêm do catálogo.
 */
import { formas, semCliticos } from './conjugar.js';
import { tempoDe } from './preprocessar.js';
import { u } from './re.js';
import { analisarPalavra, lexicoCarregado, SENTIDO_PARA_EVENTO, relacoesCarregadas, relacoesDe } from './lexico-grande.js';

const lista = (s) => s.trim().split(/\s+/).filter(Boolean);

/** Tipos de acontecimento, cada um com subtipos e verbos (no infinitivo). */
export const TIPOS_EVENTO = {
  conflito: {
    nome: 'Conflito', cor: '#c92a2a',
    subtipos: {
      ataque: { nome: 'Ataque', v: 'atacar golpear socar chutar esmurrar esfaquear apunhalar cortar decepar atirar disparar acertar investir avançar arremessar estrangular agarrar derrubar empurrar morder arranhar bater espancar' },
      defesa: { nome: 'Defesa', v: 'defender bloquear desviar esquivar aparar proteger recuar resistir contra-atacar' },
      combate: { nome: 'Luta', v: 'lutar duelar combater enfrentar confrontar batalhar brigar guerrear' },
      vitoria: { nome: 'Vitória ou derrota', v: 'vencer derrotar perder render-se capturar dominar subjugar conquistar' },
    },
  },
  movimento: {
    nome: 'Movimento', cor: '#1971c2',
    subtipos: {
      chegada: { nome: 'Chegada', v: 'chegar entrar aparecer surgir voltar retornar regressar irromper adentrar alcançar' },
      partida: { nome: 'Partida', v: 'sair partir ir-se fugir escapar desaparecer sumir abandonar retirar-se afastar-se' },
      deslocamento: { nome: 'Deslocamento', v: 'andar correr caminhar subir descer atravessar saltar pular mergulhar voar seguir perseguir cavalgar nadar rastejar escalar avançar recuar' },
    },
  },
  comunicacao: {
    nome: 'Comunicação', cor: '#2f9e44',
    subtipos: {
      revelacao: { nome: 'Revelação ou confissão', v: 'revelar confessar admitir contar explicar anunciar declarar denunciar expor' },
      promessa: { nome: 'Promessa ou ameaça', v: 'prometer jurar ameaçar avisar alertar desafiar' },
      pedido: { nome: 'Pedido ou ordem', v: 'pedir implorar ordenar mandar exigir convocar chamar' },
      resposta: { nome: 'Resposta ou silêncio', v: 'responder retrucar replicar calar-se silenciar' },
      mentira: { nome: 'Mentira ou segredo', v: 'mentir enganar esconder ocultar disfarçar fingir' },
    },
  },
  mente: {
    nome: 'Virada interior', cor: '#7048e8',
    subtipos: {
      decisao: { nome: 'Decisão', v: 'decidir resolver escolher determinar optar desistir recusar aceitar' },
      descoberta: { nome: 'Descoberta', v: 'descobrir perceber entender compreender reconhecer notar desvendar' },
      lembranca: { nome: 'Lembrança ou esquecimento', v: 'lembrar recordar esquecer' },
      sentimento: { nome: 'Mudança de sentimento', v: 'apaixonar-se odiar perdoar arrepender-se desesperar-se assustar-se acalmar-se' },
    },
  },
  vida: {
    nome: 'Vida e morte', cor: '#212529',
    subtipos: {
      morte: { nome: 'Morte', v: 'morrer matar falecer assassinar executar sacrificar exterminar aniquilar' },
      ferimento: { nome: 'Ferimento', v: 'ferir machucar sangrar desmaiar quebrar adoecer envenenar queimar' },
      cura: { nome: 'Cura, salvamento ou despertar', v: 'curar salvar resgatar socorrer ressuscitar sobreviver acordar despertar' },
      nascimento: { nome: 'Nascimento', v: 'nascer renascer reencarnar' },
      consumo: { nome: 'Comer e beber', v: 'comer beber devorar engolir mastigar provar saborear' },
      corpo: { nome: 'Corpo', v: 'dormir chorar respirar suar bocejar espirrar vomitar tossir' },
    },
  },
  relacao: {
    nome: 'Relação', cor: '#d6336c',
    subtipos: {
      encontro: { nome: 'Encontro', v: 'encontrar reencontrar conhecer achar visitar' },
      aproximacao: { nome: 'Aproximação', v: 'abraçar beijar ajudar aliar-se casar consolar acolher apoiar confiar' },
      ruptura: { nome: 'Ruptura', v: 'trair abandonar separar-se romper expulsar rejeitar humilhar' },
      social: { nome: 'Vida social', v: 'cumprimentar saudar convidar receber hospedar servir obedecer desobedecer' },
      cerimonia: { nome: 'Cerimônia ou festa', v: 'celebrar comemorar festejar enterrar velar coroar brindar dançar' },
    },
  },
  posse: {
    nome: 'Posse e objetos', cor: '#e67700',
    subtipos: {
      ganho: { nome: 'Ganho', v: 'ganhar receber obter conseguir herdar encontrar pegar apanhar' },
      perda: { nome: 'Perda', v: 'perder roubar furtar tomar arrancar destruir' },
      troca: { nome: 'Entrega ou troca', v: 'entregar dar devolver trocar vender comprar oferecer' },
      criacao: { nome: 'Criar ou consertar', v: 'construir criar forjar fabricar consertar costurar pintar escrever desenhar cozinhar' },
      manipulacao: { nome: 'Uso de objeto', v: 'abrir fechar segurar empunhar sacar guardar erguer levantar jogar largar soltar acender apagar' },
    },
  },
  poder: {
    nome: 'Poder e sobrenatural', cor: '#5f3dc4',
    subtipos: {
      uso: { nome: 'Uso de poder', v: 'invocar conjurar lançar ativar canalizar expandir liberar selar amaldiçoar encantar teleportar regenerar' },
      transformacao: { nome: 'Transformação', v: 'transformar-se tornar-se virar evoluir despertar mutar' },
    },
  },
  mundo: {
    nome: 'O mundo muda', cor: '#0c8599',
    subtipos: {
      natureza: { nome: 'Natureza', v: 'chover trovejar ventar nevar amanhecer anoitecer escurecer clarear tremer ruir desabar explodir inundar' },
      mudanca: { nome: 'Mudança', v: 'mudar transformar alterar quebrar rachar derreter congelar apodrecer murchar crescer encolher' },
      inicio_fim: { nome: 'Começo e fim', v: 'começar terminar acabar iniciar encerrar interromper' },
      ocorrencia: { nome: 'Ocorrência', v: 'acontecer ocorrer suceder irromper soar estourar' },
    },
  },
};

/** Causas típicas da narrativa que o WordNet não traz ou traz com outro verbo. */
const CAUSA = {
  matar: ['morrer', 'cair', 'tombar'], assassinar: ['morrer'], envenenar: ['morrer', 'adoecer'], ferir: ['sangrar', 'gemer', 'gritar', 'cair'],
  golpear: ['cair', 'sangrar', 'recuar'], socar: ['cair', 'sangrar', 'recuar'], empurrar: ['cair', 'tropeçar', 'recuar'], atirar: ['cair', 'morrer', 'sangrar'],
  esfaquear: ['sangrar', 'morrer', 'cair'], explodir: ['desabar', 'cair', 'morrer'], ofender: ['chorar', 'calar'], revelar: ['descobrir', 'entender'],
  ameaçar: ['fugir', 'recuar', 'tremer'], assustar: ['gritar', 'fugir', 'tremer'], beijar: ['corar', 'sorrir'], salvar: ['sobreviver', 'agradecer'],
  curar: ['acordar', 'levantar', 'sobreviver'], acordar: ['levantar'], chamar: ['vir', 'responder', 'virar'], perguntar: ['responder', 'calar'],
};

/** Tipos que costumam mudar o rumo da história (núcleos). */
const NUCLEO = new Set([
  'conflito.vitoria', 'conflito.combate', 'movimento.chegada', 'movimento.partida', 'comunicacao.revelacao', 'comunicacao.promessa',
  'mente.decisao', 'mente.descoberta', 'mente.sentimento', 'vida.morte', 'vida.ferimento', 'vida.cura', 'vida.nascimento',
  'relacao.encontro', 'relacao.ruptura', 'relacao.cerimonia', 'relacao.aproximacao', 'posse.perda', 'posse.ganho', 'poder.transformacao', 'mundo.ocorrencia',
]);

/** Subtipo de evento nominal (catálogo) → tipo de acontecimento. */
const NOMINAL = { combate: 'conflito.combate', celebracao: 'relacao.cerimonia', cerimonia: 'relacao.cerimonia', desastre: 'mundo.natureza', jornada: 'movimento.deslocamento', encontro: 'relacao.encontro' };

// Verbos que não contam como acontecimento sozinhos: auxiliares, ligação, percepção corriqueira
const NAO_EVENTO = new Set(['nada', 'corte', 'fora', 'era', 'parte', 'entrada', 'saída', 'volta', 'chegada', 'queda', 'é', 'era', 'foi', 'são', 'eram', 'está', 'estava', 'fora', 'tinha', 'tinham', 'havia', 'ia', 'iam', 'vai', 'vão', 'pode', 'podia']);
const DET = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'pelo', 'pela', 'ao', 'à', 'aos', 'às', 'seu', 'sua', 'seus', 'suas', 'meu', 'minha', 'teu', 'tua', 'nosso', 'nossa', 'este', 'esta', 'esse', 'essa', 'aquele', 'aquela', 'num', 'numa', 'cada', 'outro', 'outra', 'primeiro', 'primeira', 'último', 'última', 'de', 'em', 'com', 'sem', 'para', 'por']);

// partes de um lugar (porta, janela, escada) não definem onde a cena se passa
const PARTE = new Set(lista('porta portão janela parede teto chão piso muro degrau escada corredor telhado grade cerca portas janelas paredes'));
const NEGA = new Set(['não', 'nunca', 'jamais', 'nem', 'tampouco']);
const TENTATIVA = new Set([...formas('tentar'), ...formas('tentar').values()].map((x) => x));
const INTENCAO = new Set([...formas('querer'), ...formas('planejar'), ...formas('pretender'), ...formas('desejar'), ...formas('precisar'), ...formas('dever'), 'ia', 'iam', 'iria', 'iriam', 'vou', 'vai', 'vamos', 'vão']);
const POSSIVEL = new Set([...formas('poder')]);
const HABITO_VERBO = new Set([...formas('costumar')]);
const COMECO = new Set([...formas('começar'), ...formas('passar'), ...formas('voltar')]);

const RE_IMINENTE = u(/\b(prestes a|a ponto de|quase)\s+$/i);
const RE_HABITO = u(/\b(todo dia|todos os dias|toda manhã|todas as manhãs|toda noite|todas as noites|toda vez|sempre que|sempre|costumava|costumavam|frequentemente|às vezes|de vez em quando|habitualmente)\b/i);
const RE_SE = u(/(^|[,;]\s*)(se|caso)\s/i);
const RE_ANTES = u(/\b(anos atrás|meses atrás|dias atrás|tempos atrás|há (muito tempo|anos|meses|dias|séculos)|naquela época|quando (era|eram) (criança|jovem|pequeno|pequena)|outrora|antigamente|no passado|anos antes|dias antes|antes disso)\b/i);
const RE_DEPOIS = u(/\b(anos depois|meses depois|dias depois|no futuro|mais tarde ele saberia|um dia ele|um dia ela)\b/i);

/** Marcas de tempo dentro da frase (a primeira encontrada). */
const RE_QUANDO = u(/\b((na|naquela|nesta|nessa|numa|à|a|ao|pela|de|uma) (manhã|tarde|noite|madrugada|hora|semana|primavera|verão|outono|inverno)( seguinte)?|ao (amanhecer|anoitecer|entardecer|meio-dia|pôr do sol|nascer do sol)|(um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|vinte|cem|alguns|algumas|poucos|poucas|muitos|muitas) (segundos?|minutos?|horas?|dias?|semanas?|meses|anos?|séculos?) (depois|antes|mais tarde|atrás|se passaram|haviam se passado)|(no dia|na noite|na manhã) seguinte|no dia (de|do|da|em que)|naquele (dia|instante|momento|ano)|naquela (época|hora)|de repente|subitamente|então|em seguida|logo depois|logo após|depois|antes|enquanto|ontem|hoje|amanhã|agora|anteontem|nesse instante|neste instante|no mesmo instante|ao mesmo tempo|finalmente|por fim|mais tarde|horas depois|dias depois|anos depois|anos atrás|há (muito tempo|anos|séculos))\b/i);

const RE_CAUSA_ANTES = u(/^\s*(por isso|por causa disso|então|assim|portanto|logo|consequentemente|como resultado|graças a isso|com isso|foi aí que|foi então que|e então)\b/i);
const RE_PORQUE = u(/\b(porque|pois|já que|uma vez que|visto que|por causa d[eoa]s?)\b/i);
const RE_PARA = u(/\b(para|pra) (que )?$/i);
const RE_FEZ = u(/\b(fez com que|fazendo com que|o que fez|o que obrigou|levou a|provocou|causou)\b/i);

// formas regulares que os irregulares do conjugador às vezes não trazem (morreriam, cairiam)
const REG = { ar: ['ariam', 'aram', 'avam', 'asse', 'assem'], er: ['eriam', 'eram', 'iam', 'esse', 'essem'], ir: ['iriam', 'iram', 'iam', 'isse', 'issem'] };

let IDX = null;
function indice() {
  if (IDX) return IDX;
  const verbo = new Map(); // forma → {chave, lema}
  for (const [tipo, t] of Object.entries(TIPOS_EVENTO)) {
    for (const [sub, s] of Object.entries(t.subtipos)) {
      for (const lema of lista(s.v)) {
        const l = lema.replace(/-se$/, '');
        const m = l.match(/^(.*)(ar|er|ir)$/);
        const extra = m ? REG[m[2]].map((x) => m[1] + x) : [];
        for (const f of [...formas(lema), ...extra]) {
          if (f.length < 3) continue;
          if (!verbo.has(f)) verbo.set(f, { chave: `${tipo}.${sub}`, lema: lema.replace(/-se$/, '') });
        }
      }
    }
  }
  IDX = { verbo };
  return IDX;
}

function tokens(texto) {
  const out = [];
  const re = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
  let m;
  while ((m = re.exec(texto))) out.push({ t: m[0], w: m[0].toLowerCase(), ini: m.index, fim: m.index + m[0].length });
  return out;
}

/** Trechos de fala dentro de uma frase de diálogo (entre travessões ou aspas). */
function trechosDeFala(texto, tipo) {
  const out = [];
  for (const m of texto.matchAll(/[“"«]([^”"»]*)[”"»]/g)) out.push([m.index, m.index + m[0].length]);
  if (tipo === 'dialogo' && /^\s*[—–-]/.test(texto)) {
    // — fala — disse ele. — mais fala
    const partes = [...texto.matchAll(/\s*[—–]\s*/g)].map((m) => m.index);
    partes.push(texto.length);
    for (let k = 0; k < partes.length - 1; k += 2) out.push([partes[k], partes[k + 1]]);
  }
  return out;
}

const PRON = { ele: 'm', ela: 'f', eles: 'm', elas: 'f' };
const PRIMEIRA = /(ei|i|ava|ia|ou|o)$/;

/**
 * Acha os acontecimentos de um texto já analisado.
 * @param {Array} frases       frases do resultado (com funções e entidades)
 * @param {object} ident       saída de identificarPersonagens
 * @param {object|null} mundo  saída de reconhecerMundo
 * @param {object} narrador    { pessoa }
 */
export function extrairEventos(frases, ident, mundo, narrador) {
  const I = indice();
  const eventos = [];
  const genero = ident.genero || new Map();
  let lugarDaCena = null;
  let cena = 0;
  let ultimoAgente = null;
  let ultimoNomeado = null;
  let ultimoPorGenero = { m: null, f: null };
  const posicoes = new Map(); // personagem → lugar
  const historicoPos = [];

  frases.forEach((f, iF) => {
    if (f.tipo === 'quebra' || f.tipo === 'titulo') {
      cena++;
      lugarDaCena = null;
      ultimoAgente = null;
      return;
    }
    const texto = f.texto;
    const toks = tokens(texto);
    const ments = (mundo ? mundo.mencoesPorFrase[iF] : []).map((m) => ({ ...m, a: m.ini - f.inicio, b: m.fim - f.inicio }));
    const falas = trechosDeFala(texto, f.tipo);
    const naFala = (pos) => falas.some(([a, b]) => pos >= a && pos < b);
    const lugarNaFrase = ments.find((m) => m.categoria === 'lugar' && !PARTE.has(m.nome) && !naFala(m.a));
    if (lugarNaFrase) lugarDaCena = lugarNaFrase.nome;
    const quandoM = texto.match(RE_QUANDO);
    const quando = quandoM && !naFala(quandoM.index) ? quandoM[0].toLowerCase() : null;
    const habito = RE_HABITO.test(texto);
    const antesTxt = RE_ANTES.test(texto);
    const depoisTxt = RE_DEPOIS.test(texto);
    const dentroLembranca = f.funcoes && f.funcoes.expor && f.funcoes.expor.ativo && f.funcoes.expor.subtipo === 'antecedente';
    const daFrase = [];

    for (let k = 0; k < toks.length; k++) {
      const { t, w, ini } = toks[k];
      if (/^[A-ZÀ-Ý]/.test(t) && k > 0) continue; // nome próprio
      const b = semCliticos(w);
      if (NAO_EVENTO.has(b)) continue;
      let hit = I.verbo.get(w) || I.verbo.get(b);
      if (!hit && lexicoCarregado() && b.length > 3 && !/^[A-ZÀ-Ý]/.test(t)) {
        // léxico grande: verbo fora das listas, pelo sentido do WordNet (só forma conjugada)
        const a = analisarPalavra(b);
        const ch = a && a.codigo === 'V' && !a.inferido && a.flexao === 'conjugado' && SENTIDO_PARA_EVENTO[a.sentido];
        if (ch && !/(ado|ada|ados|adas|ido|ida|idos|idas)$/.test(b)) hit = { chave: ch, lema: a.lema, lexico: true };
      }
      if (!hit) continue;
      const ant = toks[k - 1]?.w || '';
      // "a luta", "o corte", "um salto": substantivo, não verbo ("ele a viu" continua verbo)
      if (DET.has(ant)) {
        const clitico = /^(o|a|os|as)$/.test(ant) && toks[k - 2] && /^(ele|ela|eu|você|nós|eles|elas|não|nunca|já|se|que|[A-ZÀ-Ý])/.test(toks[k - 2].t);
        if (!clitico) continue;
      }
      // particípio depois de "tinha/havia" é mais-que-perfeito composto (antes)
      const aux = toks[k - 1] && /^(tinha|tinham|havia|haviam|tivera|houvera)$/.test(ant);
      const tempo = aux ? 'mais_que_perfeito' : tempoDe(b);
      // gerúndio e infinitivo soltos contam como parte do acontecimento principal, a não ser que sejam o único
      const forma = /(ndo)$/.test(b) ? 'gerundio' : /(ar|er|ir|or)$/.test(b) ? 'infinitivo' : 'finito';

      // modo de existência (Bremond)
      const janela = toks.slice(Math.max(0, k - 3), k).map((x) => x.w);
      let modo = 'aconteceu';
      const ninguem = janela.some((x) => x === 'ninguém' || x === 'nada' || x === 'nenhum' || x === 'nenhuma');
      if (ninguem || janela.some((x) => NEGA.has(x))) modo = 'negado';
      else if (janela.some((x) => TENTATIVA.has(x))) modo = 'tentado';
      else if (RE_IMINENTE.test(texto.slice(0, ini))) modo = 'iminente';
      else if (janela.some((x) => INTENCAO.has(x)) || RE_PARA.test(texto.slice(Math.max(0, ini - 12), ini))) modo = 'planejado';
      else if (janela.some((x) => POSSIVEL.has(x)) || tempo === 'futuro_pret' || /(asse|esse|isse|assem|essem|issem)$/.test(b) || RE_SE.test(texto.slice(0, ini).split(/[.;]/).pop())) modo = 'possível';
      if (forma === 'infinitivo' && modo === 'aconteceu') {
        // infinitivo depois de "começou a", "voltou a": acontece; senão é complemento de outro verbo
        if (!janela.some((x) => COMECO.has(x))) modo = 'planejado';
      }
      if (forma === 'gerundio' && modo === 'aconteceu' && daFrase.length) continue;
      const frequencia = habito || janela.some((x) => HABITO_VERBO.has(x)) || (tempo === 'imperfeito' && RE_HABITO.test(texto)) ? 'habitual' : 'singular';

      // ordem: antes / agora / depois
      let ordem = 'agora';
      if (tempo === 'mais_que_perfeito' || antesTxt || dentroLembranca) ordem = 'antes';
      else if (depoisTxt || (tempo === 'futuro_pret' && /\b(mais tarde|um dia|anos depois)\b/i.test(texto))) ordem = 'depois';

      // agente: menção de personagem/criatura antes do verbo; senão pronome; senão sujeito anterior
      const antesDoVerbo = ments.filter((m) => m.b <= ini && ['personagem', 'criatura'].includes(m.categoria));
      let agente = null;
      const ultimaAntes = antesDoVerbo[antesDoVerbo.length - 1];
      // não pega quem está depois de uma preposição ("olhou para Teo"): checa a palavra antes da menção
      if (ultimaAntes) {
        const antMen = texto.slice(Math.max(0, ultimaAntes.a - 6), ultimaAntes.a).toLowerCase();
        if (!/\b(para|pra|com|de|a|ao|contra|sobre|sem)\s*$/.test(antMen) || antesDoVerbo.length === 1) agente = ultimaAntes.nome;
      }
      const pronAntes = toks.slice(0, k).reverse().find((x) => PRON[x.w] || x.w === 'eu' || x.w === 'nós');
      if (pronAntes && (!ultimaAntes || pronAntes.ini > ultimaAntes.a)) {
        if (pronAntes.w === 'eu' || pronAntes.w === 'nós') agente = narrador.pessoa === 1 ? 'narrador' : agente;
        else agente = ultimoPorGenero[PRON[pronAntes.w]] || (ultimoNomeado && (!genero.get(ultimoNomeado) || genero.get(ultimoNomeado) === PRON[pronAntes.w]) ? ultimoNomeado : agente);
      }
      // 1ª pessoa sem sujeito escrito: "Confesso que...", "Cheguei cedo"
      const semSujeito = !antesDoVerbo.length && !pronAntes;
      if (narrador.pessoa === 1 && semSujeito && (/(ei|amos|emos|imos)$/.test(b) || (/o$/.test(b) && !tempo && b.length > 3) || (/i$/.test(b) && tempo === 'perfeito'))) agente = 'narrador';
      const indef = toks.slice(Math.max(0, k - 2), k).reverse().find((x) => /^(todos|todas|alguém|ambos|ambas|eles|elas)$/.test(x.w));
      if (indef && !(pronAntes && pronAntes.ini > indef.ini) && !(ultimaAntes && ultimaAntes.a > indef.ini)) agente = PRON[indef.w] ? (agente || indef.w) : indef.w;
      if (ninguem) agente = null;
      else if (!agente && hit.chave.startsWith('mundo.')) agente = null;
      else if (!agente) agente = ultimoAgente;

      // alvo: primeira entidade depois do verbo, na mesma oração
      const resto = texto.slice(toks[k].fim);
      const corte = resto.search(/[,;.!?]\s|\s(e|mas|enquanto|quando|porque)\s/);
      const limite = toks[k].fim + (corte < 0 ? resto.length : corte);
      const depois = ments.filter((m) => m.a >= toks[k].fim && m.a < limite + 20 && m.nome !== agente && m.categoria !== 'tempo');
      const comX = (m) => /\b(com|usando|empunhando)\s+(o|a|os|as|um|uma|seu|sua)?\s*$/i.test(texto.slice(Math.max(0, m.a - 20), m.a));
      const dono = (m) => /\b(d[oa]s?|de)\s*$/i.test(texto.slice(Math.max(0, m.a - 5), m.a));
      const alvo = depois.find((m) => ['personagem', 'criatura'].includes(m.categoria) && !comX(m) && !dono(m)) || depois.find((m) => ['objeto', 'grupo', 'poder'].includes(m.categoria) && !comX(m)) || depois.find((m) => m.categoria === 'corpo' && !comX(m));
      const instr = depois.find((m) => ['objeto', 'poder', 'corpo'].includes(m.categoria) && comX(m));
      const lugarAlvo = depois.find((m) => m.categoria === 'lugar' && !PARTE.has(m.nome));

      const relatado = naFala(ini);
      const [tipo, sub] = hit.chave.split('.');
      const ev = {
        id: eventos.length,
        frase: iF,
        cena,
        ini: f.inicio + ini,
        fim: f.inicio + toks[k].fim,
        verbo: aux ? `${toks[k - 1].t} ${t}` : t,
        lema: hit.lema,
        tipo,
        subtipo: sub,
        agente: relatado ? null : agente,
        alvo: alvo ? alvo.nome : null,
        alvoCategoria: alvo ? alvo.categoria : null,
        instrumento: instr ? instr.nome : null,
        lugar: lugarAlvo ? lugarAlvo.nome : lugarDaCena,
        quando,
        ordem,
        modo,
        frequencia,
        relatado,
        nominal: false,
        ...(hit.lexico ? { origem: 'léxico' } : {}),
        nucleo: false,
        causas: [],
        efeitos: [],
      };
      daFrase.push(ev);
      if (!relatado && agente && modo === 'aconteceu') {
        ultimoAgente = agente;
        const g = genero.get(agente);
        if (g) ultimoPorGenero[g] = agente;
      }
      // onde está cada um: chegada/partida/deslocamento com lugar
      if (!relatado && modo === 'aconteceu' && ordem === 'agora' && agente && tipo === 'movimento') {
        const onde = sub === 'partida' ? null : (lugarAlvo ? lugarAlvo.nome : null);
        if (onde || sub === 'partida') { posicoes.set(agente, onde || '(saiu)'); historicoPos.push({ frase: iF, quem: agente, onde: onde || '(saiu)' }); }
      }
    }

    // acontecimentos nomeados por substantivo: "a batalha", "o funeral"
    for (const m of ments) {
      if (m.categoria !== 'evento') continue;
      const ch = NOMINAL[m.subtipo] || 'mundo.ocorrencia';
      const [tipo, sub] = ch.split('.');
      daFrase.push({
        id: -1, frase: iF, cena, ini: m.ini, fim: m.fim, verbo: m.nome, lema: m.nome, tipo, subtipo: sub,
        agente: null, alvo: null, alvoCategoria: null, instrumento: null, lugar: lugarDaCena, quando, ordem: antesTxt || dentroLembranca ? 'antes' : 'agora',
        modo: 'aconteceu', frequencia: habito ? 'habitual' : 'singular', relatado: naFala(m.a), nominal: true, nucleo: false, causas: [], efeitos: [],
        evento: m.subtipo,
      });
    }

    // atualiza quem é o sujeito por gênero (para "ele/ela" nas próximas frases)
    for (const m of ments) if (m.categoria === 'personagem' && m.subtipo === 'nomeado' && !naFala(m.a)) { const g = genero.get(m.nome); if (g) ultimoPorGenero[g] = m.nome; }
    for (const m of ments) if (m.categoria === 'personagem' && m.subtipo === 'nomeado' && !naFala(m.a)) ultimoNomeado = m.nome;
    const primeiroNome = ments.find((m) => m.categoria === 'personagem' && !naFala(m.a));
    if (primeiroNome && f.tipo === 'narracao') ultimoAgente = primeiroNome.nome;

    daFrase.sort((a, b) => a.ini - b.ini);
    // causa dentro da frase: "X porque Y" → Y causa X
    const pq = texto.match(RE_PORQUE);
    if (pq) {
      const corte = f.inicio + pq.index;
      const efeito = daFrase.filter((e) => e.ini < corte).pop();
      const causa = daFrase.find((e) => e.ini > corte);
      if (efeito && causa) { causa._efeito = efeito; }
    }
    const fez = texto.match(RE_FEZ);
    if (fez) {
      const corte = f.inicio + fez.index;
      const causa = daFrase.filter((e) => e.ini < corte).pop();
      const efeito = daFrase.find((e) => e.ini > corte);
      if (efeito && causa) causa._efeito = efeito;
    }
    // "por isso / então" no começo: o último acontecimento da frase anterior causa o primeiro desta
    if (RE_CAUSA_ANTES.test(texto) && daFrase.length && eventos.length) {
      let pf = iF - 1;
      while (pf >= 0 && frases[pf].tipo === 'dialogo') pf--;
      const anterior = [...eventos].reverse().find((e) => e.frase === pf && !e.relatado);
      if (anterior && /^\s*(por isso|por causa disso|portanto|consequentemente|como resultado|graças a isso|com isso|foi aí que|foi então que)/i.test(texto)) anterior._efeito = daFrase[0];
    }
    for (const e of daFrase) { e.id = eventos.length; eventos.push(e); }
  });

  // liga causas e efeitos por id
  for (const e of eventos) {
    if (e._efeito) { e.efeitos.push(e._efeito.id); e._efeito.causas.push(e.id); delete e._efeito; }
  }
  // causa pelo sentido (WordNet: matar causa morrer, ferir causa sangrar), até 3 frases depois na mesma cena
  if (relacoesCarregadas()) {
    for (let x = 0; x < eventos.length; x++) {
      const a = eventos[x];
      if (a.nominal || a.relatado || a.modo !== 'aconteceu') continue;
      const rel = relacoesDe(a.lema);
      const alvo = new Set([...((rel && rel.C) || []), ...(CAUSA[a.lema] || [])]);
      if (!alvo.size) continue;
      for (let y = x + 1; y < eventos.length; y++) {
        const b = eventos[y];
        if (b.cena !== a.cena || b.frase - a.frase > 3) break;
        const liga = !b.nominal && (alvo.has(b.lema) || ((relacoesDe(b.lema) || {}).S || []).some((x) => alvo.has(x)));
        if (liga && !a.efeitos.includes(b.id)) { a.efeitos.push(b.id); b.causas.push(a.id); b.causaPorSentido = true; }
      }
    }
  }

  // núcleo × catálise: tipo que muda o rumo, acontecimento nomeado, frase-gancho ou com causa/efeito
  for (const e of eventos) {
    const f = frases[e.frase];
    const gancho = f.funcoes && f.funcoes.estruturar && f.funcoes.estruturar.ativo && /gancho|ruptura/.test(f.funcoes.estruturar.subtipo || '');
    e.nucleo = e.modo === 'aconteceu' && !e.relatado && e.frequencia === 'singular' &&
      (NUCLEO.has(`${e.tipo}.${e.subtipo}`) || e.nominal || gancho || e.causas.length > 0 || e.efeitos.length > 0);
  }

  // resumo por cena: onde, quando, quem age, núcleos
  const cenas = [];
  for (const e of eventos) {
    let c = cenas[e.cena];
    if (!c) c = cenas[e.cena] = { cena: e.cena, primeira: e.frase, ultima: e.frase, lugares: new Map(), quando: null, agentes: new Map(), total: 0, nucleos: [], tipos: {} };
    c.ultima = e.frase;
    c.total++;
    if (e.lugar) c.lugares.set(e.lugar, (c.lugares.get(e.lugar) || 0) + 1);
    if (!c.quando && e.quando) c.quando = e.quando;
    if (e.agente && !e.relatado) c.agentes.set(e.agente, (c.agentes.get(e.agente) || 0) + 1);
    if (e.nucleo) c.nucleos.push(e.id);
    c.tipos[e.tipo] = (c.tipos[e.tipo] || 0) + 1;
  }
  const resumoCenas = cenas.filter(Boolean).map((c) => ({
    cena: c.cena, primeira: c.primeira, ultima: c.ultima, total: c.total, quando: c.quando,
    lugar: [...c.lugares.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null,
    agentes: [...c.agentes.entries()].sort((a, b) => b[1] - a[1]).map(([n]) => n).slice(0, 5),
    nucleos: c.nucleos,
    tipos: c.tipos,
  }));

  // linha do tempo da história: o que veio antes vai para o começo, o que veio depois para o fim
  const peso = { antes: 0, agora: 1, depois: 2 };
  const linhaDoTempo = eventos
    .filter((e) => e.modo === 'aconteceu' && !e.relatado && (e.nucleo || e.nominal))
    .map((e) => e.id)
    .sort((a, b) => peso[eventos[a].ordem] - peso[eventos[b].ordem] || a - b);

  const porTipo = {};
  for (const e of eventos) porTipo[e.tipo] = (porTipo[e.tipo] || 0) + 1;
  const anacronias = eventos.filter((e) => e.ordem !== 'agora' && !e.relatado).length;

  return {
    eventos,
    porTipo,
    cenas: resumoCenas,
    linhaDoTempo,
    posicoes: Object.fromEntries(posicoes),
    movimentos: historicoPos,
    estatisticas: {
      total: eventos.length,
      nucleos: eventos.filter((e) => e.nucleo).length,
      relatados: eventos.filter((e) => e.relatado).length,
      negados: eventos.filter((e) => e.modo === 'negado').length,
      possiveis: eventos.filter((e) => ['possível', 'planejado', 'tentado', 'iminente'].includes(e.modo)).length,
      habituais: eventos.filter((e) => e.frequencia === 'habitual').length,
      anacronias,
      causais: eventos.filter((e) => e.efeitos.length).length,
    },
  };
}

/** Frase curta que descreve um acontecimento ("Lia → abriu → a porta · no sótão"). */
export function descreverEvento(e) {
  const partes = [];
  if (e.agente) partes.push(e.agente === 'narrador' ? 'eu' : e.agente);
  partes.push(e.verbo);
  if (e.alvo) partes.push(e.alvo);
  let s = partes.join(' ');
  const extra = [];
  if (e.lugar) extra.push(e.lugar);
  if (e.quando) extra.push(e.quando);
  if (extra.length) s += ' · ' + extra.join(' · ');
  return s;
}
