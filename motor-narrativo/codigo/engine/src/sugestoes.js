/**
 * Sugestões durante a escrita, por regra (sem IA, instantâneas).
 *
 * Cada sugestão: { i, regra, funcao, titulo, detalhe, troca? }
 *   i      índice da frase
 *   troca  { de, para }: reescrita automática que a pessoa pode aplicar com um clique
 *   opcoes lista de alternativas para inspirar (ex.: gestos para uma emoção)
 * As sugestões que precisam de criatividade (reescrever com outra função, continuar a cena)
 * ficam com a IA, no site.
 */
import { FALA } from './lexico.js';

const MOSTRAR_EMOCAO = {
  raiva: ['cerrou os punhos', 'rangeu os dentes', 'o maxilar travou', 'bateu a porta com força'],
  ódio: ['cerrou os punhos', 'o olhar endureceu', 'cuspiu as palavras'],
  irritação: ['bufou', 'revirou os olhos', 'tamborilou os dedos na mesa'],
  medo: ['engoliu em seco', 'as mãos suavam', 'deu um passo para trás', 'o sangue gelou'],
  pavor: ['as pernas não obedeciam', 'prendeu a respiração', 'o sangue gelou'],
  pânico: ['a respiração falhou', 'olhou para todos os lados', 'as mãos tremiam'],
  vergonha: ['ficou vermelho até as orelhas', 'baixou os olhos', 'escondeu o rosto nas mãos'],
  tristeza: ['um nó se formou na garganta', 'os olhos marejaram', 'baixou a cabeça'],
  saudade: ['passou os dedos pela foto', 'guardou o cheiro do casaco', 'olhou para a cadeira vazia'],
  alegria: ['abriu um sorriso largo', 'riu sem motivo', 'quase saltitou'],
  alívio: ['soltou o ar que nem sabia que prendia', 'os ombros relaxaram', 'deixou-se cair na cadeira'],
  ansiedade: ['mordeu o lábio', 'olhou o relógio de novo', 'andou de um lado para o outro'],
  ciúme: ['apertou o copo com força', 'fingiu não olhar', 'o sorriso saiu torto'],
  ciúmes: ['apertou o copo com força', 'fingiu não olhar', 'o sorriso saiu torto'],
  culpa: ['não conseguiu sustentar o olhar', 'a voz falhou', 'apertou as mãos no colo'],
  amor: ['não conseguiu parar de olhar', 'sorriu sem perceber', 'o coração disparou'],
  frustração: ['passou as mãos pelo cabelo', 'chutou a pedra do caminho', 'soltou um grunhido'],
};

const FILTRO = /^(?<suj>[A-ZÀ-Ý][\wÀ-ÿ'-]*|Ele|Ela)\s+(?:viu|ouviu|notou|percebeu|reparou|sentiu|observou|soube|descobriu)\s+que\s+(?<resto>.+)$/u;
const PENSOU_QUE = /^(?<suj>[A-ZÀ-Ý][\wÀ-ÿ'-]*|Ele|Ela)\s+(?:pensou|achou|imaginou|concluiu)\s+que\s+(?<resto>.+?)([.!?…]*)$/u;
const PERGUNTOU_SE = /^(?<suj>[A-ZÀ-Ý][\wÀ-ÿ'-]*|Ele|Ela)\s+(?:se perguntou|perguntou-se|se questionou|questionou-se)\s+se\s+(?<resto>.+?)([.!?…]*)$/u;
const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const STOP = new Set('a o as os um uma de do da dos das e que em no na nos nas para por com sem se não mas como ele ela eles elas seu sua seus suas lhe me te nos já mais muito foi era ser estar ao à é pelo pela isso este esta esse essa aquele aquela quando onde porque pois então ainda só também havia tinha estava'.split(' '));

export function sugerir(r) {
  const fr = r.frases;
  const out = [];
  const add = (s) => out.push(s);
  const narr = (f) => f && f.tipo === 'narracao';

  fr.forEach((f, i) => {
    if (!narr(f)) return;
    const t = f.texto;

    // 1. Palavra-filtro: "Ela percebeu que a porta estava aberta." → "A porta estava aberta."
    const mF = t.match(FILTRO);
    if (mF && f.funcoes.focalizar.quem) {
      add({ i, regra: 'filtro', funcao: 'focalizar', titulo: 'Tire o filtro de percepção',
        detalhe: 'O leitor já está nos olhos de ' + f.funcoes.focalizar.quem + '. Mostrar direto o que foi percebido aproxima a cena.',
        troca: { de: t, para: maiuscula(mF.groups.resto) } });
    }

    // 2. "pensou que X" → indireto livre "X"
    const mP = t.match(PENSOU_QUE);
    if (mP && f.funcoes.interiorizar.modo === 1) {
      add({ i, regra: 'indireto-livre', funcao: 'interiorizar', titulo: 'Experimente o indireto livre',
        detalhe: 'Sem o "pensou que", o pensamento soa na voz da personagem.',
        troca: { de: t, para: maiuscula(mP.groups.resto) + '.' } });
    }
    const mQ = t.match(PERGUNTOU_SE);
    if (mQ) {
      add({ i, regra: 'indireto-livre', funcao: 'interiorizar', titulo: 'Deixe a pergunta na cabeça da personagem',
        detalhe: 'A pergunta direta, sem "perguntou-se se", põe o leitor dentro da dúvida.',
        troca: { de: t, para: maiuscula(mQ.groups.resto) + '?' } });
    }

    // 3. Emoção nomeada sem corpo por perto: mostre em vez de dizer
    const emo = (f.termos || []).find((x) => x.chave === 'interiorizar.emocao' && MOSTRAR_EMOCAO[x.termo]);
    const temCorpo = [fr[i - 1], f, fr[i + 1]].some((x) => x && (x.termos || []).some((y) => y.chave === 'representar.gesto' || y.chave === 'interiorizar.corpo'));
    if (emo && !temCorpo && /\b(sentiu|sentia|estava|ficou|com)\b/i.test(t)) {
      add({ i, regra: 'mostrar', funcao: 'interiorizar', titulo: `Mostre a ${emo.termo} pelo corpo`,
        detalhe: 'Nomear a emoção informa; um gesto ou sensação faz o leitor sentir junto.', opcoes: MOSTRAR_EMOCAO[emo.termo] });
    }

    // 4. Advérbios em -mente empilhados
    const mente = (t.match(/\b[a-zà-ÿ]{4,}mente\b/gi) || []).filter((w) => !/^(mente|somente|semente|clemente|demente)$/i.test(w));
    if (mente.length >= 2) {
      add({ i, regra: 'adverbios', funcao: 'avaliar', titulo: `${mente.length} advérbios em -mente na mesma frase`,
        detalhe: `Corte um ou troque por um verbo mais forte: ${mente.join(', ')}.` });
    }

    // 5. Pronome ambíguo: "Ele/Ela" abre a frase e a anterior tem dois personagens do mesmo gênero
    const pron = (t.match(/^(Ele|Ela)\b/) || [])[1];
    const ant = fr[i - 1];
    if (pron && narr(ant) && r.elenco) {
      const g = pron === 'Ele' ? 'm' : 'f';
      const nomes = r.elenco.filter((p) => p.genero === g && new RegExp(`\\b${p.nome.split(' ')[0]}\\b`).test(ant.texto));
      if (nomes.length >= 2) {
        add({ i, regra: 'pronome', funcao: 'focalizar', titulo: `"${pron}" pode ser ${nomes.map((n) => n.nome).join(' ou ')}`,
          detalhe: 'A frase anterior tem dois personagens que combinam com o pronome. O nome evita a dúvida.' });
      }
    }
  });

  // 6. Verbos de fala rebuscados em sequência
  let seq = [];
  fr.forEach((f, i) => {
    if (f.tipo !== 'dialogo') { seq = []; return; }
    const v = (f.texto.toLowerCase().match(/[—–-]\s*([a-zà-ÿ]+)/g) || []).map((x) => x.replace(/[—–-]\s*/, '')).find((w) => FALA.has(w));
    if (v && !['disse', 'perguntou', 'respondeu', 'falou'].includes(v)) seq.push(i); else seq = [];
    if (seq.length === 3) add({ i: seq[0], regra: 'fala', funcao: 'representar', titulo: '3 falas seguidas com verbo de fala chamativo',
      detalhe: '"Disse" e "perguntou" somem na leitura; verbos chamativos em sequência puxam a atenção para a atribuição.' });
  });

  // por cena: orientação, sentidos, gancho
  for (const c of r.cenas || []) {
    const sc = fr.slice(c.inicio, c.fim + 1).filter(narr);
    if (sc.length < 4) continue;
    const temSub = (fn, subs) => sc.some((f) => f.funcoes[fn].ativo && subs.includes(f.funcoes[fn].subtipo));
    const abre = sc.slice(0, 3);
    const orientado = abre.some((f) => ['orientacao', 'elipse', 'transicao_espaco', 'paralela', 'analepse'].includes(f.funcoes.estruturar.subtipo) || ['topografia', 'cronografia'].includes(f.funcoes.descrever.subtipo));
    if (!orientado) add({ i: sc[0].indice, regra: 'orientacao', funcao: 'estruturar', titulo: 'A cena começa sem dizer onde nem quando',
      detalhe: 'Uma frase de orientação (lugar, hora, quem está) nas primeiras linhas evita que o leitor se perca.' });
    const desc = sc.filter((f) => f.funcoes.descrever.ativo);
    if (desc.length >= 3 && !temSub('descrever', ['sensorial', 'atmosfera'])) add({ i: desc[0].indice, regra: 'sentidos', funcao: 'descrever',
      titulo: 'Descrição só com a visão', detalhe: 'Um cheiro, um som ou uma textura faz o lugar existir: "cheirava a", "o som de", "frio na pele".' });
    if (!c.mentes.length && sc.length >= 6) add({ i: sc[Math.floor(sc.length / 2)].indice, regra: 'mente', funcao: 'interiorizar',
      titulo: 'Ninguém pensa nesta cena', detalhe: 'Uma linha do que o focalizador pensa ou sente aproxima o leitor.' });
  }

  // 7. Repetição de palavra em 3 frases vizinhas
  const visto = new Map();
  fr.forEach((f, i) => {
    if (!narr(f)) return;
    for (const w of new Set((f.texto.toLowerCase().match(/[a-zà-ÿ]{5,}/g) || []).filter((w) => !STOP.has(w)))) {
      const arr = (visto.get(w) || []).filter((j) => i - j <= 2);
      arr.push(i);
      visto.set(w, arr);
      if (arr.length === 3 && !r.personagens.some((p) => p.toLowerCase() === w)) {
        add({ i: arr[0], regra: 'repeticao', funcao: 'representar', titulo: `"${w}" em 3 frases seguidas`, detalhe: 'Troque uma das ocorrências ou reescreva para não repetir.' });
      }
    }
  });

  // 8. Acontecimentos: cena em que nada muda; morte ou revelação sem reação de ninguém
  const ev = r.eventos;
  if (ev) {
    for (const c of ev.cenas) {
      const tam = c.ultima - c.primeira + 1;
      if (tam >= 6 && !c.nucleos.length) add({ i: c.primeira, regra: 'nada-muda', funcao: 'representar',
        titulo: 'Nada muda nesta cena', detalhe: 'Há ações, mas nenhuma muda o rumo: ninguém chega, decide, descobre, perde ou revela algo. Uma virada pequena já dá motivo à cena.' });
    }
    for (const e of ev.eventos) {
      if (!e.nucleo || !['vida', 'comunicacao', 'conflito'].includes(e.tipo) || !['morte', 'revelacao', 'ferimento', 'vitoria'].includes(e.subtipo)) continue;
      const depois = fr.slice(e.frase + 1, e.frase + 4);
      if (depois.length && !depois.some((f) => f.funcoes.interiorizar.ativo || f.tipo === 'dialogo')) add({ i: e.frase, regra: 'sem-reacao', funcao: 'interiorizar',
        titulo: `"${e.verbo}" sem reação`, detalhe: 'Um acontecimento forte pede uma reação logo depois: um pensamento, uma fala ou um gesto de quem viu.' });
    }
  }

  return out.sort((a, b) => a.i - b.i);
}
