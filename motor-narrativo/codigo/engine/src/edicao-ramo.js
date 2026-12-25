/**
 * Motor narrativo — MN-I04: separa edição superficial de alteração factual. Cada cena tem um histórico de versões de
 * texto (coleção textosCena, chave obra@ramo:cena). Uma edição é comparada com a versão atual (compararFatosTexto):
 *  - superficial (fatos preservados): entra como nova versão no mesmo ramo; a anterior continua no histórico;
 *  - material: não entra sem aprovação explícita; a resposta traz as mudanças e, se a edição mexe num acontecimento, a
 *    prévia de impacto com os dependentes recalculados (prepararMudanca). Aprovada, a alteração vai para um ramo novo
 *    (o acontecimento substituído lá) com o texto novo; o ramo e o texto anteriores ficam intactos.
 */
import { compararFatosTexto } from './comparar-fatos-texto.js';
import { prepararMudanca } from './previa-impacto.js';
const chave = (obra, ramo, cena) => `${obra}@${ramo}:${cena}`;
export async function lerVersoesDaCena(A, obra, ramo, cena) { return (await A.get('textosCena', chave(obra, ramo, cena)))?.versoes || []; }
export async function registrarTextoDaCena(A, obra, ramo, cena, texto, extra = {}) {
  const vs = await lerVersoesDaCena(A, obra, ramo, cena); const v = { versao: vs.length + 1, texto, quando: extra.quando ?? new Date().toISOString(), ...extra };
  await A.put('textosCena', chave(obra, ramo, cena), { versoes: [...vs, v] }); return v;
}
/**
 * @param e { cena, textoProposto, entidades, declarados, evento (id do acontecimento que a edição altera, se houver),
 *            novaVersao (evento substituto), aprovacao ({ quem, motivo }), ramoNovo }
 */
export async function aplicarEdicao(A, obra, ramo, e) {
  const vs = await lerVersoesDaCena(A, obra, ramo, e.cena); if (!vs.length) throw new Error(`cena sem texto registrado: ${e.cena}`);
  const atual = vs.at(-1); const cmp = compararFatosTexto(atual.texto, e.textoProposto, { entidades: e.entidades || [], declarados: e.declarados || [] });
  if (cmp.preservaFatos) { const v = await registrarTextoDaCena(A, obra, ramo, e.cena, e.textoProposto, { tipo: 'superficial', anterior: atual.versao }); return { tipo: 'superficial', aplicada: true, ramo, versao: v.versao, preservada: atual.versao, mudancas: cmp.mudancas }; }
  const D = A.diario; const prep = e.evento ? await prepararMudanca(D, obra, ramo, e.evento, { acao: e.novaVersao ? 'substituir' : 'desfazer', novaVersao: e.novaVersao, novoRamo: e.ramoNovo }) : null;
  const relatorio = { tipo: 'material', mudancas: cmp.materiais, conflitos: cmp.conflitos, previa: prep?.previa ?? null };
  if (!e.aprovacao?.quem) { await prep?.cancelar(); return { ...relatorio, aplicada: false, pendente: true, motivo: 'alteração factual precisa de aprovação explícita' }; }
  if (!e.ramoNovo) throw new Error('alteração material aprovada precisa do nome do ramo novo');
  let ramoCriado = null;
  if (prep) ramoCriado = await prep.confirmar({ ramoNovo: e.ramoNovo });
  else { const evs = await D.eventos(obra, ramo); await D.criarRamo(obra, e.ramoNovo, { pai: ramo, divergencia: evs.length }); ramoCriado = { novoRamo: e.ramoNovo, preservado: ramo }; } /* só texto: ramo novo a partir do fim */
  for (const v of vs) await registrarTextoDaCena(A, obra, e.ramoNovo, e.cena, v.texto, { tipo: v.tipo ?? 'origem', herdadoDe: `${ramo}#${v.versao}`, quando: v.quando });
  const v = await registrarTextoDaCena(A, obra, e.ramoNovo, e.cena, e.textoProposto, { tipo: 'material', aprovadoPor: e.aprovacao.quem, motivo: e.aprovacao.motivo ?? null, anterior: atual.versao });
  return { ...relatorio, aplicada: true, ramo: e.ramoNovo, preservado: ramo, versao: v.versao, aRegenerar: ramoCriado?.aRegenerar ?? prep?.previa.dependentes.map((d) => d.id) ?? [], aConferir: ramoCriado?.aConferir ?? prep?.previa.incertezas.map((i) => i.id) ?? [] };
}

/* MN-I05 · histórico de edições e exportação por volume ------------------------------------------------------------ */
/** Histórico de uma cena: todas as versões, em ordem; nada é reescrito. */
export async function historicoDeEdicoes(A, obra, ramo, cena) { return (await lerVersoesDaCena(A, obra, ramo, cena)).map((v) => ({ versao: v.versao, tipo: v.tipo ?? null, quando: v.quando, aprovadoPor: v.aprovadoPor ?? null, restaura: v.restaura ?? null, palavras: (v.texto.match(/\S+/g) || []).length })); }
/** Restaurar uma versão antiga cria uma versão nova com aquele texto (o histórico guarda a restauração). */
export async function restaurarVersao(A, obra, ramo, cena, versao, { quem = null } = {}) {
  const vs = await lerVersoesDaCena(A, obra, ramo, cena); const alvo = vs.find((v) => v.versao === versao); if (!alvo) throw new Error(`versão ${versao} não existe na cena ${cena}`);
  return registrarTextoDaCena(A, obra, ramo, cena, alvo.texto, { tipo: 'restauracao', restaura: versao, quem });
}
/**
 * Exporta um volume (capítulos de..ate) em ordem. Por capítulo, usa o texto do lote durável ou, se a cena `cap<n>` tiver
 * versões, a pedida: 'original' (a primeira) ou 'atual' (a última). Devolve o texto, contagens e uma impressão (hash).
 */
export async function exportarVolume(A, obra, ramo, { de, ate, versao = 'atual', volume = null } = {}) {
  const pad = (n) => String(n).padStart(9, '0'); const caps = [];
  for (let n = de; n <= ate; n++) { const vs = await lerVersoesDaCena(A, obra, ramo, `cap${n}`); const base = await A.get('capitulos', `${obra}@${ramo}:${pad(n)}`);
    const texto = vs.length ? (versao === 'original' ? vs[0] : vs.at(-1)).texto : base?.texto; if (texto == null) throw new Error(`volume: capítulo ${n} ausente`);
    caps.push({ numero: n, versao: vs.length ? (versao === 'original' ? vs[0].versao : vs.at(-1).versao) : 'lote', palavras: (texto.match(/\S+/g) || []).length, texto }); }
  const corpo = caps.map((c) => c.texto).join('\n\n'); let h = 2166136261; for (let i = 0; i < corpo.length; i++) { h ^= corpo.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return { volume: volume ?? `${de}-${ate}`, ramo, versao, capitulos: caps.map(({ texto, ...r }) => r), ordem: caps.map((c) => c.numero), palavras: caps.reduce((t, c) => t + c.palavras, 0), impressao: h.toString(16).padStart(8, '0'), texto: corpo };
}
