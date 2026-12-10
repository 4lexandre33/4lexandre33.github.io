/**
 * Motor narrativo — v1.4 · Estrutura em níveis: arco ⊃ ato ⊃ sequência ⊃ cena ⊃ beat.
 *
 * Lê um texto já analisado (resultado de analisar(), com as Camadas) e diz onde começa e termina cada nível.
 * Os níveis são encaixados: toda fronteira de arco é fronteira de ato, toda de ato é de sequência, e assim por diante.
 *
 *   beat      = uma operação principal da Camada 1 + as frases de apoio ao redor (descrição, interior, fala sem operação).
 *   cena      = tempo e lugar contínuos. Fronteira por: quebra (◇◇◇, ***), título, salto de tempo no começo da frase,
 *               mudança de lugar depois de um deslocamento, troca de elenco. Cada cena é classificada como
 *               AÇÃO (objetivo → conflito → desfecho) ou REAÇÃO (reação → dilema → decisão), com sua virada de valor.
 *   sequência = uma questão aberta e fechada: termina na cena cuja última operação fecha algo que a sequência abriu
 *               (descoberta, escolha, fuga, nova rota, resolução, consequência) — ou no fim do ato.
 *   ato       = em cada arco, I termina na sequência em que a personagem se compromete (N3 depois do primeiro N2);
 *               III começa na sequência da última decisão (N6) antes do clímax (último N7). Sem sinais: 25% / 75%.
 *   arco      = título "Arco / Parte / Livro" ou, sem título, uma resolução (N7/N8) seguida de um grande salto de tempo
 *               ("Meses se passaram") ou de um novo estado inicial (N1).
 */
import { CARGA } from './camadas-dados.js';

const TEMPO_CENA = /^(?:na manhã seguinte|no dia seguinte|horas depois|algumas horas depois|ao cair da noite|pouco depois|quando o sol nasceu|mais tarde|ao amanhecer|naquela (?:mesma )?noite|de madrugada|ao meio-dia|dois dias depois|dias depois|dias se passaram|enquanto isso|à noite|na noite seguinte|minutos depois|logo depois|depois disso|no outro dia|ao entardecer|naquela tarde|naquela manhã|na mesma hora|em outro lugar|do outro lado)/i;
// v1.4: locuções de tempo gerais do português que abrem cena ("Numa manhã de outono", "Certa noite", "À tarde", "Na primavera")
const TEMPO_GERAL = /^(?:num[a]? (?:manhã|tarde|noite|madrugada|dia|domingo|segunda|sexta)|certa (?:noite|manhã|tarde|vez|madrugada)|certo dia|à (?:tarde|noite)|na (?:primavera|manhã|tarde|noite|madrugada|semana seguinte|véspera)|no (?:verão|inverno|outono|fim da tarde|fim do dia|fim de semana|anoitecer|entardecer)|ao (?:anoitecer|entardecer|amanhecer|chegar|voltar|acordar)|quando (?:anoiteceu|amanheceu|escureceu)|horas mais tarde|dias mais tarde|na hora seguinte|no instante seguinte|um dia depois|uma semana depois|duas semanas depois|três dias depois)\b/i;
const TEMPO_GRANDE = /^(?:meses se passaram|um ano se passou|anos se passaram|anos depois|meses depois|semanas (?:se passaram|depois)|muito tempo depois|as estações mudaram|com o passar dos anos|uma década)/i;
const TITULO_ARCO = /^\s*(?:arco|parte|livro|volume|saga|temporada)\b/i;
const TITULO_CAP = /^\s*(?:cap[íi]tulo|chapter|pr[óo]logo|ep[íi]logo|interl[úu]dio)\b/i;
const DESCRICAO_LUGAR = /^(?:o|a|os|as)\s+[\p{L}-]+\s+(?:era|estava|parecia|continuava|permanecia)\b/iu;

/** Operações que FECHAM uma questão (encerram uma sequência) e que ABREM uma. */
const FECHA = new Set(['N5.descoberta', 'N5.confirmacao', 'N5.identificacao', 'N5.decifracao', 'N5.desmistificacao', 'N6.escolha', 'N6.priorizacao', 'N6.decisao', 'N3.fuga', 'N3.objetivo', 'N3.intencao', 'N3.plano', 'N3.correcao', 'N10.nova_rota', 'N11.dissipacao', 'N11.tregua', 'N11.desistencia']);
const ABRE = new Set(['N2', 'N4', 'N9', 'N10.encruzilhada', 'N10.divisao', 'N10.dilema_aberto', 'N10.multiplas', 'N5.segredo', 'N3.busca', 'N3.perseguicao']);
const chave = (op) => (op ? `${op.n}.${op.papel}` : null);
const fecha = (op) => !!op && (FECHA.has(chave(op)) || op.n === 'N7' || op.n === 'N8');
const abre = (op) => !!op && (ABRE.has(chave(op)) || ABRE.has(op.n)) && !FECHA.has(chave(op));
const carga = (op) => (op ? CARGA[chave(op)] ?? CARGA[op.n] ?? 0 : 0);
const sinal = (x) => (x > 0 ? '+' : x < 0 ? '−' : '=');

/**
 * @param resultado saída de analisar() (precisa de resultado.camadas)
 * @param opcoes { usarMarcadores: true } — false ignora ◇◇◇ e títulos (para medir a leitura só pelo conteúdo)
 */
export function detectarEstrutura(resultado, opcoes = {}) {
  const usarMarcas = opcoes.usarMarcadores !== false;
  const frases = resultado.frases;
  const cam = resultado.camadas;
  if (!cam) return null;
  const ops = cam.c1.operacoes;
  const opDe = (i) => { const p = cam.porFrase[i]?.c1?.principal; return p != null ? ops[p] : null; };
  const marca = (i) => frases[i].tipo === 'quebra' || frases[i].tipo === 'titulo';
  const idx = frases.map((_, i) => i).filter((i) => !marca(i));
  if (!idx.length) return { beats: [], cenas: [], sequencias: [], atos: [], arcos: [], porFrase: [] };

  // ── sinais por frase de conteúdo
  const lugaresDe = (i) => (frases[i].entidades || []).filter((m) => m.categoria === 'lugar').map((m) => m.nome.toLowerCase());
  const seresDe = (i) => (frases[i].entidades || []).filter((m) => m.categoria === 'personagem' || m.categoria === 'criatura').map((m) => m.nome);
  const antesMarca = {}, tituloArco = {};
  {
    let pendente = null, arcoPend = false;
    frases.forEach((f, i) => {
      if (marca(i)) { pendente = f.tipo; if (f.tipo === 'titulo' && TITULO_ARCO.test(f.texto)) arcoPend = true; return; }
      if (pendente) { antesMarca[i] = pendente; if (arcoPend) tituloArco[i] = true; }
      pendente = null; arcoPend = false;
    });
  }
  const sinais = idx.map((i, k) => {
    const t = frases[i].texto.trim();
    const op = opDe(i);
    return {
      i, op, t,
      quebra: usarMarcas && !!antesMarca[i], titulo: usarMarcas && antesMarca[i] === 'titulo', tituloArco: usarMarcas && !!tituloArco[i],
      tempo: TEMPO_CENA.test(t) || TEMPO_GERAL.test(t), tempoGrande: TEMPO_GRANDE.test(t), descricao: DESCRICAO_LUGAR.test(t),
      lugares: lugaresDe(i), seres: seresDe(i), paragrafo: k > 0 && frases[i].paragrafo !== frases[idx[k - 1]].paragrafo,
    };
  });

  // ── cenas
  const inicioCena = new Array(sinais.length).fill(false);
  inicioCena[0] = true;
  const pontoCena = sinais.map(() => 0);
  let lugarAtual = null, moveu = false;
  for (let k = 0; k < sinais.length; k++) {
    const s = sinais[k];
    let p = 0;
    if (k > 0) {
      if (s.quebra) p += 1;
      if (s.tempo || s.tempoGrande) p += 0.7;
      const lugarNovo = s.lugares.find((l) => l !== lugarAtual);
      // lugar novo só abre cena quando é apresentado (descrição) — chegar caminhando continua a mesma cena
      if (lugarNovo && lugarAtual && s.descricao && !s.op?.n?.startsWith('N3')) { p += moveu ? 0.6 : 0.5; s.mudouLugar = true; }
      if (s.descricao && !sinais[k - 1].tempo) p += 0.15;
      // troca de elenco: quem aparece nas próximas 3 frases × nas 3 anteriores
      // elenco = quem age (agente/alvo das operações), não quem só é citado
      const quem = (x) => [x.op?.agente, x.op?.alvo].filter((n) => n && x.seres.includes(n));
      const antes = new Set(sinais.slice(Math.max(0, k - 4), k).flatMap(quem));
      const depois = new Set(sinais.slice(k, k + 4).flatMap(quem));
      if (antes.size && depois.size) {
        const inter = [...depois].filter((x) => antes.has(x)).length;
        if (inter / new Set([...antes, ...depois]).size < 0.2) { p += 0.25; s.mudouElenco = true; }
      }
      if (s.paragrafo) p += 0.1;
      // uma cena nunca começa logo depois de outra começar (mínimo 2 frases), salvo marcador
      const ultimoInicio = inicioCena.lastIndexOf(true, k - 1);
      if (!s.quebra && k - ultimoInicio < 2) p = Math.min(p, 0.4);
      // uma cena precisa de pelo menos uma operação antes de acabar (só descrição e transição ainda é abertura)
      if (!s.quebra && !sinais.slice(ultimoInicio, k).some((x) => x.op)) p = Math.min(p, 0.4);
    }
    pontoCena[k] = p;
    if (k > 0 && p >= 0.6) { inicioCena[k] = true; moveu = false; lugarAtual = null; }
    if (s.op && s.op.n === 'N3' && /travessia|fuga|perseguicao/.test(s.op.papel)) moveu = true;
    if (s.lugares.length) lugarAtual = s.lugares[s.lugares.length - 1];
  }
  // modo de conteúdo: quando o texto quase não tem sinais de cena (marcador, salto de tempo, descrição),
  // a cena se infere pelo enredo: depois que uma questão se fecha, o próximo problema começa outra cena;
  // e um novo estado inicial (N1) depois de uma resolução (N7) recomeça a história.
  const nOps = sinais.filter((x) => x.op).length;
  const nCues = inicioCena.filter(Boolean).length;
  const modoConteudo = nOps >= 6 && nCues / nOps < 0.15;
  const cortesPorEnredo = nOps >= 4; // v1.4: o enredo também corta cena (questão fechada → novo problema), com ou sem sinais de tempo
  if (cortesPorEnredo) {
    let ultimoOp = null, resolveu = false;
    for (let k = 1; k < sinais.length; k++) {
      const op = sinais[k].op;
      if (!op) continue;
      if (op.n === 'N7') resolveu = true;
      let corta = false;
      // depois que algo se fecha, o que vem a seguir (novo problema, viagem, decisão) já é outra cena — salvo consequência (N7/N8/N11) e o plano que detalha o objetivo
      if (ultimoOp && fecha(ultimoOp) && !['N7', 'N8', 'N11'].includes(op.n) && !(op.n === 'N3' && op.papel === 'plano') && !(fecha(op) && op.n === ultimoOp.n)) corta = true;
      if (resolveu && op.n === 'N1' && ultimoOp && ultimoOp.n !== 'N1') corta = true;
      // a cena atual ainda não teve nenhuma operação antes desta: o corte já está feito (marcador, tempo) — não corta de novo
      if (corta) { const ini0 = inicioCena.lastIndexOf(true, k); if (!sinais.slice(ini0, k).some((x) => x.op)) corta = false; }
      if (corta) {
        // a cena nova começa logo depois do último beat da anterior (descrição/interior soltos ficam com a anterior)
        let ini = k;
        while (ini - 1 > 0 && !sinais[ini - 1].op && (sinais[ini - 1].descricao || sinais[ini - 1].tempo || sinais[ini - 1].tempoGrande)) ini--;
        inicioCena[ini] = true;
        if (op.n === 'N1') resolveu = false;
      }
      ultimoOp = op;
    }
  }
  const blocos = (inicios) => { const r = []; inicios.forEach((v, k) => { if (v) r.push([k, k]); else r[r.length - 1][1] = k; }); return r; };
  const cenasK = blocos(inicioCena);

  // ── beats (dentro das cenas): cada operação principal abre um beat; apoio antes da 1ª operação vai para ela
  const beatsK = [];
  for (const [a, b] of cenasK) {
    const comOp = [];
    // descrição pura ("A fortaleza era iluminada.") só tem um estado vigente: é apoio, não abre beat
    const apoio = (x) => x.descricao && x.op.n === 'N1' && (x.op.pistas || []).every((p) => p === 'estado vigente');
    for (let k = a; k <= b; k++) if (sinais[k].op && !apoio(sinais[k])) comOp.push(k);
    if (!comOp.length) { beatsK.push([a, b]); continue; }
    comOp.forEach((k, j) => beatsK.push([j === 0 ? a : k, j + 1 < comOp.length ? comOp[j + 1] - 1 : b]));
  }

  // ── arcos (antes de sequências e atos, que se contam por arco)
  const inicioArco = sinais.map((s, k) => k === 0);
  const cenaDe = (k) => cenasK.findIndex(([a, b]) => k >= a && k <= b);
  for (let c = 1; c < cenasK.length; c++) {
    const [a] = cenasK[c];
    const s = sinais[a];
    if (s.tituloArco) { inicioArco[a] = true; continue; }
    const [pa, pb] = cenasK[c - 1];
    const resolveuAntes = sinais.slice(Math.max(0, pa - 4), pb + 1).some((x) => x.op && (x.op.n === 'N7' || x.op.n === 'N8'));
    const novoComeco = sinais.slice(a, Math.min(cenasK[c][1] + 1, a + 4)).some((x) => x.op && x.op.n === 'N1');
    if (resolveuAntes && (s.tempoGrande || (novoComeco && (s.titulo || s.tempo || modoConteudo)))) inicioArco[a] = true;
  }
  const arcosK = blocos(inicioArco);

  // ── atos e sequências, por arco
  const inicioAto = sinais.map(() => false);
  const inicioSeq = sinais.map(() => false);
  const infoAtos = [];
  for (const [aa, ab] of arcosK) {
    const cs = cenasK.filter(([a]) => a >= aa && a <= ab);
    // sequências do arco (antes dos atos: os atos se alinham a elas)
    const seqs = [];
    let atual = [], temAbre = false;
    cs.forEach(([a, b], j) => {
      atual.push(j);
      const opsC = []; for (let k = a; k <= b; k++) if (sinais[k].op) opsC.push(sinais[k].op);
      if (opsC.some(abre)) temAbre = true;
      const ultima = opsC[opsC.length - 1];
      if ((fecha(ultima) && (temAbre || atual.length >= 2)) || atual.length >= 4 || j === cs.length - 1) { seqs.push(atual); atual = []; temAbre = false; }
    });
    // ato I: até a sequência do primeiro compromisso (N3) depois do primeiro N2
    const opsArco = []; for (let k = aa; k <= ab; k++) if (sinais[k].op) opsArco.push({ k, op: sinais[k].op });
    const primeiroN2 = opsArco.find((x) => x.op.n === 'N2');
    const compromisso = primeiroN2 && opsArco.find((x) => x.k > primeiroN2.k && x.op.n === 'N3');
    const seqDe = (k) => seqs.findIndex((sq) => sq.some((j) => k >= cs[j][0] && k <= cs[j][1]));
    let fimAto1 = compromisso ? seqDe(compromisso.k) : Math.max(0, Math.round(seqs.length * 0.25) - 1);
    const ultimoN7 = [...opsArco].reverse().find((x) => x.op.n === 'N7');
    const decisao = ultimoN7 && [...opsArco].reverse().find((x) => x.k <= ultimoN7.k && x.op.n === 'N6');
    let iniAto3 = decisao ? seqDe(decisao.k) : ultimoN7 ? seqDe(ultimoN7.k) : Math.round(seqs.length * 0.75);
    if (seqs.length >= 3) {
      fimAto1 = Math.min(fimAto1, seqs.length - 3);
      iniAto3 = Math.max(iniAto3, fimAto1 + 2);
      iniAto3 = Math.min(iniAto3, seqs.length - 1);
    }
    const sinaisAto = { compromisso: compromisso ? idx[compromisso.k] : null, decisao: decisao ? idx[decisao.k] : null, climax: ultimoN7 ? idx[ultimoN7.k] : null, porPosicao: !compromisso || !ultimoN7 };
    seqs.forEach((sq, s) => {
      const k0 = cs[sq[0]][0];
      inicioSeq[k0] = true;
      if (s === 0 || (seqs.length >= 3 && (s === fimAto1 + 1 || s === iniAto3))) inicioAto[k0] = true;
    });
    infoAtos.push(sinaisAto);
  }
  for (let k = 0; k < sinais.length; k++) if (inicioArco[k]) { inicioAto[k] = true; inicioSeq[k] = true; }
  const atosK = blocos(inicioAto);
  const seqsK = blocos(inicioSeq);

  // ── descrever cada nível em índices de frase do texto
  const F = (k) => idx[k];
  const faixa = ([a, b]) => [F(a), F(b)];
  const opsEm = ([a, b]) => { const r = []; for (let k = a; k <= b; k++) if (sinais[k].op) r.push(sinais[k].op); return r; };
  const cenas = cenasK.map((c, j) => {
    const os = opsEm(c);
    const cs = os.map(carga).filter((x) => x !== 0);
    const acao = os.some((o) => ['N3', 'N4', 'N2'].includes(o.n) && !/fuga/.test(o.papel)) || !os.length;
    const reacao = !acao || (os.every((o) => ['N6', 'N5', 'N8', 'N11', 'N1'].includes(o.n)));
    const motivo = [];
    const s = sinais[c[0]];
    if (j === 0) motivo.push('início do texto');
    else {
      if (s.quebra) motivo.push(s.titulo ? 'título' : 'quebra de cena');
      if (s.tempo || s.tempoGrande) motivo.push('salto de tempo');
      if (s.mudouLugar) motivo.push('mudança de lugar');
      if (s.mudouElenco) motivo.push('troca de elenco');
      if (s.descricao) motivo.push('descrição de lugar');
      if (!motivo.length) motivo.push('enredo: questão fechada, novo problema');
      if (!motivo.length) motivo.push('enredo: questão fechada, novo problema');
      if (s.paragrafo) motivo.push('parágrafo');
    }
    return {
      indice: j, frases: faixa(c), tipo: reacao ? 'reação' : 'ação',
      objetivo: os.find((o) => o.n === 'N3')?.sigla || null, conflito: os.find((o) => o.n === 'N4' || o.n === 'N2')?.sigla || null,
      desfecho: os.length ? os[os.length - 1].sigla : null,
      inicio: sinal(cs[0] ?? 0), fim: sinal(cs[cs.length - 1] ?? 0), virada: cs.length >= 1 && (cs.length >= 2 ? cs[0] !== cs[cs.length - 1] : true),
      operacoes: os.map((o) => o.sigla), motivo, certeza: j === 0 || s.quebra ? 1 : Math.min(1, pontoCena[c[0]]),
    };
  });
  const beats = beatsK.map((b, j) => { const os = opsEm(b); return { indice: j, frases: faixa(b), operacao: os[0]?.sigla || null, papel: os[0]?.papelNome || null }; });
  const sequencias = seqsK.map((s, j) => {
    const os = opsEm(s);
    const ab = os.find(abre), fe = [...os].reverse().find(fecha);
    return { indice: j, frases: faixa(s), cenas: cenas.filter((c) => c.frases[0] >= F(s[0]) && c.frases[0] <= F(s[1])).length, abre: ab?.sigla || null, fecha: fe?.sigla || null, completa: !!(ab && fe) };
  });
  const atos = [];
  {
    let n = 0, arcoAtual = -1;
    atosK.forEach((a) => {
      const arco = arcosK.findIndex(([x, y]) => a[0] >= x && a[0] <= y);
      if (arco !== arcoAtual) { n = 0; arcoAtual = arco; }
      n++;
      atos.push({ indice: atos.length, arco, numero: Math.min(3, n), frases: faixa(a), nome: ['Ato I · apresentação', 'Ato II · complicação', 'Ato III · clímax e desfecho'][Math.min(3, n) - 1], sinais: infoAtos[arco] });
    });
  }
  const arcos = arcosK.map((a, j) => {
    const os = opsEm(a);
    const s = sinais[a[0]];
    return { indice: j, frases: faixa(a), titulo: s.tituloArco ? frases[F(a[0]) - 1]?.texto?.trim() || null : null, resolve: os.filter((o) => o.n === 'N7').map((o) => o.sigla).pop() || null, motivo: j === 0 ? 'início do texto' : s.tituloArco ? 'título de arco' : s.tempoGrande ? 'resolução + grande salto de tempo' : 'resolução + novo começo' };
  });
  // nível de cada frase
  const porFrase = frases.map(() => null);
  const dentro = (lst, i) => lst.findIndex((x) => i >= x.frases[0] && i <= x.frases[1]);
  idx.forEach((i) => { porFrase[i] = { arco: dentro(arcos, i), ato: dentro(atos, i), seq: dentro(sequencias, i), cena: dentro(cenas, i), beat: dentro(beats, i) }; });
  return { beats, cenas, sequencias, atos, arcos, porFrase, contagem: { arcos: arcos.length, atos: atos.length, sequencias: sequencias.length, cenas: cenas.length, beats: beats.length } };
}

/**
 * Compara a estrutura lida com um gabarito (lista, por frase do texto, de {arco, ato, seq, cena, beat}).
 * Mede as FRONTEIRAS (frase onde cada unidade começa): precisão, cobertura e F1 por nível.
 */
export function compararEstrutura(lida, gabaritoPorFrase) {
  const niveis = ['arco', 'ato', 'seq', 'cena', 'beat'];
  const out = {};
  const indices = gabaritoPorFrase.map((g, i) => (g ? i : -1)).filter((i) => i >= 0);
  for (const nv of niveis) {
    const ouro = new Set(), achou = new Set();
    let ant = null, antL = null;
    for (const i of indices) {
      const g = gabaritoPorFrase[i][nv];
      if (ant !== null && g !== ant) ouro.add(i);
      ant = g;
      const l = lida.porFrase[i]?.[nv];
      if (antL !== null && l !== antL && l != null) achou.add(i);
      if (l != null) antL = l;
    }
    const acertos = [...achou].filter((i) => ouro.has(i)).length;
    const p = achou.size ? acertos / achou.size : ouro.size ? 0 : 1;
    const r = ouro.size ? acertos / ouro.size : 1;
    out[nv] = { gabarito: ouro.size, lidas: achou.size, acertos, precisao: Math.round(p * 100), cobertura: Math.round(r * 100), f1: Math.round((p + r ? (2 * p * r) / (p + r) : 0) * 100) };
  }
  return out;
}
