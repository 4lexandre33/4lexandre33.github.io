/**
 * Motor narrativo — v1.8 · Objetivos (o que cada um quer, precisa, prometeu) e o ciclo de vida deles.
 *
 * Teoria aplicada:
 *  - Greimas: todo personagem é sujeito da própria busca (dono → objeto), com adjuvantes e oponentes.
 *  - Bremond: cada objetivo é virtual → atualizado → acabado (ou não), com melhoria ou degradação.
 *  - Lehnert (unidades de enredo) e agentes BDI: crença nova → manter, adiar, mudar o meio, desistir.
 *  - McKee/Truby: quer (objetivo consciente) × precisa (falha interna); conflito interno, pessoal, extrapessoal.
 *  - Swain: cada tentativa termina em sim / não / sim, mas / não, e pior.
 *
 * O objeto de um objetivo é uma CONDIÇÃO sobre o mundo (função mundo → booleano). Depois de cada
 * evento, `atualizar(mundo)` reavalia tudo e registra as transições — é assim que o algoritmo "sabe"
 * se um objetivo foi concluído, suspenso, alterado, abandonado, frustrado, ficou impossível ou foi
 * cumprido por outro.
 */

export const ESTADOS = {
  latente: 'latente', ativo: 'ativo', andamento: 'em andamento', suspenso: 'suspenso', alterado: 'alterado',
  concluido: 'concluído', frustrado: 'frustrado', abandonado: 'abandonado', impossivel: 'impossível',
  cumpridoPorOutro: 'cumprido por outro', substituido: 'substituído',
};
export const FINAIS = new Set(['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado']);
/** Campos que a geração consulta em objetivos encerrados (o resto pode ir para o frio). */
export const QUENTES_OBJ = new Set(['id', 'chave', 'estado', 'dono', 'tipo', 'escala', 'descricao', 'pai', 'para', 'paraNome', 'criadoEm', 'atualizadoEm', 'viraram', 'substitui', 'compacto', 'frio']);
export const RESULTADOS = { sim: 'sim', nao: 'não', simMas: 'sim, mas', naoEPior: 'não, e pior' };

export class Objetivos {
  constructor() { this.lista = []; this.log = []; this.seq = 0; this.baseLog = 0; this.foraPorEstado = {}; } // v4.12: foraPorEstado = encerrados que saíram da lista // v4.4: log[0] é a transição absoluta nº baseLog
  /** v4.4 · BUG-031: tira da memória as transições já lidas (índice absoluto < lidas) de capítulos ≤ ateCap. */
  /** Objetivo pelo id: a lista está em ordem de criação (o1, o2…), então a busca é binária. */
  porId(id) { const n = Number(String(id).slice(1)); let a = 0, b = this.lista.length - 1; while (a <= b) { const m = (a + b) >> 1; const v = Number(this.lista[m].id.slice(1)); if (v === n) return this.lista[m]; if (v < n) a = m + 1; else b = m - 1; } return this.lista.find((x) => x.id === id) || null; }
  compactarLog(ateCap, lidas) {
    let n = 0; while (n < this.log.length && this.baseLog + n < lidas && this.log[n].cap <= ateCap) n++; this.baseLog += n; const saem = this.log.splice(0, n);
    // objetivo encerrado: as tentativas ficam sem o texto (ninguém mais o lê; o capítulo arquivado tem)
    for (const t of saem) if (FINAIS.has(t.para)) { const g = this.porId(t.id); if (g && FINAIS.has(g.estado) && !g.compacto) { g.tentativas = g.tentativas.map(({ texto, ...x }) => x); /* v4.10 · P03-C-04: encerrado não é mais reavaliado — as condições (funções) saem da RAM e do checkpoint */ delete g.condicao; delete g.impossivel; delete g.pre; g.compacto = true; } }
    return saem;
  }

  /**
   * Cria um objetivo.
   * @param o { dono, escala: 'longo'|'medio'|'curto', tipo: 'objetivo'|'necessidade'|'promessa'|'ameaca',
   *   descricao (infinitivo: "descobrir quem pagou o assassino"), condicao(m), impossivel?(m), pre?(m),
   *   prazo? (capítulo), prioridade (0–10), valor (0–10), aposta?, pai?, oponentes?, aliados?, para? (promessa), chave? }
   */
  criar(o, cap, causa = 'decisão') {
    const g = { id: 'o' + (++this.seq), estado: 'ativo', tentativas: [], falhas: 0, custo: 0, criadoEm: cap, prioridade: 5, valor: 6, tipo: 'objetivo', ...o };
    this.lista.push(g);
    this.log.push({ cap, id: g.id, dono: g.dono, descricao: g.descricao, escala: g.escala, tipo: g.tipo, paraNome: g.paraNome, de: null, para: 'ativo', causa });
    return g;
  }
  /**
   * v4.10 · P03-C-04/BUG-031: objetivo encerrado e já compactado sai da RAM — fica só o que as consultas da geração leem
   * (id, chave, estado, dono, tipo, escala, descrição, pai…); o resto (tentativas, custos, apostas…) vai para o frio e
   * volta inteiro por `completo(g)`. A identidade não muda: quem guarda o id continua achando o objetivo por porId.
   */
  esfriar(frio, ateCap) {
    let n = 0; if (!frio) return n; const fica = [];
    for (const g of this.lista) {
      if (!g.compacto || !FINAIS.has(g.estado) || (g.atualizadoEm ?? g.criadoEm) > ateCap) { fica.push(g); continue; }
      // v4.12 · BUG-031: sem chave, ninguém procura o encerrado pelo nome — sai inteiro da lista (volta por porId e no resumo)
      if (!g.chave) { frio.gravar('obj', g.id, { ...g, frio: undefined, inteiro: true }); (this.foraPorEstado ||= {})[g.estado] = (this.foraPorEstado[g.estado] || 0) + 1; n++; continue; }
      if (!g.frio) { const frioDe = {}; for (const k of Object.keys(g)) if (!QUENTES_OBJ.has(k)) { frioDe[k] = g[k]; delete g[k]; } frio.gravar('obj', g.id, frioDe); g.frio = true; n++; }
      fica.push(g);
    }
    if (fica.length !== this.lista.length) this.lista.splice(0, this.lista.length, ...fica);
    return n;
  }
  completo(g, frio) { if (!g?.frio || !frio) return g; const x = frio.ler('obj', g.id); return x?.inteiro ? (({ inteiro, frio: _f, ...y }) => y)(x) : { ...x, ...g }; }
  /** Todos os objetivos da obra em ordem (inclusive os que saíram da lista), inteiros — para o resumo final. */
  todos(frio) { const r = []; const naLista = new Map(this.lista.map((g) => [g.id, g])); for (let k = 1; k <= this.seq; k++) { const id = 'o' + k; const g = naLista.get(id); if (g) r.push(this.completo(g, frio)); else { const x = frio?.ler('obj', id); if (x) { const { inteiro, frio: _f, ...y } = x; r.push(y); } } } return r; }
  /** Quantos objetivos estão (ou terminaram) em cada um destes estados, contando os que já saíram da lista. */
  contarEstados(estados) { let n = 0; for (const g of this.lista) if (estados.includes(g.estado)) n++; for (const e of estados) n += this.foraPorEstado?.[e] || 0; return n; }
  porChave(chave) { return this.lista.find((g) => g.chave === chave && !FINAIS.has(g.estado)); }
  existeChave(chave) { return this.lista.some((g) => g.chave === chave); }
  abertos(filtro = () => true) { return this.lista.filter((g) => !FINAIS.has(g.estado) && filtro(g)); }
  transicao(g, para, cap, causa, extra = {}) {
    if (g.estado === para) return null;
    const t = { cap, id: g.id, chave: g.chave, dono: g.dono, descricao: g.descricao, escala: g.escala, tipo: g.tipo, paraNome: g.paraNome, de: g.estado, para, causa, ...extra };
    g.estado = para; g.atualizadoEm = cap;
    this.log.push(t);
    return t;
  }
  /** Registra uma tentativa (Swain). Falhas e custo acumulam para a regra de abandono. */
  tentativa(g, resultado, cap, custo = 1, texto = '') {
    g.tentativas.push({ cap, resultado, custo, texto });
    g.custo += custo;
    if (resultado === 'nao' || resultado === 'naoEPior') g.falhas++;
    if (g.estado === 'ativo') this.transicao(g, 'andamento', cap, 'primeira tentativa');
  }
  /** Muda o objeto (informação nova): o antigo fica "alterado" e nasce o novo, ligado a ele. */
  alterar(g, novo, cap, causa) {
    this.transicao(g, 'alterado', cap, causa);
    const n = this.criar({ ...novo, pai: g.pai, substitui: g.id }, cap, causa);
    g.viraram = n.id;
    return n;
  }
  /**
   * Reavalia todos os objetivos abertos contra o mundo. Devolve as transições que aconteceram.
   * mundo: { cap, ultimoAgente?, ... } — as condições leem o que precisam.
   */
  atualizar(mundo, cap, causa = 'evento') {
    const feitas = [];
    for (const g of this.abertos()) {
      let t = null;
      if (g.condicao && g.condicao(mundo)) {
        const porOutro = g.dono && mundo.ultimoAgente && mundo.ultimoAgente !== g.dono && g.tipo !== 'promessa' && g.aceitaOutro !== false && g.checarAutor;
        t = this.transicao(g, porOutro ? 'cumpridoPorOutro' : 'concluido', cap, causa, porOutro ? { quem: mundo.ultimoAgente } : {});
      } else if (g.impossivel && g.impossivel(mundo)) t = this.transicao(g, 'impossivel', cap, causa);
      else if (g.prazo && cap > g.prazo) t = this.transicao(g, 'frustrado', cap, 'prazo vencido');
      else if (!g.semAbandono && g.escala !== 'longo' && g.tipo !== 'ameaca' && g.tipo !== 'promessa' && g.falhas >= (g.escala === 'curto' ? 2 : 5) && g.custo > g.valor * 1.5) t = this.transicao(g, 'abandonado', cap, 'falhas e custo maiores que o valor');
      else if (g.pre && !g.pre(mundo)) { if (g.estado !== 'suspenso') t = this.transicao(g, 'suspenso', cap, g.motivoPre || 'falta uma condição'); }
      else if (g.estado === 'suspenso') t = this.transicao(g, 'andamento', cap, 'a condição voltou');
      if (t) feitas.push(t);
    }
    return feitas;
  }
  /** Prioridade dinâmica: urgência (prazo perto), ameaça (oponente forte), valor. */
  urgencia(g, cap) {
    let u = g.prioridade + (g.valor || 0) / 2;
    if (g.prazo) u += Math.max(0, 6 - (g.prazo - cap));
    if (g.estado === 'suspenso') u -= 5;
    return u;
  }
  resumo() {
    const por = {};
    for (const g of this.lista) por[g.estado] = (por[g.estado] || 0) + 1;
    let fora = 0; for (const [e, n] of Object.entries(this.foraPorEstado || {})) { por[e] = (por[e] || 0) + n; fora += n; } // v4.12: os que saíram da lista
    return { total: this.lista.length + fora, porEstado: por, abertos: this.abertos().length };
  }
}

/** Frases das transições (a narração do "estado do objetivo"), sujeito e descrição no infinitivo. */
export function narrarTransicao(t, nomes, esc) {
  const S = nomes[t.dono] || 'alguém';
  const d = t.descricao;
  const Q = nomes[t.quem] || 'outra pessoa';
  const F = {
    ativo: t.tipo === 'promessa' ? [`${S} prometeu${t.paraNome ? ' a ' + t.paraNome : ''} ${d}.`, `Ficou combinado${t.paraNome ? ' com ' + t.paraNome : ''}: ${S} ia ${d}.`] : t.tipo === 'ameaca' ? [`A ameaça estava feita: ${d}.`] : [`${S} decidiu ${d}.`, `A partir dali, ${S} tinha um objetivo claro: ${d}.`, `Foi assim que ${S} resolveu ${d}.`],
    suspenso: [`${cap1(d)} teria de esperar: ${t.causa}.`, `${S} deixou de lado, por enquanto, a ideia de ${d}; ${t.causa}.`],
    andamento: [`${S} voltou a pensar em ${d}; ${t.causa}.`],
    alterado: [`O objetivo mudou de forma: já não bastava ${d}.`, `Com o que sabia agora, ${d} deixou de ser o ponto.`],
    concluido: t.tipo === 'promessa' ? [`${S} cumpriu a promessa: ${d}.`] : t.tipo === 'ameaca' ? [`A ameaça se cumpriu: ${d}.`] : [`Estava feito: ${S} tinha conseguido ${d}.`, `Enfim, ${S} conseguiu ${d}.`],
    frustrado: t.tipo === 'promessa' ? [`A promessa de ${S} venceu sem ser cumprida: ${d}.`] : [`O prazo passou, e ${S} não conseguiu ${d}.`],
    abandonado: [`${S} desistiu de ${d}; custava mais do que valia.`],
    impossivel: [`Já não havia como ${d}: ${t.causa}.`],
    cumpridoPorOutro: [`${Q} fez o que ${S} queria: ${d}.`],
    substituido: [`${cap1(d)} ficou para trás, trocado por algo mais urgente.`],
  }[t.para] || [];
  return F.length ? (esc ? esc(F, 'tr' + t.para) : F[0]) : null;
}
const cap1 = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
