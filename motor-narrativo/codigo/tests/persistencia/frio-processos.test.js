// v4.10 · P02-B-01 — o frio em arquivo sobrevive ao fim do processo; arquivo truncado ou trocado é recusado
import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, truncateSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SRC = new URL('../../engine/src/', import.meta.url).pathname;
const script = (dir) => `
import { gerarObra } from '${SRC}obra.js'; import { criarFrio, baseArquivo } from '${SRC}frio.js'; import { hashTexto } from '${SRC}memoria.js';
import { writeFileSync, readFileSync } from 'node:fs';
const [modo] = process.argv.slice(2); const op = { capitulos: 14, semente: 'proc', palavras: 900, leve: true, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} };
const frio = criarFrio(await baseArquivo('${dir}/frio.bin'));
if (modo === 'parte1') { const hs = []; for (const c of gerarObra({ ...op, frio, checkpointACada: 8, aoCheckpoint: (ck) => { if (ck.meta.capitulo === 8) writeFileSync('${dir}/ck.json', JSON.stringify(ck)); } })) { hs.push(hashTexto(c.texto)); if (hs.length === 9) break; } /* o checkpoint do cap. 8 é gravado no começo do 9 */ writeFileSync('${dir}/h1.json', JSON.stringify(hs)); }
if (modo === 'continua') { const ck = JSON.parse(readFileSync('${dir}/ck.json', 'utf8')); const hs = []; try { for (const c of gerarObra({ ...op, frio, retomar: ck })) hs.push(hashTexto(c.texto)); writeFileSync('${dir}/h2.json', JSON.stringify(hs)); } catch (e) { writeFileSync('${dir}/erro.txt', e.message); process.exit(3); } }
if (modo === 'inteira') { const hs = []; for (const c of gerarObra(op)) hs.push(hashTexto(c.texto)); writeFileSync('${dir}/h0.json', JSON.stringify(hs)); }
`;
const rodar = (dir, modo) => { const r = spawnSync(process.execPath, [join(dir, 'roda.mjs'), modo], { encoding: 'utf8', timeout: 240000 }); if (r.status !== 0 && r.status !== 3) console.error(r.stderr); return r; };

describe('frio em arquivo entre processos (P02-B-01)', () => {
  it('frio em arquivo sobrevive a reinício do processo', () => {
    const dir = mkdtempSync(join(tmpdir(), 'frio-')); writeFileSync(join(dir, 'roda.mjs'), script(dir));
    expect(rodar(dir, 'parte1').status).toBe(0); expect(statSync(join(dir, 'frio.bin')).size).toBeGreaterThan(0);
    expect(rodar(dir, 'continua').status).toBe(0); // outro processo, mesmo arquivo
    expect(rodar(dir, 'inteira').status).toBe(0);
    const h0 = JSON.parse(readFileSync(join(dir, 'h0.json'))), h2 = JSON.parse(readFileSync(join(dir, 'h2.json')));
    expect(h2).toEqual(h0.slice(8)); // a continuação em outro processo dá o mesmo texto da obra feita de uma vez
    // arquivo truncado: recusado com mensagem clara
    const d2 = mkdtempSync(join(tmpdir(), 'frio-')); writeFileSync(join(d2, 'roda.mjs'), script(d2)); expect(rodar(d2, 'parte1').status).toBe(0);
    truncateSync(join(d2, 'frio.bin'), Math.floor(statSync(join(d2, 'frio.bin')).size / 2));
    expect(rodar(d2, 'continua').status).toBe(3); expect(readFileSync(join(d2, 'erro.txt'), 'utf8')).toMatch(/o checkpoint espera/);
    // arquivo trocado (mesmo tamanho, conteúdo diferente): recusado
    const d3 = mkdtempSync(join(tmpdir(), 'frio-')); writeFileSync(join(d3, 'roda.mjs'), script(d3)); expect(rodar(d3, 'parte1').status).toBe(0);
    const b = readFileSync(join(d3, 'frio.bin')); b[10] ^= 0xff; writeFileSync(join(d3, 'frio.bin'), b);
    expect(rodar(d3, 'continua').status).toBe(3); expect(readFileSync(join(d3, 'erro.txt'), 'utf8')).toMatch(/não é o mesmo/);
  }, 600000);
});

describe('avaliação de bases persistentes (P02-B-02)', () => {
  it('base SQLite WASM avaliada com números', () => {
    const b = readFileSync(new URL('../../docs/benchmarks/armazenamento-sqlite-wasm.md', import.meta.url), 'utf8');
    for (const x of ['IndexedDB', 'SQLite WASM', 'Frio só de acréscimo']) expect(b).toContain(x);
    expect((b.match(/\d+ ms/g) || []).length).toBeGreaterThanOrEqual(6); // escrita e leitura medidas nas três bases
    const d = readFileSync(new URL('../../docs/desenvolvimento/DECISOES_ARQUITETURAIS.md', import.meta.url), 'utf8'); expect(d).toMatch(/SQLite WASM avaliado e não adotado/);
  });
});
