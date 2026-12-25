/**
 * Motor narrativo — MN-C08: assistente de importação de pacote externo (o que o Claude ou o ChatGPT exportam), em
 * etapas, tudo antes de qualquer geração de verdade:
 *  1. ler: JSON válido (texto), com o caminho do erro;
 *  2. sem código: nenhuma chave perigosa e nenhum valor que pareça código para executar (function, =>, <script, eval,
 *     import(, require(); dados nunca são executados;
 *  3. validar: formato 2 (converte o 1) e validação profunda (referências, ciclos, conflitos, fontes);
 *  4. diferenças: o que entra, sai e muda em relação ao pacote atual (por caminho), para o autor decidir;
 *  5. pré-simulação: um capítulo curto numa área temporária (sem armazenamento, efêmero); erro do motor aparece aqui.
 * O resultado diz em que etapa parou. Nada é gravado: aceitar é decisão de quem chama.
 */
import { converterPacoteV1, validarPacoteProfundo } from './pacote-v2.js';
const CODIGO = /\bfunction\s*\(|=>|<\s*script|\beval\s*\(|\bimport\s*\(|\brequire\s*\(|\bnew\s+Function\b/i;
function semCodigo(v, cam, erros) { if (typeof v === 'string') { if (CODIGO.test(v)) erros.push({ caminho: cam, mensagem: 'valor parece código executável: dados não são executados, remova' }); return; }
  if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (['__proto__', 'constructor', 'prototype'].includes(k)) erros.push({ caminho: `${cam}.${k}`, mensagem: 'chave proibida' }); semCodigo(v[k], Array.isArray(v) ? `${cam}[${k}]` : `${cam}.${k}`, erros); } }
function diferencas(a, b, cam = '$', out = []) {
  if (JSON.stringify(a) === JSON.stringify(b)) return out;
  if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) { const chave = (x, i) => (x && typeof x === 'object' && x.id != null ? `id=${x.id}` : String(i));
    if (Array.isArray(a)) { const ma = new Map(a.map((x, i) => [chave(x, i), x])); const mb = new Map(b.map((x, i) => [chave(x, i), x])); for (const [k, x] of mb) if (!ma.has(k)) out.push({ tipo: 'entra', caminho: `${cam}[${k}]` }); else diferencas(ma.get(k), x, `${cam}[${k}]`, out); for (const k of ma.keys()) if (!mb.has(k)) out.push({ tipo: 'sai', caminho: `${cam}[${k}]` }); return out; }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (!(k in a)) out.push({ tipo: 'entra', caminho: `${cam}.${k}` }); else if (!(k in b)) out.push({ tipo: 'sai', caminho: `${cam}.${k}` }); else diferencas(a[k], b[k], `${cam}.${k}`, out); } return out; }
  out.push({ tipo: 'muda', caminho: cam, de: a, para: b }); return out;
}
export function assistenteDeImportacao(texto, { pacoteAtual = null, escreverObra = null, preSimular = true } = {}) {
  const etapas = []; const fim = (etapa, erros, extra = {}) => ({ ok: !erros.length, paradoEm: erros.length ? etapa : null, etapas, erros, ...extra });
  let dados; try { dados = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) { return fim('ler', [{ caminho: '$', mensagem: `JSON inválido: ${e.message}` }]); } etapas.push('ler');
  const ec = []; semCodigo(dados, '$', ec); if (ec.length) return fim('sem-codigo', ec); etapas.push('sem-codigo');
  let pacote = dados; let convertido = null; if ((dados.manifesto?.formato ?? 1) === 1) { const c = converterPacoteV1(dados); pacote = c.pacote; convertido = { semEquivalente: c.semEquivalente, lacunas: c.lacunas }; }
  const ev = validarPacoteProfundo(pacote); if (ev.length) return fim('validar', ev, { convertido }); etapas.push('validar');
  const difs = pacoteAtual ? diferencas(pacoteAtual, pacote) : []; etapas.push('diferencas');
  let previa = null; if (preSimular && escreverObra) { try { const o = escreverObra({ pacote: dados, capitulos: 1, palavras: 300, semente: 'previa', efemero: true }); previa = { palavras: o.palavras, eventos: o.nucleo?.eventos ?? null }; } catch (e) { return fim('pre-simulacao', [{ caminho: '$', mensagem: `o motor recusou na pré-simulação: ${e.message}` }], { diferencas: difs, convertido }); } etapas.push('pre-simulacao'); }
  return fim(null, [], { pacote, diferencas: difs, convertido, previa });
}
