/**
 * T26 · Mapear frase ↔ página.
 *
 * 1. textoDoElemento: percorre os nós de texto e monta o texto que o motor analisa,
 *    com uma quebra de linha entre blocos (p, div, br...), lembrando de onde veio cada trecho.
 * 2. envolverFrases: embrulha cada frase em <span class="mn-frase" data-i="N">.
 *    Uma frase que atravessa <em> ou <strong> vira vários spans com o mesmo data-i;
 *    nenhuma tag do site é removida ou reordenada.
 * 3. desembrulhar: desfaz tudo.
 */

const BLOCOS = new Set(['P', 'DIV', 'BR', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'UL', 'OL', 'BLOCKQUOTE', 'HR', 'SECTION', 'ARTICLE', 'PRE', 'TABLE', 'TR', 'CENTER']);
const PULAR = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'BUTTON', 'SELECT', 'SVG']);

const ITALICOS = new Set(['EM', 'I', 'CITE']);

export function textoDoElemento(raiz, ignorar = '') {
  const pedacos = [];
  const italicos = [];
  let texto = '';
  const quebra = () => {
    if (texto && !texto.endsWith('\n')) texto += '\n';
  };
  const visitar = (no) => {
    if (no.nodeType === 3) {
      const t = no.nodeValue;
      if (!t) return;
      // mesma quantidade de caracteres: as posições continuam batendo com o nó
      const limpo = t.replace(/[\n\r\t]/g, ' ');
      pedacos.push({ no, inicio: texto.length, fim: texto.length + limpo.length });
      texto += limpo;
      return;
    }
    if (no.nodeType !== 1) return;
    if (PULAR.has(no.tagName)) return;
    if (no.classList?.contains('mn-ui')) return;
    if (ignorar && no.matches?.(ignorar)) return;
    const bloco = BLOCOS.has(no.tagName);
    if (bloco) quebra();
    const ini = texto.length;
    for (const filho of [...no.childNodes]) visitar(filho);
    if (ITALICOS.has(no.tagName) && texto.length > ini) italicos.push([ini, texto.length]);
    if (bloco) quebra();
  };
  visitar(raiz);
  return { texto, pedacos, italicos };
}

export function envolverFrases(mapa, frases, doc = mapa.pedacos[0]?.no.ownerDocument) {
  const porIndice = new Map();
  let k = 0; // frases e pedaços estão em ordem: anda com os dois juntos
  for (const p of mapa.pedacos) {
    while (k < frases.length && frases[k].fim <= p.inicio) k++;
    const cortes = [];
    for (let j = k; j < frases.length && frases[j].inicio < p.fim; j++) {
      const ini = Math.max(frases[j].inicio, p.inicio) - p.inicio;
      const fim = Math.min(frases[j].fim, p.fim) - p.inicio;
      if (fim > ini) cortes.push({ ini, fim, i: frases[j].indice });
    }
    if (!cortes.length) continue;
    const original = p.no.nodeValue;
    const frag = doc.createDocumentFragment();
    let pos = 0;
    for (const c of cortes) {
      if (c.ini > pos) frag.appendChild(doc.createTextNode(original.slice(pos, c.ini)));
      const span = doc.createElement('span');
      span.className = 'mn-frase';
      span.dataset.i = String(c.i);
      span.textContent = original.slice(c.ini, c.fim);
      frag.appendChild(span);
      if (!porIndice.has(c.i)) porIndice.set(c.i, []);
      porIndice.get(c.i).push(span);
      pos = c.fim;
    }
    if (pos < original.length) frag.appendChild(doc.createTextNode(original.slice(pos)));
    p.no.parentNode.replaceChild(frag, p.no);
  }
  return porIndice;
}

export function desembrulhar(raiz) {
  const pais = new Set();
  for (const span of raiz.querySelectorAll('span.mn-frase')) {
    pais.add(span.parentNode);
    span.replaceWith(span.ownerDocument.createTextNode(span.textContent));
  }
  for (const p of pais) p.normalize();
}
