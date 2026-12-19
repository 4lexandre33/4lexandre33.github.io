/**
 * Preparações na memória persistente (seção 70 · P07-F-01).
 *
 * Toda preparação com plantio (a frase que a pôs na história) vira um episódio pendente na memória do narrador. Pendência
 * não envelhece nem é arquivada, e a memória a guarda no frio quando o capítulo sai da janela. No pagamento, a preparação é
 * procurada na memória pelo conteúdo, como qualquer lembrança. Se o ranking não a trouxer, a consulta é direta, pelo índice
 * do episódio. O episódio devolve o que foi plantado, quando e onde; então a pendência é resolvida. Assim o pagamento de
 * algo plantado há mil capítulos não depende de o capítulo ainda estar na RAM.
 */
import { exporEstado } from './serializacao.js';

export const DONO_PREPARACOES = '§narrador';

/** Quanto tempo passou, em palavras, a partir dos dias da história. */
export function quandoFoi(dias) {
  if (dias == null) return 'muito tempo antes';
  if (dias < 2) return 'pouco antes'; if (dias < 14) return 'poucos dias antes'; if (dias < 60) return 'semanas antes';
  if (dias < 365) return 'meses antes'; return dias < 730 ? 'mais de um ano antes' : 'anos antes';
}

/**
 * @param {{ MEM: object, dono?: string }} o MEM: a memória da obra (gravar, recuperar, episodio, resolverPendente)
 */
export function criarMemoriaDePreparacoes({ MEM, dono = DONO_PREPARACOES } = {}) {
  const est = { plantadas: 0, lembradas: 0, porRecuperacao: 0, porIndice: 0, falhas: 0, maiorIdade: 0 };
  /** Grava o plantio da preparação como episódio pendente; a preparação guarda o índice. */
  function plantar(p, { cap, texto, dia = null, lugar = null, com = [] }) {
    if (!p || p.memoria || !texto) return null;
    const e = MEM.gravar(dono, { cap, dia, oque: texto, lugar, com, tema: 'preparação ' + p.tipo, prep: p.chave, pendente: true, importancia: 0.8, emo: 0.4 });
    p.memoria = { dono, idx: e.idx, cap }; est.plantadas++; return e;
  }
  /**
   * Procura o plantio na memória: primeiro pelo conteúdo (o que o narrador lembraria ao ver a preparação de novo), depois
   * pelo índice. Devolve o episódio completo, por qual caminho veio e a idade em capítulos.
   */
  function lembrar(p, cap, { texto = null } = {}) {
    if (!p?.memoria) return null;
    const q = texto || [p.descricao, p.origem, p.tipo].filter(Boolean).join(' ');
    const r = MEM.recuperar(dono, { texto: q, cap, incluirArquivados: true }, { limite: 6 });
    let ep = r.find((x) => x.ep.prep === p.chave)?.ep; let via = 'recuperação';
    if (!ep) { ep = MEM.episodio(p.memoria.idx); via = 'índice'; if (ep && ep.prep !== p.chave) ep = null; }
    if (!ep) { est.falhas++; return null; }
    est.lembradas++; if (via === 'índice') est.porIndice++; else est.porRecuperacao++;
    const idade = cap - ep.cap; est.maiorIdade = Math.max(est.maiorIdade, idade);
    return { ep, via, idade };
  }
  /** Pagamento: lembra o plantio e resolve a pendência. */
  function pagar(p, cap, opc = {}) { const m = lembrar(p, cap, opc); if (p?.memoria) MEM.resolverPendente(p.memoria.dono, p.memoria.idx); return m; }
  const exportar = () => ({ ...est });
  return exporEstado({ plantar, lembrar, pagar, exportar }, { est });
}
