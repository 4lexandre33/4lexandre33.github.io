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
import { anatomia } from './classes.js';
import { relacoesCarregadas, relacoesDe, flexionarComo, analisarPalavra, palavrasDe, trocarComConcordancia, lexicoCarregado } from './lexico-grande.js';
import { GESTOS_POR_EMOCAO, nome3, EXEMPLOS_SENTIDOS } from './taxonomia3.js';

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

// verbos que dizem pouco sobre o jeito da ação
const GENERICOS = new Set('andar ir vir olhar ver falar dizer pegar fazer colocar pôr ficar sair entrar comer beber rir chorar correr tocar segurar mexer abrir fechar bater cair levantar sentar mover dar ter usar'.split(' '));
const casarCaixa = (modelo, w) => (/^[A-ZÀ-Ý]/.test(modelo) ? w.charAt(0).toUpperCase() + w.slice(1) : w);

/** Verbos mais específicos, já conjugados como a forma original. */
export function especificos(lema, forma, n) {
  const rel = relacoesDe(lema);
  if (!rel) return [];
  const out = [];
  // primeiro os que são ao mesmo tempo sinônimos e mais específicos, depois intercala sinônimos e específicos
  const S = rel.S || [], E = rel.E || [];
  const ambos = S.filter((x) => E.includes(x));
  const mist = [];
  for (let k = 0; k < Math.max(S.length, E.length); k++) { if (S[k]) mist.push(S[k]); if (E[k]) mist.push(E[k]); }
  for (const x of [...ambos, ...mist]) {
    if (x === lema || /\s/.test(x)) continue;
    const a = analisarPalavra(x);
    if (!a || a.classe !== 'verbo' || GENERICOS.has(a.lema)) continue;
    const f = flexionarComo(forma, x.replace(/-se$/, ''));
    if (f && !out.includes(f)) out.push(f);
    if (out.length >= n) break;
  }
  return out;
}

/** Sinônimos com a mesma flexão da palavra ("espadas" → "lâminas"). */
export function sinonimosFlexionados(forma, n) {
  if (!relacoesCarregadas()) return [];
  const a = analisarPalavra(forma);
  const rel = relacoesDe(a ? a.lema : forma);
  if (!rel) return [];
  const out = [];
  for (const x of [...(rel.S || []), ...(rel.V || [])]) {
    if (/\s/.test(x) || x === (a && a.lema)) continue;
    const f = flexionarComo(forma, x.replace(/-se$/, ''));
    if (f && !out.includes(f) && f !== forma) out.push(f);
    if (out.length >= n) break;
  }
  return out;
}

/** Palavras de outros sentidos (som, cheiro, textura, temperatura), do léxico grande. */
function opcoesDeSentidos() {
  return { opcoes: ['som', 'cheiro', 'textura', 'temperatura'].map((k) => EXEMPLOS_SENTIDOS[k][0]).concat(EXEMPLOS_SENTIDOS.cheiro[1], EXEMPLOS_SENTIDOS.som[1]) };
}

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

    // 3b. Emoção nomeada (terceiro nível do léxico): qualquer palavra de emoção, não só as da lista
    if (!emo && lexicoCarregado() && !temCorpo && /\b(sentiu|sentia|estava|ficou|com|de)\b/i.test(t)) {
      for (const m of t.matchAll(/[\p{L}]+/gu)) {
        const a = analisarPalavra(m[0]);
        if (!a || !a.narrativa || !a.narrativa.startsWith('interiorizar.emocao.') || (a.classe === 'verbo' && !(a.traços && a.traços.tempo === 'particípio'))) continue;
        const tipo = a.narrativa.split('.')[2];
        if (GESTOS_POR_EMOCAO[tipo]) {
          add({ i, regra: 'mostrar', funcao: 'interiorizar', titulo: `"${m[0]}": mostre o ${nome3(a.narrativa).toLowerCase()} pelo corpo`,
            detalhe: 'Nomear a emoção informa; um gesto ou sensação faz o leitor sentir junto.', opcoes: GESTOS_POR_EMOCAO[tipo] });
          break;
        }
      }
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
    const sentidos = (c.perfil && c.perfil.sentidos) || [];
    const soVisao = sentidos.length && sentidos.every((x) => /\.(visao|cor|luz)$/.test(x.chave)) && sentidos.reduce((t, x) => t + x.vezes, 0) >= 3;
    if (!soVisao && desc.length >= 3 && !temSub('descrever', ['sensorial', 'atmosfera'])) add({ i: desc[0].indice, regra: 'sentidos', funcao: 'descrever',
      titulo: 'Descrição só com a visão', detalhe: 'Um cheiro, um som ou uma textura faz o lugar existir: "cheirava a", "o som de", "frio na pele".', ...opcoesDeSentidos() });
    // sentidos pelo terceiro nível: cena com várias percepções, todas pela visão
    if (soVisao && lexicoCarregado()) add({ i: sc[0].indice, regra: 'sentidos-variados', funcao: 'focalizar',
      titulo: 'Nesta cena tudo entra pelos olhos', detalhe: `Há ${sentidos.map((x) => x.nome.toLowerCase()).join(', ')}, mas nenhum som, cheiro, textura ou temperatura. Um outro sentido põe o leitor dentro da cena.`, ...opcoesDeSentidos() });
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
        const ops = sinonimosFlexionados(w, 6);
        const iUlt = arr[arr.length - 1];
        const orig = (fr[iUlt].texto.match(new RegExp(`(?<![\\p{L}])${w}(?![\\p{L}])`, 'iu')) || [])[0];
        add({ i: arr[0], regra: 'repeticao', funcao: 'representar', titulo: `"${w}" em 3 frases seguidas`, detalhe: 'Troque uma das ocorrências ou reescreva para não repetir.' + (ops.length ? ' Sinônimos com a mesma flexão: ' + ops.join(', ') + '.' : ''),
          ...(ops.length ? { opcoes: ops, palavra: orig, iTroca: iUlt } : {}),
          ...(ops.length && orig ? { troca: { de: fr[iUlt].texto, para: trocarComConcordancia(fr[iUlt].texto, orig, ops[0]) || fr[iUlt].texto.replace(orig, casarCaixa(orig, ops[0])) }, iTroca: iUlt } : {}) });
      }
    }
  });

  // 9. Palavra mais precisa (com as relações do WordNet): verbo genérico, "muito + adjetivo", verbo + advérbio de modo
  if (relacoesCarregadas()) {
    let feitas = 0;
    fr.forEach((f, i) => {
      if (!narr(f) || feitas >= 12) return;
      const toks = [...f.texto.matchAll(/[\p{L}]+(?:-[\p{L}]+)*/gu)];
      for (let k = 0; k < toks.length && feitas < 12; k++) {
        const t = toks[k][0];
        const a = analisarPalavra(t);
        if (!a) continue;
        // verbo genérico → específicos ("andou" → "cambaleou, marchou, perambulou")
        if (a.classe === 'verbo' && GENERICOS.has(a.lema)) {
          const ops = especificos(a.lema, t, 6);
          if (ops.length >= 2) {
            feitas++;
            add({ i, regra: 'verbo-generico', funcao: 'representar', titulo: `"${t}" é um verbo genérico`, detalhe: `Um verbo mais específico mostra o jeito da ação: ${ops.join(', ')}.`, opcoes: ops, palavra: t,
              troca: { de: f.texto, para: f.texto.slice(0, toks[k].index) + casarCaixa(t, ops[0]) + f.texto.slice(toks[k].index + t.length) } });
          }
        }
        // "muito cansado" → "exausto"
        if (/^(muito|bem|bastante|tão|super|extremamente|realmente)$/i.test(t) && toks[k + 1]) {
          const b = analisarPalavra(toks[k + 1][0]);
          if (b && /adjetivo/.test(b.classe)) {
            const rel = relacoesDe(b.lema);
            const ops = rel ? [...new Set([...(rel.V || []), ...(rel.S || [])])].filter((x) => x !== b.lema && !/\s/.test(x)).map((x) => flexionarComo(toks[k + 1][0], x) || x).filter((x, j, arr) => x.toLowerCase() !== toks[k + 1][0].toLowerCase() && arr.indexOf(x) === j).slice(0, 6) : [];
            if (ops.length >= 2) {
              feitas++;
              add({ i, regra: 'intensificador', funcao: 'descrever', titulo: `"${t} ${toks[k + 1][0]}": um adjetivo mais forte`, detalhe: `Em vez de reforçar com "${t}", troque por uma palavra mais precisa: ${ops.join(', ')}.`, opcoes: ops, palavra: `${t} ${toks[k + 1][0]}` });
            }
          }
        }
        // verbo + advérbio de modo ("andou lentamente") → verbo que já carrega o modo
        if (/mente$/i.test(t) && k > 0) {
          const v = analisarPalavra(toks[k - 1][0]);
          if (v && v.classe === 'verbo') {
            const ops = especificos(v.lema, toks[k - 1][0], 6);
            if (ops.length >= 2) { feitas++; add({ i, regra: 'verbo-e-adverbio', funcao: 'representar', titulo: `"${toks[k - 1][0]} ${t}"`, detalhe: `Um verbo que já traz o jeito dispensa o advérbio: ${ops.join(', ')}.`, opcoes: ops, palavra: `${toks[k - 1][0]} ${t}` }); }
          }
        }
      }
    });
  }

  // 10. Tempo verbal da narração: a cena narrada no passado escorrega para o presente (ou o contrário)
  if (relacoesCarregadas()) {
    const nomesMap = new Map((r.personagens || []).map((p) => [p.toLowerCase(), p]));
    const tempos = fr.map((f) => {
      if (!narr(f) || f.funcoes.interiorizar.ativo || (f.funcoes.expor.ativo && f.funcoes.expor.subtipo === 'regra_mundo')) return null;
      let pas = 0, pre = 0;
      for (const x of anatomia(f.texto, nomesMap)) {
        if (x.classe !== 'verbo') continue;
        const tr = x.tracos || (analisarPalavra(x.t) || {}).traços;
        if (!tr || !tr.pessoa || !/3ª/.test(tr.pessoa)) continue;
        if (/perfeito|imperfeito|mais-que/.test(tr.tempo)) pas++; else if (tr.tempo === 'presente') pre++;
      }
      return pas > pre ? 'passado' : pre > pas ? 'presente' : null;
    });
    const cont = { passado: 0, presente: 0 };
    for (const t of tempos) if (t) cont[t]++;
    const base = cont.passado >= cont.presente ? 'passado' : 'presente';
    if (cont[base] >= 4) {
      let n = 0;
      tempos.forEach((t, i) => {
        if (t && t !== base && n < 4) { n++; add({ i, regra: 'tempo-verbal', funcao: 'estruturar', titulo: `A narração passou para o ${t}`, detalhe: `O texto é narrado no ${base}; aqui os verbos estão no ${t}. Se não for de propósito (presente histórico, um comentário do narrador), volte para o ${base}.` }); }
      });
    }
  }

  // 11. Ritmo: quatro frases seguidas de tamanho parecido (todas longas ou todas curtas)
  {
    let corrida = [];
    const tam = (f) => (f.texto.match(/[\p{L}]+/gu) || []).length;
    const fecha = () => {
      if (corrida.length >= 4) {
        const ts = corrida.map(tam);
        const media = ts.reduce((a, b) => a + b, 0) / ts.length;
        const tipo = media >= 22 ? 'longas' : media <= 6 ? 'curtas' : null;
        if (tipo && ts.every((x) => Math.abs(x - media) <= Math.max(4, media * 0.3))) add({ i: corrida[0].indice, regra: 'ritmo', funcao: 'estruturar',
          titulo: `${corrida.length} frases ${tipo} seguidas`, detalhe: tipo === 'longas' ? 'Uma frase curta no meio dá fôlego e destaca o que importa.' : 'Uma frase mais longa no meio quebra o staccato e liga as ações.' });
      }
      corrida = [];
    };
    fr.forEach((f) => {
      if (!narr(f)) { fecha(); return; }
      const t = tam(f);
      if (corrida.length && Math.abs(t - tam(corrida[corrida.length - 1])) > Math.max(5, t * 0.4)) fecha();
      corrida.push(f);
    });
    fecha();
  }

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
