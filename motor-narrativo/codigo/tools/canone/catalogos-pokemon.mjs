#!/usr/bin/env node
// CA-F01 / CA-F02: catálogos de Pokémon a partir dos CSV da PokeAPI (formas, golpes, habilidades, tabela de tipos, itens-chave).
// Uso: node tools/canone/catalogos-pokemon.mjs <pasta dos CSV>. Só fatos (identificador, nome em inglês, números); nenhum texto de efeito copiado.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const dir = process.argv[2]; if (!dir) { console.error('uso: catalogos-pokemon.mjs <pasta dos CSV>'); process.exit(1); }
const csv = (n) => { const [cab, ...ls] = readFileSync(`${dir}/${n}.csv`, 'utf8').trim().split(/\r?\n/).map((l) => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; });
  return ls.map((v) => Object.fromEntries(cab.map((c, i) => [c, v[i]]))); };
const EN = '9'; const nomeEN = (rows, chave, id) => rows.find((r) => r[chave] === id && r.local_language_id === EN)?.name || null;
const tipos = csv('types').filter((t) => +t.id <= 18); const tnomes = csv('type_names'); const tipoNome = Object.fromEntries(tipos.map((t) => [t.id, nomeEN(tnomes, 'type_id', t.id) || t.identifier]));
const classes = Object.fromEntries(csv('move_damage_classes').map((c) => [c.id, c.identifier]));
const mnomes = csv('move_names'); const golpes = csv('moves').filter((m) => +m.id < 10000).map((m) => ({ id: m.identifier, nome: nomeEN(mnomes, 'move_id', m.id), geracao: +m.generation_id, tipo: tipoNome[m.type_id] || null, classe: classes[m.damage_class_id] || null, poder: m.power ? +m.power : null, pp: m.pp ? +m.pp : null, precisao: m.accuracy ? +m.accuracy : null, prioridade: +m.priority }));
const anomes = csv('ability_names'); const habilidades = csv('abilities').filter((a) => a.is_main_series === '1').map((a) => ({ id: a.identifier, nome: nomeEN(anomes, 'ability_id', a.id), geracao: +a.generation_id }));
const tabela = {}; for (const e of csv('type_efficacy')) { if (!tipoNome[e.damage_type_id] || !tipoNome[e.target_type_id]) continue; (tabela[tipoNome[e.damage_type_id]] ||= {})[tipoNome[e.target_type_id]] = +e.damage_factor / 100; }
const bolsos = Object.fromEntries(csv('item_pockets').map((p) => [p.id, p.identifier])); const cat = Object.fromEntries(csv('item_categories').map((c) => [c.id, bolsos[c.pocket_id]])); const inomes = csv('item_names');
const itensChave = csv('items').filter((i) => cat[i.category_id] === 'key').map((i) => ({ id: i.identifier, nome: nomeEN(inomes, 'item_id', i.id) }));
const pforms = csv('pokemon_forms'); const pfnomes = csv('pokemon_form_names'); const vgs = Object.fromEntries(csv('version_groups').map((v) => [v.id, v.identifier]));
const pk = new Map(csv('pokemon').map((p) => [p.id, p])); const esp = new Map(csv('pokemon_species').map((s) => [s.id, s.identifier]));
const formas = pforms.map((f) => ({ id: f.identifier, especie: 'pokemon-' + esp.get(pk.get(f.pokemon_id)?.species_id), forma: f.form_identifier || null, padrao: f.is_default === '1', soEmBatalha: f.is_battle_only === '1', mega: f.is_mega === '1', estreia: vgs[f.introduced_in_version_group_id] || null, nome: pfnomes.find((n) => n.pokemon_form_id === f.id && n.local_language_id === EN)?.pokemon_name || null }));
const fonte = { id: 'pokeapi', titulo: 'PokeAPI — banco aberto de dados dos jogos (CSV)', url: 'https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv' };
const out = new URL('../../canone/catalogos/pokemon/', import.meta.url); mkdirSync(out, { recursive: true });
const grava = (n, itens, extra = {}) => writeFileSync(new URL(n + '.json', out), JSON.stringify({ formato: 1, fonte, total: Array.isArray(itens) ? itens.length : Object.keys(itens).length, ...extra, itens }, null, 1) + '\n');
grava('golpes', golpes); grava('habilidades', habilidades); grava('tabela-de-tipos', tabela, { tipos: tipos.map((t) => tipoNome[t.id]) }); grava('itens-chave', itensChave); grava('formas', formas);
console.log(JSON.stringify({ golpes: golpes.length, habilidades: habilidades.length, tipos: Object.keys(tabela).length, itensChave: itensChave.length, formas: formas.length, formasNaoPadrao: formas.filter((f) => !f.padrao).length }));
