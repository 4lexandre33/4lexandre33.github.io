#!/usr/bin/env node
/**
 * MN-H08 · avaliador fixo do planejador genérico (o mesmo nos dois lados do A/B): para cada mundo livre e semente, mede
 * a razão palavras/alvo, a fração de frases com evento no núcleo, a fração de frases distintas, quantas frases são de
 * adereço (descrever/perceber/situar) por capítulo, quantas são de desenvolvimento (decisão, reação, consequência) e se
 * todo evento de desenvolvimento tem causa registrada.
 *   node tools/mn/avaliar-generico.mjs [--sementes a,b,c] [--capitulos 6] [--palavras 500] [--motor caminho/index.js]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
export async function avaliarGenerico({ M, F, sementes = ['h08a', 'h08b', 'h08c'], capitulos = 6, palavras = 500 } = {}) {
  const mundos = { mares: F.pacoteMaresDeVidro(M), relogios: F.pacoteCidadeDosRelogios(M) }; const linhas = [];
  for (const [mundo, pacote] of Object.entries(mundos)) for (const semente of sementes) {
    const o = M.escreverObra({ pacote, semente, capitulos, palavras }); const fr = o.capitulos.flatMap((c) => c.frases || []);
    const textos = fr.map((f) => f.texto); const N = o.nucleoAPI;
    const dev = fr.filter((f) => f.desenvolvimento); const devEvs = dev.map((f) => f.ev?.[0]).filter(Boolean).map((id) => N.eventoPorId(id));
    linhas.push({ mundo, semente, razaoAlvo: +(o.capitulos.reduce((t, c) => t + c.palavras, 0) / (capitulos * palavras)).toFixed(3), comEvento: +(fr.filter((f) => f.ev?.length).length / fr.length).toFixed(3),
      distintas: +(new Set(textos).size / textos.length).toFixed(3), aderecosPorCap: +(fr.filter((f) => ['descrever', 'perceber', 'situar'].includes(f.tipo) || ['descrever', 'perceber'].includes(f.movimento)).length / capitulos).toFixed(2),
      desenvolvimentoPorCap: +(dev.length / capitulos).toFixed(2), devComCausa: devEvs.length ? +(devEvs.filter((e) => e.causas?.length).length / devEvs.length).toFixed(3) : null });
  }
  const media = (k) => +(linhas.reduce((t, l) => t + (l[k] ?? 0), 0) / linhas.length).toFixed(3);
  return { linhas, media: { razaoAlvo: media('razaoAlvo'), comEvento: media('comEvento'), distintas: media('distintas'), aderecosPorCap: media('aderecosPorCap'), desenvolvimentoPorCap: media('desenvolvimentoPorCap') } };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
  const M = await import(a('motor', RAIZ + 'engine/src/index.js')); const F = await import(RAIZ + 'tools/mn/fixtures.mjs');
  console.log(JSON.stringify(await avaliarGenerico({ M, F, sementes: a('sementes', 'h08a,h08b,h08c').split(','), capitulos: +a('capitulos', 6), palavras: +a('palavras', 500) }), null, 1));
}
