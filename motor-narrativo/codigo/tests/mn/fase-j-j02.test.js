// Programa MN · MN-J02 (vertical de 12 capítulos em dois mundos livres e nos pilotos)
import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import { opcoesJ02 } from '../../tools/mn/vertical.mjs';
const CLI = new URL('../../tools/mn/vertical.mjs', import.meta.url).pathname; const pad = (n) => String(n).padStart(9, '0');
const rodar = (dir, mundo, extra = []) => spawnSync('node', [CLI, '--dir', dir, '--mundo', mundo, ...extra], { encoding: 'utf8' });
const PROIBIDOS = { mares: ['Gojo', 'Satoru', 'Infinito', 'Jujutsu', 'Valadares', 'Tomé', 'Calmaria', 'Teodora'], relogios: ['Gojo', 'Satoru', 'Infinito', 'Jujutsu', 'Valadares', 'Tomé', 'Calmaria', 'Lara', 'brilho'], jujutsu: ['Tomé', 'Valadares', 'Calmaria'], ilhas: ['Gojo', 'Satoru', 'Jujutsu', 'Infinito'] };

describe('MN-J02', () => {
  it('MN-J02 Reiniciar no meio, consultar fato remoto e confrontar texto com projeção', async () => {
    const t0 = performance.now(); const relatorio = {};
    for (const mundo of ['mares', 'relogios', 'jujutsu', 'ilhas']) {
      /* reiniciar no meio: o processo morre no meio do 2º lote (capítulos 5–8) e outro processo retoma */
      const dA = mkdtempSync(join(tmpdir(), `mn-j02-${mundo}-`)); const queda = rodar(dA, mundo, ['--queda', '2:registros']); expect(queda.status, mundo).not.toBe(0);
      const ret = rodar(dA, mundo); expect(ret.status, ret.stderr).toBe(0); expect(JSON.parse(ret.stdout.trim().split('\n').at(-1))).toMatchObject({ mundo, ate: 12 });
      const dB = mkdtempSync(join(tmpdir(), `mn-j02-${mundo}-c-`)); expect(rodar(dB, mundo).status).toBe(0); /* contínuo, sem queda */
      const A = await M.armazenamentoSqlite(join(dA, 'obra.sqlite')); const B = await M.armazenamentoSqlite(join(dB, 'obra.sqlite'));
      const o = M.escreverObra(opcoesJ02(mundo)); /* a mesma obra em memória, para a projeção do núcleo */
      for (let n = 1; n <= 12; n++) { const ta = (await A.get('capitulos', `o@principal:${pad(n)}`)).texto; expect(ta, `${mundo} cap ${n}`).toBe((await B.get('capitulos', `o@principal:${pad(n)}`)).texto); expect(ta, `${mundo} cap ${n} × memória`).toBe(o.capitulos[n - 1].texto); }
      /* fato remoto: do fim da obra, quem soube de algo (ou teve um objeto) no começo — direto do diário reaberto */
      const D = A.diario; const inicio = await D.porCapitulos('o', 'principal', 1, 2); const ev = inicio.find((e) => (e.efeitos || []).some((f) => (f.tipo === 'dono' && f.sujeito) || (f.tipo === 'sabe' && f.objeto)));
      expect(ev, mundo).toBeTruthy(); const f0 = ev.efeitos.find((f) => (f.tipo === 'dono' && f.sujeito) || (f.tipo === 'sabe' && f.objeto)); const hist = await D.porTermo('o', 'principal', f0.tipo === 'dono' ? 'posse:' + f0.sujeito : 'fato:' + f0.objeto);
      expect(hist.map((e) => e.id)).toContain(ev.id); expect(Math.max(...(await D.eventos('o', 'principal')).map((e) => e.instante?.cap ?? 0))).toBe(12);
      /* confronto do texto com a projeção: sem nomeado antes de existir, condutor de cena ausente, morto agindo ou vazamento */
      const c = M.confrontarTextoComProjecao(o, { proibidos: PROIBIDOS[mundo] }); expect(c.problemas, mundo).toEqual([]); expect(c.capitulos.every((x) => x.citados.length > 0)).toBe(true);
      relatorio[mundo] = { palavras: o.palavras, personagens: c.personagens, eventosNoDiario: (await D.eventos('o', 'principal')).length };
      await A.fechar(); await B.fechar();
    }
    expect(Object.keys(relatorio)).toHaveLength(4); expect(performance.now() - t0).toBeLessThan(180000);
    /* negativos: o confronto acha texto que contradiz a projeção */
    const o = M.escreverObra(opcoesJ02('mares')); const N = o.nucleoAPI; const cap1 = o.capitulos[0]; const protag = M.confrontarTextoComProjecao(o).capitulos[0].conduziram[0];
    const mexida = { capitulos: [{ ...cap1, texto: cap1.texto.split(protag).join('Alguém') + ' Gojo olhou o mar.' }, ...o.capitulos.slice(1)] }; Object.defineProperty(mexida, 'nucleoAPI', { value: N });
    const r = M.confrontarTextoComProjecao(mexida, { proibidos: PROIBIDOS.mares }); const tipos = r.problemas.filter((p) => p.capitulo === 1).map((p) => p.tipo);
    expect(tipos).toEqual(expect.arrayContaining(['conduz-cena-sem-aparecer', 'vazamento']));
    const tardio = M.confrontarTextoComProjecao(o).capitulos.find((x, i) => i > 0 && x.citados.some((nome) => !M.confrontarTextoComProjecao(o).capitulos.slice(0, i).some((y) => y.citados.includes(nome))));
    if (tardio) { const novo = tardio.citados.find((nome) => !M.confrontarTextoComProjecao(o).capitulos.slice(0, tardio.numero - 1).some((y) => y.citados.includes(nome)));
      const ids = [...N.eventos].flatMap((e) => [e.agente, ...Object.values(e.papeis || {})]).filter((v) => typeof v === 'string' && v.startsWith('ent_')); const id = ids.find((x) => N.entidadePorId(x)?.nome === novo);
      const primeiro = [...N.eventos].find((e) => e.agente === id || Object.values(e.papeis || {}).includes(id)).instante.cap;
      if (primeiro > 1) { const m2 = { capitulos: [{ ...cap1, texto: cap1.texto + ` ${novo} passou.` }, ...o.capitulos.slice(1)] }; Object.defineProperty(m2, 'nucleoAPI', { value: N }); expect(M.confrontarTextoComProjecao(m2).problemas.map((p) => p.tipo)).toContain('citado-antes-de-existir'); } }
    expect(() => M.confrontarTextoComProjecao({ capitulos: [] })).toThrow(/núcleo/);
  }, 300000);
});
