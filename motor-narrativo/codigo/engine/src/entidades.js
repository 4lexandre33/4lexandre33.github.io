/**
 * Reconhece o mundo da história: personagens (com e sem nome), criaturas, lugares, objetos,
 * grupos, poderes, acontecimentos, tempo, corpo, natureza e ideias.
 *
 * Para cada menção guarda categoria, subtipo e posição no texto; depois junta as menções
 * da mesma entidade numa ficha (quantas vezes, em que frases, com que adjetivos) e acha
 * relações: quem conversa com quem, quem aparece junto, de quem é o objeto, quem está onde.
 */
import { analisarPalavra, lexicoCarregado } from './lexico-grande.js';
import { CATEGORIAS, PESSOAS_COMUNS, COLETIVOS, plural } from './catalogo.js';
import { FALA } from './lexico.js';
import { anatomia } from './classes.js';

const lista = (s) => (s || '').trim().split(/\s+/).filter(Boolean);
const DET = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'aquele', 'aquela', 'este', 'esta', 'esse', 'essa', 'aqueles', 'aquelas', 'esses', 'essas', 'do', 'da', 'no', 'na', 'ao', 'à', 'pelo', 'pela', 'dos', 'das', 'nos', 'nas']);

let IDX = null;
function indice() {
  if (IDX) return IDX;
  const um = new Map();   // palavra → {cat, sub, lema}
  const multi = new Map(); // primeira palavra → [{toks, cat, sub, lema}]
  for (const [cat, c] of Object.entries(CATEGORIAS)) {
    for (const [sub, s] of Object.entries(c.subtipos)) {
      for (const p of lista(s.p)) {
        if (p.includes('_')) {
          const toks = p.split('_');
          if (!multi.has(toks[0])) multi.set(toks[0], []);
          multi.get(toks[0]).push({ toks, cat, sub, lema: toks.join(' ') });
        } else {
          for (const f of [p, ...plural(p)]) if (!um.has(f)) um.set(f, { cat, sub, lema: p });
        }
      }
    }
  }
  const pessoas = new Set();
  for (const p of lista(PESSOAS_COMUNS)) { pessoas.add(p); for (const f of plural(p)) pessoas.add(f); }
  const coletivos = new Set(lista(COLETIVOS));
  IDX = { um, multi, pessoas, coletivos };
  return IDX;
}

function tokensComPos(texto) {
  const out = [];
  const re = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
  let m;
  while ((m = re.exec(texto))) out.push({ t: m[0], w: m[0].toLowerCase(), ini: m.index, fim: m.index + m[0].length });
  return out;
}

/**
 * @param {Array} frases  frases do resultado (com inicio, fim, tipo, texto)
 * @param {{lista, mapa, genero}} ident  saída de identificarPersonagens
 * @param {{pessoa:number}} narrador
 */
export function reconhecerMundo(frases, ident, narrador) {
  const I = indice();
  const fichas = new Map();
  const mencoesPorFrase = [];
  const ficha = (cat, sub, nome) => {
    const k = `${cat}:${nome.toLowerCase()}`;
    if (!fichas.has(k)) fichas.set(k, { id: k, nome, categoria: cat, subtipo: sub, mencoes: 0, frases: [], atributos: new Map(), formas: new Set() });
    return fichas.get(k);
  };
  const nomeados = new Map(); // minúsculas → {nome, tipo}
  for (const p of ident.lista) {
    nomeados.set(p.nome.toLowerCase(), p);
    for (const a of p.apelidos) nomeados.set(a.toLowerCase(), p);
  }

  frases.forEach((f, iF) => {
    const ms = [];
    mencoesPorFrase.push(ms);
    if (f.tipo === 'quebra') return;
    const toks = tokensComPos(f.texto);
    const anat = anatomia(f.texto, ident.mapa);
    const adjDe = (k) => {
      const out = [];
      for (const d of [k + 1, k + 2, k - 1]) {
        const a = anat[d];
        if (a && a.classe === 'adjetivo' && (d !== k + 2 || anat[k + 1]?.classe === 'adjetivo' || anat[k + 1]?.t === 'e')) out.push(a.t.toLowerCase());
      }
      return out;
    };
    const add = (k, len, cat, sub, nome) => {
      const fi = ficha(cat, sub, nome);
      fi.mencoes++;
      if (fi.frases[fi.frases.length - 1] !== iF) fi.frases.push(iF);
      fi.formas.add(f.texto.slice(toks[k].ini, toks[k + len - 1].fim));
      for (const a of adjDe(k + len - 1)) fi.atributos.set(a, (fi.atributos.get(a) || 0) + 1);
      ms.push({ id: fi.id, nome, categoria: cat, subtipo: sub, ini: f.inicio + toks[k].ini, fim: f.inicio + toks[k + len - 1].fim });
    };
    for (let k = 0; k < toks.length; k++) {
      const { t, w } = toks[k];
      const ant = toks[k - 1]?.w || '';
      // nome próprio
      if (/^[A-ZÀ-Ý]/.test(t) && nomeados.has(w)) {
        const p = nomeados.get(w);
        // nome composto conta uma vez
        let len = 1;
        while (toks[k + len] && /^[A-ZÀ-Ý]/.test(toks[k + len].t) && nomeados.get(toks[k + len].w) === p) len++;
        // palavra de categoria logo antes refina: "cidade de Sendai", "clã Zen'in", "o dragão Ignis"
        const antes = I.um.get(ant) || I.um.get(toks[k - 2]?.w || '');
        if (p.tipo === 'personagem') {
          const fi = ficha('personagem', 'nomeado', p.nome);
          if (antes && antes.cat === 'criatura') fi.natureza = antes.lema;
          add(k, len, 'personagem', 'nomeado', p.nome);
        } else {
          const cat = antes && ['lugar', 'grupo'].includes(antes.cat) ? antes.cat : (antes && antes.cat === 'criatura' ? 'criatura' : 'lugar');
          const sub = antes && antes.cat === cat ? antes.sub : cat === 'grupo' ? 'familia' : 'regiao';
          add(k, len, cat, sub, p.nome);
        }
        k += len - 1;
        continue;
      }
      // personagem sem nome: "o velho", "a garota de capa", "um soldado"
      // aposto de um nome ("Teo, o irmão caçula") descreve o personagem, não cria outro
      const aposto = toks[k - 2] && nomeados.has(toks[k - 2].w) && /,\s*$/.test(f.texto.slice(toks[k - 2].fim, toks[k - 1].ini + 0) + ',') && f.texto.slice(toks[k - 2].fim, toks[k - 1].ini).includes(',');
      if (aposto && I.pessoas.has(w)) { const p = nomeados.get(toks[k - 2].w); if (p.tipo === 'personagem') { const fi = ficha('personagem', 'nomeado', p.nome); fi.atributos.set(w, (fi.atributos.get(w) || 0) + 2); } continue; }
      if (DET.has(ant) && I.pessoas.has(w) && !(toks[k + 1] && /^[A-ZÀ-Ý]/.test(toks[k + 1].t) && nomeados.has(toks[k + 1].w))) {
        const fem = /^(a|as|uma|aquela|aquelas|esta|essa|essas|da|na|à|pela|das|nas)$/.test(ant);
        const ehPlural = /s$/.test(w) && w !== 'deus';
        if (ehPlural || I.coletivos.has(w)) add(k, 1, 'personagem', 'coletivo', `${fem ? 'as' : 'os'} ${w}`);
        else add(k, 1, 'personagem', 'sem_nome', `${fem ? 'a' : 'o'} ${w}`);
        continue;
      }
      if (I.coletivos.has(w) && DET.has(ant)) { add(k, 1, 'personagem', 'coletivo', w); continue; }
      // expressão de várias palavras do catálogo
      const cands = I.multi.get(w);
      if (cands) {
        const c = cands.find((x) => x.toks.every((tk, j) => toks[k + j] && toks[k + j].w === tk));
        if (c) { add(k, c.toks.length, c.cat, c.sub, c.lema); k += c.toks.length - 1; continue; }
      }
      const e = I.um.get(w);
      if (e && !/^[A-ZÀ-Ý]/.test(t) || (e && k === 0)) {
        // descarta verbo homógrafo: "corte" depois de pronome, "sol" ok
        if (anat[k] && anat[k].classe === 'verbo' && !DET.has(ant)) continue;
        add(k, 1, e.cat, e.sub, e.lema);
        continue;
      }
      // léxico grande: substantivo concreto depois de artigo ("o ferreiro", "uma coruja", "a taverna")
      if (!e && lexicoCarregado() && t.length > 2) {
        const maiusc = /^[A-ZÀ-Ý]/.test(t);
        if (maiusc && k > 0 && !nomeados.has(w)) {
          const a = analisarPalavra(t);
          if (a && a.codigo === 'P' && a.mundo && a.mundo.startsWith('lugar.')) { const [c, sb] = a.mundo.split('.'); add(k, 1, c, sb, t); }
          continue;
        }
        if (maiusc || !DET.has(ant) || (anat[k] && anat[k].classe === 'verbo')) continue;
        const a = analisarPalavra(w);
        if (!a || !a.mundo || a.codigo === 'V' || a.codigo === 'R' || a.codigo === 'A') continue;
        const [c, sb] = a.mundo.split('.');
        if (c === 'personagem') {
          const fem = /^(a|as|uma|aquela|aquelas|esta|essa|essas|da|na|à|pela|das|nas)$/.test(ant);
          if (/s$/.test(w) && a.flexao !== 'lema') add(k, 1, 'personagem', 'coletivo', `${fem ? 'as' : 'os'} ${w}`);
          else add(k, 1, 'personagem', 'sem_nome', `${fem ? 'a' : 'o'} ${w}`);
        } else add(k, 1, c, sb, a.lema);
      }
    }
  });

  if (narrador && narrador.pessoa === 1) {
    const fi = ficha('personagem', 'narrador', 'narrador');
    fi.mencoes = frases.filter((f) => f.tipo === 'narracao').length;
  }

  // relações entre personagens
  const rel = new Map();
  const somaRel = (a, b, tipo) => {
    if (!a || !b || a === b) return;
    const [x, y] = tipo === 'conversam' || tipo === 'aparecem juntos' ? [a, b].sort() : [a, b];
    const k = `${tipo}:${x}|${y}`;
    if (!rel.has(k)) rel.set(k, { tipo, a: x, b: y, vezes: 0 });
    rel.get(k).vezes++;
  };
  const falante = (f) => {
    const m = f.texto.match(/[—–-]\s*([a-zà-ÿ]+)\s+([A-ZÀ-Ý][\wÀ-ÿ'-]*)/);
    if (m && FALA.has(m[1].toLowerCase()) && nomeados.has(m[2].toLowerCase())) return nomeados.get(m[2].toLowerCase()).nome;
    return null;
  };
  let cena = new Set();
  let ultimaFala = null;
  frases.forEach((f, i) => {
    if (f.tipo === 'quebra') {
      const arr = [...cena];
      for (let x = 0; x < arr.length; x++) for (let y = x + 1; y < arr.length; y++) somaRel(arr[x], arr[y], 'aparecem juntos');
      cena = new Set();
      ultimaFala = null;
      return;
    }
    for (const m of mencoesPorFrase[i]) if (m.categoria === 'personagem' && m.subtipo === 'nomeado') cena.add(m.nome);
    if (f.tipo === 'dialogo') {
      const q = falante(f);
      if (q && ultimaFala && ultimaFala.q !== q && i - ultimaFala.i <= 3) somaRel(q, ultimaFala.q, 'conversam');
      if (q) ultimaFala = { q, i };
    }
    // posse: "a espada de Gojo"
    const ms = mencoesPorFrase[i];
    for (let k = 0; k < ms.length - 1; k++) {
      const a = ms[k];
      const b = ms[k + 1];
      if (a.categoria === 'objeto' && b.categoria === 'personagem' && /^\s*d[eoa]s?\s*$/.test(f.texto.slice(a.fim - f.inicio, b.ini - f.inicio))) somaRel(b.nome, a.nome, 'possui');
      if (a.categoria === 'personagem' && b.categoria === 'lugar' && /\s(em|no|na|nos|nas|para o|para a|até o|até a)\s/.test(f.texto.slice(a.fim - f.inicio, b.ini - f.inicio))) somaRel(a.nome, b.nome, 'está em');
    }
  });
  const arr = [...cena];
  for (let x = 0; x < arr.length; x++) for (let y = x + 1; y < arr.length; y++) somaRel(arr[x], arr[y], 'aparecem juntos');

  const entidades = [...fichas.values()].map((f) => ({
    ...f,
    atributos: [...f.atributos.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([a]) => a),
    formas: [...f.formas].slice(0, 6),
    primeira: f.frases[0] ?? null,
  })).sort((a, b) => b.mencoes - a.mencoes);

  const porCategoria = {};
  for (const e of entidades) porCategoria[e.categoria] = (porCategoria[e.categoria] || 0) + 1;
  return { entidades, porCategoria, relacoes: [...rel.values()].sort((a, b) => b.vezes - a.vezes), mencoesPorFrase };
}
