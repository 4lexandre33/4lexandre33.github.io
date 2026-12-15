/**
 * Motor narrativo — v4.23 · P05-B · planejador A* sobre os operadores declarativos da linguagem de ações.
 *
 * O estado é o do núcleo (E: local, posse, estado, saber, …) e as transições são as dos operadores (pré-condições e
 * efeitos declarados em acoes.js), aplicadas por aplicarEvento num clone — nada do piloto entra aqui. A meta é uma
 * lista de condições (as mesmas da linguagem: sabe, portador, minimo, no_lugar…) ou uma função do estado.
 *
 * A*: f = g + h, com g = soma dos custos (energia do operador, ou a função `custo`) e h admissível (0 se a meta já vale;
 * senão o menor custo entre os operadores que podem mudar alguma condição que falta). Poda: um estado já fechado com g
 * menor ou igual não é reaberto. Memoização: a mesma pergunta (estado + meta + candidatos) devolve o plano guardado.
 * Limite de nós: o planejador para ao expandir `limiteNos` e diz que parou.
 */
import { OPERADORES, condicaoVale, aplicarOperadorEmClone, combinacoesDePapeis } from './acoes.js';

const chaveEstado = (E) => JSON.stringify([E.local, E.posse, E.lugarDe, E.contido, E.estado, E.saber, E.fisico]);

class Heap {
  constructor() { this.a = []; this.seq = 0; }
  get tamanho() { return this.a.length; }
  menor(i, j) { const x = this.a[i], y = this.a[j]; return x.f < y.f || (x.f === y.f && (x.g > y.g || (x.g === y.g && x.s < y.s))); }
  push(n) { n.s = this.seq++; const a = this.a; a.push(n); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (!this.menor(i, p)) break; [a[i], a[p]] = [a[p], a[i]]; i = p; } }
  pop() { const a = this.a; const top = a[0]; const ult = a.pop(); if (a.length) { a[0] = ult; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && this.menor(l, m)) m = l; if (r < a.length && this.menor(r, m)) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } } return top; }
}

// que efeitos podem tornar uma condição verdadeira
const ALCANCA = { sabe: ['sabe'], portador: ['dono'], livre_ou_dono: ['dono'], minimo: ['incrementa', 'estado'], maximo: ['incrementa', 'estado'], estado_igual: ['estado'], no_lugar: ['esta_em'], esta_em: ['esta_em'], nao_ferido: ['fisico'], vivo: ['fisico'], cabe: [], existe: [] };
const literal = (v) => typeof v === 'string' && v[0] !== '$';
export function alcanca(o, c) { const tipos = ALCANCA[c.tipo] || []; return o.efe.some((e) => tipos.includes(e.tipo) && (!['minimo', 'maximo', 'estado_igual'].includes(c.tipo) || !literal(c.objeto) || !literal(e.objeto) || e.objeto === c.objeto)); }
export function relevantes(operadores, meta) {
  const R = new Set(); const C = [...meta]; let mudou = true;
  while (mudou) { mudou = false; for (const o of operadores) if (!R.has(o) && C.some((c) => alcanca(o, c))) { R.add(o); C.push(...o.pre); mudou = true; } }
  return operadores.filter((o) => R.has(o));
}

/** Quanto falta da meta (número de condições que não valem); função → 0 ou 1. */
export function faltaDaMeta(E, meta) {
  if (typeof meta === 'function') return meta(E) ? 0 : 1;
  return meta.filter((c) => !condicaoVale(E, c, {})).length;
}

/**
 * planejarAEstrela(E0, meta, opções) → { plano: [{ op, papeis }] | null, custo, expandidos, gerados, motivo }
 * opções: operadores, candidatos (valores por papel), custo(o, papeis), limiteNos, memo (Map), profundidadeMax.
 */
export function planejarAEstrela(E0, meta, { operadores = OPERADORES.filter((o) => o.categoria !== 'composto'), candidatos = {}, custo = (o) => Math.max(1, o.custo?.energia ?? 1), limiteNos = 20000, memo = null, profundidadeMax = 12 } = {}) {
  const kMeta = typeof meta === 'function' ? null : JSON.stringify(meta);
  const kMemo = memo && kMeta ? chaveEstado(E0) + '|' + kMeta + '|' + JSON.stringify(candidatos) + '|' + operadores.map((o) => o.id).join(',') : null;
  if (kMemo && memo.has(kMemo)) return { ...memo.get(kMemo), memoizado: true };
  // relevância (regressão): só entram operadores cujo efeito pode tornar verdadeira uma condição da meta ou uma
  // pré-condição de outro operador relevante — os demais nunca fazem parte de um plano, e tirá-los não muda o ótimo
  const rel = typeof meta === 'function' ? operadores : relevantes(operadores, meta);
  const trans = []; for (const o of rel) for (const papeis of combinacoesDePapeis(o, candidatos)) trans.push({ o, papeis, c: custo(o, papeis) });
  // h admissível: o maior, entre as condições que faltam, do menor custo de um operador que a alcança
  const custoPara = typeof meta === 'function' ? null : meta.map((c) => { const cs = trans.filter((t) => alcanca(t.o, c)).map((t) => t.c); return cs.length ? Math.min(...cs) : 0; });
  const cMin = trans.length ? Math.min(...trans.map((t) => t.c)) : 0;
  const h = (E) => { if (!custoPara) return faltaDaMeta(E, meta) ? cMin : 0; let m = 0; meta.forEach((c, i) => { if (!condicaoVale(E, c, {})) m = Math.max(m, custoPara[i]); }); return m; };
  const aberta = new Heap(); const melhorG = new Map(); let expandidos = 0, gerados = 0;
  const k0 = chaveEstado(E0); melhorG.set(k0, 0); aberta.push({ E: E0, g: 0, f: h(E0), plano: [], k: k0 });
  let r = { plano: null, custo: null, motivo: 'sem plano' };
  while (aberta.tamanho) {
    const n = aberta.pop();
    if (n.g > (melhorG.get(n.k) ?? Infinity)) continue; // poda: já houve caminho mais barato até aqui
    if (!faltaDaMeta(n.E, meta)) { r = { plano: n.plano, custo: n.g, motivo: 'ok' }; break; }
    if (++expandidos > limiteNos) { r = { plano: null, custo: null, motivo: 'limite de nós' }; break; }
    if (n.plano.length >= profundidadeMax) continue;
    for (const t of trans) {
      if (!t.o.pre.every((c) => condicaoVale(n.E, c, t.papeis))) continue;
      const E2 = aplicarOperadorEmClone(n.E, t.o, t.papeis); const k = chaveEstado(E2); const g2 = n.g + t.c;
      if (g2 >= (melhorG.get(k) ?? Infinity)) continue; melhorG.set(k, g2); gerados++;
      aberta.push({ E: E2, g: g2, f: g2 + h(E2), plano: [...n.plano, { op: t.o.id, papeis: t.papeis }], k });
    }
  }
  r = { ...r, expandidos: Math.min(expandidos, limiteNos), gerados };
  if (kMemo) memo.set(kMemo, r);
  return r;
}

/**
 * P05-B-03 · executor de metas concorrentes: a cada passo, a meta mais urgente manda. Se ela não é a do plano em curso,
 * o plano em curso é suspenso (com o que falta) e a urgente é planejada e executada; quando ela se cumpre, o plano suspenso
 * volta — e é replanejado se o mundo mudou e o próximo passo não vale mais.
 */
export function criarExecutorDeMetas(N, executar, { candidatos = {}, operadores, limiteNos = 20000 } = {}) {
  const metas = []; let atual = null; const suspensos = []; const registro = [];
  const condicoes = (m) => m.condicoes;
  function planejarPara(m) { const r = planejarAEstrela(N.estadoInterno, condicoes(m), { candidatos, operadores, limiteNos }); return r.plano ? { meta: m, passos: [...r.plano] } : null; }
  return {
    adicionar(id, condicoes, urgencia) { metas.push({ id, condicoes, urgencia, cumprida: false }); },
    urgencia(id, u) { const m = metas.find((x) => x.id === id); if (m) m.urgencia = u; },
    passo() {
      for (const m of metas) if (!m.cumprida && !faltaDaMeta(N.estadoInterno, m.condicoes)) { m.cumprida = true; registro.push({ evento: 'cumprida', meta: m.id }); if (atual?.meta === m) atual = null; }
      const viva = metas.filter((m) => !m.cumprida).sort((a, b) => b.urgencia - a.urgencia)[0]; if (!viva) return null;
      if (atual && atual.meta !== viva) { suspensos.push(atual); registro.push({ evento: 'suspendeu', meta: atual.meta.id, por: viva.id, faltava: atual.passos.length }); atual = null; }
      if (!atual) {
        const i = suspensos.findIndex((p) => p.meta === viva);
        if (i >= 0) { atual = suspensos.splice(i, 1)[0]; const prox = atual.passos[0]; const op = prox && operadores?.find?.((o) => o.id === prox.op);
          const valido = prox && (op ? op.pre.every((c) => condicaoVale(N.estadoInterno, c, prox.papeis)) : true);
          registro.push({ evento: valido ? 'retomou' : 'replanejou', meta: viva.id }); if (!valido) atual = planejarPara(viva); }
        else { atual = planejarPara(viva); registro.push({ evento: atual ? 'planejou' : 'sem plano', meta: viva.id, passos: atual?.passos.length ?? 0 }); }
        if (!atual) return null;
      }
      const p = atual.passos.shift(); const r = executar(p); registro.push({ evento: 'executou', meta: atual.meta.id, op: p.op, ok: !!r?.ok });
      if (!r?.ok) { atual = planejarPara(atual.meta); registro.push({ evento: 'replanejou', meta: viva.id }); }
      return p;
    },
    get registro() { return registro; }, get metas() { return metas.map((m) => ({ ...m })); },
  };
}
