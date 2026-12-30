import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import * as M from '../../engine/src/index.js';
import { RAIZ_UC } from './lib-uc.js';
describe('programa UC · fase E', () => {
  it('UC-E01 o motor exporta prepararUniverso, a linha de comando lê qualquer franquia, o site escreve One Piece pela entrada escolhida e o teste do site continua idêntico', () => {
    for (const k of ['prepararUniverso', 'auditarCoerencia', 'conferirBloco', 'invalidarMarcos', 'valoresDoUniverso', 'atlasDe', 'NUCLEOS_UNIVERSO', 'VALORES_UNIVERSO', 'UNIVERSOS_PROCEDURAIS', 'preencherMovimento']) expect(M[k], k).toBeTruthy();
    const U = M.prepararUniverso(M.UNIVERSOS_PROCEDURAIS['one-piece'], { entrada: 'irmao-de-dadan', protagonista: { nome: 'Kaito' } }); const r = M.escreverProcedural({ semente: '4' }, { universo: U });
    expect(r.erros).toEqual([]); expect(M.auditarCoerencia(U, r).violacoes).toEqual([]);
    for (const [f, e] of [['one-piece', 'irmao-de-dadan'], ['naruto', 'irmao-de-naruto']]) {
      const p = spawnSync('node', [RAIZ_UC + 'tools/procedural/escrever.mjs', '--franquia', f, '--entrada', e, '--auditar', '--semente', '2'], { encoding: 'utf8' });
      expect(p.status, p.stderr).toBe(0); expect(p.stdout.length).toBeGreaterThan(2000); expect(p.stderr).toMatch(/auditoria de coerência: 0 violação/);
    }
    expect(spawnSync('node', [RAIZ_UC + 'tools/procedural/escrever.mjs', '--franquia', 'nao-existe'], { encoding: 'utf8' }).status).toBe(1);
    const tpl = readFileSync(RAIZ_UC + 'site/index.template.html', 'utf8'); for (const id of ['prCanon', 'prEntrada', 'prAlvo', 'prNome', 'prPoder']) expect(tpl).toContain(`id="${id}"`);
    expect(tpl).toMatch(/M\.prepararUniverso\(M\.UNIVERSOS_PROCEDURAIS\[canon\]/); expect(tpl).toMatch(/M\.auditarCoerencia\(universo, r\)/);
    const site = readFileSync(RAIZ_UC + 'site/index.html', 'utf8'); expect(site).toContain('prCanon'); expect(site).toContain('irmao-de-dadan');
    expect(readFileSync(RAIZ_UC + 'tools/procedural/testar-painel.mjs', 'utf8')).toMatch(/UC-E01/);
  }, 120000);
});
