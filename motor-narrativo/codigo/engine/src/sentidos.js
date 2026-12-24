/**
 * Motor narrativo — v5.42 · P09-C-02: desambiguação de sentidos com identificadores.
 * Cada palavra ambígua tem sentidos com id estável (banco#assento, banco#instituicao…), uma classe semântica e pistas
 * de contexto. `desambiguarSentido(palavra, contexto)` pontua cada sentido pelas pistas encontradas no contexto (por
 * radical, sem acento) e devolve o id escolhido, a ordem e o motivo. Sem pista, fica o sentido padrão, e isso é dito.
 * A escolha anterior no mesmo texto (`anteriores`) pesa: "um sentido por discurso".
 */
export const SENTIDOS = Object.freeze({
  banco: [
    { id: 'banco#assento', classe: 'objeto', padrao: true, pistas: ['sentar', 'praça', 'madeira', 'jardim', 'parque', 'encosto', 'descansar'] },
    { id: 'banco#instituicao', classe: 'instituicao', pistas: ['dinheiro', 'conta', 'empréstimo', 'gerente', 'cofre', 'depositar', 'juros', 'agência', 'sacar'] },
    { id: 'banco#areia', classe: 'lugar', pistas: ['areia', 'maré', 'encalhar', 'navio', 'barco', 'raso', 'recife'] },
  ],
  manga: [
    { id: 'manga#fruta', classe: 'alimento', padrao: true, pistas: ['comer', 'madura', 'doce', 'suco', 'árvore', 'mangueira', 'casca', 'feira', 'polpa'] },
    { id: 'manga#roupa', classe: 'vestuario', pistas: ['camisa', 'blusa', 'casaco', 'braço', 'dobrar', 'arregaçar', 'punho', 'costura', 'vestido'] },
  ],
  pena: [
    { id: 'pena#pluma', classe: 'objeto', pistas: ['pássaro', 'ave', 'asa', 'travesseiro', 'leve', 'tinteiro', 'escrever'] },
    { id: 'pena#punicao', classe: 'abstrato', pistas: ['juiz', 'crime', 'condenar', 'prisão', 'cumprir', 'sentença', 'anos'] },
    { id: 'pena#do', classe: 'emocao', padrao: true, pistas: ['sentir', 'coitado', 'triste', 'chorar', 'lástima', 'compaixão'] },
  ],
  vela: [
    { id: 'vela#cera', classe: 'objeto', padrao: true, pistas: ['acender', 'chama', 'cera', 'apagar', 'pavio', 'escuro', 'castiçal'] },
    { id: 'vela#barco', classe: 'objeto', pistas: ['vento', 'mastro', 'barco', 'navegar', 'içar', 'pano', 'velejar'] },
  ],
});
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const raiz = (s) => { const n = norm(s).replace(/[^a-z]/g, ''); return n.length > 5 ? n.slice(0, Math.max(4, n.length - 3)) : n; };
export function desambiguarSentido(palavra, contexto = '', { anteriores = {} } = {}) {
  const lista = SENTIDOS[norm(palavra)]; if (!lista) return null;
  const toks = (Array.isArray(contexto) ? contexto.join(' ') : contexto).split(/[^\p{L}]+/u).filter(Boolean).map(raiz);
  const ordem = lista.map((s, i) => { const achadas = s.pistas.filter((p) => toks.some((t) => t && (t === raiz(p) || (t.length >= 4 && raiz(p).startsWith(t)) || (raiz(p).length >= 4 && t.startsWith(raiz(p)))))); const bonus = anteriores[norm(palavra)] === s.id ? 0.5 : 0; return { id: s.id, classe: s.classe, pontos: achadas.length + bonus, pistas: achadas, i }; })
    .sort((a, b) => b.pontos - a.pontos || (lista[b.i].padrao ? 1 : 0) - (lista[a.i].padrao ? 1 : 0) || a.i - b.i).map(({ i, ...x }) => x);
  const [m] = ordem; const empate = ordem[1] && ordem[1].pontos === m.pontos && m.pontos > 0;
  return { palavra: norm(palavra), id: m.id, classe: m.classe, ordem, ambiguo: m.pontos === 0 || empate, motivo: m.pontos === 0 ? 'nenhuma pista no contexto: ficou o sentido padrão' : m.pistas.length ? `pistas: ${m.pistas.join(', ')}` : 'mesmo sentido usado antes no texto' };
}
