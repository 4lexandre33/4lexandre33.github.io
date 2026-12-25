// Programa MN · MN-M08 (medição com eventos completos, índices, anotações e ramos)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { execFileSync as exec } from 'node:child_process';

describe('MN-M08', () => {
  it('MN-M08 Não reutilizar números de linhas mínimas, mostrar bytes marginais e curva por janela', () => {
    const roda = (...a) => JSON.parse(exec(process.execPath, ['--no-warnings', 'tools/mn/medir-escala.mjs', ...a], { encoding: 'utf8' }).trim().split('\n').at(-1));
    const com = roda('--janelas', '500,1500,3000', '--anotar', '1'); const sem = roda('--janelas', '500,1500,3000', '--anotar', '0');
    expect(com.curva.map((x) => x.eventos)).toEqual([500, 1500, 3000]);
    for (const x of com.curva) { expect(x.bytesMarginais).toBeGreaterThan(0); expect(x.bytesPorEvento).toBeGreaterThan(0); expect(typeof x.msConsulta).toBe('number'); }
    expect(com.curva.map((x) => x.bytes)).toEqual([...com.curva.map((x) => x.bytes)].sort((a, b) => a - b)); // curva cresce
    expect(com.curva.at(-1).bytesPorEvento).toBeGreaterThan(sem.curva.at(-1).bytesPorEvento); // as anotações custam bytes, e isso aparece
    expect(com.ramos.bytesMarginaisDosRamos).toBeGreaterThan(0);
    // nada de números antigos: o script mede de verdade (não há constantes de bytes no código)
    const src = readFileSync(new URL('../../tools/mn/medir-escala.mjs', import.meta.url), 'utf8'); expect(src).not.toMatch(/bytesPorEvento:\s*\d/); expect(src).toMatch(/statSync/);
  }, 300000);
});
