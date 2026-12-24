// v4.70 · P02-G-02: geração retomável em lotes. Cada lote é uma sessão independente: começa do zero ou de um salvo
// paginado, gera até `tamanho` capítulos, para depois do checkpoint, espera as escritas do armazenamento e devolve o
// salvo do próximo lote. Entre lotes, nada fica na memória do processo: o estado vai no salvo (checkpoint) e os textos e
// o frio ficam no armazenamento e no arquivo do frio, que o chamador mantém (em disco, no navegador ou onde for).
// A obra em lotes é a mesma da contínua, capítulo por capítulo, e nenhum capítulo é gerado duas vezes.
import { gerarObra } from './obra.js';
import { salvarObraPaginada, retomarObra, hashTexto } from './memoria.js';

const JANELA = 6; // capítulos recentes que o salvo leva com o texto

/**
 * Gera o próximo lote de uma obra.
 * @param opcoes opções da obra (as mesmas em todos os lotes; `capitulos` é o total planejado)
 * @param salvo salvo paginado do lote anterior, ou null para começar
 * @param tamanho capítulos a gerar neste lote (o último lote pode ser menor)
 * @param armazenamento e frio: os mesmos dados persistidos em todos os lotes (instâncias novas a cada sessão servem)
 * @param aoCapitulo (cap) => void, chamado a cada capítulo gerado (o texto não fica guardado aqui)
 * @returns { salvo, gerados: [{ numero, hash, palavras }], de, ate, fim }
 */
export async function gerarLote(opcoes, { salvo = null, tamanho, armazenamento, frio = null, versaoMotor = '', aoCapitulo = null, ceder = true, limiteEscritas = 32 }) {
  if (!(tamanho >= 1)) throw new Error('lote: informe o tamanho (capítulos por lote)');
  if (!armazenamento) throw new Error('lote: informe o armazenamento (os textos dos capítulos ficam nele entre os lotes)');
  if (salvo && salvo.capitulosPlanejados !== opcoes.capitulos) throw new Error(`lote: o salvo planeja ${salvo.capitulosPlanejados} capítulos e as opções, ${opcoes.capitulos}`);
  const de = salvo ? salvo.capitulosGerados + 1 : 1; const total = opcoes.capitulos;
  if (de > total) return { salvo, gerados: [], de, ate: de - 1, fim: true };
  const ate = Math.min(total, de - 1 + tamanho);
  const controle = {}; let ck = null; const recentes = []; const gerados = [];
  const extra = { armazenamento, ...(frio ? { frio } : {}), controle, aoCheckpoint: (c) => { if (c.meta.capitulo === ate) ck = JSON.parse(JSON.stringify(c)); } };
  const it = salvo ? retomarObra(salvo, gerarObra, extra) : gerarObra({ ...opcoes, ...extra });
  let r;
  while (!(r = it.next()).done) {
    const c = r.value; gerados.push({ numero: c.numero, hash: hashTexto(c.texto), palavras: c.palavras }); aoCapitulo?.(c);
    recentes.push({ numero: c.numero, titulo: c.titulo, texto: c.texto, palavras: c.palavras }); if (recentes.length > JANELA) recentes.shift();
    if (c.numero === ate && ate < total) { controle.parar = true; controle.checkpoint = true; }
    if (ceder) await new Promise((res) => setTimeout(res, 0)); // as escritas do armazenamento andam enquanto o lote gera
    while (limiteEscritas > 0 && controle.escritasPendentes?.() > limiteEscritas) await controle.umaEscrita(); /* MN-B06: contrapressão: com armazenamento lento, o lote espera a fila baixar antes de gerar mais */
  }
  if (gerados.length && gerados[0].numero !== de) throw new Error(`lote: esperava começar no capítulo ${de} e começou no ${gerados[0].numero}`);
  if (ate < total) {
    await controle.persistido;
    if (!ck) throw new Error(`lote: o checkpoint do capítulo ${ate} não chegou`);
    return { salvo: JSON.parse(JSON.stringify(salvarObraPaginada(ck, opcoes, { versaoMotor, recentes }))), gerados, de, ate, fim: false };
  }
  const obra = r.value; await obra?.persistir?.();
  return { salvo: null, obra, gerados, de, ate, fim: true };
}
