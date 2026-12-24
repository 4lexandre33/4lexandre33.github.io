/** MN-H11 · contador independente: percorre o texto caractere a caractere (sem split nem regex de palavras). Mesma regra de engine/src/contagem.js. */
const ESPACO = new Set([' ', '\t', '\n', '\r', '\f', '\v', '\u00a0', '\u2028', '\u2029', '\u3000', '\u1680', '\u2000', '\u2001', '\u2002', '\u2003', '\u2004', '\u2005', '\u2006', '\u2007', '\u2008', '\u2009', '\u200a', '\u202f', '\u205f']);
const ehLetraOuDigito = (ch) => ch.toLowerCase() !== ch.toUpperCase() || (ch >= '0' && ch <= '9') || /\p{N}/u.test(ch) || /\p{L}/u.test(ch);
export function contarIndependente(texto, titulo = '') {
  let t = String(texto || ''); if (titulo && t.startsWith(titulo)) t = t.slice(titulo.length);
  let n = 0, dentro = false, temLetra = false;
  for (const ch of t) { if (ESPACO.has(ch)) { if (dentro && temLetra) n++; dentro = false; temLetra = false; } else { dentro = true; if (!temLetra && ehLetraOuDigito(ch)) temLetra = true; } }
  if (dentro && temLetra) n++; return n;
}
