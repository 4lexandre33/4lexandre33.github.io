/**
 * Motor narrativo — MN-P07: pacotes de autoria e edição independentes de fornecedor. Exporta um lote editorial (JSON
 * comum) só com as cenas autorizadas, cada uma como pacote editorial (MN-I01) com fatos, perspectiva e âncoras, mais a
 * instrução copiável; qualquer pessoa ou ferramenta pode responder com edicao.json — inclusive à mão, sem IA. Reimporta
 * pela versão do lote (impressão conferida) e pelos retornos (MN-I02). Este módulo não faz rede: nada é enviado a lugar
 * nenhum; quem leva o arquivo para fora é o usuário.
 */
import { exportarPacoteEditorial, receberRetornosEditados } from './pacote-editorial.js';
import { hashTexto } from './memoria.js';
export function exportarLoteEditorial(N, { versao, cenas, autorizadas, focal, estilo = {}, reservados = [] }) {
  const aut = new Set(autorizadas); const pacotes = cenas.filter((c) => aut.has(`c${c.cap}-s${c.cena}`)).map((c) => exportarPacoteEditorial(N, { versaoBase: versao, cap: c.cap, cena: c.cena, focal: c.focal ?? focal, estilo, ancoras: c.ancoras || [], reservados }));
  const corpo = { formato: 1, versao, pacotes, instrucao: 'Responda com um edicao.json por cena (docs/modelos-json/edicao.schema.json). Só superfície; mudanças de enredo vão em mudancasFactuaisSugeridas.' };
  return { ...corpo, impressao: hashTexto(JSON.stringify(corpo)), naoAutorizadas: cenas.map((c) => `c${c.cap}-s${c.cena}`).filter((k) => !aut.has(k)) };
}
export function importarLoteEditorial(lote, retornos, { versaoAtual }) {
  const { impressao, naoAutorizadas, ...corpo } = lote; if (hashTexto(JSON.stringify(corpo)) !== impressao) return { ok: false, motivo: 'lote alterado depois da exportação (impressão não confere)' };
  const fora = retornos.filter((r) => !lote.pacotes.some((p) => p.cena === r.cena)).map((r) => r.cena);
  const r = receberRetornosEditados(lote.pacotes, retornos.filter((x) => !fora.includes(x.cena)), { versaoAtual, obrigatorias: lote.pacotes.map((p) => p.cena) });
  return { ...r, ok: r.ok && !fora.length, recusados: [...r.recusados, ...fora.map((c) => ({ cena: c, motivos: ['cena não autorizada neste lote'] }))] };
}
