// CA-C02 / CA-F01: ingere as espécies de Pokémon do banco aberto da PokeAPI (CSV do repositório PokeAPI/pokeapi no GitHub).
// Uso: node tools/canone/ingerir-pokeapi.mjs <pasta com os CSV baixados> [commit]
// Fatos (número, nome, geração, tipos, evolução, lendário/mítico) entram como dados com a fonte "pokeapi"; nada de texto copiado.
import { readFileSync } from 'node:fs';
import { carregarFranquia, gravarFranquia, ingerir, validar } from './lib-canone.mjs';
const dir = process.argv[2]; if (!dir) { console.error('uso: ingerir-pokeapi.mjs <pasta dos CSV> [commit]'); process.exit(1); }
const csv = (n) => { const [cab, ...ls] = readFileSync(`${dir}/${n}.csv`, 'utf8').trim().split(/\r?\n/).map((l) => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; }); return ls.map((r) => Object.fromEntries(cab.map((k, i) => [k, r[i]]))); };
const especies = csv('pokemon_species'); const nomes = csv('pokemon_species_names'); const pokemon = csv('pokemon'); const ptipos = csv('pokemon_types'); const tipos = csv('types'); const tnomes = csv('type_names'); const gens = csv('generations'); const regs = csv('region_names');
const EN = '9', JA = '11', ROMA = '2';
const nome = (id, lang) => nomes.find((n) => n.pokemon_species_id === id && n.local_language_id === lang);
const tipoNome = Object.fromEntries(tipos.map((t) => [t.id, tnomes.find((n) => n.type_id === t.id && n.local_language_id === EN)?.name || t.identifier]));
const padrao = new Map(pokemon.filter((p) => p.is_default === '1').map((p) => [p.species_id, p.id]));
const tiposDe = (pid) => ptipos.filter((t) => t.pokemon_id === pid).sort((a, b) => a.slot - b.slot).map((t) => tipoNome[t.type_id]);
const regiao = Object.fromEntries(gens.map((g) => [g.id, regs.find((r) => r.region_id === g.main_region_id && r.local_language_id === EN)?.name]));
const porId = new Map(especies.map((e) => [e.id, e]));
const lote = { fontes: [{ id: 'pokeapi', titulo: 'PokeAPI — banco aberto de dados dos jogos (CSV)', url: 'https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv', ref: process.argv[3] ? `commit ${process.argv[3]}` : 'ramo master, baixado em ' + new Date().toISOString().slice(0, 10), tipo: 'banco de dados' }],
  especies: especies.map((e) => ({ id: 'pokemon-' + e.identifier, nome: nome(e.id, EN)?.name || e.identifier, nomeJapones: nome(e.id, JA)?.name || null, nomeRomanizado: nome(e.id, ROMA)?.name || null, numero: +e.id,
    geracao: +e.generation_id, regiaoDeEstreia: regiao[e.generation_id] || null, tipos: tiposDe(padrao.get(e.id)), categoria: nome(e.id, EN)?.genus || null,
    evoluiDe: e.evolves_from_species_id ? 'pokemon-' + porId.get(e.evolves_from_species_id).identifier : null, cadeiaEvolutiva: +e.evolution_chain_id,
    lendario: e.is_legendary === '1', mitico: e.is_mythical === '1', bebe: e.is_baby === '1', cont: 'jogos', fontes: ['pokeapi'] })) };
const F = carregarFranquia('pokemon'); const r = ingerir(F, lote); if (!F.franquia.referencias) F.franquia.referencias = {}; F.franquia.referencias.catalogos = { ...(F.franquia.referencias.catalogos || {}), especies: especies.length };
gravarFranquia(F); const v = validar(F);
console.log(JSON.stringify({ ...r, especies: F.especies.especies.length, validador: v.ok ? 'ok' : v.erros.slice(0, 5) }));
