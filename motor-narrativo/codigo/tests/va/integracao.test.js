import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const AMBS = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
import { spawnSync } from 'node:child_process';
import { FICHA_PADRAO } from '../../tools/procedural/relatorios-bp.mjs';
describe('programa VA · fase E', () => {
  it('VA-E01 escreverProcedural({}) escreve a história inteira, o que foi gerado volta em r.gerado, auto:false reproduz o comportamento anterior e entidades: [] desliga só as entidades', () => {
    const r = M.escreverProcedural({}); expect(r.erro).toBeUndefined(); expect(r.blocos.length).toBeGreaterThan(20); expect(r.gerado.campos).toEqual(expect.arrayContaining(['personagens', 'lugares', 'objeto', 'entidades']));
    expect(r.gerado.ficha.personagens.length).toBe(4); expect(r.entidades.length).toBeGreaterThan(3);
    expect(M.escreverProcedural({}, { auto: false }).erro).toMatch(/pelo menos um personagem/);
    const semEnt = M.escreverProcedural({ entidades: [] }); expect(semEnt.erro).toBeUndefined(); expect(semEnt.entidades).toBeNull(); expect(semEnt.gerado.ficha.personagens.length).toBe(4);
    const f = { ...FICHA_PADRAO, semente: '2' }; expect(M.escreverProcedural(f).texto).toBe(M.escreverProcedural(f, { auto: false }).texto); expect(M.escreverProcedural(f).gerado).toBeUndefined();
  }, 120000);
  it('VA-E02 o site escreve com a ficha vazia e mostra a ficha gerada, a linha de comando aceita --auto e --ambientacao, e o teste do site continua idêntico', () => {
    const p = spawnSync('node', [RAIZ + 'tools/procedural/escrever.mjs', '--auto', '--ambientacao', 'sobrenatural', '--semente', '3'], { encoding: 'utf8' });
    expect(p.status, p.stderr).toBe(0); expect(p.stderr).toMatch(/preenchido pela aplicação \(.*personagens.*\) · ambientação sobrenatural/); expect(p.stdout.length).toBeGreaterThan(1000);
    const tpl = readFileSync(RAIZ + 'site/index.template.html', 'utf8'); expect(tpl).toContain('id="prAuto"'); expect(tpl).toContain('id="prAmbientacao"'); expect(tpl).toMatch(/if \(r\.gerado\)/);
    const site = readFileSync(RAIZ + 'site/index.html', 'utf8'); expect(site).toContain('prAuto'); expect(site).toContain('prAmbientacao');
    expect(M.escreverProcedural({ semente: '1' }, { ambientacao: 'moderno' }).erro).toBeUndefined();
  }, 120000);
});
