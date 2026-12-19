/**
 * Paralelismos e contrastes entre arcos (seção 71 · P07-G-02).
 *
 * Cada arco tem uma forma: a sequência das fases por que passou (reduzida a seis passos: abertura, tentativas, aperto,
 * crise, momento decisivo, fecho) e o desfecho (conseguiu, perdeu ou ainda aberto). Dois arcos com forma parecida rimam:
 *  - eco: o mesmo dono, o mesmo tipo de arco, a mesma forma e o mesmo desfecho (conquistar a confiança de dois mestres);
 *  - espelho: donos diferentes, a mesma forma e o mesmo desfecho (o protagonista e o rival passando pelo mesmo caminho);
 *  - contraste: o mesmo tipo (ou o mesmo tema) e o começo parecido, mas desfechos opostos (um consegue, o outro perde).
 * A detecção é sempre feita e vai para a saída (`obra.paralelos`). Contar o paralelo no texto (uma reflexão do
 * protagonista quando o segundo arco fecha) é decisão de autoria e passa pelo A/B. Textos escritos para o motor.
 */
import { exporEstado } from './serializacao.js';

const PASSO = { estabelecimento: 'A', incidente: 'A', comprometimento: 'A', desenvolvimento: 'D', complicacao: 'D', escalada: 'E', crise: 'C', climax: 'X', consequencia: 'F', resolucao: 'F', novoEquilibrio: 'F' };
const GANHOU = new Set(['resolvido', 'concluido', 'cumprido']); const PERDEU = new Set(['impossivel', 'frustrado', 'abandonado', 'perdido']);

/** Forma do arco: passos (sem repetições seguidas) e desfecho (+, − ou ?). */
export function formaDoArco(a) {
  const ps = []; for (const h of a.historico || []) if (h.campo === 'fase') { const p = PASSO[h.para]; if (p && ps[ps.length - 1] !== p) ps.push(p); }
  return { passos: ps.join(''), desfecho: GANHOU.has(a.estado) ? '+' : PERDEU.has(a.estado) ? '-' : '?' };
}
/** Semelhança entre duas sequências de passos: 1 − distância de edição / maior comprimento. */
export function semelhancaForma(x, y) {
  if (!x.length && !y.length) return 1;
  const d = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array(y.length).fill(0)]); for (let j = 1; j <= y.length; j++) d[0][j] = j;
  for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
  return +(1 - d[x.length][y.length] / Math.max(x.length, y.length)).toFixed(3);
}

/**
 * Detecta paralelos e contrastes entre arcos.
 * @param {object[]} arcos arcos exportados (id, tipo, dono, titulo, estado, historico)
 * @param {{ tema?: RegExp, minimo?: number }} o `tema`: chaves do tema principal (os dois arcos tocam o tema → razão a mais)
 */
export function detectarParalelos(arcos, { tema = null, minimo = 0.6 } = {}) {
  const F = arcos.map((a) => ({ a, f: formaDoArco(a), tema: !!(tema && tema.test(a.titulo || '')) })).filter((x) => x.f.passos.length >= 3);
  const out = [];
  for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) {
    const [p, q] = [F[i], F[j]]; const s = semelhancaForma(p.f.passos, q.f.passos); const mesmoTipo = p.a.tipo === q.a.tipo; const mesmoTema = p.tema && q.tema;
    const razoes = []; if (mesmoTipo) razoes.push('mesmo tipo: ' + p.a.tipo); if (mesmoTema) razoes.push('mesmo tema'); razoes.push(`forma ${p.f.passos}${p.f.desfecho} × ${q.f.passos}${q.f.desfecho} (${s})`);
    let tipo = null;
    const opostos = p.f.desfecho !== '?' && q.f.desfecho !== '?' && p.f.desfecho !== q.f.desfecho;
    if (opostos && (mesmoTipo || mesmoTema) && (s >= 0.5 || p.f.passos.slice(0, 2) === q.f.passos.slice(0, 2))) tipo = 'contraste';
    else if (!opostos && s >= minimo && (mesmoTipo || mesmoTema)) tipo = p.a.dono === q.a.dono ? 'eco' : 'espelho';
    if (!tipo) continue;
    const forca = +(s + (mesmoTipo ? 0.2 : 0) + (mesmoTema ? 0.3 : 0) + (p.f.desfecho === q.f.desfecho && p.f.desfecho !== '?' ? 0.1 : 0)).toFixed(3);
    out.push({ a: p.a.id, b: q.a.id, tipo, semelhanca: s, forca, razoes });
  }
  return out.sort((x, y) => y.forca - x.forca || x.a.localeCompare(y.a) || x.b.localeCompare(y.b));
}

const CAMINHO = { A: 'o começo desconfiado', D: 'as tentativas', E: 'o aperto', C: 'a crise', X: 'o momento em que tudo se decidiu' };
const caminhoDe = (passos, desfecho) => { const ps = [...passos].filter((p) => p !== 'F').map((p) => CAMINHO[p]); const uniq = ps.filter((x, i) => ps.indexOf(x) === i).slice(0, 3); const fim = desfecho === '+' ? 'o acerto' : desfecho === '-' ? 'a perda' : null; if (fim) return uniq.length ? `${uniq.join(', ')} e, por fim, ${fim}` : fim; return uniq.length > 1 ? `${uniq.slice(0, -1).join(', ')} e ${uniq[uniq.length - 1]}` : uniq[0] || ''; };
/** Dois títulos com o mesmo começo ("conquistar a confiança de X", "... de Y") viram "conquistar a confiança de X e a de Y". */
export function juntarTitulos(t1, t2) {
  const m1 = /^(\S+) (a|o|as|os) (.+?) de (.+)$/.exec(t1), m2 = /^(\S+) (a|o|as|os) (.+?) de (.+)$/.exec(t2);
  if (m1 && m2 && m1[1] === m2[1] && m1[2] === m2[2] && m1[3] === m2[3] && m1[4] !== m2[4]) return `${t1} e ${m1[2]} de ${m2[4]}`;
  return `${t1} e ${t2}`;
}
const mai = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * Sistema de paralelos de uma obra: acompanha os arcos que fecham, guarda os pares detectados e, quando pedido, oferece
 * uma reflexão (no máximo uma a cada quatro capítulos; cada arco entra em uma só).
 */
export function criarParalelos({ tema = null, protagonista = 'G', nomeDe = (x) => x, narrar = true } = {}) {
  const vistos = new Set(); const decididos = new Set(); const pares = []; const fila = []; const contados = []; const usados = new Set();
  let total = 0; const porTipoAcum = {}; // total: pares já descartados da janela; contagem acumulada por tipo
  /** No fim do capítulo: pares novos entre os arcos; os que envolvem um arco que acabou de fechar (e o protagonista) vão para a fila. */
  function observar(cap, arcos) {
    const novos = []; const atuais = detectarParalelos(arcos, { tema });
    for (const p of atuais) { const k = p.a + '|' + p.b + '|' + p.tipo; if (vistos.has(k)) continue; vistos.add(k); const r = { ...p, cap }; pares.push(r); novos.push(r); porTipoAcum[p.tipo] = (porTipoAcum[p.tipo] || 0) + 1; }
    const porId = new Map(arcos.map((a) => [a.id, a])); const S = nomeDe(protagonista); const doP = (a) => a.dono === protagonista || a.dono === S;
    // o arco que acabou de ter desfecho procura, entre os pares de agora, o mais forte com outro arco já decidido
    for (const X of arcos) {
      const fx = formaDoArco(X); if (decididos.has(X.id) || fx.desfecho === '?' || fx.passos.length < 3) continue; decididos.add(X.id); // espera a forma do arco ter três passos
      const par = atuais.find((p) => (p.a === X.id || p.b === X.id) && [porId.get(p.a), porId.get(p.b)].every((y) => y && formaDoArco(y).desfecho !== '?') && (doP(porId.get(p.a)) || doP(porId.get(p.b))));
      if (par && !usados.has(par.a) && !usados.has(par.b)) { const Y = porId.get(par.a === X.id ? par.b : par.a); const ult = (a) => Math.max(0, ...(a.historico || []).map((h) => h.cap)); const [A, B] = ult(Y) > ult(X) ? [X, Y] : [Y, X]; const leve = (a) => ({ id: a.id, dono: a.dono, titulo: a.titulo, f: formaDoArco(a) }); if (narrar) { fila.push({ par: { tipo: par.tipo, forca: par.forca }, A: leve(A), B: leve(B) }); if (fila.length > 5) fila.splice(0, fila.length - 5); } } // B: o que acabou por último
    }
    // memória limitada (BUG-031): os 60 pares mais recentes; vistos e decididos só dos arcos que o registro ainda tem
    if (pares.length > 60) { total += pares.length - 60; pares.splice(0, pares.length - 60); }
    for (const k of [...vistos]) { const [a, b] = k.split('|'); if (!porId.has(a) || !porId.has(b)) vistos.delete(k); }
    for (const k of [...decididos]) if (!porId.has(k)) decididos.delete(k);
    return novos;
  }
  /** Reflexão do protagonista sobre o par mais forte da fila (ou nada, se a última foi há menos de quatro capítulos). */
  function reflexao(cap) {
    const ult = contados[contados.length - 1]; if (ult && cap - ult.cap < 4) return null;
    while (fila.length && (usados.has(fila[0].A.id) || usados.has(fila[0].B.id))) fila.shift();
    if (!fila.length) return null; fila.sort((x, y) => y.par.forca - x.par.forca);
    const { par, A: A0, B: B0 } = fila[0];
    const A = A0, B = B0; // B acabou de ter desfecho; A é a lembrança
    const fa = A.f, fb = B.f; const S = nomeDe(protagonista);
    const dono = (x) => (x.dono === protagonista || x.dono === S ? null : x.dono);
    let texto;
    if (par.tipo === 'eco') texto = `${S} se deu conta de que ${juntarTitulos(B.titulo, A.titulo)} tinham sido, no fundo, a mesma história: ${caminhoDe(fb.passos, fb.desfecho)}.`;
    else if (par.tipo === 'espelho') { const o = dono(A) || dono(B); const tO = dono(A) ? A.titulo : B.titulo; const tP = dono(A) ? B.titulo : A.titulo; texto = `Havia alguma coisa de ${o} em ${S}: os dois tinham passado por ${caminhoDe(fb.passos, fb.desfecho)}, ${o} para ${tO}, e ele para ${tP}.`; }
    else { const g = fa.desfecho === '+' ? A : B, p = g === A ? B : A; const qg = dono(g) || S, qp = dono(p) || S;
      texto = qg === qp ? `${mai(qg)} tinha conseguido ${g.titulo} e não tinha conseguido ${p.titulo}, e os dois tinham começado do mesmo jeito.` : `${mai(qg)} tinha conseguido ${g.titulo}; ${qp}, não, embora tivesse tentado ${p.titulo} pelo mesmo caminho.`; }
    return { texto, par, A: A.id, B: B.id };
  }
  function registrar(cap, r) { contados.push({ cap, tipo: r.par.tipo, a: r.A, b: r.B }); usados.add(r.A); usados.add(r.B); fila.shift(); }
  function exportar() {
    const porTipo = { ...porTipoAcum };
    return { total: total + pares.length, porTipo, pares: pares.slice(0, 40), contados: [...contados], pendentes: fila.length };
  }
  return exporEstado({ observar, reflexao, registrar, exportar }, { vistos, decididos, pares, fila, contados, usados, porTipoAcum }, { total: [() => total, (v) => { total = v; }] });
}
