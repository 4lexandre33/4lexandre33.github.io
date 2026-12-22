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
  cumpridoPorOutro: 'cumprido por outro', substituido: 'substituído', expirado: 'expirado',
};

/**
 * v5.3 · P18-C-01 (seção 146): durabilidade × mutabilidade.
 * Durabilidade: momentâneo (some se não for feito logo), temporário (vale enquanto a condição durar), duradouro, permanente.
 * Mutabilidade: imutável (permanente só muda por acontecimento transformador, com causa), revisável, condicional
 * (vale enquanto `validoEnquanto` for verdade). Sem declaração, vêm da escala e do tipo, e as regras novas só valem para o
 * que foi declarado (expiração) ou para o permanente imutável (que já não era abandonado por falhas).
 */
export const DURABILIDADES = Object.freeze(['momentaneo', 'temporario', 'duradouro', 'permanente']);
export const MUTABILIDADES = Object.freeze(['imutavel', 'revisavel', 'condicional']);
/** Mudanças de vontade: o que o permanente imutável só aceita com um acontecimento transformador. */
export const MUDANCAS_DE_VONTADE = new Set(['alterado', 'abandonado', 'substituido']);
/** P18-C-03: as transformações de objetivo (seção 146). */
export const TRANSFORMACOES = Object.freeze(['substituir', 'generalizar', 'especializar', 'adiar', 'delegar', 'abandonar', 'frustrar', 'concluir']);
export function classificarObjetivo(o) {
  const durabilidade = o.durabilidade || (o.tipo === 'necessidade' ? 'momentaneo' : o.tipo === 'ameaca' ? 'temporario' : o.tipo === 'promessa' ? 'duradouro' : { curto: 'temporario', medio: 'duradouro', longo: 'permanente' }[o.escala] || 'duradouro');
  const mutabilidade = o.mutabilidade || (o.validoEnquanto ? 'condicional' : durabilidade === 'permanente' ? 'imutavel' : o.tipo === 'promessa' || o.tipo === 'ameaca' ? 'condicional' : 'revisavel');
  if (!DURABILIDADES.includes(durabilidade)) throw new Error(`durabilidade desconhecida: ${durabilidade}`);
  if (!MUTABILIDADES.includes(mutabilidade)) throw new Error(`mutabilidade desconhecida: ${mutabilidade}`);
  return { durabilidade, mutabilidade };
}
export const FINAIS = new Set(['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'expirado']);
/** Campos que a geração consulta em objetivos encerrados (o resto pode ir para o frio). */
export const QUENTES_OBJ = new Set(['id', 'chave', 'estado', 'dono', 'tipo', 'escala', 'durabilidade', 'mutabilidade', 'adiadoAte', 'delegadoA', 'aceitaOutro', 'checarAutor', 'descricao', 'pai', 'para', 'paraNome', 'criadoEm', 'atualizadoEm', 'viraram', 'substitui', 'compacto', 'frio']);
export const RESULTADOS = { sim: 'sim', nao: 'não', simMas: 'sim, mas', naoEPior: 'não, e pior' };

export class Objetivos {
  constructor() { this.lista = []; this.log = []; this.seq = 0; this.baseLog = 0; this.foraPorEstado = {}; this.mudancas = { recusadas: 0, transformadas: 0, expirados: 0, recusas: [] }; this.transformacoes = []; } // v4.12: foraPorEstado = encerrados que saíram da lista // v4.4: log[0] é a transição absoluta nº baseLog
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
    Object.assign(g, classificarObjetivo(g)); /* P18-C-01 */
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
    // P18-C-01: o permanente imutável não muda de vontade (desistir, trocar, mudar de forma) sem um acontecimento transformador
    if (g.durabilidade === 'permanente' && g.mutabilidade === 'imutavel' && MUDANCAS_DE_VONTADE.has(para) && !extra.transformador) {
      const M = (this.mudancas ||= { recusadas: 0, transformadas: 0, expirados: 0, recusas: [] }); M.recusadas++; M.recusas.push({ cap, id: g.id, descricao: g.descricao, para, causa }); if (M.recusas.length > 20) M.recusas.shift();
      return null;
    }
    if (extra.transformador) (this.mudancas ||= { recusadas: 0, transformadas: 0, expirados: 0, recusas: [] }).transformadas++;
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
  alterar(g, novo, cap, causa, extra = {}) {
    if (!this.transicao(g, 'alterado', cap, causa, extra)) return null; /* recusado: permanente imutável sem transformador */
    const n = this.criar({ ...novo, pai: g.pai, substitui: g.id }, cap, causa);
    g.viraram = n.id;
    return n;
  }
  /**
   * P18-C-01: mudar um objetivo permanente. Só com um acontecimento transformador (o evento e a causa): sem ele, nada muda.
   * `novo` = null desfaz o objetivo (abandonado); com `novo`, ele muda de forma (alterado → nasce o novo, ligado).
   */
  transformar(g, novo, cap, transformador) {
    if (!transformador || !transformador.causa) return null;
    const extra = { transformador: { evento: transformador.evento ?? null, causa: transformador.causa } };
    return novo ? this.alterar(g, novo, cap, transformador.causa, extra) : this.transicao(g, 'abandonado', cap, transformador.causa, extra);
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
      // P18-C-01: o condicional expira quando a condição que o sustentava acaba; o momentâneo declarado, quando passa a hora
      else if (g.validoEnquanto && !g.validoEnquanto(mundo)) { t = this.transicao(g, 'expirado', cap, g.motivoValidade || 'a condição que o sustentava acabou'); if (t) this.mudancas.expirados++; }
      else if (g.expiraEm != null && cap > g.expiraEm) { t = this.transicao(g, 'expirado', cap, 'a hora passou'); if (t) this.mudancas.expirados++; }
      else if (g.prazo && cap > g.prazo) t = this.transicao(g, 'frustrado', cap, 'prazo vencido');
      else if (!g.semAbandono && g.escala !== 'longo' && g.tipo !== 'ameaca' && g.tipo !== 'promessa' && g.falhas >= (g.escala === 'curto' ? 2 : 5) && g.custo > g.valor * 1.5) t = this.transicao(g, 'abandonado', cap, 'falhas e custo maiores que o valor');
      else if (g.adiadoAte != null && g.estado === 'suspenso') { if (cap >= g.adiadoAte) { delete g.adiadoAte; t = this.transicao(g, 'andamento', cap, 'chegou a hora que tinha sido marcada'); } } /* P18-C-03: adiado volta sozinho na hora */
      else if (g.pre && !g.pre(mundo)) { if (g.estado !== 'suspenso') t = this.transicao(g, 'suspenso', cap, g.motivoPre || 'falta uma condição'); }
      else if (g.estado === 'suspenso') t = this.transicao(g, 'andamento', cap, 'a condição voltou');
      if (t) feitas.push(t);
    }
    return feitas;
  }
  /**
   * v5.5 · P18-C-03 (seção 146): transformações de objetivo, cada uma com o acontecimento e o motivo (sem um dos dois, nada muda).
   *  - substituir: troca por outro (o antigo fica "substituído", o novo nasce ligado: substitui);
   *  - generalizar: o objetivo vira um mais amplo (o antigo fica "alterado", o novo nasce ligado: generaliza);
   *  - especializar: nasce um objetivo mais preciso, filho do antigo (que continua ativo);
   *  - adiar: fica suspenso até o capítulo `ate`, e volta sozinho;
   *  - delegar: outro (`para`) passa a persegui-lo; o original continua, e conta como cumprido se o outro conseguir;
   *  - abandonar, frustrar, concluir: os finais, com o acontecimento registrado.
   * O permanente imutável só aceita substituir, generalizar e abandonar se o acontecimento for transformador
   * (`transformador: true`), pela regra da P18-C-01. Toda transformação feita ou recusada fica em `this.transformacoes`.
   */
  transformarObjetivo(g, tipo, cap, { evento = null, motivo = null, novo = null, para = null, ate = null, transformador = false } = {}) {
    const T = (this.transformacoes ||= []); const reg = (r) => { T.push({ cap, tipo, id: g.id, descricao: g.descricao, evento, motivo, ...r }); if (T.length > 60) T.shift(); return r; };
    if (!TRANSFORMACOES.includes(tipo)) throw new Error(`transformação desconhecida: ${tipo}`);
    if (!evento || !motivo) return reg({ feita: false, recusa: 'sem acontecimento e motivo' }) && null;
    if (FINAIS.has(g.estado)) return reg({ feita: false, recusa: `o objetivo já está ${ESTADOS[g.estado]}` }) && null;
    const extra = { evento, ...(transformador ? { transformador: { evento, causa: motivo } } : {}) };
    let r = null;
    if (tipo === 'substituir' || tipo === 'generalizar') {
      if (!novo) throw new Error(`${tipo} precisa do objetivo novo`);
      if (tipo === 'substituir') { const t = this.transicao(g, 'substituido', cap, motivo, extra); if (t) { const n = this.criar({ ...novo, pai: novo.pai ?? g.pai, substitui: g.id }, cap, motivo); g.viraram = n.id; r = n; } }
      else r = this.alterar(g, { escala: g.escala, dono: g.dono, ...novo, generaliza: g.id }, cap, motivo, extra);
    } else if (tipo === 'especializar') { if (!novo) throw new Error('especializar precisa do objetivo novo'); r = this.criar({ dono: g.dono, escala: 'curto', ...novo, pai: g.id, especializa: g.id }, cap, motivo); (g.especializacoes ||= []).push(r.id); }
    else if (tipo === 'adiar') { if (!(ate > cap)) throw new Error('adiar precisa de um capítulo futuro (ate)'); g.adiadoAte = ate; r = this.transicao(g, 'suspenso', cap, motivo, extra) || (g.estado === 'suspenso' ? g : null); }
    else if (tipo === 'delegar') { if (!para || para === g.dono) throw new Error('delegar precisa de outro dono (para)'); r = this.criar({ dono: para, escala: g.escala, tipo: g.tipo === 'promessa' ? 'objetivo' : g.tipo, descricao: g.descricao, condicao: g.condicao, impossivel: g.impossivel, prazo: g.prazo, valor: g.valor, delegadoPor: g.dono, delega: g.id }, cap, motivo); g.delegadoA = para; g.aceitaOutro = true; g.checarAutor = true; }
    else r = this.transicao(g, { abandonar: 'abandonado', frustrar: 'frustrado', concluir: 'concluido' }[tipo], cap, motivo, extra);
    if (!r) return reg({ feita: false, recusa: g.durabilidade === 'permanente' && g.mutabilidade === 'imutavel' ? 'permanente imutável: só com acontecimento transformador' : 'a transição não aconteceu' }) && null;
    reg({ feita: true, novo: r !== g && r?.id && r.id !== g.id ? r.id : null, para, ate });
    return r;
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
    expirado: [`A vontade de ${d} passou junto com o que a sustentava.`, `${cap1(d)} já não fazia sentido: ${t.causa}.`],
  }[t.para] || [];
  return F.length ? (esc ? esc(F, 'tr' + t.para) : F[0]) : null;
}
const cap1 = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/** P18-C-03: a frase de uma transformação feita (o motivo e quem; o acontecimento fica no registro). */
export function narrarTransformacao(tr, nomes = {}) {
  if (!tr?.feita) return null; const d = tr.descricao; const m = tr.motivo; const q = (id) => nomes[id] || id;
  return ({
    substituir: `${cap1(d)} ficou para trás: ${m}.`, generalizar: `${cap1(d)} virou parte de algo maior: ${m}.`, especializar: `Para ${d}, era preciso começar por um passo mais preciso: ${m}.`,
    adiar: `${cap1(d)} ficou para depois, para o capítulo ${tr.ate}: ${m}.`, delegar: `${cap1(d)} passou para as mãos de ${q(tr.para)}: ${m}.`,
    abandonar: `${cap1(d)} foi deixado de lado: ${m}.`, frustrar: `${cap1(d)} não deu certo: ${m}.`, concluir: `${cap1(d)}: feito. ${cap1(m)}.`,
  })[tr.tipo] || null;
}
