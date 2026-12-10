/**
 * \b do JavaScript só reconhece letras ASCII: "atrás\b" ou "\bé" falham.
 * u() troca \b por uma fronteira que entende acentos (Unicode).
 */
const L = '[\\p{L}\\p{N}_]';
const FRONTEIRA = `(?:(?<!${L})(?=${L})|(?<=${L})(?!${L}))`;

export function u(re) {
  const flags = re.flags.includes('u') ? re.flags : re.flags + 'u';
  return new RegExp(re.source.replaceAll('\\b', FRONTEIRA), flags);
}
