/**
 * Motor narrativo — v5.42 · P09-F: perfis de estilo por gênero, com parâmetros, e estilo como preferência, não cota.
 *
 * Cada perfil tem parâmetros medíveis:
 * - tamanho de frase: média e desvio em palavras;
 * - proporção de diálogo, de descrição e de ação;
 * - parágrafo: frases por parágrafo.
 * `planejarEstilo(perfil, n, semente)` sorteia um plano de n frases por esses parâmetros. `medirEstilo(frases)` mede um
 * texto (ou plano) pelas mesmas grandezas, para comparar perfis e conferir o que saiu.
 *
 * `preencherPorPreferencia(perfil, vagas)` trata as proporções como preferência. Em cada vaga, entre os candidatos que
 * têm função (`funcao: true`), escolhe o que o perfil mais quer e que está mais abaixo da sua proporção. Candidato sem
 * função nunca entra só para cumprir proporção: a categoria fica abaixo da meta, e isso é registrado como "preferência
 * não atendida". Nada é guardado no módulo.
 */
export const PERFIS_ESTILO = Object.freeze({
  aventura: { frase: { media: 11, desvio: 4 }, dialogo: 0.35, descricao: 0.15, acao: 0.5, fraseParagrafo: 3 },
  contemplativo: { frase: { media: 22, desvio: 8 }, dialogo: 0.1, descricao: 0.5, acao: 0.4, fraseParagrafo: 6 },
  misterio: { frase: { media: 15, desvio: 6 }, dialogo: 0.3, descricao: 0.3, acao: 0.4, fraseParagrafo: 4 },
  romance: { frase: { media: 17, desvio: 6 }, dialogo: 0.4, descricao: 0.25, acao: 0.35, fraseParagrafo: 4 },
});
const rndDe = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; let a = h || 1; return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; }; };
const normal = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
export function planejarEstilo(perfil, n = 60, semente = 'estilo') {
  const P = typeof perfil === 'string' ? PERFIS_ESTILO[perfil] : perfil; const r = rndDe(semente + '|' + JSON.stringify(P)); const out = [];
  for (let i = 0; i < n; i++) { const x = r(); const tipo = x < P.dialogo ? 'dialogo' : x < P.dialogo + P.descricao ? 'descricao' : 'acao'; const palavras = Math.max(3, Math.round(P.frase.media + normal(r) * P.frase.desvio)); out.push({ tipo, palavras, paragrafo: Math.floor(i / P.fraseParagrafo) }); }
  return out;
}
export function medirEstilo(frases = []) {
  const F = frases.map((f) => (typeof f === 'string' ? { texto: f, tipo: /^—/.test(f) ? 'dialogo' : 'acao', palavras: f.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length } : f));
  const n = F.length || 1; const m = F.reduce((s, f) => s + f.palavras, 0) / n; const dp = Math.sqrt(F.reduce((s, f) => s + (f.palavras - m) ** 2, 0) / n);
  const prop = (t) => +(F.filter((f) => f.tipo === t).length / n).toFixed(3);
  return { frases: F.length, mediaPalavras: +m.toFixed(2), desvio: +dp.toFixed(2), dialogo: prop('dialogo'), descricao: prop('descricao'), acao: prop('acao') };
}
export function preencherPorPreferencia(perfil, vagas = []) {
  const P = typeof perfil === 'string' ? PERFIS_ESTILO[perfil] : perfil; const usados = { dialogo: 0, descricao: 0, acao: 0 }; const escolhas = []; const naoAtendidas = [];
  vagas.forEach((cands, i) => {
    const total = i + 1; const deficit = (t) => P[t] - usados[t] / total;
    const comFuncao = cands.filter((c) => c.funcao); const semFuncao = cands.filter((c) => !c.funcao);
    if (!comFuncao.length) { escolhas.push(null); naoAtendidas.push({ vaga: i, motivo: 'nenhum candidato com função: a vaga fica vazia' }); return; }
    const melhor = [...comFuncao].sort((a, b) => deficit(b.tipo) - deficit(a.tipo))[0];
    const queria = ['dialogo', 'descricao', 'acao'].sort((a, b) => deficit(b) - deficit(a))[0];
    if (queria !== melhor.tipo && semFuncao.some((c) => c.tipo === queria)) naoAtendidas.push({ vaga: i, categoria: queria, motivo: `o perfil queria ${queria}, mas o candidato de ${queria} não tem função; não foi usado` });
    usados[melhor.tipo]++; escolhas.push(melhor);
  });
  return { escolhas, naoAtendidas, proporcoes: Object.fromEntries(Object.entries(usados).map(([k, v]) => [k, +(v / Math.max(1, escolhas.filter(Boolean).length)).toFixed(3)])) };
}
