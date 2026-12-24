/**
 * Motor narrativo — MN-H11: regra de contagem do corpo do capítulo (a mesma da auditoria v5.46).
 *
 * - Corpo: o texto sem o título do capítulo (cabeçalho). O título não conta.
 * - Palavra: bloco separado por espaço em branco que contém pelo menos uma letra ou um dígito.
 * - Hífen e apóstrofo internos não separam: "guarda-chuva", "d'água" e "fá-lo" valem 1.
 * - Numerais valem 1 por bloco: "3,5", "1.000", "12h30" e "2026" valem 1 cada.
 * - Diálogo: o travessão sozinho ("—") não conta; colado à palavra ("—Vem") não muda nada (o bloco tem letra).
 * - Pontuação colada não conta à parte: "fim." vale 1; reticências ou aspas sozinhas valem 0.
 * O contador independente (tools/mn/contador-independente.mjs) segue a mesma regra por outro método.
 */
export const REGRA_CONTAGEM = Object.freeze({ corpo: 'texto sem o título', palavra: 'bloco separado por espaço com letra ou dígito', hifen: 'não separa', numeral: '1 por bloco', travessaoSozinho: 'não conta' });
export function corpoDoCapitulo(texto, titulo = '') { const t = String(texto || ''); return titulo && t.startsWith(titulo) ? t.slice(titulo.length) : t; }
export function contarPalavrasCorpo(texto, titulo = '') { return corpoDoCapitulo(texto, titulo).split(/\s+/).filter((b) => /[\p{L}\p{N}]/u.test(b)).length; }
