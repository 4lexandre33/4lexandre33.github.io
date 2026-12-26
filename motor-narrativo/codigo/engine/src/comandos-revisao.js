/**
 * Motor narrativo — v5.74 · MN-K02: comandos escritos de revisão com gramática restrita.
 * Gramática (verbo no infinitivo ou no imperativo; trechos sempre entre aspas):
 *   trocar|troque|substituir|substitua "X" por "Y" [na cena C] [na 1ª|primeira|2ª|segunda|… ocorrência | em todas as ocorrências]
 *   remover|remova|apagar|apague|tirar|tire [a frase] "X" [da cena C]
 *   inserir|insira|acrescentar|acrescente "Y" depois de|antes de "X" [na cena C]
 *   restaurar|restaure|voltar para a versão N [da cena C]
 * Fora disso, o comando é recusado com o motivo (nada de adivinhar intenção).
 * `previaDoComando` monta o texto proposto e aponta ambiguidades: cena não dita e trecho em mais de uma cena, trecho
 * que aparece mais de uma vez sem dizer qual ocorrência, trecho que não existe, pronome solto como trecho novo.
 * `executarComando` nunca altera nada quando há ambiguidade (devolve a prévia) e, sem ambiguidade, passa por
 * `aplicarEdicao` (MN-I04): fato preservado entra; mudança de fato fica pendente até aprovação explícita e vai para um
 * ramo novo. Ou seja, nenhum comando altera fatos automaticamente.
 */
import { aplicarEdicao, lerVersoesDaCena, restaurarVersao } from './edicao-ramo.js';
import { compararFatosTexto } from './comparar-fatos-texto.js';

const VERBOS = {
  trocar: /^(trocar|troque|substituir|substitua)$/i, remover: /^(remover|remova|apagar|apague|tirar|tire)$/i,
  inserir: /^(inserir|insira|acrescentar|acrescente)$/i, restaurar: /^(restaurar|restaure|voltar|volte)$/i,
};
const ORDINAIS = { primeira: 1, segunda: 2, terceira: 3, quarta: 4, quinta: 5, sexta: 6, setima: 7, sétima: 7, oitava: 8, nona: 9, decima: 10, décima: 10 };
const ASPAS = /["“”«»]([^"“”«»]+)["“”«»]/g;
const PRONOMES = /^(ele|ela|eles|elas|isso|isto|aquilo|o|a|os|as|lhe|lhes|dele|dela)$/i;
const recusa = (motivo) => ({ ok: false, motivo });

export function interpretarComando(texto) {
  const t = String(texto || '').trim().replace(/\s+/g, ' '); if (!t) return recusa('comando vazio');
  const verbo = t.split(' ')[0].replace(/[,.:]$/, ''); const acao = Object.keys(VERBOS).find((k) => VERBOS[k].test(verbo)); if (!acao) return recusa(`verbo fora da gramática: "${verbo}" (use trocar, remover, inserir ou restaurar)`);
  const trechos = [...t.matchAll(ASPAS)].map((m) => m[1]); const semAspas = t.replace(ASPAS, '""');
  const cena = (semAspas.match(/\b(?:na|da|para a) cena ([\w-]+)/i) || [])[1] ?? null;
  const ordm = semAspas.match(/\bn[ao] (\d+)[ªa]? ocorr[êe]ncia|\bn[ao] (primeira|segunda|terceira|quarta|quinta|sexta|s[ée]tima|oitava|nona|d[ée]cima) ocorr[êe]ncia/i);
  const todas = /\bem todas as ocorr[êe]ncias\b/i.test(semAspas); const ocorrencia = ordm ? Number(ordm[1] || ORDINAIS[ordm[2].toLowerCase()]) : null;
  const resto = semAspas.replace(/\b(?:na|da|para a) cena [\w-]+/i, '').replace(/\bn[ao] \S+ ocorr[êe]ncia|\bem todas as ocorr[êe]ncias\b/i, '').replace(/[.!]\s*$/, '').trim();
  if (acao === 'trocar') { if (trechos.length !== 2 || !/^\S+ (a frase |o trecho |a palavra )?"" por ""$/i.test(resto)) return recusa('use: trocar "trecho" por "trecho novo"'); return { ok: true, comando: { acao, de: trechos[0], para: trechos[1], cena, ocorrencia, todas } }; }
  if (acao === 'remover') { if (trechos.length !== 1 || !/^\S+ (a frase |o trecho |a palavra )?""$/i.test(resto)) return recusa('use: remover "trecho"'); return { ok: true, comando: { acao, de: trechos[0], para: '', cena, ocorrencia, todas } }; }
  if (acao === 'inserir') { const m = resto.match(/^\S+ "" (depois de|antes de) ""$/i); if (trechos.length !== 2 || !m) return recusa('use: inserir "trecho novo" depois de "trecho" (ou antes de)'); return { ok: true, comando: { acao, novo: trechos[0], ancora: trechos[1], posicao: /depois/i.test(m[1]) ? 'depois' : 'antes', cena, ocorrencia, todas: false } }; }
  const v = resto.match(/^\S+ (?:para )?a vers[ãa]o (\d+)$/i); if (!v || trechos.length) return recusa('use: restaurar a versão N da cena C');
  return { ok: true, comando: { acao, versao: Number(v[1]), cena } };
}

const posicoes = (texto, s) => { const out = []; let i = texto.indexOf(s); while (i >= 0) { out.push(i); i = texto.indexOf(s, i + s.length); } return out; };

/** Prévia: texto proposto, ocorrências e ambiguidades. `cenas` é a lista de cenas onde procurar quando o comando não diz qual. */
export async function previaDoComando(A, obra, ramo, comando, { cenas = [] } = {}) {
  const ambiguidades = []; const c = comando;
  if (c.acao === 'restaurar') { if (!c.cena) return { ambiguo: true, ambiguidades: ['restaurar sem dizer a cena'], cena: null };
    const vs = await lerVersoesDaCena(A, obra, ramo, c.cena); const alvo = vs.find((v) => v.versao === c.versao); if (!alvo) return { ambiguo: true, ambiguidades: [`a cena ${c.cena} não tem a versão ${c.versao}`], cena: c.cena };
    return { ambiguo: false, ambiguidades, cena: c.cena, atual: vs.at(-1).texto, textoProposto: alvo.texto }; }
  const busca = c.acao === 'inserir' ? c.ancora : c.de;
  if (c.acao === 'inserir' || c.acao === 'trocar') { const novo = c.acao === 'inserir' ? c.novo : c.para; if (PRONOMES.test(novo.trim())) ambiguidades.push(`"${novo}" é um pronome solto: não diz de quem se fala`); }
  let cena = c.cena; const candidatas = [];
  if (!cena) { for (const k of cenas) { const vs = await lerVersoesDaCena(A, obra, ramo, k); if (vs.length && vs.at(-1).texto.includes(busca)) candidatas.push(k); }
    if (candidatas.length === 1) cena = candidatas[0]; else if (!candidatas.length) return { ambiguo: true, ambiguidades: [...ambiguidades, `"${busca}" não aparece em nenhuma cena`], cena: null, candidatas };
    else return { ambiguo: true, ambiguidades: [...ambiguidades, `"${busca}" aparece em ${candidatas.length} cenas (${candidatas.join(', ')}): diga qual`], cena: null, candidatas }; }
  const vs = await lerVersoesDaCena(A, obra, ramo, cena); if (!vs.length) return { ambiguo: true, ambiguidades: [...ambiguidades, `cena sem texto registrado: ${cena}`], cena };
  const atual = vs.at(-1).texto; const pos = posicoes(atual, busca);
  if (!pos.length) return { ambiguo: true, ambiguidades: [...ambiguidades, `"${busca}" não aparece na cena ${cena}`], cena, atual };
  let alvos = pos; if (pos.length > 1 && !c.todas && c.ocorrencia == null) ambiguidades.push(`"${busca}" aparece ${pos.length} vezes na cena ${cena}: diga qual ocorrência ou "em todas as ocorrências"`);
  if (c.ocorrencia != null) { if (c.ocorrencia > pos.length) ambiguidades.push(`a cena ${cena} só tem ${pos.length} ocorrência(s) de "${busca}"`); alvos = pos.slice(c.ocorrencia - 1, c.ocorrencia); } else if (!c.todas) alvos = pos.slice(0, 1);
  let texto = atual; for (const i of [...alvos].sort((a, b) => b - a)) { if (c.acao === 'inserir') { const j = c.posicao === 'depois' ? i + busca.length : i; const sep = c.posicao === 'depois' ? ' ' : ' '; texto = c.posicao === 'depois' ? texto.slice(0, j) + sep + c.novo + texto.slice(j) : texto.slice(0, j) + c.novo + sep + texto.slice(j); } else texto = texto.slice(0, i) + c.para + texto.slice(i + busca.length); }
  texto = texto.replace(/ {2,}/g, ' ').replace(/ +([.,;:!?])/g, '$1');
  return { ambiguo: ambiguidades.length > 0, ambiguidades, cena, ocorrencias: pos.length, alteradas: alvos.length, atual, textoProposto: texto };
}

/**
 * Interpreta e executa. Ambíguo: devolve a prévia e não grava nada (nem com aprovação). Sem ambiguidade: aplicarEdicao —
 * fato preservado entra; mudança de fato fica pendente sem aprovação, e com aprovação vai para o ramo novo.
 * @param op { cenas, entidades, declarados, evento, novaVersao, aprovacao, ramoNovo }
 */
export async function executarComando(A, obra, ramo, texto, op = {}) {
  const i = interpretarComando(texto); if (!i.ok) return { aplicada: false, recusado: true, motivo: i.motivo };
  const p = await previaDoComando(A, obra, ramo, i.comando, { cenas: op.cenas || [] });
  if (p.ambiguo) return { aplicada: false, ambiguo: true, comando: i.comando, previa: p, motivo: 'comando ambíguo: só prévia, nada foi alterado' };
  if (i.comando.acao === 'restaurar') { const cmp = compararFatosTexto(p.atual, p.textoProposto, { entidades: op.entidades || [], declarados: op.declarados || [] });
    if (cmp.preservaFatos) { const v = await restaurarVersao(A, obra, ramo, p.cena, i.comando.versao, { quem: op.aprovacao?.quem ?? null }); return { aplicada: true, tipo: 'superficial', ramo, cena: p.cena, versao: v.versao, comando: i.comando }; } }
  const r = await aplicarEdicao(A, obra, ramo, { cena: p.cena, textoProposto: p.textoProposto, entidades: op.entidades, declarados: op.declarados, evento: op.evento, novaVersao: op.novaVersao, aprovacao: op.aprovacao, ramoNovo: op.ramoNovo });
  return { ...r, comando: i.comando, previa: { cena: p.cena, ocorrencias: p.ocorrencias, alteradas: p.alteradas, textoProposto: p.textoProposto } };
}
