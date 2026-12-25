/**
 * Motor narrativo — MN-M09: pacote de obra para intercâmbio entre os armazenamentos suportados (memória, arquivos,
 * IndexedDB do navegador e SQLite do desktop). O pacote leva os registros das coleções da obra com a versão do formato
 * e a impressão; importar confere a versão (formato mais novo que este motor é recusado com código VERSAO, sem gravar
 * nada), a impressão (adulterado é recusado) e respeita a cota do destino (comCota: estourou, para com diagnóstico COTA
 * e o que entrou fica listado). Funciona igual em todos os adaptadores porque usa só get/put/listar.
 */
import { hashTexto } from './memoria.js';
export const FORMATO_PACOTE_OBRA = 1;
export async function exportarPacoteDeObra(A, { obra, ramo = 'principal', colecoes = ['capitulos', 'checkpoints', 'manifestos'] }) {
  const pref = `${obra}@${ramo}`; const registros = []; for (const c of colecoes) for (const k of await A.listar(c, { prefixo: pref })) registros.push({ colecao: c, chave: k, valor: await A.get(c, k) });
  const corpo = { formato: FORMATO_PACOTE_OBRA, obra, ramo, origem: A.tipo ?? 'desconhecido', registros }; return { ...corpo, impressao: hashTexto(JSON.stringify(corpo)) };
}
export async function importarPacoteDeObra(p, A) {
  if (!(p?.formato >= 1)) throw Object.assign(new Error('pacote de obra sem formato'), { codigo: 'FORMATO' });
  if (p.formato > FORMATO_PACOTE_OBRA) throw Object.assign(new Error(`pacote de obra no formato ${p.formato}; este motor lê até o ${FORMATO_PACOTE_OBRA}: atualize o motor`), { codigo: 'VERSAO' });
  const { impressao, ...corpo } = p; if (hashTexto(JSON.stringify(corpo)) !== impressao) throw Object.assign(new Error('pacote de obra alterado (impressão não confere)'), { codigo: 'IMPRESSAO' });
  const gravados = []; try { for (const r of p.registros) { await A.put(r.colecao, r.chave, r.valor); gravados.push(r.chave); } } catch (e) { if (e.codigo === 'COTA') { e.gravadosAntes = gravados.length; e.faltaram = p.registros.length - gravados.length; } throw e; }
  return { registros: gravados.length, destino: A.tipo ?? 'desconhecido' };
}
