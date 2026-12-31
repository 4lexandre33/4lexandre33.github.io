#!/usr/bin/env node
/**
 * BP-F01: escreve uma história procedural pela linha de comando.
 *   node tools/procedural/escrever.mjs [ficha.json] [--semente 3] [--tom misterio] [--temperatura 0] [--fanfic] [--memoria mem.json] [--rastro]
 * UC-E01, com universo de qualquer franquia da base (canone/franquias/<id>):
 * EN-F01, com entidades (arquivo ou texto, uma por linha: "tipo: nome @ lugar (dono) [situação]"):
 *   node tools/procedural/escrever.mjs --entidades entidades.txt
 * VA-E02, deixando a aplicação preencher a ficha (elenco, lugares, objeto, entidades):
 *   node tools/procedural/escrever.mjs --auto [--ambientacao fantasia|moderno|sobrenatural|ficcaoCientifica] [--semente 4]
 *   node tools/procedural/escrever.mjs --franquia one-piece --entrada irmao-de-dadan [--alvo saga-alabasta] [--nome Kaito] [--genero m] [--poder 'a Mera Mera no Mi'] [--origem 'o Brasil de 2026'] [--auditar]
 * Com --memoria, lê a memória entre histórias do arquivo (se existir) e grava a nova no mesmo arquivo.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { escreverProcedural, prepararUniverso, auditarCoerencia, lerEntidadesTexto, auditarEntidades, FUNCOES_INFORMATIVAS } from '../../engine/src/index.js';
const a = process.argv.slice(2); const val = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
const FICHA = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1' };
const arq = a.find((x) => x.endsWith('.json') && x !== val('--memoria'));
const ficha = arq ? JSON.parse(readFileSync(arq, 'utf8')) : a.includes('--auto') ? {} : { ...FICHA };
if (val('--ambientacao')) ficha.ambientacao = val('--ambientacao');
if (val('--semente')) ficha.semente = val('--semente'); if (val('--tom')) ficha.tom = val('--tom');
const memArq = val('--memoria'); const memoria = memArq && existsSync(memArq) ? JSON.parse(readFileSync(memArq, 'utf8')) : null;
let universo = null;
if (val('--franquia')) {
  const d = new URL(`../../canone/franquias/${val('--franquia')}/`, import.meta.url).pathname; if (!existsSync(d)) { console.error('franquia desconhecida: ' + val('--franquia')); process.exit(1); }
  const F = {}; for (const f of readdirSync(d)) if (f.endsWith('.json')) F[f.slice(0, -5)] = JSON.parse(readFileSync(d + f, 'utf8'));
  try { universo = prepararUniverso(F, { entrada: val('--entrada'), alvo: val('--alvo'), poder: val('--poder'), origem: val('--origem'), protagonista: { nome: val('--nome') || 'Kaito', genero: val('--genero') || 'm' }, cenas: Number(ficha.cenas) || 5 }); } catch (e) { console.error(e.message); process.exit(1); }
}
let entidades; if (val('--entidades')) { const t = existsSync(val('--entidades')) ? readFileSync(val('--entidades'), 'utf8') : val('--entidades').replace(/\\n/g, '\n'); const le = lerEntidadesTexto(t); if (le.erros.length) { console.error(le.erros.join('\n')); process.exit(1); } entidades = le.entidades; }
const r = escreverProcedural(ficha, { entidades, temperatura: val('--temperatura') != null ? Number(val('--temperatura')) : 1, fanfic: a.includes('--fanfic'), memoria, universo });
if (r.erro) { console.error(r.erro); process.exit(1); }
if (universo?.avisos?.length) console.error('aviso: ' + universo.avisos.join('; '));
if (r.gerado) console.error(`preenchido pela aplicação (${r.gerado.campos.join(', ')}) · ambientação ${r.gerado.ambientacao} · elenco: ${r.gerado.ficha.personagens.map((p) => p.nome + ' (' + p.papel + ')').join(', ')} · lugares: ${r.gerado.ficha.lugares.join(' → ')} · objeto: ${r.gerado.ficha.objeto}`);
if (r.entidades) { const ae = auditarEntidades(r, { informativas: FUNCOES_INFORMATIVAS }); console.error(`entidades: ${r.entidades.length}, auditoria das entidades: ${ae.violacoes.length} violação(ões)${ae.violacoes.length ? '\n' + ae.violacoes.join('\n') : ''}`); }
if (memArq) writeFileSync(memArq, JSON.stringify(r.memoria));
if (a.includes('--rastro')) for (const b of r.blocos) console.log(`#${b.ordem}${b.universo ? ' [' + b.universo.lugar + ']' : ''}${b.entidades && Object.keys(b.entidades).length ? ' {' + Object.values(b.entidades).map((e) => e.nome).join(', ') + '}' : ''} ${b.escala} · ${b.nomeFamilia} · ${b.funcao} · ${b.palavras}p · ${b.motivo} · ${b.movimentos.join(' + ')}`);
else console.log(r.texto);
if (universo) { console.error(`\nuniverso: ${r.universo.mundo} · ${r.universo.era} · rota ${r.universo.itinerario.join(' → ')} · antagonista ${r.universo.antagonista || 'nenhum'}`); if (a.includes('--auditar')) { const au = auditarCoerencia(universo, r); console.error(`auditoria de coerência: ${au.violacoes.length} violação(ões)${au.violacoes.length ? '\n' + au.violacoes.join('\n') : ''}`); } }
console.error(`\n${r.blocos.length} blocos, ${r.palavras} palavras, modo ${r.modo}${r.erros.length ? ', erros: ' + r.erros.join(' | ') : ''}`);
