#!/usr/bin/env node
/**
 * UC-B04: gera engine/src/dados/universos-procedurais.js, o pacote compacto do cânone que o site usa para escrever com
 * universo (o site não lê canone/franquias). Só os campos que procedural/universo.js lê. Fonte: canone/franquias/<id>.
 *   node tools/procedural/gerar-universos-site.mjs [ids...]
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FRANQUIAS_DO_SITE = ['one-piece', 'naruto', 'jujutsu-kaisen', 'bleach'];
const ler = (id) => { const d = `${RAIZ}canone/franquias/${id}/`; const F = {}; for (const f of readdirSync(d)) if (f.endsWith('.json')) F[f.slice(0, -5)] = JSON.parse(readFileSync(d + f, 'utf8')); return F; };
const so = (o, ks) => Object.fromEntries(ks.filter((k) => o[k] != null && !(Array.isArray(o[k]) && !o[k].length)).map((k) => [k, o[k]]));
export function compactar(F) {
  const naHistoria = new Set((F.eventos?.eventos || []).flatMap((e) => [...(e.participantes || []), ...(e.muda || []).map((m) => m.personagem)]));
  for (const e of F.entradas?.entradas || []) if (e.corpo) naHistoria.add(e.corpo);
  return {
    franquia: so(F.franquia, ['id', 'nome', 'continuidades']),
    cosmologia: { eras: (F.cosmologia?.eras || []).map((e) => so(e, ['id', 'nome', 'ancora', 'ordem'])) },
    arcos: { arcos: (F.arcos?.arcos || []).map((a) => so(a, ['id', 'nome', 'ordem'])) },
    eventos: { eventos: (F.eventos?.eventos || []).map((e) => so(e, ['id', 'titulo', 'ordem', 'era', 'arco', 'lugar', 'participantes', 'causas', 'muda', 'cont'])) },
    personagens: { personagens: (F.personagens?.personagens || []).filter((p) => naHistoria.has(p.id)).map((p) => ({ ...so(p, ['id', 'nome', 'papel', 'genero', 'origem', 'estreia', 'especie']), ...(p.afiliacoes?.length ? { afiliacoes: p.afiliacoes.map((a) => so(a, ['org', 'desde', 'ate'])) } : {}), ...(p.poderes?.length ? { poderes: p.poderes.slice(0, 1).map((x) => so(x, ['nome', 'desde'])) } : {}) })) },
    lugares: { lugares: (F.lugares?.lugares || []).map((l) => so(l, ['id', 'nome', 'dentro', 'tipo', 'liga'])) },
    organizacoes: { organizacoes: (F.organizacoes?.organizacoes || []).map((o) => so(o, ['id', 'nome', 'lideres', 'sede'])) },
    especies: { especies: (F.especies?.especies || []).slice(0, 40).map((e) => so(e, ['id', 'nome'])) },
    glossario: { termos: (F.glossario?.termos || []).map((t) => so(t, ['id', 'termo', 'def'])) }, /* EN-C02: entidades do cânone */
    sistemas: { sistemas: (F.sistemas?.sistemas || []).map((s) => so(s, ['id', 'nome', 'regras', 'limites'])) },
    regras: { regras: (F.regras?.regras || []).map((r) => so(r, ['id', 'resposta'])) },
    entradas: { entradas: (F.entradas?.entradas || []).map((e) => so(e, ['id', 'nome', 'modos', 'quando', 'corpo'])) },
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : FRANQUIAS_DO_SITE;
  const nome = (id) => 'U_' + id.replace(/[^a-z0-9]/gi, '_').toUpperCase();
  for (const id of ids) { const js = `/* Gerado por tools/procedural/gerar-universos-site.mjs a partir de canone/franquias/${id} (UC-B04). Não editar à mão. */\nexport const ${nome(id)} = ${JSON.stringify(compactar(ler(id)))};\n`; writeFileSync(`${RAIZ}engine/src/dados/universo-${id}.js`, js); console.log(`${id}: ${js.length} bytes`); }
  const idx = `/* Gerado por tools/procedural/gerar-universos-site.mjs (UC-B04): as franquias que o site oferece para escrever com universo. */\n${ids.map((id) => `import { ${nome(id)} } from './universo-${id}.js';`).join('\n')}\nexport const UNIVERSOS_PROCEDURAIS = Object.freeze({ ${ids.map((id) => `'${id}': ${nome(id)}`).join(', ')} });\n`;
  writeFileSync(RAIZ + 'engine/src/dados/universos-procedurais.js', idx);
}
