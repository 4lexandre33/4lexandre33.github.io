/**
 * Fase 5 · grafo causal e consequências em cascata (seções 30 e 31 da especificação v4).
 *
 * Grafo causal sobre o histórico do núcleo. Cada aresta tem um tipo, e só alguns contam como "por quê":
 *  - causa: o evento declarou a causa (campo causas);
 *  - motivacao: o evento persegue um objetivo; a aresta vem de quando o objetivo passou a valer;
 *  - condicao_necessaria: sem o anterior, este não podia acontecer (mover antes de pegar, mentir antes de desmentir,
 *    pegar antes de largar, ferir antes de curar);
 *  - condicao_suficiente: o anterior basta (tentativa bem-sucedida → objetivo concluído);
 *  - consequencia: evento de consequência ou mudança de relação que vem do desfecho;
 *  - explicativa: o personagem soube de algo e depois agiu sobre aquilo.
 * E dois tipos que NÃO são causa e ficam separados: correlacao (mesma cena, agentes diferentes, sem ligação) e
 * coincidencia (agente fora de cena e protagonista no mesmo capítulo, sem caminho entre eles). A antecedência temporal é a
 * própria ordem do histórico. Também acusa causa declarada entre agentes que não tinham como saber um do outro.
 *
 * Cascata: regras ligam um tipo de acontecimento a consequências imediatas ou adiadas; cada consequência vira evento no
 * núcleo (com a causa) e pode disparar outras. Propagação controlada: profundidade máxima, limite por gatilho e por
 * capítulo, deduplicação por regra e alvo numa janela, e nenhuma regra se repete na própria linhagem (sem ciclos).
 */

import { exporEstado, escalarRng } from './serializacao.js';
const POR_QUE = new Set(['causa', 'motivacao', 'condicao_necessaria', 'condicao_suficiente', 'consequencia', 'explicativa']);
const SIGNIFICATIVOS = new Set(['resolver_cena', 'ferir', 'morrer', 'interferir', 'desmentir', 'curar', 'escolher', 'consequencia']);
const palavras = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z]+/).filter((w) => w.length >= 5);

export function criarGrafoCausal(nucleo) {
  const arestas = []; const entrada = new Map(); const saida = new Map(); let lidos = 0;
  const correlacoes = []; const coincidencias = []; const suspeitas = [];
  const ultimoMover = new Map(); const ultimoPegar = new Map(); const ultimaFerida = new Map(); const mentiras = new Map(); const ativouObjetivo = new Map();
  const ativouPorNome = new Map(); const ultimaCena = new Map(); const tentativaOk = new Map(); const saberes = []; const porCena = new Map(); const foraDeCena = new Map(); const cenasG = new Map();
  const ligar = (de, para, tipo, base) => { if (!de || !para || de === para) return; const a = { de, para, tipo, base }; arestas.push(a); (entrada.get(para) || entrada.set(para, []).get(para)).push(a); (saida.get(de) || saida.set(de, []).get(de)).push(a); };
  const porId = new Map(); const idsCap = new Map(); // v4.3: índice por capítulo (doCapitulo sem varrer a obra)
  function atualizar() {
    const evs = nucleo.eventos;
    for (; lidos < evs.length; lidos++) {
      const e = evs[lidos]; porId.set(e.id, e); (idsCap.get(e.instante.cap) || idsCap.set(e.instante.cap, []).get(e.instante.cap)).push(e.id); const p = e.papeis || {}; const k = `${e.instante.cap}:${e.instante.cena}`;
      for (const c of e.causas || []) {
        const ec = porId.get(c);
        ligar(c, e.id, e.tipo === 'consequencia' ? 'consequencia' : 'causa', 'declarada');
        // causa declarada entre agentes diferentes que não estiveram juntos nem souberam um do outro
        if (ec && ec.agente && e.agente && ec.agente !== e.agente && ec.instante.cap !== e.instante.cap && !(ec.testemunhas || []).includes(e.agente)) suspeitas.push({ de: c, para: e.id, motivo: 'causa declarada sem caminho de conhecimento' });
      }
      if (p.objetivo && e.tipo === 'objetivo' && ['ativo', 'aberto'].includes(p.estado) && !ativouObjetivo.has(p.objetivo)) ativouObjetivo.set(p.objetivo, e.id);
      if (e.tipo === 'objetivo' && ['ativo', 'aberto'].includes(p.estado)) { const nm = nucleo.entidadePorId?.(p.objetivo)?.nome; if (nm && !ativouPorNome.has(nm)) ativouPorNome.set(nm, e.id); }
      if (!p.objetivo && e.tipo !== 'objetivo' && e.intencao && ativouPorNome.has(e.intencao)) ligar(ativouPorNome.get(e.intencao), e.id, 'motivacao', 'objetivo pelo nome');
      if (p.objetivo && e.tipo !== 'objetivo' && ativouObjetivo.has(p.objetivo)) ligar(ativouObjetivo.get(p.objetivo), e.id, 'motivacao', 'objetivo');
      if (e.tipo === 'objetivo' && ['concluido', 'cumprido'].includes(p.estado)) { const r = [...(entrada.get(e.id) || [])]; const tent = tentativaOk.get(p.objetivo); if (tent && !r.length) ligar(tent, e.id, 'condicao_suficiente', 'tentativa bem-sucedida'); }
      if (e.tipo === 'resolver_cena') { ultimaCena.set(k, e.id); if (['sim', 'simMas'].includes(p.resultado) && p.objetivo) tentativaOk.set(p.objetivo, e.id); }
      if (e.tipo === 'mover' && e.agente) ultimoMover.set(e.agente, e.id);
      if (e.tipo === 'pegar' && e.agente) { if (ultimoMover.has(e.agente)) ligar(ultimoMover.get(e.agente), e.id, 'condicao_necessaria', 'estar no lugar'); ultimoPegar.set(p.objeto, e.id); }
      if (e.tipo === 'largar' && ultimoPegar.has(p.objeto)) ligar(ultimoPegar.get(p.objeto), e.id, 'condicao_necessaria', 'ter o objeto');
      if (e.tipo === 'ferir' && p.paciente) ultimaFerida.set(p.paciente, e.id);
      if (e.tipo === 'curar' && ultimaFerida.has(p.paciente)) ligar(ultimaFerida.get(p.paciente), e.id, 'condicao_necessaria', 'estar ferido');
      if (e.tipo === 'mentir') mentiras.set(p.fato, e.id);
      if (e.tipo === 'desmentir' && mentiras.has(p.fato)) ligar(mentiras.get(p.fato), e.id, 'condicao_necessaria', 'a mentira existir');
      if (e.tipo === 'mudar_relacao' && /consequência/.test(e.intencao || '')) { const rc = ultimaCena.get(k); if (rc) ligar(rc, e.id, 'consequencia', 'desfecho da cena'); }
      if (e.tipo === 'saber' && e.agente) saberes.push({ id: e.id, agente: e.agente, cap: e.instante.cap, w: palavras(p.fato) });
      else if (e.agente && e.intencao && SIGNIFICATIVOS.has(e.tipo)) {
        const w = new Set(palavras(e.intencao)); if (saberes.length > 400) saberes.splice(0, saberes.length - 400);
        const s = [...saberes].reverse().find((x) => x.agente === e.agente && e.instante.cap - x.cap <= 10 && x.w.some((y) => w.has(y)));
        if (s) ligar(s.id, e.id, 'explicativa', 'soube antes de agir');
      }
      // correlação (mesma cena, agentes diferentes) e coincidência (fora de cena × cena do protagonista no mesmo capítulo)
      if (SIGNIFICATIVOS.has(e.tipo) || e.tipo === 'agir_fora_de_cena') {
        const l = porCena.get(k) || []; for (const o of l) if (o.agente !== e.agente && !caminho(o.id, e.id)) correlacoes.push({ a: o.id, b: e.id }); l.push(e); porCena.set(k, l);
        const cap = e.instante.cap;
        if (e.tipo === 'agir_fora_de_cena') (foraDeCena.get(cap) || foraDeCena.set(cap, []).get(cap)).push(e);
        if (e.tipo === 'resolver_cena') { (cenasG.get(cap) || cenasG.set(cap, []).get(cap)).push(e); for (const f of foraDeCena.get(cap) || []) if (f.papeis?.paciente !== e.agente && !caminho(f.id, e.id)) coincidencias.push({ foraDeCena: f.id, cena: e.id, cap }); }
      }
    }
  }
  /** Existe caminho causal de a até b? (busca para trás a partir de b, só arestas de "por quê", até 6 passos) */
  function caminho(a, b, max = 6) {
    let fronteira = [b]; const visto = new Set([b]);
    for (let d = 0; d < max && fronteira.length; d++) { const prox = []; for (const x of fronteira) for (const ar of entrada.get(x) || []) { if (!POR_QUE.has(ar.tipo)) continue; if (ar.de === a) return true; if (!visto.has(ar.de)) { visto.add(ar.de); prox.push(ar.de); } } fronteira = prox; }
    return false;
  }
  /** Por que este evento aconteceu: a árvore de causas (sem correlação nem coincidência). */
  function porQue(id, prof = 3) {
    atualizar(); const e = porId.get(id); if (!e) return null;
    const rec = (x, d) => ({ id: x, tipo: porId.get(x)?.tipo, intencao: porId.get(x)?.intencao || null, cap: porId.get(x)?.instante.cap, causas: d <= 0 ? [] : (entrada.get(x) || []).filter((a) => POR_QUE.has(a.tipo)).slice(0, 4).map((a) => ({ relacao: a.tipo, base: a.base, ...rec(a.de, d - 1) })) });
    return rec(id, prof);
  }
  function exportar() {
    atualizar();
    const sig = [...porId.values()].filter((e) => SIGNIFICATIVOS.has(e.tipo));
    const semCausa = sig.filter((e) => !(entrada.get(e.id) || []).some((a) => POR_QUE.has(a.tipo)));
    const porTipo = arestas.reduce((m, a) => ((m[a.tipo] = (m[a.tipo] || 0) + 1), m), {});
    return { arestas: arestas.length, porTipo, correlacoes: correlacoes.length, coincidencias: coincidencias.length, exemplosCoincidencia: coincidencias.slice(0, 5), significativos: sig.length, significativosSemCausa: semCausa.length, exemplosSemCausa: semCausa.slice(0, 6).map((e) => ({ id: e.id, tipo: e.tipo, cap: e.instante.cap, intencao: e.intencao })), causasSuspeitas: suspeitas.length, exemplosSuspeitas: suspeitas.slice(0, 5) };
  }
  /** Contagens de um capítulo (para os críticos): acontecimentos importantes, quantos sem causa, causas suspeitas. */
  function doCapitulo(cap) {
    atualizar(); const sig = (idsCap.get(cap) || []).map((id) => porId.get(id)).filter((e) => SIGNIFICATIVOS.has(e.tipo));
    const sem = sig.filter((e) => !(entrada.get(e.id) || []).some((a) => POR_QUE.has(a.tipo))).length;
    const sus = suspeitas.filter((x) => porId.get(x.para)?.instante.cap === cap).length;
    return { significativosNoCap: sig.length, semCausaNoCap: sem, suspeitasNoCap: sus };
  }
  /** v4.3 · BUG-031: eventos paginados para fora do núcleo viram um resumo (o que o grafo consulta de causas antigas). */
  function esquecer(evs) { atualizar(); for (const e of evs) porCena.delete(`${e.instante.cap}:${e.instante.cena}`); /* cena encerrada: só a cena do evento corrente é consultada */ for (const e of evs) if (porId.get(e.id) === e) porId.set(e.id, { id: e.id, tipo: e.tipo, agente: e.agente, intencao: e.intencao ?? null, instante: { cap: e.instante.cap, cena: e.instante.cena }, testemunhas: e.testemunhas, resumido: true }); }
  return exporEstado({ esquecer, atualizar, porQue, caminho, exportar, doCapitulo, arestas, coincidencias, correlacoes }, { arestas, entrada, saida, correlacoes, coincidencias, suspeitas, ultimoMover, ultimoPegar, ultimaFerida, mentiras, ativouObjetivo, ativouPorNome, ultimaCena, tentativaOk, saberes, porCena, foraDeCena, cenasG, porId, idsCap }, { lidos: [() => lidos, (x) => { lidos = x; }] });
}

/**
 * Motor de cascata. regras: [{ id, quando(ev, ctx) → alvo|null, atraso, prob, efeito(ctx, alvo, ev) → { texto?, conhecida? } }]
 * ctx: o que a obra expõe às regras (personagens, agentes, enredo…). As consequências aplicadas viram eventos
 * 'consequencia' no núcleo, com a causa e o papel = id da regra, e passam de novo pelas regras (profundidade + 1).
 */
export function criarCascata({ nucleo, regras, ctx, rnd, profundidadeMax = 3, porGatilho = 3, porCapitulo = 8, janelaDedup = 3 }) {
  let lidos = 0; const pendentes = []; const aplicadas = []; const bloqueadas = { profundidade: 0, duplicada: 0, ciclo: 0, limite: 0 }; const narrar = [];
  const linhagem = new Map(); // evento → { prof, regras: Set }
  const dedup = new Map(); // regra|alvo → cap
  function observar(cap) {
    const evs = nucleo.eventos;
    for (; lidos < evs.length; lidos++) {
      const e = evs[lidos]; const lin = linhagem.get(e.id) || { prof: 0, regras: new Set() }; let n = 0;
      for (const r of regras) {
        let alvo; try { alvo = r.quando(e, ctx); } catch { alvo = null; } if (alvo == null || alvo === false) continue;
        if (lin.prof >= profundidadeMax) { bloqueadas.profundidade++; continue; }
        if (lin.regras.has(r.id)) { bloqueadas.ciclo++; continue; }
        const chave = `${r.id}|${alvo}`; if (dedup.has(chave) && cap - dedup.get(chave) < janelaDedup) { bloqueadas.duplicada++; continue; }
        if (++n > porGatilho) { bloqueadas.limite++; continue; }
        if (r.prob != null && rnd() >= r.prob) continue;
        dedup.set(chave, cap); pendentes.push({ regra: r, alvo, gatilho: e.id, prof: lin.prof + 1, regras: new Set([...lin.regras, r.id]), em: cap + (r.atraso || 0), desde: cap });
      }
    }
  }
  /** Aplica o que venceu (até o limite do capítulo); cada aplicação emite um evento e é observada de novo. */
  function aplicar(cap) {
    observar(cap); let n = 0;
    for (let guarda = 0; guarda < 4; guarda++) {
      const vence = pendentes.filter((p) => p.em <= cap); if (!vence.length) break;
      for (const p of vence) {
        pendentes.splice(pendentes.indexOf(p), 1);
        if (n >= porCapitulo) { bloqueadas.limite++; continue; }
        let r = null; try { r = p.regra.efeito(ctx, p.alvo, p, cap) || {}; } catch (err) { r = { erro: String(err.message || err) }; }
        if (r.cancelar) continue;
        n++;
        const evId = nucleo.emitir('consequencia', { agente: r.agente ?? (ctx.ehPersonagem?.(p.alvo) ? p.alvo : null), papel: p.regra.id }, { intencao: r.descricao || p.regra.descricao || p.regra.id, causas: [p.gatilho], fonte: 'cascata' });
        const ev = evId ? { id: evId } : null;
        if (ev) linhagem.set(ev.id, { prof: p.prof, regras: p.regras });
        aplicadas.push({ cap, regra: p.regra.id, descricao: r.descricao || p.regra.descricao, alvo: p.alvo, prof: p.prof, gatilho: p.gatilho, evento: ev?.id || null, adiada: cap - p.desde });
        if (r.texto) narrar.push({ cap, texto: r.texto, regra: p.regra.id, evento: ev?.id || null });
      }
      observar(cap);
    }
  }
  const proximaNarracao = (cap) => { const i = narrar.findIndex((x) => x.cap <= cap); return i < 0 ? null : narrar.splice(i, 1)[0]; };
  function exportar() {
    const porRegra = aplicadas.reduce((m, a) => ((m[a.regra] = (m[a.regra] || 0) + 1), m), {});
    return { aplicadas: aplicadas.length, porRegra, porProfundidade: aplicadas.reduce((m, a) => ((m[a.prof] = (m[a.prof] || 0) + 1), m), {}), bloqueadas, pendentes: pendentes.length, ultimas: aplicadas.slice(-15) };
  }
  return exporEstado({ observar, aplicar, proximaNarracao, exportar, aplicadas, pendentes, bloqueadas }, { pendentes, aplicadas, bloqueadas, narrar, linhagem, dedup }, { lidos: [() => lidos, (x) => { lidos = x; }] });
}
