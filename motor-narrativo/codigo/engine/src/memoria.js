/**
 * Fase 3 da especificação v4 · memória hierárquica, recuperação por relevância, consolidação, epistemologia e
 * persistência.
 *
 * Camadas (seção 13), todas derivadas do histórico confirmado do núcleo (memória permanente) — nada é apagado:
 *   trabalho · curto prazo · episódica · semântica · procedural · emocional · relacional · prospectiva · narrativa ·
 *   discursiva · permanente.
 * Episódio antigo e pouco importante fica ARQUIVADO (fora da recuperação comum, mas encontrável). Esquecimento de um
 * personagem baixa a ACESSIBILIDADE dele àquele episódio; a verdade do mundo continua no histórico.
 *
 * Recuperação (14): BM25 sobre os termos do episódio + a função de relevância
 *   R = 0,30·similaridade + 0,20·importância + 0,15·emoção + 0,15·contexto + 0,10·recência + 0,10·pendência
 * e só sobre o que o personagem viveu, presenciou ou soube.
 * Consolidação (15): resumo estruturado de cada capítulo, que serve de índice para os eventos originais.
 * Epistemologia (17): cada saber tem fonte, método, confiança, data e estado (sabido, crido, refutado).
 * Persistência (18): salvarObra / retomarObra — retomada por repetição determinística verificada por hash.
 */

import { exporEstado, escalarRng, verificarCheckpoint } from './serializacao.js';
import { VERSAO as VERSAO_MOTOR } from './schema.js';
export const PESOS_RELEVANCIA = { sim: 0.30, imp: 0.20, emo: 0.15, ctx: 0.15, rec: 0.10, pend: 0.10 };
export const PESOS_LEMBRANCA = Object.freeze({ ...PESOS_RELEVANCIA, sim: PESOS_RELEVANCIA.sim + PESOS_RELEVANCIA.rec, rec: 0 });
const VAZIAS = new Set('a o as os um uma de da do das dos em na no nas nos por pela pelo para com sem e ou que se mais ao à seu sua'.split(' '));
const termos = (t) => (String(t || '').toLowerCase().match(/[\p{L}]{3,}/gu) || []).filter((w) => !VAZIAS.has(w));
const RESULT_EMO = { sim: 0.4, simMas: 0.5, nao: 0.6, naoEPior: 0.9 };

/** Os k melhores de uma lista sem ordenar a lista inteira (O(n·k), k pequeno). */
// v4.69 · P02-G-01: filtro Bloom de termos por bloco frio, guardado como texto de 6 bits por caractere e testado sem
// decodificar (16 bits por termo, 8 funções: falso positivo ≈ 0,05%; um falso positivo só custa ler o bloco)
const B64A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'; const B64V = new Int8Array(128).fill(-1); for (let i = 0; i < 64; i++) B64V[B64A.charCodeAt(i)] = i;
const hashesTermo = (w) => { let h1 = 0x811c9dc5, h2 = 0x9747b28c; for (let i = 0; i < w.length; i++) { const c = w.charCodeAt(i); h1 = Math.imul(h1 ^ c, 0x01000193); h2 = Math.imul(h2 ^ c, 0x5bd1e995); h2 ^= h2 >>> 13; } return [h1 >>> 0, (h2 | 1) >>> 0]; }; // sem sinal: um passo negativo dava índice negativo (falso negativo)
function bloomTermos(ws) { const m = Math.max(48, Math.ceil((ws.length * 16) / 6) * 6); const bits = new Uint8Array(m / 6); for (const w of ws) { const [a, b] = hashesTermo(w); for (let j = 0; j < 8; j++) { const x = (a + j * b) % m; bits[(x / 6) | 0] |= 1 << x % 6; } } let s = ''; for (const v of bits) s += B64A[v]; return s; }
function bloomTem(s, w) { const m = s.length * 6; const [a, b] = hashesTermo(w); for (let j = 0; j < 8; j++) { const x = (a + j * b) % m; if (!((B64V[s.charCodeAt((x / 6) | 0)] >> x % 6) & 1)) return false; } return true; }
export function topK(lista, k, cmp) { const out = []; for (const x of lista) { if (out.length < k) { out.push(x); out.sort(cmp); } else if (cmp(x, out[out.length - 1]) < 0) { out[out.length - 1] = x; out.sort(cmp); } } return out; }
export function criarMemoria({ nucleo = null, k1 = 1.4, b = 0.75, idadeArquivo = 30, pesos = PESOS_RELEVANCIA, frio = null, normalizacaoFixa = null, consultaSemContexto = false, blocosFrios = true, capsBlocoFrio = 20 } = {}) {
  const eps = []; // episódios de todos (cada um com dono): nunca removidos
  const porDono = new Map(); // id → índices em eps
  const df = new Map(); let somaLen = 0; // BM25 por dono seria mais fiel; global é suficiente e determinístico
  const resumos = []; // consolidação por capítulo
  const trabalho = { cap: 0, cena: null, lugar: null, presentes: [], objetivo: null, tema: null };
  const lembrados = new Set();
  // v4.5 · P02-F: índice invertido por dono (termo → episódio → frequência) e blocos com cotas superiores por dono —
  // a recuperação pontua só quem tem termo em comum e os blocos que ainda podem entrar no Top-K; o resultado é o mesmo
  // da varredura completa (conferido por teste de propriedade). O episódio não guarda mais a lista de termos.
  const indice = new Map(); // dono → Map(termo → Map(idx → frequência))
  const blocos = new Map(); // dono → [{ ini, imp, emo, pend, acc, capMax }] (máximos de cada bloco de TAM_BLOCO episódios)
  const pendentesDe = new Map(); // dono → idx dos episódios pendentes (o canal obrigatório pontua todos)
  const TAM_BLOCO = 64;
  // v4.6 · BUG-031: episódios antigos guardam na RAM só o que a recuperação pontua; o resto (o que aconteceu, resultado,
  // emoção, tema…) vai para o armazenamento frio e volta, por leitura síncrona, quando o episódio é devolvido
  const QUENTES = new Set(['dono', 'idx', 'pos', 'cap', 'importancia', 'emo', 'revisoes', 'pendente', 'len', 'lugar', 'com', 'frio']);
  let frioAte = 0;
  const completo = (e) => (e.arq && frio ? frio.ler('epa', e.idx) : e.frio && frio ? { ...frio.ler('ep', e.idx), ...e } : e);
  const textoDe = (ep) => [ep.oque, ep.resultado, ep.lugar, ...(ep.com || []), ep.emocao, ep.tema].filter(Boolean).join(' ');
  // v4.12 · BUG-031-04: episódio arquivado (velho, sem pendência, pouca importância e emoção) nunca entra numa recuperação
  // comum — e esse estado é permanente, porque esses campos não mudam. Ele sai inteiro (e as entradas dele no índice
  // invertido) para o frio; fica um esqueleto com o que decide "arquivado" e as contas de acessibilidade. Consultas com
  // incluirArquivados leem o frio e recalculam a frequência dos termos (o mesmo resultado de antes, mais devagar).
  let arqPtr = 0;
  // v4.15 · BUG-031-08: dono que ninguém consulta há tempo (na geração, só o protagonista é consultado) tem os episódios
  // antigos e as entradas do índice movidos em segmentos para o frio; fica um esqueleto por episódio. A primeira consulta
  // a esse dono traz tudo de volta (hidratar) — o resultado é o mesmo, porque os episódios voltam exatamente como eram.
  const SEG = { porDono: new Map(), seq: 0, consultadoEm: new Map() }; const OCIOSO = 10;
  // v4.20 · BUG-031-09: blocos frios de quem está ativo (o protagonista). Um bloco de TAM_BLOCO episódios já esfriados, já
  // passados pelo arquivamento e sem pendência vai inteiro para o frio; no lugar de cada episódio fica um objeto só com
  // acessores (na ordem original das chaves) que leem o bloco do frio quando alguém precisa — a recuperação só toca o bloco
  // se um termo da consulta aponta para ele ou se a cota do bloco pode entrar no Top-K. Escrita (revisões) vai direto ao frio.
  // v4.21 · P04-A-05: esquecimento psicológico — o personagem deixa de recuperar o episódio; nada sai do núcleo nem do frio
  const esquecidos = new Set();
  // v4.21 · P04-A-03: memória prospectiva — intenção com gatilho (lugar, pessoa, tema) e prazo; dispara quando o contexto
  // casa com o gatilho, não envelhece antes do prazo e sai ao ser cumprida ou ao vencer
  const intencoes = new Map(); let seqInt = 0; // id → { id, dono, oque, gatilho, desde, prazo, estado }
  const BFR = new Map(); // `${dono}#${b}` → { sch: [listas de chaves], ix: [esquema de cada posição] }
  const cacheBlq = new Map(); // só desempenho
  const ESTB = { toques: 0, leituras: 0, ultimaConsulta: new Set() }; // só observação
  let blqDaConsulta = null; // v4.27 · P02-F-01: dentro de uma consulta, cada bloco frio é lido do arquivo uma vez só (o cache de 8 alternava)
  const blq = (k) => { ESTB.toques++; ESTB.ultimaConsulta.add(k); let B = blqDaConsulta?.get(k) || cacheBlq.get(k); if (!B) { ESTB.leituras++; B = frio.ler('blq', k); if (cacheBlq.size >= 8) cacheBlq.delete(cacheBlq.keys().next().value); cacheBlq.set(k, B); } blqDaConsulta?.set(k, B); return B; };
  // v4.68 · P02-G-01: um par de acessores por nome de campo, compartilhado por todos os episódios congelados; o endereço
  // (bloco, posição) fica no próprio objeto. Antes, cada campo de cada episódio tinha as suas funções e o seu contexto.
  const END = Symbol('endereco'); const ACC = new Map();
  const acessor = (c) => ACC.get(c) || ACC.set(c, { enumerable: true, configurable: true,
    get() { const [k, p] = this[END]; return blq(k)[p][c]; },
    set(v) { const [k, p] = this[END]; const B = blq(k); B[p][c] = v; frio.gravar('blq', k, B); } }).get(c);
  const instalarStub = (i, k, p, ord) => { const o = {}; Object.defineProperty(o, END, { value: [k, p], enumerable: false }); for (const c of ord) Object.defineProperty(o, c, acessor(c)); eps[i] = o; };
  const temAcc = (e) => Object.keys(e).some((c) => Object.getOwnPropertyDescriptor(e, c).get);
  function congelarBlocos(ateCap) {
    if (!frio || !blocosFrios) return 0; let n = 0;
    for (const [dono, lista] of porDono) {
      if (trabalho.cap - (SEG.consultadoEm.get(dono) ?? -Infinity) >= OCIOSO) continue; // ocioso: a segmentação cuida
      for (let b = 0; (b + 1) * TAM_BLOCO <= lista.length; b++) {
        const k = dono + '#' + b; if (BFR.has(k)) continue;
        const is = lista.slice(b * TAM_BLOCO, (b + 1) * TAM_BLOCO);
        if (!is.every((i) => i < arqPtr && i < frioAte && !temAcc(eps[i]) && (eps[i].frio || eps[i].arq || eps[i].pendente) && !eps[i].seg && eps[i].cap <= ateCap - capsBlocoFrio)) break;
        const sch = [], porSig = new Map(), ix = []; // pendência fica quente (o canal obrigatório a lê em toda consulta): esquema -1
        for (const i of is) { if (eps[i].pendente) { ix.push(-1); continue; } const ord = Object.keys(eps[i]); const sg = ord.join('\u0000'); let q = porSig.get(sg); if (q == null) { q = sch.length; sch.push(ord); porSig.set(sg, q); } ix.push(q); }
        // v4.69 · P02-G-01: as entradas do índice invertido desses episódios vão junto, no fim do registro do bloco; na RAM
        // fica o filtro dos termos. A consulta lê o bloco quando um termo dela pode estar ali (antes, a entrada na RAM
        // apontava para o episódio, e pontuá-lo já lia o bloco) — o resultado e as leituras são os mesmos.
        const ixD = indice.get(dono); const meus = new Set(is.filter((i, p) => ix[p] >= 0)); const post = [];
        if (ixD) for (const [w, pw] of ixD) { let l = null; for (const [i, f] of pw) if (meus.has(i)) (l ||= []).push([i, f]); if (l) { post.push([w, l]); for (const [i] of l) pw.delete(i); if (!pw.size) ixD.delete(w); } }
        const reg = is.map((i, p) => (ix[p] < 0 ? null : { ...eps[i] })); reg.push({ post });
        frio.gravar('blq', k, reg); BFR.set(k, { sch, ix, bf: bloomTermos(post.map(([w]) => w)) }); cacheBlq.delete(k);
        is.forEach((i, p) => { if (ix[p] >= 0) { instalarStub(i, k, p, sch[ix[p]]); n++; } });
      }
    }
    return n;
  }
  const reinstalarBlocos = () => { cacheBlq.clear(); for (const [k, { sch, ix }] of BFR) { const h = k.lastIndexOf('#'); const dono = k.slice(0, h), b = +k.slice(h + 1); const lista = porDono.get(dono) || []; for (let p = 0; p < ix.length; p++) if (ix[p] >= 0) instalarStub(lista[b * TAM_BLOCO + p], k, p, sch[ix[p]]); } };
  function hidratar(dono) {
    const ks = SEG.porDono.get(dono); if (!ks?.length || !frio) return; const ix = indice.get(dono) || indice.set(dono, new Map()).get(dono);
    for (const k of ks) { const g = frio.ler('seg', k); for (const e of g.eps) eps[e.idx] = e; for (const [w, ps] of g.post) { const pw = ix.get(w) || ix.set(w, new Map()).get(w); for (const [i, f] of ps) pw.set(i, f); } frio.apagar('seg', k); }
    // a ordem de inserção das listas do índice muda (os antigos entram depois): reordena por idx para a soma ser igual
    for (const [w, pw] of ix) if (pw.size > 1) ix.set(w, new Map([...pw].sort((a, b) => a[0] - b[0])));
    SEG.porDono.delete(dono);
  }
  const consultar = (dono) => { SEG.consultadoEm.set(dono, trabalho.cap); hidratar(dono); };
  function segmentar(ateCap) {
    if (!frio) return 0; let n = 0;
    for (const [dono, lista] of porDono) {
      if (trabalho.cap - (SEG.consultadoEm.get(dono) ?? -Infinity) < OCIOSO) continue;
      const sai = lista.filter((i, p) => !BFR.has(dono + '#' + Math.floor(p / TAM_BLOCO)) && !eps[i].seg && eps[i].cap <= ateCap && !eps[i].arq); if (!sai.length) continue;
      const ix = indice.get(dono); const post = new Map(); const g = { eps: [], post: [] };
      for (const i of sai) { const e = eps[i]; const full = completo(e); for (const w of new Set(termos(textoDe(full)))) { const pw = ix?.get(w); const f = pw?.get(i); if (f == null) continue; (post.get(w) || post.set(w, []).get(w)).push([i, f]); pw.delete(i); if (!pw.size) ix.delete(w); } g.eps.push(e); }
      g.post = [...post]; const k = dono + '#' + ++SEG.seq; frio.gravar('seg', k, g); (SEG.porDono.get(dono) || SEG.porDono.set(dono, []).get(dono)).push(k);
      for (const e of g.eps) eps[e.idx] = { dono: e.dono, idx: e.idx, pos: e.pos, cap: e.cap, importancia: e.importancia, emo: e.emo, revisoes: e.revisoes, pendente: e.pendente, len: e.len, seg: k };
      n += sai.length;
    }
    return n;
  }
  const arquivavel = (e) => !e.pendente && e.importancia < 0.5 && e.emo < 0.6;
  function esfriar(ateCap) {
    if (!frio) return 0; let n = 0;
    for (; frioAte < eps.length && eps[frioAte].cap <= ateCap; frioAte++) { const e = eps[frioAte]; const fria = {}; for (const k of Object.keys(e)) if (!QUENTES.has(k)) { fria[k] = e[k]; delete e[k]; } frio.gravar('ep', e.idx, fria); e.frio = true; n++; }
    const limite = trabalho.cap - idadeArquivo;
    for (; arqPtr < frioAte && eps[arqPtr].cap <= limite; arqPtr++) {
      const e = eps[arqPtr]; if (e.arq || e.seg || !arquivavel(e)) continue;
      const full = completo(e); const ix = indice.get(e.dono);
      for (const w of new Set(termos(textoDe(full)))) { const pw = ix?.get(w); if (!pw) continue; pw.delete(e.idx); if (!pw.size) ix.delete(w); }
      frio.gravar('epa', e.idx, full); eps[arqPtr] = { dono: e.dono, idx: e.idx, pos: e.pos, cap: e.cap, importancia: e.importancia, emo: e.emo, revisoes: e.revisoes, pendente: false, len: e.len, arq: true };
    }
    return n + segmentar(ateCap) + congelarBlocos(ateCap);
  }
  const numAcc = (e) => 0.35 + 0.4 * e.importancia + 0.3 * e.emo + 0.1 * e.revisoes;

  /** Grava um episódio na memória de quem viveu (e de quem estava junto). */
  function gravar(dono, ep) {
    const i = eps.length;
    const txt = [ep.oque, ep.resultado, ep.lugar, ...(ep.com || []), ep.emocao, ep.tema].filter(Boolean).join(' ');
    const ts = termos(txt);
    const lista = porDono.get(dono) || porDono.set(dono, []).get(dono);
    const e = { ...ep, dono, idx: i, pos: lista.length, len: ts.length, emo: ep.emo ?? RESULT_EMO[ep.resultado] ?? 0.3, importancia: ep.importancia ?? 0.4, revisoes: 0, pendente: !!ep.pendente };
    eps.push(e); lista.push(i);
    const ix = indice.get(dono) || indice.set(dono, new Map()).get(dono); for (const w of ts) { const pw = ix.get(w) || ix.set(w, new Map()).get(w); pw.set(i, (pw.get(i) || 0) + 1); }
    const bl = blocos.get(dono) || blocos.set(dono, []).get(dono); if (e.pos % TAM_BLOCO === 0) bl.push({ imp: -Infinity, emo: -Infinity, pend: 0, acc: -Infinity, capMax: -Infinity, impN: -Infinity, emoN: -Infinity, accN: -Infinity });
    const B = bl[bl.length - 1]; if (!e.pendente && B.impN !== undefined) { B.impN = Math.max(B.impN, e.importancia); B.emoN = Math.max(B.emoN, e.emo); B.accN = Math.max(B.accN, numAcc(e)); } /* v4.20 · BUG-031-09: máximos só dos não pendentes (os pendentes já entraram pelo canal obrigatório) */ B.imp = Math.max(B.imp, e.importancia); B.emo = Math.max(B.emo, e.emo); B.pend = Math.max(B.pend, e.pendente ? 1 : 0); B.acc = Math.max(B.acc, numAcc(e)); B.capMax = Math.max(B.capMax, e.cap ?? -Infinity);
    if (e.pendente) (pendentesDe.get(dono) || pendentesDe.set(dono, []).get(dono)).push(i);
    for (const w of new Set(ts)) df.set(w, (df.get(w) || 0) + 1); somaLen += ts.length;
    return e;
  }
  const arquivado = (e, cap) => !e.pendente && cap - e.cap >= idadeArquivo && e.importancia < 0.5 && e.emo < 0.6; // v6 · BUG-011: pendência não envelhece
  /** Acessibilidade psicológica: cai com a idade, sobe com importância, emoção e revisões (o fato no mundo não muda). */
  const acessibilidade = (e, cap) => Math.min(1, (0.35 + 0.4 * e.importancia + 0.3 * e.emo + 0.1 * e.revisoes) / (1 + Math.max(0, cap - e.cap) / 60));

  function bm25(qt, e, ix = indice.get(e.dono)) {
    const N = eps.length || 1, avg = somaLen / N || 1; let s = 0;
    for (const w of qt) { const f = ix?.get(w)?.get(e.idx); if (!f) continue; const n = df.get(w) || 0; const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5)); s += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * e.len) / avg))); }
    return s;
  }

  /**
   * Recupera os episódios mais relevantes de um personagem para um contexto.
   * contexto: { texto, lugar, presentes, cap, objetivo, minIdade, incluirArquivados }
   */
  function recuperar(dono, contexto = {}, opc = {}) { blqDaConsulta = new Map(); try { return recuperar0(dono, contexto, opc); } finally { blqDaConsulta = null; } }
  function recuperar0(dono, contexto = {}, { limite = 5, pesos: pesosR = pesos, varredura = false } = {}) { // varredura: sem poda (referência dos testes)
    consultar(dono); ESTB.ultimaConsulta.clear();
    const cap = contexto.cap ?? trabalho.cap;
    // v4.17 · BUG-031-09: lugar e presentes já pesam no componente de contexto; com consultaSemContexto, não entram também nos termos
    const qt = termos((consultaSemContexto ? [contexto.texto, contexto.objetivo] : [contexto.texto, contexto.objetivo, contexto.lugar, ...(contexto.presentes || [])]).filter(Boolean).join(' '));
    const passa = (e) => cap - e.cap >= (contexto.minIdade ?? 0) && (contexto.incluirArquivados || !arquivado(e, cap)) && (contexto.incluirEsquecidos || !esquecidos.has(e.idx));
    const PK = Object.entries(pesosR); /* MN-L07: as entradas dos pesos uma vez por consulta (mesma ordem de soma) */
    const pontuar = (e, sim, maxS) => {
      const ctx = (e.lugar && e.lugar === contexto.lugar ? 0.5 : 0) + ((e.com || []).some((x) => (contexto.presentes || []).includes(x)) ? 0.5 : 0);
      const rec = 1 / (1 + Math.max(0, cap - e.cap) / 10);
      const comp = { sim: escalaFixa ? Math.min(1, sim / escalaFixa) : sim / maxS, imp: e.importancia, emo: e.emo, ctx, rec, pend: e.pendente ? 1 : 0 };
      let sR = 0; for (const [k, w] of PK) sR = sR + w * comp[k]; const R = sR * (0.5 + 0.5 * acessibilidade(e, cap));
      return { ep: e, R: +R.toFixed(4), comp };
    };
    // 1) quem tem termo em comum com a consulta: similaridade exata (e o máximo que normaliza)
    const ix0 = indice.get(dono); const comTermo = new Set();
    if (ix0) for (const w of qt) for (const i of ix0.get(w)?.keys() || []) comTermo.add(i);
    // v4.69 · P02-G-01: termos que estão em blocos frios (o filtro de cada bloco diz se pode estar; o bloco confirma)
    let extra = null; const qs = [...new Set(qt)];
    for (let b = 0; frio && qs.length; b++) { const k = dono + '#' + b; const F = BFR.get(k); if (!F) { if (b * TAM_BLOCO >= (porDono.get(dono) || []).length) break; continue; } if (!F.bf) continue;
      const ws = qs.filter((w) => bloomTem(F.bf, w)); if (!ws.length) continue; const R = blq(k); const pm = new Map(R[R.length - 1]?.post || []);
      for (const w of ws) { const l = pm.get(w); if (!l) continue; extra ||= new Map(); const xw = extra.get(w) || extra.set(w, new Map()).get(w); for (const [i, f] of l) { xw.set(i, f); comTermo.add(i); } } }
    const ix = extra ? { get: (w) => { const a = ix0?.get(w), x = extra.get(w); return a && x ? { get: (i) => a.get(i) ?? x.get(i) } : a || x; } } : ix0;
    // v4.16 · BUG-031-09: com normalizacaoFixa = c, a similaridade é s / (c · teto da consulta), limitada a 1 — o teto só
    // depende da consulta e das estatísticas globais (não dos outros episódios), então cada episódio tem nota própria e um
    // bloco antigo pode ser pulado pela cota sem ser lido. c calibrado pela razão típica máximo/teto (≈ 0,062 no piloto).
    const tetoConsulta = () => { const N = eps.length || 1; let ub = 0; for (const w of new Set(qt)) { const n = df.get(w) || 0; ub += Math.log(1 + (N - n + 0.5) / (n + 0.5)) * (k1 + 1); } return ub; };
    const escalaFixa = normalizacaoFixa ? Math.max(1e-9, normalizacaoFixa * tetoConsulta()) : null;
    const sims = new Map(); let maxS = 1e-9; // v6 · BUG-012: sem espalhar 150 mil argumentos
    /* MN-L07: idf de cada termo e média de tamanho calculados uma vez por consulta (as mesmas contas de bm25) */
    const N25 = eps.length || 1, avg25 = somaLen / N25 || 1; const idf25 = new Map(); for (const w of qt) if (!idf25.has(w)) { const n = df.get(w) || 0; idf25.set(w, Math.log(1 + (N25 - n + 0.5) / (n + 0.5))); }
    const pos25 = qt.map((w) => ix?.get(w)); const bm25q = (e) => { let s = 0; for (let j = 0; j < qt.length; j++) { const f = pos25[j]?.get(e.idx); if (!f) continue; s += idf25.get(qt[j]) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * e.len) / avg25))); } return s; };
    for (const i of comTermo) { const e = eps[i]; if (!passa(e)) continue; const v = bm25q(e); sims.set(i, v); if (v > maxS) maxS = v; }
    if (contexto.incluirArquivados) for (const i of porDono.get(dono) || []) { const e = eps[i]; if (!e.arq || !passa(e)) continue; // arquivados: termos recalculados do frio
      const fq = new Map(); for (const w of termos(textoDe(completo(e)))) fq.set(w, (fq.get(w) || 0) + 1); const v = bm25(qt, e, new Map([...fq].map(([w, f]) => [w, new Map([[i, f]])]))); if (v > 0) { sims.set(i, v); if (v > maxS) maxS = v; } }
    const r = []; const visto = new Set();
    const add = (i) => { if (visto.has(i)) return; visto.add(i); const e = eps[i]; if (!passa(e)) return; r.push(pontuar(e, sims.get(i) || 0, maxS)); };
    for (const i of sims.keys()) add(i);
    for (const i of pendentesDe.get(dono) || []) add(i); // canal obrigatório: todos os pendentes entram
    // 2) os demais, do mais novo ao mais velho, por bloco: pula o bloco cuja cota superior não alcança o K-ésimo atual
    const lista = porDono.get(dono) || []; const bl = blocos.get(dono) || [];
    const podePodar = !varredura && Object.values(pesosR).every((w) => w >= 0);
    const melhor = (x, y) => y.R - x.R || x.ep.idx - y.ep.idx;
    let topoParcial = topK(r, limite, melhor);
    const ctxMax = (contexto.lugar ? 0.5 : 0) + ((contexto.presentes || []).length ? 0.5 : 0); // v4.20: o contexto só soma o que a consulta tem
    for (let b = bl.length - 1; b >= 0; b--) {
      const B = bl[b];
      if (podePodar && topoParcial.length >= limite) {
        const idade = Math.max(0, cap - B.capMax);
        // o bloco só tem a oferecer quem não tem termo em comum nem é pendente (esses já foram pontuados): cota sobre os não pendentes
        const N = B.impN !== undefined; const bImp = N ? B.impN : B.imp, bEmo = N ? B.emoN : B.emo, bAcc = N ? B.accN : B.acc, bPend = N ? 0 : B.pend;
        const acc = Math.min(1, bAcc / (1 + idade / 60));
        const cota = N && bImp === -Infinity ? -Infinity : ((pesosR.imp || 0) * bImp + (pesosR.emo || 0) * bEmo + (pesosR.ctx || 0) * ctxMax + (pesosR.rec || 0) / (1 + idade / 10) + (pesosR.pend || 0) * bPend) * (0.5 + 0.5 * acc);
        if (cota + 1e-3 < topoParcial[topoParcial.length - 1].R) continue;
      }
      const novos = r.length; for (let p = Math.min(lista.length, (b + 1) * TAM_BLOCO) - 1; p >= b * TAM_BLOCO; p--) add(lista[p]);
      if (r.length > novos) topoParcial = topK([...topoParcial, ...r.slice(novos)], limite, melhor);
    }
    // v6 · BUG-029: Top-K parcial (sem ordenar todos); BUG-011: canal obrigatório de pendências (promessas, prazos) independente do ranking
    const topo = topK(r, limite, melhor);
    const pend = topK(r.filter((x) => x.ep.pendente), Math.max(1, Math.ceil(limite / 3)), melhor);
    for (const x of pend) if (!topo.includes(x)) { const k = topo.length >= limite ? topo.findLastIndex((y) => !y.ep.pendente) : -1; if (k >= 0) topo.splice(k, 1, x); else if (topo.length < limite) topo.push(x); }
    const idF = nucleo?.pers(dono) ?? dono; for (const x of topo.slice(0, 2)) focar(idF, 'ep:' + x.ep.idx, 'lembranca', 0.6); // o que se lembra entra em foco
    return topo.sort(melhor).map((x) => (x.ep.frio ? { ...x, ep: completo(x.ep) } : x)); // só o resultado volta do frio
  }

  /** Lembrança para a cena atual: o episódio mais relevante (com 3+ capítulos de idade), uma vez cada. */
  function lembrancaPara(dono, contexto) {
    // a lembrança narrada é um eco para o leitor: o que aconteceu há pouco ainda está na cabeça dele, então a recência
    // não conta aqui (o peso dela vai para a similaridade); para consultas do personagem, vale a fórmula padrão
    const r = recuperar(dono, { ...contexto, minIdade: 3 }, { limite: 8, pesos: PESOS_LEMBRANCA }).filter((x) => !lembrados.has(x.ep.idx) && x.ep.importancia >= 0.45 && x.comp.sim >= 0.2);
    if (!r.length || r[0].R < 0.35) return null;
    const e = eps[r[0].ep.idx]; lembrados.add(e.idx); e.revisoes++; const B = blocos.get(e.dono)?.[Math.floor(e.pos / TAM_BLOCO)]; if (B) { B.acc = Math.max(B.acc, numAcc(e)); if (!e.pendente && B.accN !== undefined) B.accN = Math.max(B.accN, numAcc(e)); } // a revisão aumenta a cota do bloco
    return { ...completo(e), relevancia: r[0].R, porque: r[0].comp };
  }

  /** Consolidação (15): resumo estruturado de um capítulo a partir do histórico do núcleo. */
  function consolidar(cap) {
    if (!nucleo) return null; absorver();
    const evs = nucleo.eventosDoCapitulo ? nucleo.eventosDoCapitulo(cap) : nucleo.eventos.filter((ev) => ev.instante.cap === cap);
    const nome = (id) => nucleo.entidadePorId(id)?.nome || id;
    const chave = evs.filter((ev) => ['resolver_cena', 'consequencia', 'ferir', 'curar', 'mentir', 'desmentir', 'interferir', 'morrer'].includes(ev.tipo) || (ev.tipo === 'objetivo' && ['concluido', 'frustrado', 'abandonado'].includes(ev.papeis.estado)));
    const rels = {}; for (const ev of evs.filter((e) => e.tipo === 'mudar_relacao')) { const k = `${nome(ev.papeis.agente)} → ${nome(ev.papeis.paciente)}`; rels[k] = (rels[k] || 0) + Number(ev.papeis.delta || 0); }
    const r = {
      cap, eventos: evs.length, chave: chave.map((ev) => ev.id),
      desfechos: evs.filter((e) => e.tipo === 'resolver_cena').map((e) => ({ objetivo: nome(e.papeis.objetivo), resultado: e.papeis.resultado, evento: e.id })),
      objetivos: evs.filter((e) => e.tipo === 'objetivo').map((e) => ({ objetivo: nome(e.papeis.objetivo), estado: e.papeis.estado })),
      saberes: [...new Set(evs.filter((e) => e.tipo === 'saber').map((e) => `${nome(e.papeis.agente)}: ${e.papeis.fato}`))].slice(0, 20),
      relacoes: rels, fisico: evs.filter((e) => ['ferir', 'curar', 'morrer'].includes(e.tipo)).map((e) => `${e.tipo} ${nome(e.papeis.paciente)}`),
      lugares: [...new Set(evs.filter((e) => e.tipo === 'mover').map((e) => nome(e.papeis.local)))],
      termos: [...new Set(evs.flatMap((e) => termos(e.intencao || '')))].slice(0, 40),
    };
    resumos.push(r); return r;
  }
  /** Busca nos resumos (índice) e devolve os eventos originais. */
  function buscarResumos(texto, limite = 5) {
    const qt = termos(texto);
    return resumos.map((r) => ({ cap: r.cap, n: qt.filter((w) => r.termos.includes(w)).length, eventos: r.chave })).filter((x) => x.n).sort((a, b) => b.n - a.n || a.cap - b.cap).slice(0, limite);
  }

  /** Epistemologia (17): o que um personagem sabe, crê ou teve refutado, com fonte, método, confiança e data. */
  // v4.4 · BUG-031: o que cada personagem sabe, faz e sente é agregado à medida que os eventos chegam (o histórico
  // pode sair da memória; antes, cada consulta percorria a obra inteira)
  const AGG = new Map(); let lidosAgg = 0; let resumosFora = 0;
  const aggDe = (x) => AGG.get(x) || AGG.set(x, { con: new Map(), proc: {}, rel: {}, curto: [] }).get(x);
  // v4.21 · P04-A-02: memória de trabalho por personagem, separada da episódica — poucos itens em foco (CAP_TRABALHO), cada
  // um com ativação que cai a cada troca de cena (DECAI_TRABALHO) e sai abaixo de PISO_TRABALHO; o que chega cheio empurra
  // para fora o menos ativo. Curto prazo: os últimos eventos vividos (8), que saem também com a idade (CURTO_CAPS capítulos).
  const CAP_TRABALHO = 4, DECAI_TRABALHO = 0.5, PISO_TRABALHO = 0.15, CURTO_CAPS = 1;
  const focar = (id, chave, tipo, forca = 1) => { if (!id) return; const g = aggDe(id); const mt = (g.mt ||= []); const x = mt.find((y) => y.chave === chave);
    if (x) { x.ativacao = Math.min(1, +(x.ativacao + forca).toFixed(4)); return; }
    mt.push({ chave, tipo, ativacao: forca, desde: trabalho.cap });
    if (mt.length > CAP_TRABALHO) { let k = 0; for (let j = 1; j < mt.length; j++) if (mt[j].ativacao < mt[k].ativacao) k = j; mt.splice(k, 1); } };
  const decairTrabalho = () => { for (const g of AGG.values()) { if (!g.mt) continue; for (const x of g.mt) x.ativacao = +(x.ativacao * DECAI_TRABALHO).toFixed(4); g.mt = g.mt.filter((x) => x.ativacao >= PISO_TRABALHO); } };
  const podarCurto = (g) => { const lim = trabalho.cap - CURTO_CAPS; let n = 0; while (n < g.curto.length && g.curto[n].cap < lim) n++; if (n) g.curto.splice(0, n); };
  function absorver() {
    if (!nucleo) return; const evs = nucleo.eventos; const nome = (x) => nucleo.entidadePorId(x)?.nome || x;
    for (; lidosAgg < evs.length; lidosAgg++) {
      const ev = evs[lidosAgg]; if (!ev) throw new Error('memória: evento saiu da memória antes de ser agregado');
      if (ev.tipo === 'saber' && ev.papeis.agente) { const m = ev.intencao || 'soube'; aggDe(ev.papeis.agente).con.set(ev.papeis.fato, { fato: ev.papeis.fato, estado: 'sabe', metodo: /viu/.test(m) ? 'testemunhou' : /de /.test(m) ? 'ouviu de alguém' : m, fonte: (m.match(/de (.+)$/) || [])[1] || null, confianca: /viu/.test(m) ? 1 : 0.85, desde: ev.instante.cap, evento: ev.id }); }
      if (ev.tipo === 'mentir' && ev.papeis.paciente) aggDe(ev.papeis.paciente).con.set(ev.papeis.falso, { fato: ev.papeis.falso, estado: 'crê (falso)', metodo: 'ouviu', fonte: nome(ev.papeis.agente), confianca: 0.6, desde: ev.instante.cap, evento: ev.id });
      if (ev.tipo === 'desmentir' && ev.papeis.paciente) { const out = aggDe(ev.papeis.paciente).con; const x = out.get(ev.papeis.falso); if (x) Object.assign(x, { estado: 'refutado', confianca: 0, refutadoEm: ev.instante.cap }); out.set(ev.papeis.fato, { fato: ev.papeis.fato, estado: 'sabe', metodo: 'descobriu', fonte: null, confianca: 1, desde: ev.instante.cap, evento: ev.id }); }
      for (const id of new Set([ev.agente, ev.papeis.paciente, ...(ev.testemunhas || [])])) {
        if (!id) continue; const g = aggDe(id); g.curto.push({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap }); if (g.curto.length > 8) g.curto.shift(); podarCurto(g); focar(id, 'ev:' + ev.id, ev.tipo, 1);
        if (ev.tipo === 'resolver_cena' && ev.agente === id && /sim/.test(ev.papeis.resultado)) { const o = nome(ev.papeis.objetivo); const k = (o.match(/infinito|vermelho|azul|seis olhos|técnica|truque|energia|luta|moeda/i) || ['outras práticas'])[0].toLowerCase(); g.proc[k] = (g.proc[k] || 0) + 1; }
        if (ev.agente === id && ev.estadoAcao !== 'fracassada' && !/^(saber|mover|objetivo|resolver_cena|mudar_estado|mudar_relacao|tempo_corpo)$/.test(ev.tipo)) { const o = (g.op ||= {}); const x = (o[ev.tipo] ||= { n: 0, ultimo: 0 }); x.n++; x.ultimo = ev.instante.cap ?? 0; if (typeof ev.papeis?.tema === 'string') { const y = (o[ev.tipo + ':' + ev.papeis.tema] ||= { n: 0, ultimo: 0 }); y.n++; y.ultimo = x.ultimo; } } // v4.21 · P04-A-04: prática por operador
        if (ev.tipo === 'mudar_relacao' && ev.agente === id) { const k = nome(ev.papeis.paciente); g.rel[k] = (g.rel[k] || 0) + Number(ev.papeis.delta || 0); }
      }
    }
  }
  /** Epistemologia (17): o que um personagem sabe, crê ou teve refutado, com fonte, método, confiança e data. */
  function conhecimento(persId) {
    if (!nucleo) return []; absorver();
    return [...(AGG.get(nucleo.pers(persId))?.con.values() || [])];
  }

  /** As 15 camadas de memória de um personagem, num instante (contratos em memoria-contratos.js). */
  function camadas(persId, extras = {}) {
    consultar(persId);
    const cap = trabalho.cap; const meus = (porDono.get(persId) || []).map((i) => eps[i]);
    const id = nucleo?.pers(persId); const nome = (x) => nucleo?.entidadePorId(x)?.nome || x;
    absorver(); const g = (id && AGG.get(id)) || { proc: {}, rel: {}, curto: [] };
    const procedural = { ...g.proc }; const relacional = { ...g.rel };
    return {
      // v4.21 · P04-A-01: as 15 camadas da seção 37, cada uma com contrato em memoria-contratos.js
      trabalho: (g.mt || []).map((x) => ({ ...x })), cena: { ...trabalho },
      curtoPrazo: (podarCurto(g), g.curto.map((x) => ({ ...x }))),
      recente: { total: meus.filter((e) => e.cap >= cap - 6).length, desde: cap - 6 },
      episodica: { total: meus.length, acessiveis: meus.filter((e) => !arquivado(e, cap)).length, arquivados: meus.filter((e) => arquivado(e, cap)).length, poucoAcessiveis: meus.filter((e) => acessibilidade(e, cap) < 0.2).length },
      semantica: conhecimento(persId),
      procedural: { ...procedural, ...(g.op ? { operadores: Object.fromEntries(Object.entries(g.op).map(([k, x]) => [k, { ...x }])) } : {}) },
      emocional: meus.filter((e) => e.emo >= 0.75).slice(-10).map(completo).map((e) => ({ cap: e.cap, oque: e.oque, resultado: e.resultado, emocao: e.emocao })),
      relacional,
      prospectiva: [...(nucleo ? nucleo.consultas.objetivosAtivos(id) : []), ...[...intencoes.values()].filter((x) => x.dono === persId && x.estado === 'aberta').map((x) => ({ ...x }))],
      narrativa: extras.narrativa || null,
      discursiva: extras.discursiva || null,
      leitor: extras.leitor || null,
      historica: { eventos: nucleo ? nucleo.totalEventos?.() ?? nucleo.eventos.length : 0 },
      autoral: extras.autoral || null,
      permanente: { eventos: nucleo ? nucleo.totalEventos?.() ?? nucleo.eventos.length : 0 },
    };
  }

  return exporEstado({
    gravar, recuperar, lembrancaPara, consolidar, buscarResumos, conhecimento, camadas, acessibilidade, arquivado,
    /** v4.85 · P07-F-01: a pendência foi resolvida (a preparação foi paga): sai do canal obrigatório e volta a envelhecer. */
    resolverPendente(dono, idx) { const e = eps[idx]; if (!e || e.dono !== dono || !e.pendente) return false; e.pendente = false; const l = pendentesDe.get(dono); if (l) { const k = l.indexOf(idx); if (k >= 0) l.splice(k, 1); } return true; },
    /** v4.85 · P07-F-01: o episódio inteiro pelo índice, lido do frio se for preciso (consulta direta, sem ranking). */
    episodio(idx) { const e = eps[idx]; if (!e) return null; if (e.seg) hidratar(e.dono); const x = eps[idx]; return x.arq || x.frio ? completo(x) : { ...x }; },
    /** v4.21 · P04-A-04: domínio de um operador pela prática, em [0, 1): n/(n+4), que cai devagar sem prática (metade em 120 capítulos). */
    dominio(persId, opId, cap = trabalho.cap) { absorver(); const x = AGG.get(nucleo?.pers(persId) ?? persId)?.op?.[opId]; if (!x) return 0; return +((x.n / (x.n + 4)) / (1 + Math.max(0, cap - x.ultimo) / 120)).toFixed(4); },
    esquecer(dono, idx) { if ((porDono.get(dono) || []).includes(idx)) esquecidos.add(idx); },
    /** v4.30 · P04-C-03: apaga (para a recuperação) os episódios de capítulos já consolidados; pendentes ficam. Devolve quantos. */
    descartarConsolidados(ateCap) { const feitos = new Set(resumos.map((r) => r.cap)); let n = 0; for (const e of eps) if (e && e.cap <= ateCap && !e.pendente && (feitos.has(e.cap) || e.cap <= ateCap - 12) && !esquecidos.has(e.idx)) { esquecidos.add(e.idx); n++; } return n; },
    lembrarDeNovo(idx) { esquecidos.delete(idx); },
    pretender(dono, oque, { lugar = null, pessoa = null, tema = null, prazo = null } = {}) { const id = 'int' + ++seqInt; intencoes.set(id, { id, dono, oque, gatilho: { lugar, pessoa, tema }, desde: trabalho.cap, prazo, estado: 'aberta' }); return id; },
    intencoesPara(dono, ctx = {}) {
      const cap = ctx.cap ?? trabalho.cap; const r = [];
      for (const x of intencoes.values()) {
        if (x.dono !== dono || x.estado !== 'aberta') continue;
        if (x.prazo != null && cap > x.prazo) { x.estado = 'vencida'; continue; }
        const g = x.gatilho; const casa = (!g.lugar || g.lugar === (ctx.lugar ?? trabalho.lugar)) && (!g.pessoa || (ctx.presentes ?? trabalho.presentes ?? []).includes(g.pessoa)) && (!g.tema || g.tema === (ctx.tema ?? trabalho.tema));
        if (casa) r.push({ ...x });
      }
      return r;
    },
    /** v4.31 · P04-B-05: compromissos abertos (com ou sem gatilho casando agora) — o canal obrigatório lê todos. */
    intencoesAbertas(dono) { return [...intencoes.values()].filter((x) => x.dono === dono && x.estado === 'aberta').map((x) => ({ ...x })); },
    cumprirIntencao(id) { const x = intencoes.get(id); if (x && x.estado === 'aberta') x.estado = 'cumprida'; return !!x; },
    definirTrabalho(t) { const muda = (t.cena != null && t.cena !== trabalho.cena) || (t.cap != null && t.cap !== trabalho.cap); Object.assign(trabalho, t); if (muda) decairTrabalho(); },
    focar: (persId, chave, tipo, forca) => focar(nucleo?.pers(persId) ?? persId, chave, tipo, forca),
    emFoco: (persId) => { absorver(); return ((AGG.get(nucleo?.pers(persId) ?? persId)?.mt) || []).map((x) => ({ ...x })); },
    get episodios() { return eps; }, blocosFrios: () => ({ blocos: BFR.size, toques: ESTB.toques, leituras: ESTB.leituras, lidosNaUltimaConsulta: ESTB.ultimaConsulta.size, entradasNaRam: [...indice.values()].reduce((s, ix) => s + [...ix.values()].reduce((t, pw) => t + pw.size, 0), 0), blocosComIndice: [...BFR.values()].filter((F) => F.bf).length }), get resumos() { return resumos; },
    esfriar, episodio: (i) => { if (eps[i]?.seg) hidratar(eps[i].dono); return eps[i] ? completo(eps[i]) : null; },
    compactar(ateCap) { let n = 0; while (n < resumos.length - 12 && resumos[n].cap <= ateCap) n++; // os 12 últimos ficam (o resumo da obra os mostra)
      resumosFora += n; return resumos.splice(0, n); }, // v4.4 · BUG-031
    exportar() { const cap = trabalho.cap; return { episodios: eps.length, porPersonagem: Object.fromEntries([...porDono.entries()].map(([k, v]) => [k, v.length])), arquivados: eps.filter((e) => arquivado(e, cap)).length, lembrancas: lembrados.size, lembrancasAntigas: [...lembrados].filter((i) => cap - eps[i].cap >= 10).length, resumos: resumosFora + resumos.length, pesos }; },
  }, { eps, porDono, df, resumos, trabalho, lembrados, AGG, indice, blocos, pendentesDe, SEG, BFR, esquecidos, intencoes }, { seqInt: [() => seqInt, (x) => { seqInt = x; }], blocosFrios: [() => BFR.size, () => reinstalarBlocos()], somaLen: [() => somaLen, (x) => { somaLen = x; }], lidosAgg: [() => lidosAgg, (x) => { lidosAgg = x; }], resumosFora: [() => resumosFora, (x) => { resumosFora = x; }], frioAte: [() => frioAte, (x) => { frioAte = x; }] });
}

// ───────── persistência (18) ─────────
export const VERSAO_SALVO = 1;
/** Hash simples e estável (FNV-1a 32 bits) para verificar a integridade dos capítulos. */
export function hashTexto(t) { let h = 0x811c9dc5; const s = String(t); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }

/** Salva uma obra (inteira ou interrompida): configuração, textos, hashes, histórico do núcleo e resumos. */
export function salvarObra(obra, opcoes, { versaoMotor = '', checkpoint = null } = {}) {
  const caps = obra.capitulos || [];
  return {
    tipo: 'motor-narrativo/obra', versaoSalvo: VERSAO_SALVO, versaoMotor, salvoEm: null,
    opcoes: { ...opcoes }, capitulosPlanejados: opcoes.capitulos, capitulosGerados: caps.length,
    // v6 · BUG-014: capítulo arquivado (fora da RAM) guarda o hash dele, nunca o de um texto vazio
    hashes: caps.map((c, i) => (c.arquivado ? c.hash || obra.observabilidade?.hashes?.[i] : hashTexto(c.texto))), capitulos: caps.map((c) => (c.arquivado ? { titulo: c.titulo, texto: null, palavras: c.palavras, arquivado: true, resumo: c.resumo || '' } : { titulo: c.titulo, texto: c.texto, palavras: c.palavras })),
    nucleo: obra.nucleoAPI ? { eventos: obra.nucleoAPI.eventos.map((e) => ({ ...e })), resumo: obra.nucleo } : obra.nucleo || null,
    memoria: obra.memoria || null,
    ...(checkpoint ? { checkpoint } : {}), // v4.3 · P02-D: estado completo — a retomada segue daqui sem regenerar
  };
}
/**
 * v4.66 · P02-E-01: salvo de uma obra paginada, montado do checkpoint. Os textos antigos já estão no armazenamento
 * (coleção `capitulos`); o salvo leva só o hash de cada capítulo, os capítulos que o chamador ainda tem na memória
 * (`recentes`, os últimos da janela) e o checkpoint. Assim o salvo de uma obra de 300 capítulos não carrega 300 textos,
 * e a retomada segue do capítulo seguinte sem refazer nenhum.
 * @param ck checkpoint (opcoes.aoCheckpoint / controle) do último capítulo gerado
 * @param recentes [{ numero, titulo, texto, palavras }] capítulos ainda na memória do chamador (opcional)
 */
export function salvarObraPaginada(ck, opcoes, { versaoMotor = '', recentes = [] } = {}) {
  if (!ck?.meta || !Array.isArray(ck.meta.hashes)) throw new Error('salvo paginado precisa do checkpoint do último capítulo gerado');
  const n = ck.meta.capitulo; const hs = ck.meta.hashes;
  if (hs.length !== n) throw new Error(`checkpoint do capítulo ${n} com ${hs.length} hashes`);
  const porNum = new Map(recentes.map((c) => [c.numero, c]));
  const caps = hs.map((h, i) => { const c = porNum.get(i + 1); if (c && hashTexto(c.texto) === h) return { titulo: c.titulo, texto: c.texto, palavras: c.palavras }; return { titulo: c?.titulo ?? null, texto: null, palavras: c?.palavras ?? null, arquivado: true, resumo: '' }; });
  const op = Object.fromEntries(Object.entries(opcoes).filter(([k, v]) => typeof v !== 'function' && !['armazenamento', 'modeloLinguagem', 'retomar', 'controle', 'frio'].includes(k)));
  return { tipo: 'motor-narrativo/obra', versaoSalvo: VERSAO_SALVO, versaoMotor, salvoEm: null, opcoes: op, capitulosPlanejados: opcoes.capitulos, capitulosGerados: n,
    hashes: [...hs], capitulos: caps, nucleo: null, memoria: null, paginado: { textosNoArmazenamento: caps.filter((c) => c.arquivado).length, colecao: 'capitulos' }, checkpoint: ck };
}
/**
 * v4.67 · P02-E-02: o texto completo de uma obra paginada, capítulo por capítulo e em ordem, lendo do armazenamento
 * só a página do capítulo da vez — nunca a obra inteira na memória. Serve para a obra montada (usa obra.lerCapitulo)
 * e para o salvo paginado (passar opcoes.armazenamento). Cada texto é conferido com o hash da obra (ou da página);
 * capítulo ausente ou alterado interrompe a exportação com o motivo.
 * @returns gerador assíncrono de pedaços de texto (um por capítulo, já com o separador)
 */
export async function* exportarTextoCompleto(fonte, { armazenamento = null, formato = 'txt' } = {}) {
  if (!fonte?.capitulos) throw new Error('exportar: passe a obra ou o salvo');
  const hashes = Array.isArray(fonte.hashes) ? fonte.hashes : null; const n = hashes ? hashes.length : fonte.capitulos.length;
  for (let i = 1; i <= n; i++) {
    const c = fonte.capitulos[i - 1]; let texto = c?.arquivado ? null : c?.texto ?? null, hPag = null; // arquivado: o texto na memória é vazio, o de verdade está na página
    if (texto == null) {
      const pg = armazenamento ? await armazenamento.get('capitulos', String(i).padStart(9, '0')) : fonte.lerCapitulo ? await fonte.lerCapitulo(i) : null;
      if (!pg?.texto) throw new Error(`exportar: capítulo ${i} não está na memória nem no armazenamento${armazenamento || fonte.lerCapitulo ? '' : ' (passe opcoes.armazenamento)'}`);
      texto = pg.texto; hPag = pg.hash ?? null;
    }
    const esperado = hashes?.[i - 1] ?? hPag; if (esperado && hashTexto(texto) !== esperado) throw new Error(`exportar: capítulo ${i} não confere com o hash da obra`);
    yield (i > 1 ? '\n\n' : '') + (formato === 'md' ? texto.replace(/^(Capítulo[^\n]*)/, '## $1') : texto);
  }
}
/** Exporta para um destino que recebe pedaço a pedaço (arquivo, stream, download): espera cada escrita antes de ler a próxima página. */
export async function exportarTextoPara(fonte, escrever, opcoes = {}) {
  let capitulos = 0, caracteres = 0;
  for await (const t of exportarTextoCompleto(fonte, opcoes)) { await escrever(t); capitulos++; caracteres += t.length; }
  return { capitulos, caracteres };
}
/** Confere a integridade de um salvo (estrutura e hashes dos textos). */
export function validarSalvo(s) {
  const erros = [];
  if (!s || s.tipo !== 'motor-narrativo/obra') erros.push('não é uma obra salva do motor');
  else {
    if (s.versaoSalvo > VERSAO_SALVO) erros.push(`versão do salvo (${s.versaoSalvo}) mais nova que a do motor (${VERSAO_SALVO})`);
    // v6 · BUG-013: estrutura coerente — números válidos, um hash por capítulo gerado, capítulos não passam do gerado
    const n = s.capitulosGerados;
    if (!Number.isInteger(s.versaoSalvo) || s.versaoSalvo < 1) erros.push('versão do salvo inválida');
    if (!s.opcoes || typeof s.opcoes !== 'object') erros.push('salvo sem configuração da obra');
    if (!Number.isInteger(n) || n < 0) erros.push(`capitulosGerados inválido: ${n}`);
    else {
      if (!Array.isArray(s.hashes) || s.hashes.length !== n) erros.push(`esperava ${n} hashes, há ${s.hashes?.length ?? 0}`);
      if ((s.capitulos || []).length > n) erros.push('há mais capítulos que o número gerado');
      if (s.capitulosPlanejados != null && Number.isInteger(s.capitulosPlanejados) && n > s.capitulosPlanejados) erros.push('gerados acima do planejado');
    }
    for (const h of s.hashes || []) if (!/^[0-9a-f]{8}$/.test(String(h))) { erros.push(`hash malformado: ${h}`); break; }
    (s.capitulos || []).forEach((c, i) => { if (c.arquivado) { if (!s.hashes?.[i]) erros.push(`capítulo ${i + 1} arquivado sem hash`); return; } if (hashTexto(c.texto) !== s.hashes[i]) erros.push(`capítulo ${i + 1} alterado ou corrompido`); });
  }
  return { ok: !erros.length, erros };
}
/**
 * v5.25 · P16-D-01: lê um salvo guardado como texto (arquivo, download, OPFS) e confere tudo antes de devolvê-lo.
 * Nunca lança: texto vazio, cortado, de outro formato, de versão mais nova, com hash errado ou checkpoint que não confere
 * vira { ok: false, motivo, erros }. motivo: 'vazio' | 'truncado' | 'formato' | 'versao' | 'hash' | 'estrutura' | 'checkpoint'.
 * O checkpoint é conferido contra a versão deste motor: corrompido é recusado; de outra versão vira aviso (a retomada
 * então refaz os capítulos e confere cada um pelo hash, como num salvo sem checkpoint).
 */
export function lerSalvo(texto, { versaoMotor = null } = {}) {
  if (texto == null || (typeof texto === 'string' && !texto.trim())) return { ok: false, motivo: 'vazio', erros: ['salvo vazio'] };
  let s; try { s = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch { return { ok: false, motivo: 'truncado', erros: ['salvo truncado ou não é JSON (o arquivo pode ter sido cortado ao gravar ou baixar)'] }; }
  if (!s || typeof s !== 'object' || s.tipo !== 'motor-narrativo/obra') return { ok: false, motivo: 'formato', erros: ['não é uma obra salva do motor'] };
  const v = validarSalvo(s);
  if (!v.ok) { const e = v.erros; const motivo = e.some((x) => /mais nova que a do motor/.test(x)) ? 'versao' : e.some((x) => /alterado ou corrompido|hash malformado|arquivado sem hash/.test(x)) ? 'hash' : 'estrutura'; return { ok: false, motivo, erros: e }; }
  const avisos = [];
  if (s.checkpoint) { const vc = verificarCheckpoint(s.checkpoint, versaoMotor ?? VERSAO_MOTOR); if (!vc.ok) { if (vc.motivo !== 'versao') return { ok: false, motivo: 'checkpoint', erros: [vc.erro] }; avisos.push(vc.erro + ': a retomada refaz os capítulos e confere cada um pelo hash'); } }
  return { ok: true, salvo: s, erros: [], avisos };
}
/**
 * Retomada determinística: refaz a obra com a mesma configuração e semente, confere capítulo a capítulo os hashes
 * do salvo e continua até o total planejado. Se um hash não bate (motor ou dados de outra versão), para com erro claro.
 * @param gerarObra o gerador da obra (de obra.js)
 */
export function* retomarObra(salvo, gerarObra, extra = {}) {
  const v = validarSalvo(salvo); if (!v.ok) throw new Error('salvo inválido: ' + v.erros.join('; '));
  // v4.3 · BUG-030: com checkpoint completo, o motor restaura todos os subsistemas e segue do capítulo salvo — nada é
  // regenerado. Sem checkpoint (salvos antigos), refaz os capítulos já gerados e confere cada um pelo hash.
  if (salvo.checkpoint) {
    const k = salvo.checkpoint.meta?.capitulo;
    if (k !== salvo.capitulosGerados) throw new Error(`checkpoint do capítulo ${k}, mas o salvo tem ${salvo.capitulosGerados} gerados`);
    if ((salvo.checkpoint.meta.hashes || []).some((h, i) => h !== salvo.hashes[i])) throw new Error('checkpoint não corresponde aos capítulos salvos (hashes diferentes)');
    // v4.27 · P02-D-02: checkpoint de outra versão do motor é migrado refazendo a obra e conferindo cada capítulo pelo
    // hash (o caminho dos salvos sem checkpoint); se o motor novo não reproduz o texto salvo, a retomada é recusada.
    // Checkpoint corrompido ou de outra obra é recusado com a mensagem do motivo — nada de estado parcial.
    const it = gerarObra({ ...salvo.opcoes, ...extra, retomar: salvo.checkpoint }); let r;
    try { r = it.next(); }
    catch (e) {
      if (e?.motivo !== 'versao') throw new Error(`checkpoint recusado: ${e.message}`);
      return yield* refazerConferindo(salvo, gerarObra, extra, { de: salvo.checkpoint.versao, motivo: e.message });
    }
    while (!r.done) { yield r.value; r = it.next(); }
    if (r.value && typeof r.value === 'object') r.value.retomada = { modo: 'checkpoint', capitulo: salvo.capitulosGerados };
    return r.value;
  }
  return yield* refazerConferindo(salvo, gerarObra, extra, null);
}
function* refazerConferindo(salvo, gerarObra, extra, migracao) {
  const it = gerarObra({ ...salvo.opcoes, ...extra });
  let i = 0, r;
  while (!(r = it.next()).done) {
    if (i < salvo.capitulosGerados) { if (hashTexto(r.value.texto) !== salvo.hashes[i]) throw new Error(`retomada não reproduz o capítulo ${i + 1}: o motor ou os dados mudaram desde que a obra foi salva`); }
    else yield r.value;
    i++;
  }
  if (r.value && typeof r.value === 'object') r.value.retomada = { modo: migracao ? 'migrada' : 'refeita', capitulo: salvo.capitulosGerados, ...(migracao ? { de: migracao.de, motivo: migracao.motivo } : {}) };
  return r.value;
}
