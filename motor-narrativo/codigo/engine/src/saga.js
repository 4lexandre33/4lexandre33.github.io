/**
 * Saga — motivos decidem o enredo em obras longas (Parte 24, faixas 174–176).
 *
 * Quando os objetivos do piloto se esgotam, a obra continua em LIVROS. Cada livro tem:
 *  · uma pergunta dramática e um conflito (uma das 36 situações de Polti, do catálogo);
 *  · um antagonista GERADO, com perfil, ferida, crença falsa e um motivo que se opõe ao do protagonista;
 *    ele executa o próprio plano fora de cena e sobe de grau quando perde (R2);
 *  · um aliado com trama paralela: motivo e plano próprios, em cenas do ponto de vista dele (R3);
 *  · arcos do protagonista, um por motivo do catálogo, escolhidos por DILEMA entre dois motivos que servem a
 *    desejos diferentes; a escolha decide o arco seguinte e o lado perdido cobra o seu custo (R1);
 *  · passos de plano (catálogo de planos): cada passo é a cena central de um capítulo, com desfecho de Swain.
 * Os textos saem dos catálogos (escritos para o motor), então os acontecimentos não se repetem.
 */
import { CATALOGOS, PLANOS, CENA_DA_OPERACAO, DESFECHO_DA_OPERACAO, VOCAB, realizar } from './catalogos/index.js';
import { DESEJOS } from './motivos.js';
import { exporEstado, escalarRng, fabricar } from './serializacao.js';

const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const SER_DO_DESEJO = { familia: 'proteger os seus', vinganca: 'ver a justiça feita', poder: 'ter voz sobre o próprio destino', independencia: 'ser livre', curiosidade: 'entender o mundo', aceitacao: 'pertencer a algum lugar', ordem: 'pôr ordem no caos', poupanca: 'nunca mais passar necessidade', honra: 'ser digno do próprio nome', idealismo: 'deixar o mundo mais justo', contato: 'não estar sozinho', status: 'ser lembrado', romance: 'amar e ser amado', comer: 'sobreviver', exercicio: 'ser forte', tranquilidade: 'viver em paz' };
const VOZES = ['seco', 'calmo', 'formal', 'frio', 'severo', 'debochado'];
// nomes no estilo do universo (sílabas escritas para o motor)
const SIL = { ini: ['Ha', 'Ki', 'Mo', 'Ta', 'Yu', 'Ri', 'So', 'Na', 'Ke', 'Hi', 'Ma', 'Sa', 'To', 'Ai', 'Ka', 'Ro', 'Shi', 'Chi', 'Ya', 'Ne'], meio: ['ru', 'ka', 'mi', 'to', 'ri', 'se', 'no', 'ya', 'zu', 'ra', 'ko', 'ji', 'ne', 'shi', 'ta'], fimM: ['ki', 'to', 'ro', 'ji', 'ya', 'shi', 'ta', 'ma'], fimF: ['ko', 'mi', 'na', 'e', 'ka', 'ri', 'ne', 'yo'] };
const SOBRENOMES = ['Mizuno', 'Kagari', 'Tsukishiro', 'Hayama', 'Kurosawa', 'Amane', 'Oboro', 'Shirakawa', 'Fujimori', 'Kanzaki', 'Ishida', 'Morimoto', 'Sekiguchi', 'Takayama', 'Hoshino', 'Nagase', 'Arakawa', 'Kirishima', 'Saeki', 'Yagami'];

export function criarSaga({ P, E, AF, MOT, OB, rnd, esc, nCap, opcoes = {} }) {
  const m = E.mundo; m.saga = { prog: {}, livro: 0 };
  const FABRICAS = { sagaNunca: () => () => false, sagaFlag: (k) => (w) => !!w.saga[k], sagaProg: (k, n) => (w) => (w.saga.prog[k] || 0) >= n }; // v4.3
  const cf = (nome, ...a) => fabricar(FABRICAS, nome, ...a);
  const livros = []; const decisoes = []; const acoesOponente = []; const arcosDosOutros = []; const gerados = [];
  let seq = 0; let livro = null; let arco = null; let paralela = null;
  const nomeUsado = new Set(Object.values(P).map((p) => p.nome));

  // ── elenco gerado (U3)
  function gerarNome(g) {
    for (let k = 0; k < 50; k++) {
      const n = esc(SIL.ini, 'sIni') + (rnd() < 0.6 ? esc(SIL.meio, 'sMeio') : '') + esc(g === 'f' ? SIL.fimF : SIL.fimM, 'sFim' + g);
      if (!nomeUsado.has(n) && n.length >= 4) { nomeUsado.add(n); return n; }
    }
    return 'Sem-nome';
  }
  function gerarPersonagem(papel, desejoForte = null) {
    const id = 'S' + (++seq); const g = rnd() < 0.5 ? 'f' : 'm';
    const nome = gerarNome(g); const sob = esc(SOBRENOMES, 'sob');
    const ds = Object.keys(DESEJOS); const desejos = {};
    for (const d of ds) desejos[d] = Math.round(rnd() * 5);
    const fortes = [desejoForte || esc(ds, 'dForte'), esc(ds, 'dForte2')]; desejos[fortes[0]] = 9; desejos[fortes[1]] = Math.max(desejos[fortes[1]], 7);
    const ferida = CATALOGOS.feridas.sortear(() => true, rnd);
    const perfil = { desejos, padroes: {}, gostos: {}, ser: { principal: SER_DO_DESEJO[fortes[0]] }, ferida: ferida.texto, mentira: ferida.mentira, necessidade: 'deixar de acreditar que ' + ferida.mentira, arco: papel === 'antagonista' ? (rnd() < 0.7 ? 'negativo' : 'positivo') : (rnd() < 0.6 ? 'positivo' : 'plano') };
    P[id] = { id, nome, genero: g, papel, apelidos: [sob], tracos: [], metas: [], voz: esc(VOZES, 'voz'), energia: 100, ferido: false, vivo: true, saber: new Set(), rel: {}, gerado: true, sobrenome: sob };
    E.nomes[id] = nome; MOT.registrarPerfil(id, perfil);
    gerados.push({ id, nome: nome + ' ' + sob, papel, desejos: fortes, ferida: ferida.texto, mentira: ferida.mentira, arco: perfil.arco });
    return id;
  }

  // ── motivos do catálogo pelo perfil (o mais forte pesa mais)
  function motivoPara(id, evitar = new Set()) {
    const pf = MOT.perfil(id); const ds = Object.entries(pf?.desejos || { familia: 5 }).sort((a, b) => b[1] - a[1]);
    for (let k = 0; k < 12; k++) {
      const [d] = ds[Math.min(ds.length - 1, Math.floor(Math.pow(rnd(), 2) * Math.min(6, ds.length)))];
      if (evitar.has(d)) continue;
      const it = CATALOGOS.motivos.sortear((mt) => mt.desejo === d && PLANOS[mt.plano], rnd);
      if (it) return { ...it, alvoTexto: realizar(it.alvo, it.valores), peso: (pf?.desejos?.[d] || 3) / 10 };
    }
    return null;
  }
  const lugarQualquer = () => VOCAB.lugar[Math.floor(rnd() * VOCAB.lugar.length)];
  const pessoaQualquer = () => VOCAB.pessoa[Math.floor(rnd() * VOCAB.pessoa.length)];
  // contrações depois de preencher: "por a" → "pela", "de o" → "do", "em os" → "nos", "a o" → "ao"
  const CONTR = { por: { o: 'pelo', a: 'pela', os: 'pelos', as: 'pelas' }, de: { o: 'do', a: 'da', os: 'dos', as: 'das' }, em: { o: 'no', a: 'na', os: 'nos', as: 'nas' }, a: { o: 'ao', a: 'à', os: 'aos', as: 'às' } };
  const contrair = (t) => t.replace(/\b(por|de|em|a) (o|a|os|as)\b/g, (m0, p, art) => CONTR[p][art]);
  function passosDe(mt) {
    const metodo = PLANOS[mt.plano][Math.floor(rnd() * PLANOS[mt.plano].length)];
    const L = realizar('{lugar}', { lugar: lugarQualquer() }), Pp = realizar('{pessoa}', { pessoa: pessoaQualquer() });
    return { metodo: metodo.nome, passos: metodo.passos.map((p) => ({ op: p.op, cena: CENA_DA_OPERACAO[p.op], x: contrair(p.x.replace('{A}', mt.alvoTexto).replace('{L}', L).replace('{P}', Pp)) })) };
  }

  // ── livro (L1, L2): pergunta, conflito, antagonista com motivo oposto, aliado com trama paralela
  function abrirLivro(cap) {
    const n = livros.length + 2; // o livro 1 é o piloto
    const tam = Math.max(12, Math.min(50, Math.round((nCap - cap) / Math.max(1, Math.ceil((nCap - cap) / 50)))));
    const central = motivoPara('G');
    const oponente = gerarPersonagem('antagonista', esc(central.opostos || ['poder'], 'opo'));
    const motOp = motivoPara(oponente) || central;
    const aliadoId = rnd() < 0.5 ? esc(['B2', 'B', 'M'].filter((x) => P[x]), 'aliadoParalelo') : gerarPersonagem('aliado');
    const motAl = motivoPara(aliadoId);
    const conflito = CATALOGOS.conflitos.sortear(() => true, rnd);
    const L = { n, inicio: cap, fim: opcoes.fechar && nCap - (cap + tam - 1) < 10 ? nCap : Math.min(nCap, cap + tam - 1), titulo: `Livro ${n} — ${cap1(conflito.nome)}`, conflito: conflito.texto, situacao: conflito.situacao, pergunta: `Será que ${P.G.nome} vai conseguir ${central.texto}?`, central, oponente, motOp, aliado: aliadoId, motAl, arcos: 0, fechado: false };
    L.gId = E.criar({ chave: 'livro' + n, dono: 'G', escala: 'longo', desejo: central.desejo, descricao: central.texto, condicao: cf('sagaFlag', 'livroFeito' + n), impossivel: cf('sagaFlag', 'livroPerdido' + n), prioridade: 8, valor: 9 }, cap, `começo do livro ${n}`)?.id;
    L.gOpId = E.criar({ chave: 'livroOp' + n, dono: oponente, escala: 'longo', descricao: motOp.texto, condicao: cf('sagaProg', 'op' + n, 6), impossivel: cf('sagaFlag', 'livroFeito' + n), prioridade: 7, valor: 8, oponentes: ['G'] }, cap, 'ambição antiga')?.id;
    const pa = passosDe(motAl); paralela = { id: aliadoId, mt: motAl, ...pa, k: 0, falhas: 0, livro: n };
    paralela.gId = E.criar({ chave: 'paralela' + n, dono: aliadoId, escala: 'medio', descricao: motAl.texto, condicao: cf('sagaProg', 'par' + n, pa.passos.length), prioridade: 6, valor: 7 }, cap, 'o que cada um carrega')?.id;
    // v4.18 · BUG-031: livro encerrado fica só com o que o resumo mostra (o resto não é mais lido)
    if (!opcoes.experimento?.livrosQuentes) for (let i = 0; i < livros.length; i++) { const l = livros[i]; if (l.enxuto) continue; livros[i] = { enxuto: true, n: l.n, titulo: l.titulo, inicio: l.inicio, fim: l.fim, fechadoEm: l.fechadoEm, conflito: l.conflito, pergunta: l.pergunta, oponente: l.oponente, motOp: l.motOp ? { texto: l.motOp.texto } : undefined, aliado: l.aliado, motAl: l.motAl ? { texto: l.motAl.texto } : undefined, arcos: l.arcos, ganhou: l.ganhou }; }
    m.saga.livro = n; livros.push(L); livro = L; arco = null;
    return L;
  }

  // ── R1: dilema entre dois motivos do protagonista; a escolha vira o arco, o outro cobra custo
  function abrirArco(cap) {
    const a = arco === null && livro.arcos === 0 ? livro.central : motivoPara('G');
    const b = motivoPara('G', new Set([a?.desejo]));
    let esc1 = a, perde = null, texto = null;
    if (a && b && livro.arcos > 0) {
      const crenca = MOT.crenca('G') ?? 5; const humor = AF.valencia('G');
      const peso = (mt) => mt.peso + (['contato', 'familia', 'romance'].includes(mt.desejo) ? (5 - crenca) / 20 : 0) + (mt.orientacao === 'evitar' ? -humor / 5 : humor / 10) + (rnd() - 0.5) * 0.2;
      const forcado = opcoes.decisoes?.saga?.[decisoes.length];
      esc1 = forcado === 'b' ? b : forcado === 'a' ? a : (peso(a) >= peso(b) ? a : b); perde = esc1 === a ? b : a;
      texto = esc([`Ou ${a.texto}, ou ${b.texto}: não dava para as duas coisas, e ele sabia.`, `De um lado, ${a.texto}; do outro, ${b.texto}. Escolher uma era abrir mão da outra.`], 'dilemaSaga');
      decisoes.push({ cap, livro: livro.n, opcoes: [a.texto, b.texto], escolhida: esc1.texto, perdida: perde.texto, desejos: [a.desejo, b.desejo], motivo: `pesou mais o desejo de ${DESEJOS[esc1.desejo]?.nome || esc1.desejo}` });
      const gp = E.criar({ dono: 'G', escala: 'medio', descricao: perde.texto, condicao: cf('sagaNunca'), prioridade: 4, valor: 5 }, cap, 'o outro caminho');
      E.O.transicao(gp, 'abandonado', cap, 'escolheu o outro caminho'); E.registrar(E.O.log[E.O.log.length - 1]);
      AF.sentir({ quem: 'G', desej: -0.4, importancia: perde.peso, causador: 'self', justo: -0.2, cap, causa: perde.texto });
    }
    const pa = passosDe(esc1);
    arco = { mt: esc1, ...pa, k: 0, falhas: 0, n: ++livro.arcos, livro: livro.n, dilema: texto };
    arco.gId = E.criar({ dono: 'G', escala: 'medio', desejo: esc1.desejo, descricao: esc1.texto, pai: livro.gId, paiDesc: E.O.porId(livro.gId).descricao, condicao: cf('sagaProg', 'arco' + livro.n + '.' + arco.n, pa.passos.length), prazo: esc1.prazo?.caps ? cap + esc1.prazo.caps * 2 : undefined, prioridade: 7, valor: 7 }, cap, texto ? 'a escolha feita' : 'a pergunta do livro')?.id;
    return arco;
  }

  const ativa = (c) => c >= (opcoes.sagaDesde ?? 9e9) || (nCap > 40 && (c > 60 || (c > 12 && E.O.abertos((g) => g.dono === 'G' && g.escala === 'medio' && g.chave !== 'maldicoes' && !String(g.chave || '').startsWith('livro')).length === 0)));
  let primeira = null;
  /** Plano do capítulo (D4 + L1): cena central = operação do passo atual; uma cena paralela de vez em quando. */
  function planejarCapitulo(c) {
    const cap = c + 1;
    if (primeira === null) primeira = cap;
    if (!livro || livro.fechado || cap > livro.fim + 8) abrirLivro(cap);
    if (!arco || arco.fechado) abrirArco(cap);
    const passo = arco.passos[Math.min(arco.k, arco.passos.length - 1)];
    // capítulo com o mesmo fôlego do piloto (8–9 cenas): a central, cenas de apoio com objetivo próprio, percepção e um momento interior
    const apoio = ['conversa', 'pausa', 'investigacao', 'treino', 'viagem', 'alianca', 'segredo', 'conversa', 'investigacao'].filter((t) => t !== passo.cena);
    const cenas = [passo.cena, 'interior', 'percepcao'];
    const nApoio = 5 + (rnd() < 0.5 ? 1 : 0);
    for (let i = 0; i < nApoio; i++) { const t = apoio[Math.floor(rnd() * apoio.length)]; if (cenas.filter((x) => x === t).length < 2) cenas.push(t); else i--; }
    for (let i = cenas.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cenas[i], cenas[j]] = [cenas[j], cenas[i]]; }
    if (paralela && !paralela.fechado && rnd() < 0.45) cenas.splice(1 + Math.floor(rnd() * 3), 0, 'paralela');
    const titulo = cap1(arco.mt.alvoTexto) + (arco.k ? `, ${['', 'parte dois', 'parte três', 'parte quatro', 'parte cinco', 'parte seis'][Math.min(5, arco.k)] || 'parte ' + (arco.k + 1)}` : '');
    return { titulo, central: passo.cena, cenas, arco: 'saga', saga: { livro: livro.n, arco: arco.n, passo: arco.k }, contra: passo.op === 'enfrentar' ? livro.oponente : null, com: livro.aliado };
  }

  /** Frases do começo do capítulo: abertura de livro, dilema, ação do oponente fora de cena (C5/R2). */
  function abertura(cap) {
    const T = [];
    if (livro.inicio === cap) T.push(`${livro.titulo.split(' — ')[1]}: ${livro.conflito}. ${livro.pergunta}`);
    if (arco.dilema && arco.k === 0 && !arco.dilemaNarrado) { T.push(arco.dilema); arco.dilemaNarrado = true; }
    if (rnd() < 0.5) T.push(acaoOponente(cap));
    return T.filter(Boolean);
  }
  // R2: o oponente executa o plano dele, um passo por vez, pelo perfil; sobe de grau quando perde
  function acaoOponente(cap) {
    const n = livro.n, op = livro.oponente; if (!P[op]) return null;
    if (!livro.planoOp) livro.planoOp = passosDe(livro.motOp);
    const k = m.saga.prog['op' + n] || 0; const passo = livro.planoOp.passos[k % livro.planoOp.passos.length];
    const ok = rnd() < 0.5 + (OB.graus?.[op] || 0) * 0.03;
    if (ok) m.saga.prog['op' + n] = k + 1;
    const t = ok ? esc([`Longe dali, ${P[op].nome} conseguiu ${passo.x}.`, `Enquanto isso, ${P[op].nome} avançava: tinha conseguido ${passo.x}.`, `Chegou a notícia de que ${P[op].nome} tinha conseguido ${passo.x}.`], 'opOk') : esc([`Longe dali, ${P[op].nome} tentou ${passo.x} e falhou.`, `${P[op].nome} tentou ${passo.x}, mas alguma coisa deu errado para ${P[op].genero === 'f' ? 'ela' : 'ele'}.`], 'opNao');
    acoesOponente.push({ cap, livro: n, quem: P[op].nome, passo: passo.x, ok, desejo: livro.motOp.desejo });
    if (ok) AF.sentir({ quem: 'G', desej: -0.3, importancia: 0.5, prospectivo: true, controle: 0.5, cap, causa: P[op].nome });
    return t;
  }

  const sorteio = (pSim, pMas, pNao) => { const d = opcoes.vies?.() || 0; if (d) { pSim = Math.max(0.03, Math.min(0.9, pSim + d)); pNao = Math.max(0.03, Math.min(0.8, pNao - d * 0.6)); } const r = rnd(); return r < pSim ? 'sim' : r < pSim + pMas ? 'simMas' : r < pSim + pMas + pNao ? 'nao' : 'naoEPior'; };
  /** Cena central (passo do arco) ou de apoio. Devolve {g, orientacao}. */
  function iniciarCena(tipo, cap, outro, central) {
    if (!central && (tipo === 'interior' || tipo === 'decisao')) return { g: null };
    const passo = arco.passos[Math.min(arco.k, arco.passos.length - 1)];
    let descricao;
    if (central) descricao = passo.x;
    else if (tipo === 'investigacao' || tipo === 'segredo') descricao = 'descobrir ' + CATALOGOS.segredos.sortear(() => true, rnd).texto;
    else if (tipo === 'treino') descricao = 'se preparar para ' + passo.x;
    else if (['conversa', 'pausa', 'alianca'].includes(tipo) && outro && P[outro]) descricao = `conseguir o apoio de ${P[outro].nome} para ${arco.mt.texto.split(' antes ')[0]}`;
    else if (tipo === 'viagem') descricao = 'chegar ' + realizar('{a:lugar}', { lugar: lugarQualquer() }) + ' antes do anoitecer';
    else if (tipo === 'luta') descricao = 'sair inteiro do confronto';
    else if (tipo === 'cura') descricao = 'se recuperar a tempo';
    else if (tipo === 'politica') descricao = 'convencer ' + realizar('{grupo}', { grupo: VOCAB.grupo[Math.floor(rnd() * VOCAB.grupo.length)] }) + ' a não atrapalhar';
    else return { g: null };
    const g = E.O.criar({ dono: 'G', escala: 'curto', valor: 3, prioridade: 3, condicao: cf('sagaNunca'), descricao, pai: arco.gId, paiDesc: arco.mt.texto }, cap, `cena de ${tipo}`);
    g.central = central; g.op = central ? passo.op : null;
    return { g, orientacao: esc([`${P.G.nome} tinha um motivo para estar ali: ${descricao}.`, `Naquela hora, só uma coisa importava: ${descricao}.`, `O plano daquele dia era simples, pelo menos no papel: ${descricao}.`], 'orSaga') };
  }
  function resolverCena(tipo, g, cap, outro, sozinho = false) {
    const grau = OB.graus?.[livro.oponente] || 0;
    const base = g.central ? [0.38, 0.27, 0.22] : [0.45, 0.25, 0.2];
    let res = sorteio(base[0] - grau * 0.01 - (sozinho ? 0.08 : 0) + (outro ? 0.05 : 0), base[1], base[2]);
    E.O.tentativa(g, res, cap);
    const S = P.G.nome; const T = [];
    const lim = (t) => t.replace(/conseguiu conseguir /g, 'conseguiu ').replace(/conseguisse conseguir /g, 'conseguisse ');
    if (g.central) {
      const D = DESFECHO_DA_OPERACAO[g.op] || DESFECHO_DA_OPERACAO._;
      T.push(lim(esc(D[res] || DESFECHO_DA_OPERACAO._[res], 'des' + g.op + res).replace('{S}', S).replace('{X}', g.descricao)));
      const chave = 'arco' + livro.n + '.' + arco.n;
      if (res === 'sim' || res === 'simMas') { m.saga.prog[chave] = (m.saga.prog[chave] || 0) + 1; arco.k++; if (g.op === 'enfrentar' && livro.oponente) OB.adaptar(livro.oponente); }
      else if (++arco.falhas >= 4) { E.O.transicao(E.O.porId(arco.gId), 'frustrado', cap, 'falhou vezes demais'); E.registrar(E.O.log[E.O.log.length - 1]); arco.fechado = true; }
      if (res === 'naoEPior' && g.op === 'enfrentar' && !P.G.ferido) { P.G.ferido = true; T.push('Saiu dali ferido, e o corpo ia cobrar a conta por dias.'); }
      if (arco.k >= arco.passos.length) { arco.fechado = true; fecharArco(cap); }
    } else {
      T.push(lim(esc(DESFECHO_DA_OPERACAO._[res], 'desApoio' + res).replace('{S}', S).replace('{X}', g.descricao)));
      if (outro && P[outro]) { const r = P[outro].rel.G ||= { afeto: 0, confianca: 0, medo: 0, respeito: 0, rivalidade: 0 }; const d = res === 'sim' ? 1 : res === 'naoEPior' ? -1 : 0; r.confianca = Math.max(-10, Math.min(10, r.confianca + d)); }
    }
    E.registrar(...E.O.atualizar(m, cap, tipo));
    return { resultado: res, textos: T };
  }
  function fecharArco(cap) {
    if (opcoes.fechar && livro.fim >= nCap - 7 ? cap >= nCap : (livro.arcos >= 4 || cap >= livro.fim - 2)) { // v4.0 · fechar: o último livro vai até o último capítulo
      // fecho do livro: o confronto final decide (L7)
      const ganhou = (m.saga.prog['op' + livro.n] || 0) < 6 || rnd() < 0.6;
      if (ganhou) m.saga['livroFeito' + livro.n] = true; else m.saga['livroPerdido' + livro.n] = true;
      livro.fechado = true; livro.ganhou = ganhou; livro.fechadoEm = cap;
      // arcos dos outros (R6): o oponente perdeu → a crença dele cresce (queda) ou cede (redenção)
      const pf = MOT.perfil(livro.oponente);
      if (pf) { const d = pf.arco === 'negativo' ? +3 : -4; const f = MOT.crencaMuda(livro.oponente, ganhou ? d : -d); arcosDosOutros.push({ cap, quem: P[livro.oponente].nome, arco: pf.arco, crenca: f }); }
    }
  }
  /** R3: cena do ponto de vista de um aliado, com o plano dele. */
  function resolverParalela(cap) {
    if (!paralela || paralela.fechado) return null;
    const p = paralela; const passo = p.passos[Math.min(p.k, p.passos.length - 1)]; const id = p.id; const nome = P[id].nome;
    const res = sorteio(0.4, 0.25, 0.2);
    const D = DESFECHO_DA_OPERACAO[passo.op] || DESFECHO_DA_OPERACAO._;
    const T = [`Longe de ${P.G.nome}, ${nome} cuidava da própria história: queria ${p.mt.texto}.`, esc(D[res] || DESFECHO_DA_OPERACAO._[res], 'desPar' + res).replace('{S}', nome).replace('{X}', passo.x).replace(/conseguiu conseguir /g, 'conseguiu ')];
    if (res === 'sim' || res === 'simMas') { m.saga.prog['par' + p.livro] = (m.saga.prog['par' + p.livro] || 0) + 1; p.k++; } else if (++p.falhas >= 4) { E.O.transicao(E.O.porId(p.gId), 'frustrado', cap, 'falhou vezes demais'); E.registrar(E.O.log[E.O.log.length - 1]); p.fechado = true; }
    if (p.k >= p.passos.length) p.fechado = true;
    // R6: o arco do aliado — conseguir com ajuda desafia a crença dele
    const pf = MOT.perfil(id); if (pf && (res === 'sim')) { const f = MOT.crencaMuda(id, -1); if (f === 0 && !p.revelado) { p.revelado = true; T.push(MOT.revelacao(id, nome)); arcosDosOutros.push({ cap, quem: nome, arco: pf.arco, crenca: 0 }); } }
    E.registrar(...E.O.atualizar(m, cap, 'paralela'));
    return { id, resultado: res, textos: T, focal: nome };
  }
  /** Companhia para as cenas de apoio no tempo da saga: o aliado do livro ou alguém do elenco. */
  const companhia = () => livro?.aliado && P[livro.aliado] ? livro.aliado : null;
  function resumo() {
    return {
      livros: livros.map((l) => ({ n: l.n, titulo: l.titulo, inicio: l.inicio, fim: l.fechadoEm || l.fim, conflito: l.conflito, pergunta: l.pergunta, oponente: P[l.oponente]?.nome, motivoOponente: l.motOp?.texto, aliado: P[l.aliado]?.nome, motivoAliado: l.motAl?.texto, arcos: l.arcos, ganhou: l.ganhou ?? null })),
      decisoes, acoesOponente: acoesOponente.slice(-200), arcosDosOutros, gerados, inicio: primeira,
    };
  }
  const proximoPasso = () => (arco && !arco.fechado ? arco.passos[Math.min(arco.k, arco.passos.length - 1)] : null);
  return exporEstado({ FABRICAS, proximoPasso, ativa, planejarCapitulo, abertura, iniciarCena, resolverCena, resolverParalela, companhia, resumo, get livro() { return livro; }, get arco() { return arco; }, get paralela() { return paralela; } }, { livros, decisoes, acoesOponente, arcosDosOutros, gerados, nomeUsado }, { seq: [() => seq, (x) => { seq = x; }], livro: [() => livro, (x) => { livro = x; }], arco: [() => arco, (x) => { arco = x; }], paralela: [() => paralela, (x) => { paralela = x; }], primeira: [() => primeira, (x) => { primeira = x; }] });
}
