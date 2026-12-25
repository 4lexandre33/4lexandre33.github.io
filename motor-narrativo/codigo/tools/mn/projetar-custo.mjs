#!/usr/bin/env node
/**
 * MN-L08 · projeção de custo por perfil: gera uma amostra com o perfil pedido, mede cada capítulo (ms, bytes do texto e
 * do diário) nesta máquina e projeta 100, 1.000, 10.000, 50.000 e 100.000 capítulos (projetarCusto), com o espaço
 * livre da pasta e a margem. A projeção é desta máquina e deste perfil; acima de 10× a amostra ela é marcada como
 * extrapolação.
 *   node tools/mn/projetar-custo.mjs [--perfil padrao|leve] [--amostra 120] [--palavras 1000] [--universo jujutsu]
 *        [--dir .] [--margem-mb 256] [--json]
 */
import { statfsSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const PERFIS = { padrao: {}, leve: { leve: true, limites: { historicoEmMemoria: 6 } } };
const perfil = a('perfil', 'padrao'); if (!PERFIS[perfil]) { console.error(`perfil desconhecido: ${perfil} (${Object.keys(PERFIS).join(', ')})`); process.exit(2); }
const N = +a('amostra', 120); const palavras = +a('palavras', 1000); const amostras = []; let evBytes = 0;
const enc = new TextEncoder(); let t = performance.now();
for (const c of M.gerarObra({ universo: a('universo', 'jujutsu'), semente: 'projecao', capitulos: N, palavras, efemero: true, ...PERFIS[perfil], aoEventosDoCapitulo: (n, evs) => { evBytes += enc.encode(JSON.stringify(evs)).length; } })) {
  const agora = performance.now(); amostras.push({ cap: c.numero, ms: agora - t, bytes: enc.encode(c.texto).length + evBytes }); evBytes = 0; t = agora; }
let livre = null; try { const s = statfsSync(a('dir', '.')); livre = s.bavail * s.bsize; } catch { /* desconhecido */ }
const r = M.projetarCusto(amostras.slice(1), { perfil: `${perfil} · ${palavras} palavras`, espacoLivreBytes: livre, margemBytes: +a('margem-mb', 256) * 1024 * 1024 }); /* o 1º capítulo inclui a preparação da obra */
if (process.argv.includes('--json')) console.log(JSON.stringify(r));
else console.log([`Perfil ${r.perfil}: ${r.modelo.amostras} capítulos medidos, custo ≈ ${r.modelo.a} ms + ${r.modelo.b} ms × capítulo, ${Math.round(r.modelo.bytesPorCapitulo / 1024)} KB por capítulo`, ...r.resumo,
  livre != null ? `Disco: ${(livre / 1073741824).toFixed(1)} GB livres; com margem de ${a('margem-mb', 256)} MB cabem ~${r.capitulosQueCabem?.toLocaleString('pt-BR')} capítulos` : 'Disco: espaço livre desconhecido'].join('\n'));
