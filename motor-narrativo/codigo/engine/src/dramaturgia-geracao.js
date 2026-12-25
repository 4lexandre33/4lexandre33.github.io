/**
 * Motor narrativo — v5.72 · MN-G09: a dramaturgia da v5.39–5.47 ligada à geração do piloto.
 * Opção `dramaturgia` (true, ou um objeto que desliga peças para ablação: { escalada, viradas, climax, sequela }).
 * Sem a opção, nada muda: o plano de cenas sai como antes.
 *
 * A fase de cada capítulo vem da posição na obra (como `faseDaTentativa`, P18-K-02, mas proporcional ao total):
 * apresentação (até 10%), complicação (até 30%), ponto médio (o capítulo do meio), agravamento (até 75%),
 * crise (até 90%, e sempre o penúltimo) e clímax (o resto, e sempre o último).
 *
 * Peças (cada uma pode ser desligada):
 * - escalada: do agravamento em diante, todo capítulo tem ao menos uma cena tensa (o obstáculo não some);
 *   na apresentação, no máximo uma ameaça;
 * - viradas: a complicação começa com uma ameaça (incidente), o capítulo do meio tem investigação (revelação) e, na
 *   crise, o protagonista é posto diante de um dilema entre objetivos opostos (janela de empate ampliada);
 * - climax: o confronto direto (luta) fica guardado para a crise e o clímax — antes disso vira ameaça, e a cura que
 *   seguia a luta vira interioridade; o clímax tem luta;
 * - sequela: toda luta ou ameaça é seguida de reação (interior, cura, decisão ou conversa), e o capítulo seguinte a uma
 *   luta tem decisão (a decisão vira o objetivo seguinte, P18-K-04).
 * `ajustarCenasDramaticas` devolve as cenas e a lista de mudanças com o motivo; a obra registra fase e mudanças no plano.
 */
export const PECAS_DRAMATURGIA = Object.freeze(['escalada', 'viradas', 'climax', 'sequela']);
export const FASES_CAPITULO = Object.freeze(['apresentacao', 'complicacao', 'ponto-medio', 'agravamento', 'crise', 'climax']);
const TENSAS = new Set(['luta', 'ameaca', 'segredo', 'investigacao', 'politica']);
const REACAO = new Set(['interior', 'cura', 'decisao', 'conversa']);
const TROCAVEIS = ['pausa', 'viagem', 'treino', 'percepcao', 'conversa', 'interior'];

export function normalizarDramaturgia(op) {
  if (op == null || op === false) return null;
  if (op === true) return Object.fromEntries(PECAS_DRAMATURGIA.map((p) => [p, true]));
  if (typeof op !== 'object' || Array.isArray(op)) { const e = new Error('dramaturgia: use true ou { escalada, viradas, climax, sequela }'); e.codigo = 'DRAMATURGIA_INVALIDA'; throw e; }
  for (const k of Object.keys(op)) if (!PECAS_DRAMATURGIA.includes(k)) { const e = new Error(`dramaturgia: peça desconhecida "${k}"`); e.codigo = 'DRAMATURGIA_INVALIDA'; throw e; }
  return Object.fromEntries(PECAS_DRAMATURGIA.map((p) => [p, op[p] !== false]));
}

export function faseDoCapitulo(cap, n) {
  if (!(n >= 1) || cap >= n) return 'climax';
  if (n >= 3 && cap === n - 1) return 'crise';
  if (n >= 5 && cap === Math.round(n / 2)) return 'ponto-medio';
  const p = (cap - 0.5) / n;
  return p < 0.1 ? 'apresentacao' : p < 0.3 ? 'complicacao' : p < 0.75 ? 'agravamento' : p < 0.9 ? 'crise' : 'climax';
}
const ordemFase = (f) => FASES_CAPITULO.indexOf(f);

/* troca a primeira cena trocável entre as três primeiras (o corte por orçamento mantém as primeiras), senão a primeira trocável */
function trocarCedo(cenas, nova, evitar = new Set()) {
  const ok = (t) => TROCAVEIS.includes(t) && !evitar.has(t);
  let i = cenas.slice(0, 3).findIndex(ok); if (i < 0) i = cenas.findIndex(ok); if (i < 0) i = Math.min(2, cenas.length - 1);
  const de = cenas[i]; cenas[i] = nova; return { i, de };
}

export function ajustarCenasDramaticas(cenas0, { cap, n, pecas, anterior = [] } = {}) {
  const P = normalizarDramaturgia(pecas === undefined ? true : pecas); const cenas = [...cenas0]; const mudancas = []; const fase = faseDoCapitulo(cap, n);
  if (!P) return { cenas, fase, mudancas };
  const marca = (peca, i, de, para, motivo) => mudancas.push({ peca, i, de, para, motivo });
  if (P.climax) {
    if (ordemFase(fase) < ordemFase('crise')) {
      for (let i = 0; i < cenas.length; i++) if (cenas[i] === 'luta') { cenas[i] = 'ameaca'; marca('climax', i, 'luta', 'ameaca', 'confronto guardado para a crise e o clímax');
        if (cenas[i + 1] === 'cura') { cenas[i + 1] = 'interior'; marca('climax', i + 1, 'cura', 'interior', 'sem luta, não há o que curar'); } }
    } else if (fase === 'climax' && !cenas.slice(0, 3).includes('luta')) { const { i, de } = trocarCedo(cenas, 'luta'); marca('climax', i, de, 'luta', 'o clímax é o confronto'); }
  }
  if (P.escalada) {
    if (ordemFase(fase) >= ordemFase('agravamento') && !cenas.slice(0, 3).some((t) => TENSAS.has(t))) { const { i, de } = trocarCedo(cenas, 'ameaca'); marca('escalada', i, de, 'ameaca', 'do agravamento em diante o obstáculo não some'); }
    if (fase === 'apresentacao') { let vistas = 0; for (let i = 0; i < cenas.length; i++) if (cenas[i] === 'ameaca' && ++vistas > 1) { cenas[i] = 'percepcao'; marca('escalada', i, 'ameaca', 'percepcao', 'na apresentação, uma ameaça basta'); } }
  }
  if (P.viradas) {
    if (fase === 'complicacao' && faseDoCapitulo(cap - 1, n) === 'apresentacao' && !cenas.slice(0, 3).some((t) => t === 'ameaca' || t === 'luta')) { const { i, de } = trocarCedo(cenas, 'ameaca'); marca('viradas', i, de, 'ameaca', 'incidente: a complicação começa com uma ameaça'); }
    if (fase === 'ponto-medio' && !cenas.slice(0, 3).includes('investigacao')) { const { i, de } = trocarCedo(cenas, 'investigacao', new Set(['interior'])); marca('viradas', i, de, 'investigacao', 'ponto médio: uma revelação'); }
  }
  if (P.sequela) {
    for (let i = 0; i < cenas.length - 1; i++) if ((cenas[i] === 'luta' || cenas[i] === 'ameaca') && !REACAO.has(cenas[i + 1]) && !TENSAS.has(cenas[i + 1])) { const de = cenas[i + 1]; cenas[i + 1] = 'interior'; marca('sequela', i + 1, de, 'interior', 'depois da cena, a reação'); }
    if (anterior.includes('luta') && !cenas.includes('decisao')) { const { i, de } = trocarCedo(cenas, 'decisao', new Set(['interior'])); marca('sequela', i, de, 'decisao', 'depois da luta, uma decisão que vira o objetivo seguinte'); }
  }
  return { cenas, fase, mudancas };
}

/* janela de empate do dilema do protagonista, relativa à utilidade da primeira opção: 25% na crise (peça viradas);
   fora dela, null — vale a janela de sempre (0,12 absoluto) */
export const janelaDeDilema = (fase, pecas) => (pecas?.viradas && fase === 'crise' ? 0.25 : null);
