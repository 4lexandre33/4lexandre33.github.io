#!/usr/bin/env node
/**
 * MN-S02 · exemplo offline: gera três capítulos curtos do piloto só com CPU, sem rede, e mostra o começo de cada um.
 * Rode de uma instalação limpa: `npm ci` e depois `node exemplos/exemplo-offline.mjs`.
 */
const M = await import(new URL('../engine/src/index.js', import.meta.url));
const obra = M.escreverObra({ universo: 'jujutsu', semente: 'exemplo', capitulos: 3, palavras: 600 });
for (const c of obra.capitulos) console.log(`— ${c.titulo} (${M.palavrasDoCorpo(c.texto)} palavras)\n${c.texto.split('\n').filter(Boolean).slice(1, 3).join('\n')}\n`);
console.log(`ok · ${obra.capitulos.length} capítulos · motor ${obra.observabilidade?.hashes ? 'com hashes de controle' : ''}`.trim());
