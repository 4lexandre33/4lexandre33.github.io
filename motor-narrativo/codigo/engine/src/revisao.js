/**
 * Fase 7 · autorrevisão em várias passagens (seção 51), reescrita controlada e seleção de candidatos (seção 47).
 *
 * Revisão do capítulo depois de gerado e antes de ser entregue, em 15 passos: os 6 primeiros validam (estrutura,
 * regras do mundo, agentes, causas, continuidade, discurso) e só registram; os seguintes reescrevem de forma
 * controlada — gramática (a correção que o crítico propõe), correferência (pronome no começo de cena vira nome),
 * redundância (frase idêntica ou do mesmo sentido, só se não carrega acontecimento, com orçamento de palavras),
 * transição (conectivo sem relação sai), diálogo (pergunta sem resposta ganha um desvio narrado) — e depois
 * reavaliam. Cada reescrita é uma edição tipada; a rodada só vale se a nota não cair e nenhuma restrição obrigatória
 * piorar (senão volta tudo). No máximo 3 rodadas; para quando não há o que corrigir ou o ganho é desprezível.
 * Frases com acontecimento (desfecho, evento do núcleo, consequência, interferência, pista) nunca são apagadas:
 * mudar acontecimento exigiria voltar ao núcleo, e a revisão é só de superfície. v4.58 · BUG-020: isso vale também para
 * a frase ligada a eventos (`f.ev`) quando é a última que os conta, e toda troca de texto é conferida contra o evento.
 */
import { criticarCapitulo, resumirCriticas } from './criticas.js';
import { pontuarCapitulo, compararLexicografico, aceitaRevisao } from './pontuacao.js';
import { contradiz } from './correspondencia.js';

const COM_EVENTO = new Set(['nucleo', 'consequencia', 'interferencia', 'pista', 'obstaculo', 'aposta', 'pendencia', 'orientacao', 'exposicao', 'memoria', 'incidente', 'quebra', 'titulo']);
const DESVIOS = ['A pergunta ficou no ar.', 'Ninguém respondeu.', 'A pergunta ficou sem resposta.', 'O silêncio respondeu pela outra parte.', 'Não houve resposta, só um gesto vago.'];
export const PASSOS = ['estrutura semântica', 'regras do mundo', 'agentes', 'causalidade', 'continuidade', 'discurso', 'realização', 'gramática', 'correferência', 'redundâncias', 'transições', 'naturalidade', 'diálogos', 'reavaliação', 'versão final'];

/**
 * Revisa um capítulo. cap: { numero, frases, texto, plano }; est: estado para os críticos; montar(frases) → texto.
 * P: personagens (para nomes). Devolve { frases, texto, edicoes, rodadas, antes, depois, validacoes, convergiu }.
 */
export function revisarCapitulo(cap, { est = {}, montar, P = {}, maxRodadas = 3, orcamentoRemocao = 0.015, eventoDe = null, evitar = null, lexicografica = false } = {}) {
  let frases = cap.frases.map((f) => ({ ...f }));
  // v4.58 · BUG-020: a revisão corre depois que os eventos das frases já foram confirmados no núcleo; por isso ela
  // reconcilia: não apaga a última frase que conta um acontecimento (só a da cena, que muitas carregam, pode sair) e
  // desfaz a troca de texto que passe a contradizer o evento da frase. Cada decisão fica em `reconciliados`.
  const reconciliados = [];
  const evsDa = (f) => (f.ev || []).filter((id) => f.evOrigem !== 'cena');
  const contaEm = (fs, id, fora) => fs.some((g, j) => j !== fora && (g.ev || []).includes(id));
  const contradizEv = (texto, f) => { if (!eventoDe) return null; for (const id of f.ev || []) { const e = eventoDe(id); if (e && contradiz(texto, e)) return id; } return null; };
  const palavras = (fs) => fs.reduce((a, f) => a + (f.texto.match(/\S+/g) || []).length, 0);
  const pal0 = palavras(frases); let removidas = 0;
  const avaliar = (fs) => { const c = { ...cap, frases: fs, texto: montar(fs) }; const ocs = criticarCapitulo(c, est); return { p: pontuarCapitulo(c, { est, ocorrencias: ocs }), ocs }; };
  let atual = avaliar(frases); const antes = atual.p; const edicoes = []; const validacoes = {};
  // passos 1–6: só validação (registrada)
  const porPasso = { 'estrutura semântica': ['narrativo', 'relevancia'], 'regras do mundo': ['canonico', 'espacial'], agentes: ['psicologico', 'emocional'], causalidade: ['causal', 'planejamento'], continuidade: ['continuidade', 'temporal', 'epistemologico'], discurso: ['discursivo', 'transicoes', 'perspectiva'] };
  for (const [passo, crs] of Object.entries(porPasso)) validacoes[passo] = atual.ocs.filter((o) => crs.includes(o.critico)).map((o) => o.codigo);
  let rodadas = 0, convergiu = false;
  while (rodadas < maxRodadas) {
    rodadas++;
    const ed = []; const novo = frases.map((f) => ({ ...f }));
    const remover = new Set(); const inserir = []; // [indice depois do qual inserir, frase]
    const trocar = (f, k, depois, passo, op, codigo) => { const contra = contradizEv(depois, f); if (contra) { reconciliados.push({ op, frase: k, eventos: [contra], acao: 'desfeita', motivo: 'o texto novo contradiz o evento da frase', passo }); return; } if ((f.ev || []).length && f.evOrigem !== 'cena') reconciliados.push({ op, frase: k, eventos: [...f.ev], acao: 'conferida', passo }); ed.push({ passo, op, frase: k, antes: f.texto, depois, codigo }); f.texto = depois; };
    for (const o of atual.ocs) {
      const k = o.frase; const f = k != null ? novo[k] : null;
      // 8 gramática / morfologia / sintaxe: aplica a correção proposta
      if (f && o.correcao && ['GRAM-GENERO', 'GRAM-NUMERO', 'MORF-IRREGULAR'].includes(o.codigo) && f.texto.includes(o.evidencia.split(' ').length > 1 ? o.evidencia : o.evidencia)) {
        const depois = o.codigo === 'MORF-IRREGULAR' ? f.texto.replace(new RegExp(`\\b${o.evidencia}\\b`), o.correcao) : f.texto.replace(o.evidencia, o.correcao);
        if (depois !== f.texto) trocar(f, k, depois, 'gramática', 'corrigir', o.codigo);
      }
      if (f && o.codigo === 'SINT-DOBRADA') { const depois = f.texto.replace(new RegExp(`\\b(${o.correcao})\\s+\\1\\b`, 'i'), '$1'); if (depois !== f.texto) trocar(f, k, depois, 'gramática', 'corrigir', o.codigo); }
      // 9 correferência: pronome no começo de cena vira o nome de quem age
      if (f && o.codigo === 'TRANS-PRONOME' && f.quem && P[f.quem]) { const depois = f.texto.replace(/^(Ele|Ela)\b/, P[f.quem].nome); if (depois !== f.texto) trocar(f, k, depois, 'correferência', 'substituir', o.codigo); }
      // 10 redundância: frase idêntica ou de mesmo sentido, sem acontecimento, dentro do orçamento de palavras
      if (f && ['REP-IDENTICA', 'REP-SENTIDO'].includes(o.codigo) && !COM_EVENTO.has(f.tipo) && !f.evento && f.tipo !== 'fala' && !remover.has(k)) {
        const sos = evsDa(f).filter((id) => !contaEm(novo, id, k)); if (sos.length) { reconciliados.push({ op: 'remover', frase: k, eventos: sos, acao: 'mantida', motivo: 'única frase que conta o acontecimento' }); continue; }
        const w = (f.texto.match(/\S+/g) || []).length; if ((removidas + w) / pal0 <= orcamentoRemocao) { if ((f.ev || []).length) reconciliados.push({ op: 'remover', frase: k, eventos: [...f.ev], acao: 'removida', motivo: 'o acontecimento continua contado em outra frase' }); remover.add(k); removidas += w; ed.push({ passo: 'redundâncias', op: 'remover', frase: k, antes: f.texto, depois: null, codigo: o.codigo }); }
      }
      // 11 transições: conectivo sem relação sai
      if (f && o.codigo === 'DISC-CONECTIVO' && o.correcao && o.correcao !== f.texto) { trocar(f, k, o.correcao, 'transições', 'substituir', o.codigo); }
    }
    // 13 diálogos: pergunta sem resposta, recusa ou desvio logo depois → desvio narrado
    for (let k = 0; k < novo.length; k++) { const f = novo[k]; if (f.tipo !== 'fala' || !/\?(\s*—|$)/.test(f.texto) || /\b(né|não é|hein|certo)\?/.test(f.texto)) continue; const prox = novo.slice(k + 1, k + 3).filter((g) => !remover.has(novo.indexOf(g))); const ok = prox.some((g) => g.tipo === 'fala' && g.quem !== f.quem) || /pergunta|respond|desvi|gesto vago|silêncio/.test((prox[0]?.texto || '').split(/[.!?]/)[0]); if (!ok) { const k0 = (k + cap.numero) % DESVIOS.length; const t = DESVIOS.map((_, j) => DESVIOS[(k0 + j) % DESVIOS.length]).find((x) => !evitar || !evitar(x)) ?? DESVIOS[k0]; /* v4.62: o desvio evita o que a memória de saturação já viu */ inserir.push([k, { texto: t, tipo: 'acao', quem: null, funcao: 'representar', fonte: 'revisão: desvio de pergunta', pov: f.pov || 'G', revisao: true }]); ed.push({ passo: 'diálogos', op: 'inserir', frase: k + 1, antes: null, depois: t, codigo: 'DIAL-SEM-RESPOSTA' }); } }
    if (!ed.length) { convergiu = true; rodadas--; break; }
    let fs = novo.filter((_, k) => !remover.has(k));
    for (const [k, nf] of inserir.sort((a, b) => b[0] - a[0])) { const pos = fs.indexOf(novo[k]); if (pos >= 0) fs.splice(pos + 1, 0, nf); }
    // 14 reavaliação: a rodada só vale se a nota não cair e as restrições obrigatórias não piorarem
    const tent = avaliar(fs);
    if (lexicografica ? !aceitaRevisao({ duras: atual.p.duras, total: atual.p.total - 1e-9 }, tent.p) : (tent.p.total + 1e-9 < atual.p.total || tent.p.duras > atual.p.duras)) { /* P11-C-01: lexicográfica = tirar contradição dura vale mais que nota */ edicoes.push(...ed.map((e) => ({ ...e, revertida: true }))); convergiu = true; break; }
    const ganho = tent.p.total - atual.p.total; frases = fs; atual = tent; edicoes.push(...ed.map((e) => ({ ...e, rodada: rodadas })));
    if (ganho < 0.05) { convergiu = true; break; }
  }
  // 15 versão final — conferência: todo acontecimento que alguma frase contava continua contado por alguma frase
  const contados = (fs) => new Set(fs.flatMap((f) => f.ev || []));
  const antesEv = contados(cap.frases), depoisEv = contados(frases); const perdidos = [...antesEv].filter((id) => !depoisEv.has(id));
  const texto = montar(frases);
  return { reconciliados, eventosPerdidos: perdidos, frases, texto, edicoes, rodadas, antes: { total: antes.total, duras: antes.duras }, depois: { total: atual.p.total, duras: atual.p.duras }, pontuacao: atual.p, criticas: resumirCriticas(atual.ocs, palavras(frases)), validacoes, convergiu, palavrasRemovidas: removidas };
}

/**
 * Seleção de candidatos (seção 47): avalia primeiro o sentido (assinatura nova), depois a forma. A quantidade é
 * adaptativa (complexidade 0–1 → 2 a 8 candidatos aqui; o orçamento da geração é o limite). gerar() → texto|null;
 * avaliar(texto) → número. Devolve { melhor, gerados, notas }.
 */
export function selecionar(gerar, avaliar, { complexidade = 0.3, min = 2, max = 8 } = {}) {
  const n = Math.max(min, Math.min(max, Math.round(min + complexidade * (max - min))));
  const cands = []; for (let i = 0; i < n; i++) { const t = gerar(); if (t && !cands.includes(t)) cands.push(t); }
  if (!cands.length) return { melhor: null, gerados: 0, notas: [] };
  const notas = cands.map((t) => avaliar(t)); let b = 0;
  /* v5.28 · P11-C-01: avaliar pode devolver { duras, total }: aí a ordem é lexicográfica (restrições antes de preferências) */
  if (notas.some((x) => x && typeof x === 'object')) { for (let i = 1; i < cands.length; i++) if (compararLexicografico(notas[i], notas[b]) < 0) b = i; }
  else for (let i = 1; i < cands.length; i++) if (notas[i] > notas[b]) b = i;
  return { melhor: cands[b], nota: notas[b], gerados: cands.length, notas };
}
