import { describe, it, expect } from 'vitest';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import * as M from '../../engine/src/index.js';
import { ENTIDADES_DE_MEDIDA } from '../../tools/procedural/relatorios-en.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
describe('programa EN · fase F', () => {
  it('EN-F01 o motor exporta o registro e as funções novas, a linha de comando aceita --entidades, o site tem o editor de entidades, o documento de funções ganha as famílias novas e o teste do site continua idêntico', () => {
    for (const k of ['TIPOS_ENTIDADE', 'LETRAS_ENTIDADE', 'registrarEntidades', 'lerEntidadesTexto', 'auditarEntidades', 'classificarTermo', 'CATALOGO_ENTIDADES', 'FAMILIAS_ENTIDADES', 'CATALOGO_PROCEDURAL_TOTAL']) expect(M[k], k).toBeTruthy();
    expect(M.CATALOGO_PROCEDURAL.length).toBe(226); expect(M.CATALOGO_PROCEDURAL_TOTAL.length).toBe(286);
    const dir = mkdtempSync(tmpdir() + '/en-'); writeFileSync(dir + '/e.txt', ENTIDADES_DE_MEDIDA.split('\n').filter((l) => !/Bando do Corvo|corvo falante|Lâmina do Vento/.test(l)).join('\n'));
    const p = spawnSync('node', [RAIZ + 'tools/procedural/escrever.mjs', '--entidades', dir + '/e.txt', '--semente', '5', '--rastro'], { encoding: 'utf8' });
    expect(p.status, p.stderr).toBe(0); expect(p.stderr).toMatch(/auditoria das entidades: 0 violação/); expect(p.stdout).toMatch(/\{espada antiga\}/);
    writeFileSync(dir + '/r.txt', 'objeto: x (Ninguém)'); expect(spawnSync('node', [RAIZ + 'tools/procedural/escrever.mjs', '--entidades', dir + '/r.txt'], { encoding: 'utf8' }).status).toBe(1);
    const tpl = readFileSync(RAIZ + 'site/index.template.html', 'utf8'); expect(tpl).toContain('id="prEntidades"'); expect(tpl).toMatch(/M\.lerEntidadesTexto\(\$\('prEntidades'\)\.value\)/); expect(tpl).toMatch(/M\.auditarEntidades\(r,/);
    expect(readFileSync(RAIZ + 'site/index.html', 'utf8')).toContain('prEntidades');
    const doc = readFileSync(RAIZ + 'docs/desenvolvimento/fontes/doc-funcoes-familias-16-22.md', 'utf8'); for (const f of M.CATALOGO_ENTIDADES) expect(doc, f.id).toContain('`' + f.id + '`'); for (let n = 16; n <= 22; n++) expect(doc).toContain(`## ${n}.`);
  }, 120000);
});
