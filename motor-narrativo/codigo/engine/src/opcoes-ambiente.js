/**
 * Motor narrativo — MN-L02 e MN-B10: um só caminho de opções para o site, o Worker, o modo com modelo e a CLI.
 * `negociarOpcoes(pedidas, { ambiente, capacidades })` devolve as opções efetivas, o backend de armazenamento escolhido,
 * os limites validados, as opções ignoradas (cada uma com o motivo) e os ajustes feitos pelo ambiente (de → para, com
 * motivo). Nenhuma opção some em silêncio: toda chave pedida está nas efetivas ou nas ignoradas. Pacote externo,
 * limites e cânone passam igual nos quatro caminhos; o modelo de linguagem é a única diferença, e só onde existe.
 * `comCota(A, bytes)` embrulha um armazenamento: passada a cota, a gravação é recusada com diagnóstico (código COTA),
 * e o lote durável não confirma — a obra para no último lote bom.
 */
import { validarLimites } from './limites.js';
/** MN-K04: experimentos de modos antigos removidos, com o que os substitui (o pedido é ignorado com aviso). */
export const EXPERIMENTOS_REMOVIDOS = Object.freeze({
  preenchimentoAntigo: 'o diretor acrescenta uma cena com objetivo quando o capítulo vai ficar curto (v2.6), sem laço de frases soltas',
  energiaAntiga: 'a energia de cada personagem mora no núcleo e muda por acontecimento (v4.10)',
  coisasAntigas: 'o estado das coisas que o núcleo conhece muda por acontecimento no núcleo (v4.9)',
});
export const OPCOES_CONHECIDAS = Object.freeze(['universo', 'semDesenvolvimento', 'piso', 'perfil', 'dramaturgia', 'preferencias', 'pisoSemBloqueio', 'pacote', 'capitulos', 'palavras', 'semente', 'protegidos', 'decisoes', 'arco', 'funcoes', 'narrador', 'genero', 'leve', 'limites', 'distanciaNarrativa', 'usarModelo', 'fidelidadeCanonica', 'aprendizado', 'figurantesNomeados', 'selecaoCandidatos', 'orcamentos', 'experimento', 'anotar', 'efemero']);
export const AMBIENTES = Object.freeze({
  site: { backends: ['indexeddb', 'memoria'], modelo: true, longo: true },
  worker: { backends: ['opfs', 'memoria'], modelo: false, longo: true },
  modelo: { backends: ['indexeddb', 'memoria'], modelo: true, longo: true },
  cli: { backends: ['sqlite', 'arquivos', 'memoria'], modelo: false, longo: false },
});
const CAP_BACKEND = { indexeddb: 'indexedDB', opfs: 'opfs', sqlite: 'sqlite', arquivos: 'fs', memoria: null };
export function negociarOpcoes(pedidas = {}, { ambiente, capacidades = {} } = {}) {
  const A = AMBIENTES[ambiente]; if (!A) throw new Error(`ambiente desconhecido: ${ambiente} (conhecidos: ${Object.keys(AMBIENTES).join(', ')})`);
  const opcoes = {}; const ignoradas = []; const ajustes = []; const erros = [];
  for (const [k, v] of Object.entries(pedidas)) { if (v === undefined) continue; if (!OPCOES_CONHECIDAS.includes(k)) { ignoradas.push({ opcao: k, motivo: 'opção desconhecida pelo motor' }); continue; } opcoes[k] = v; }
  /* MN-K04: experimentos removidos — pedidos ainda são aceitos, ignorados com aviso e o substituto (compatibilidade) */
  if (opcoes.experimento && typeof opcoes.experimento === 'object') for (const [k, sub] of Object.entries(EXPERIMENTOS_REMOVIDOS)) if (k in opcoes.experimento) { ignoradas.push({ opcao: 'experimento.' + k, motivo: `removido na v5.77 (MN-K04); substituto: ${sub}` }); const { [k]: _x, ...resto } = opcoes.experimento; opcoes.experimento = resto; }
  if (opcoes.pacote && opcoes.universo) { ignoradas.push({ opcao: 'universo', motivo: 'há pacote externo: o pacote manda' }); delete opcoes.universo; }
  if (opcoes.usarModelo && !(A.modelo && capacidades.modelo)) { ignoradas.push({ opcao: 'usarModelo', motivo: A.modelo ? 'modelo de linguagem não carregado neste ambiente' : `o ambiente ${ambiente} não roda o modelo de linguagem` }); delete opcoes.usarModelo; }
  // obra longa no navegador: o passado vai para o armazenamento (antes era feito em silêncio pelo site)
  if (A.longo && opcoes.capitulos > 300) { if (!opcoes.leve) { ajustes.push({ opcao: 'leve', de: opcoes.leve ?? false, para: true, motivo: 'obra acima de 300 capítulos no navegador' }); opcoes.leve = true; }
    if (!opcoes.limites?.historicoEmMemoria) { ajustes.push({ opcao: 'limites.historicoEmMemoria', de: opcoes.limites?.historicoEmMemoria ?? 0, para: 20, motivo: 'obra acima de 300 capítulos no navegador' }); opcoes.limites = { ...(opcoes.limites || {}), historicoEmMemoria: 20 }; } }
  const v = validarLimites(opcoes.limites || {}); erros.push(...v.erros);
  const backend = A.backends.find((b) => !CAP_BACKEND[b] || capacidades[CAP_BACKEND[b]]);
  const precisaGuardar = (opcoes.limites?.historicoEmMemoria || 0) > 0 || (opcoes.limites?.capitulosEmMemoria || 0) > 0;
  if (precisaGuardar && backend === 'memoria') { ajustes.push({ opcao: 'limites.historicoEmMemoria/capitulosEmMemoria', de: 'janela', para: 0, motivo: `sem armazenamento disponível em ${ambiente}: tudo fica na memória` }); opcoes.limites = { ...opcoes.limites, historicoEmMemoria: 0, capitulosEmMemoria: 0 }; }
  const estimativaBytes = Math.round((opcoes.capitulos || 0) * (opcoes.palavras || 0) * 7); const avisos = [];
  if (capacidades.cotaBytes && estimativaBytes > capacidades.cotaBytes) avisos.push(`a obra deve ocupar cerca de ${estimativaBytes} bytes e a cota é ${capacidades.cotaBytes}: a geração para com diagnóstico quando a cota acabar`);
  return { ambiente, opcoes, backend, limites: validarLimites(opcoes.limites || {}).limites, ignoradas, ajustes, erros, avisos, estimativaBytes };
}
export function comCota(A, cotaBytes) {
  let usados = 0; const medir = (v) => (v === undefined ? 0 : JSON.stringify(v).length);
  const cobrar = (colecao, chave, v) => { const n = medir(v); if (usados + n > cotaBytes) throw Object.assign(new Error(`cota de armazenamento esgotada: ${usados} + ${n} bytes passa de ${cotaBytes} (gravando ${colecao}/${chave})`), { codigo: 'COTA', diagnostico: { usados, pedido: n, cota: cotaBytes, colecao, chave } }); usados += n; };
  return new Proxy(A, { get(alvo, p) {
    if (p === 'put') return async (c, k, v) => { cobrar(c, k, v); return alvo.put(c, k, v); };
    if (p === 'loteCompleto') return async (o) => { for (const r of o.registros || []) cobrar(r.colecao, r.chave, r.valor); return alvo.loteCompleto(o); };
    if (p === 'usoDaCota') return () => ({ usados, cota: cotaBytes });
    const x = alvo[p]; return typeof x === 'function' ? x.bind(alvo) : x; } });
}
