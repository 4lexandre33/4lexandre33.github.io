/**
 * Motor narrativo — MN-I03: compara um texto original e uma edição em busca de mudanças de fato, não de estilo:
 * entidades nomeadas, números, negações, tempo, lateralidade e partes do corpo, e o tipo de ato de fala (recusa,
 * promessa, ameaça, pedido, pergunta…). As frases são alinhadas pela semelhança de palavras; cada par alinhado é
 * comparado nessas dimensões. Efeitos declarados (do registro) servem de âncora: um efeito de corpo sobre a mão
 * esquerda que o texto editado põe na direita é mudança material. Paráfrase que preserva tudo isso não acusa nada.
 */
const SEP = /(?<=[.!?…])\s+(?=[—A-ZÁÉÍÓÚÂÊÔÃÕÇ"«])/u;
const tok = (s) => (s.toLowerCase().normalize('NFC').match(/[\p{L}\p{N}]+/gu) || []);
const NUM_PAL = { um: 1, uma: 1, dois: 2, duas: 2, 'três': 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, vinte: 20, trinta: 30, cem: 100, cento: 100, mil: 1000, primeiro: 1, primeira: 1, segundo: 2, segunda: 2, terceiro: 3, terceira: 3 };
const NEG = new Set(['não', 'nunca', 'jamais', 'nem', 'nenhum', 'nenhuma', 'ninguém', 'nada', 'sem']);
const TEMPO = ['na manhã seguinte', 'no dia seguinte', 'na noite seguinte', 'naquela noite', 'ontem', 'hoje', 'amanhã', 'anteontem', 'depois de amanhã', 'de manhã', 'à tarde', 'à noite', 'de madrugada', 'ao amanhecer', 'ao anoitecer', 'antes', 'depois', 'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'semana passada', 'semana que vem', 'no ano seguinte'];
const LADO = { esquerda: 'esquerdo', esquerdo: 'esquerdo', direita: 'direito', direito: 'direito' };
const CORPO = ['mão', 'mãos', 'braço', 'perna', 'pé', 'olho', 'ombro', 'joelho', 'costela', 'cabeça', 'rosto', 'dedo'];
/* atos de fala por raiz (a ordem decide: "prometeu não ajudar" é promessa com negação, não recusa) */
const ATOS = [['promessa', /\b(prometeu|prometia|prometo|prometera|jurou|juro|garantiu que|deu (a|sua) palavra)\b/u], ['recusa', /\b(recusou|recusava|recuso|negou-se|se negou|não aceitou|disse que não|rejeitou)\b/u],
  ['ameaca', /\b(ameaçou|ameaça|avisou que (iria|ia) )/u], ['pedido', /\b(pediu|implorou|pedia|rogou)\b/u], ['ordem', /\b(mandou|ordenou)\b/u], ['aceite', /\b(aceitou|concordou|topou)\b/u], ['pergunta', /\?\s*$/u], ['mentira', /\b(mentiu|inventou que)\b/u]];
const atoDe = (f) => ATOS.find(([, rx]) => rx.test(f.toLowerCase()))?.[0] ?? null;
const numeros = (f) => { const out = []; for (const m of f.match(/\d+([.,]\d+)?/g) || []) out.push(Number(m.replace(',', '.'))); for (const t of tok(f)) if (t in NUM_PAL && !['um', 'uma'].includes(t)) out.push(NUM_PAL[t]); return out.sort((a, b) => a - b); };
const negacoes = (f) => tok(f).filter((t) => NEG.has(t)).length;
const RX_TEMPO = TEMPO.map((t) => [t, new RegExp(`(^|[^\\p{L}])${t}(?=[^\\p{L}]|$)`, 'u')]);
const tempos = (f) => { const l = f.toLowerCase(); return RX_TEMPO.filter(([, rx]) => rx.test(l)).map(([t]) => t).sort(); }; /* fronteira de palavra independe da pontuação em volta */
const futuro = (f) => tok(f).some((t) => /^(vai|vão|irá|irão)$/.test(t) || /(rá|rão|remos)$/.test(t) && t.length > 4);
const lados = (f) => { const t = tok(f); const r = []; for (let i = 0; i < t.length; i++) if (CORPO.includes(t[i])) { const lado = LADO[t[i + 1]] || LADO[t[i + 2]]; r.push(`${t[i]}${lado ? ':' + lado : ''}`); } return r.sort(); };
const jaccard = (a, b) => { const A = new Set(tok(a)), B = new Set(tok(b)); let i = 0; for (const x of A) if (B.has(x)) i++; return i / Math.max(1, A.size + B.size - i); };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export function compararFatosTexto(original, editado, { entidades = [], declarados = [] } = {}) {
  const A = String(original).split(SEP).map((s) => s.trim()).filter(Boolean); const B = String(editado).split(SEP).map((s) => s.trim()).filter(Boolean);
  /* alinhamento guloso pela semelhança, preservando a ordem */
  const pares = []; let j0 = 0; const usadasB = new Set();
  for (const a of A) { let melhor = -1, s = 0; for (let j = j0; j < Math.min(B.length, j0 + 6); j++) { if (usadasB.has(j)) continue; const v = jaccard(a, B[j]); if (v > s) { s = v; melhor = j; } }
    if (melhor >= 0 && s >= 0.2) { pares.push({ a, b: B[melhor], semelhanca: +s.toFixed(2) }); usadasB.add(melhor); j0 = melhor + 1; } else pares.push({ a, b: null, semelhanca: 0 }); }
  const mudancas = []; const add = (tipo, antes, depois, p, material = true) => mudancas.push({ tipo, antes, depois, frase: p.a, editada: p.b, material });
  for (const p of pares) { if (!p.b) { add('frase-removida', p.a, null, p); continue; }
    const [aa, ab] = [atoDe(p.a), atoDe(p.b)]; if (aa !== ab && (aa || ab)) add('ato-de-fala', aa, ab, p);
    const [na, nb] = [numeros(p.a), numeros(p.b)]; if (!igual(na, nb)) add('numero', na, nb, p);
    const [ga, gb] = [negacoes(p.a) > 0, negacoes(p.b) > 0]; if (ga !== gb) add('negacao', ga ? 'negativa' : 'afirmativa', gb ? 'negativa' : 'afirmativa', p); /* concordância negativa: "não … ninguém" é uma negação só */
    const [ta, tb] = [tempos(p.a), tempos(p.b)]; if (!igual(ta, tb)) add('tempo', ta, tb, p); if (futuro(p.a) !== futuro(p.b)) add('tempo-verbal', futuro(p.a) ? 'futuro' : 'passado/presente', futuro(p.b) ? 'futuro' : 'passado/presente', p);
    const [la, lb] = [lados(p.a).filter((x) => x.includes(':')), lados(p.b).filter((x) => x.includes(':'))]; if (!igual(la, lb)) /* só parte do corpo com lado ("dar uma mão" não é corpo) */ add('corpo-lateralidade', la, lb, p);
    const [ea, eb] = [entidades.filter((e) => p.a.includes(e)).sort(), entidades.filter((e) => p.b.includes(e)).sort()]; if (!igual(ea, eb)) add('entidade', ea, eb, p); }
  for (let j = 0; j < B.length; j++) if (!usadasB.has(j)) { const ent = entidades.filter((e) => B[j].includes(e)); mudancas.push({ tipo: 'frase-nova', antes: null, depois: B[j], frase: null, editada: B[j], material: !!(ent.length || atoDe(B[j]) || numeros(B[j]).length) }); }
  /* âncora nos efeitos declarados: o lado do corpo e o ato registrados precisam continuar no texto editado */
  const conflitos = [];
  for (const d of declarados) { const todo = B.join(' ');
    if (d.lado) { const lb = lados(todo).filter((x) => x.startsWith(d.parte)); if (!lb.some((x) => x === `${d.parte}:${d.lado}`) && lb.some((x) => x.includes(':'))) conflitos.push({ declarado: d, motivo: `o registro diz ${d.parte} ${d.lado}; a edição diz ${lb.join(', ')}` }); }
    if (d.ato && d.frase) { const p = pares.find((x) => x.a === d.frase); if (p?.b && atoDe(p.b) !== d.ato) conflitos.push({ declarado: d, motivo: `o registro tem ${d.ato}; a edição diz ${atoDe(p.b) ?? 'outra coisa'}` }); } }
  return { pares: pares.length, mudancas, materiais: mudancas.filter((m) => m.material), conflitos, preservaFatos: !mudancas.some((m) => m.material) && !conflitos.length };
}
