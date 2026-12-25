#!/usr/bin/env node
/**
 * MN-N06 · inspetor na linha de comando: gera a obra (ou retoma o mesmo pedido) e mostra origem, motivação, desfecho,
 * efeitos e pendências de uma cena, personagem, objeto, relação ou arco, na visão do autor ou de um personagem.
 *   node tools/mn/inspecionar.mjs --universo ilhas-de-sal --semente s --capitulos 4 --tipo personagem --alvo Tomé
 *        [--visao personagem --personagem Caio] [--json]
 * Alvo: nome ou id (ent_…); cena "3:1" (capítulo:cena); relação "Nome A|Nome B"; arco: id (arco:o1) ou parte do título.
 * Sem --tipo, lista os alvos disponíveis.
 */
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const o = M.escreverObra({ universo: a('universo', 'jujutsu'), semente: a('semente', 'cli'), capitulos: +a('capitulos', 3), palavras: +a('palavras', 600) });
const N = o.nucleoAPI; const arcos = o.arcosNarrativos?.arcos || [];
const ids = new Set(); for (const e of N.eventos) { if (!e) continue; if (e.agente) ids.add(e.agente); for (const v of Object.values(e.papeis || {})) if (typeof v === 'string' && v.startsWith('ent_')) ids.add(v); }
const ents = [...ids].map((id) => N.entidadePorId(id)).filter(Boolean);
const resolver = (x, classe) => { if (!x) return null; if (x.startsWith('ent_')) return x; const n = x.toLowerCase(); const e = ents.find((e) => (!classe || e.classe === classe) && (e.nome?.toLowerCase() === n || (e.apelidos || []).some((p) => p.toLowerCase() === n))); if (!e) { console.error(`não encontrei "${x}"${classe ? ' entre ' + classe + 's' : ''}`); process.exit(2); } return e.id; };
const tipo = a('tipo');
if (!tipo) { const por = (c) => ents.filter((e) => e.classe === c).map((e) => e.nome); console.log(`personagens: ${por('personagem').join(', ')}\nobjetos: ${por('objeto').slice(0, 40).join(', ')}\narcos: ${arcos.map((x) => `${x.id} (${x.titulo})`).join('; ')}\ncenas: capítulo:cena, de 1:0 a ${o.capitulos.length}:…`); process.exit(0); }
let alvo = a('alvo');
if (tipo === 'personagem') alvo = resolver(alvo, 'personagem'); else if (tipo === 'objeto') alvo = resolver(alvo, 'objeto');
else if (tipo === 'relacao') alvo = String(alvo).split('|').map((x) => resolver(x.trim(), 'personagem')).join('|');
else if (tipo === 'arco' && !arcos.some((x) => x.id === alvo)) { const n = String(alvo).toLowerCase(); alvo = arcos.find((x) => x.titulo?.toLowerCase().includes(n))?.id ?? alvo; }
const visao = a('visao', 'autor'); const personagem = visao === 'personagem' ? resolver(a('personagem'), 'personagem') : null;
try { const r = M.inspecionar(N, { tipo, id: alvo, visao, personagem, arcos, termos: o.adaptarTermos }); console.log(process.argv.includes('--json') ? JSON.stringify(r) : M.inspecaoEmLinhas(r).join('\n')); }
catch (e) { console.error(e.message); process.exit(2); }
