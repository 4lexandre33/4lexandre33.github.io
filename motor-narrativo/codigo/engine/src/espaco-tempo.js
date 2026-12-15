/**
 * Motor narrativo — v4.24 · P03-E · espaço e tempo no núcleo.
 *
 * Tudo entra por eventos (o histórico reconstrói), em dois campos do estado criados só quando usados: E.esp (hierarquia
 * de lugares, conexões com tempo de viagem e portas) e E.tempo (relógio absoluto em minutos, efeitos temporários e
 * prazos). O redutor é puro; as consultas leem o estado. Obras que não usam nada disto não mudam.
 *
 *  - Hierarquia (E-01): lugar tem pai (universo → região → cidade → edifício → cômodo); estar no cômodo é estar em todos
 *    os ancestrais (`dentroDe`).
 *  - Rotas (E-02): conexões com minutos; `rota` dá o caminho mínimo (Dijkstra) e o meio de transporte muda a duração.
 *  - Calendário (E-03): `criarCalendario` converte o instante absoluto em data do universo, com taxa própria.
 *  - Percepção (E-04): `perceptores` — vê e ouve quem está no cômodo e nos vizinhos sem porta ou com a porta aberta;
 *    porta fechada bloqueia a visão (e o som normal; som alto passa).
 *  - Prazos e efeitos temporários (E-05): o efeito volta ao valor anterior no instante em que expira; prazo vencido
 *    gera o evento `prazo_vencido` (o núcleo emite, logo depois do evento que fez o relógio passar do prazo).
 *  - Duração e custo (E-06): `executarAcao(..., { consumir: true })` avança o relógio pela duração do operador (ou da
 *    rota, para quem viaja) e desconta a energia do agente.
 *  - Tempo da história × tempo do discurso (E-07): `criarTempoDoDiscurso` registra a ordem em que a narração mostra os
 *    eventos; flashback e elipse não mexem no instante da fábula.
 */

export const TIPOS_LUGAR = ['universo', 'regiao', 'cidade', 'edificio', 'comodo', 'lugar'];
export const MEIOS = { a_pe: 1, cavalo: 0.35, carroca: 0.6, barco: 0.5, carro: 0.12, trem: 0.1, voo: 0.05 };

const esp = (E) => (E.esp ||= { pai: {}, tipo: {}, rotas: {}, portas: {} });
const tmp = (E) => (E.tempo ||= { relogio: 0, temporarios: [], prazos: {} });

/** Redutor dos efeitos de espaço e tempo (chamado por aplicarEvento para o efeito tipo 'et'). */
export function aplicarEspacoTempo(E, op, p) {
  switch (op) {
    case 'lugar': { const S = esp(E); if (p.pai) S.pai[p.local] = p.pai; if (p.tipo) S.tipo[p.local] = p.tipo; break; }
    case 'conectar': { const S = esp(E); const r = { minutos: Number(p.minutos) || 0, ...(p.porta ? { porta: p.porta } : {}) }; (S.rotas[p.origem] ||= {})[p.destino] = r; if (!p.maoUnica) (S.rotas[p.destino] ||= {})[p.origem] = { ...r }; break; }
    case 'porta': esp(E).portas[p.porta] = !!p.aberta; break;
    case 'avancar': { const T = tmp(E); T.relogio += Number(p.minutos) || 0;
      T.temporarios = T.temporarios.filter((x) => { if (x.expira > T.relogio) return true; const e = (E.estado[x.s] ||= {}); if (e[x.atributo] === x.valor) { if (x.anterior === undefined) delete e[x.atributo]; else e[x.atributo] = x.anterior; } return false; }); break; }
    case 'temporario': { const T = tmp(E); const e = (E.estado[p.objeto] ||= {}); T.temporarios.push({ s: p.objeto, atributo: p.atributo, valor: p.valor, anterior: e[p.atributo], expira: T.relogio + (Number(p.minutos) || 0) }); e[p.atributo] = p.valor; break; }
    case 'prazo': { const T = tmp(E); T.prazos[p.prazo] = { vence: p.vence != null ? Number(p.vence) : T.relogio + (Number(p.minutos) || 0), descricao: p.descricao || p.prazo, quem: p.agente || null, estado: 'aberto' }; break; }
    case 'prazo_vencido': { const x = tmp(E).prazos[p.prazo]; if (x && x.estado === 'aberto') x.estado = 'vencido'; break; }
    case 'cumprir_prazo': { const x = tmp(E).prazos[p.prazo]; if (x && x.estado === 'aberto') x.estado = 'cumprido'; break; }
    default: break;
  }
}

/** Os operadores do núcleo para espaço e tempo (registrados por criarNucleo). */
export const ACOES_ESPACO_TEMPO = {
  definir_lugar: { observavel: 'oculto', pre: [], efe: [{ tipo: 'et', objeto: 'lugar' }] },
  conectar_lugares: { observavel: 'oculto', pre: [], efe: [{ tipo: 'et', objeto: 'conectar' }] },
  definir_porta: { pre: [], efe: [{ tipo: 'et', objeto: 'porta' }] },
  avancar_tempo: { observavel: 'oculto', pre: [], efe: [{ tipo: 'et', objeto: 'avancar' }] },
  efeito_temporario: { pre: [], efe: [{ tipo: 'et', objeto: 'temporario' }] },
  definir_prazo: { observavel: 'oculto', pre: [], efe: [{ tipo: 'et', objeto: 'prazo' }] },
  prazo_vencido: { pre: [], efe: [{ tipo: 'et', objeto: 'prazo_vencido' }] },
  cumprir_prazo: { pre: [], efe: [{ tipo: 'et', objeto: 'cumprir_prazo' }] },
  gastar_energia: { observavel: 'oculto', pre: [], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: 'energia', valor: '$custo', fator: -1 }] },
};

/** Prazos abertos que o relógio já passou (o núcleo emite `prazo_vencido` para cada um). */
export const prazosVencidos = (E) => (E.tempo ? Object.entries(E.tempo.prazos).filter(([, x]) => x.estado === 'aberto' && x.vence <= E.tempo.relogio).map(([id]) => id) : []);

// ── consultas ──
export function ancestrais(E, lugar) { const r = []; const pai = E.esp?.pai || {}; for (let x = pai[lugar], k = 0; x && k < 32; x = pai[x], k++) r.push(x); return r; }
export function dentroDe(E, quem, lugar) { const l = E.local[quem] ?? E.lugarDe?.[quem]; return !!l && (l === lugar || ancestrais(E, l).includes(lugar)); }

/** Caminho mínimo em minutos (Dijkstra); `meio` multiplica a duração (a pé = 1). */
export function rota(E, de, para, { meio = 'a_pe', meios = MEIOS } = {}) {
  const R = E.esp?.rotas || {}; const f = meios[meio] ?? 1; const dist = new Map([[de, 0]]); const ant = new Map(); const feitos = new Set();
  for (;;) {
    let u = null, du = Infinity; for (const [k, d] of dist) if (!feitos.has(k) && d < du) { u = k; du = d; }
    if (u == null) return null; if (u === para) break; feitos.add(u);
    for (const [v, r] of Object.entries(R[u] || {})) { const nd = du + r.minutos * f; if (nd < (dist.get(v) ?? Infinity)) { dist.set(v, nd); ant.set(v, u); } }
  }
  const caminho = [para]; while (caminho[0] !== de) caminho.unshift(ant.get(caminho[0]));
  return { caminho, minutos: +dist.get(para).toFixed(2), meio };
}

/** Quem vê e quem ouve o que acontece em `lugar`. som: 'normal' | 'alto'. */
export function perceptores(E, lugar, { som = 'normal', candidatos = null } = {}) {
  const S = E.esp || { rotas: {}, portas: {} }; const veem = new Set(), ouvem = new Set();
  const pessoas = candidatos || Object.keys(E.local);
  const viz = Object.entries(S.rotas[lugar] || {}).filter(([, r]) => r.minutos <= 1); // vizinho imediato (mesmo andar, porta ou passagem)
  for (const q of pessoas) {
    if (E.fisico?.[q]?.vivo === false) continue; const l = E.local[q];
    if (l === lugar) { veem.add(q); ouvem.add(q); continue; }
    const r = viz.find(([v]) => v === l)?.[1]; if (!r) continue;
    const aberta = !r.porta || S.portas[r.porta] === true;
    if (aberta) { veem.add(q); ouvem.add(q); } else if (som === 'alto') ouvem.add(q);
  }
  return { veem: [...veem], ouvem: [...ouvem], testemunhas: [...new Set([...veem, ...ouvem])] };
}

/**
 * Calendário de um universo. O instante absoluto (minutos desde o início comum) vira tempo local pela taxa do universo
 * (um minuto absoluto = `taxa` minutos locais) e depois data: ano, mês, dia, hora, minuto.
 */
export function criarCalendario({ inicio = { ano: 1, mes: 1, dia: 1 }, mesesDoAno = [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], nomesMeses = null, horasPorDia = 24, taxa = 1 } = {}) {
  const minDia = horasPorDia * 60; const diasAno = mesesDoAno.reduce((a, b) => a + b, 0);
  const diaDoAno = (m, d) => mesesDoAno.slice(0, m - 1).reduce((a, b) => a + b, 0) + d - 1;
  const base = ((inicio.ano - 1) * diasAno + diaDoAno(inicio.mes, inicio.dia)) * minDia;
  function data(absoluto) {
    let t = base + Math.floor(absoluto * taxa); const ano = Math.floor(t / (diasAno * minDia)) + 1; t -= (ano - 1) * diasAno * minDia;
    let dia = Math.floor(t / minDia); t -= dia * minDia; let mes = 1; while (dia >= mesesDoAno[mes - 1]) { dia -= mesesDoAno[mes - 1]; mes++; }
    const hora = Math.floor(t / 60), minuto = t % 60;
    return { ano, mes, dia: dia + 1, hora, minuto, texto: `${dia + 1} de ${nomesMeses ? nomesMeses[mes - 1] : 'mês ' + mes} do ano ${ano}, ${String(hora).padStart(2, '0')}:${String(minuto).padStart(2, '0')}` };
  }
  function absoluto({ ano, mes, dia, hora = 0, minuto = 0 }) { const local = ((ano - 1) * diasAno + diaDoAno(mes, dia)) * minDia + hora * 60 + minuto; return (local - base) / taxa; }
  return { data, absoluto, taxa, minutosPorDia: minDia, diasPorAno: diasAno };
}

/**
 * Tempo do discurso (E-07): a ordem em que a narração mostra os eventos, separada do instante da fábula. Narrar não
 * emite evento; flashback e elipse ficam só aqui.
 */
export function criarTempoDoDiscurso(N) {
  const seg = [];
  const instanteDe = (id) => { const e = N.eventoPorId(id); return e ? { seq: e.seq, cap: e.instante.cap, cena: e.instante.cena } : null; };
  return {
    narrar(eventos, { modo = 'cena', resumo = null } = {}) { const ids = [].concat(eventos).filter(Boolean); const fab = ids.map(instanteDe).filter(Boolean).sort((a, b) => a.seq - b.seq); seg.push({ ordem: seg.length + 1, modo, eventos: ids, fabula: fab[0] || null, resumo }); return seg.at(-1); },
    elipse(resumo) { seg.push({ ordem: seg.length + 1, modo: 'elipse', eventos: [], fabula: null, resumo }); return seg.at(-1); },
    get segmentos() { return seg.map((x) => ({ ...x })); },
    /** Pares em que a ordem do discurso difere da ordem cronológica (anacronias: flashback, antecipação). */
    anacronias() { const r = []; let maior = null; for (const s of seg) { if (!s.fabula) continue; if (maior && s.fabula.seq < maior.fabula.seq) r.push({ segmento: s.ordem, modo: s.modo, depoisDe: maior.ordem }); if (!maior || s.fabula.seq > maior.fabula.seq) maior = s; } return r; },
  };
}
