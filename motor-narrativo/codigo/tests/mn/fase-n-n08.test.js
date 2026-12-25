// Programa MN · MN-N08 (cadeia de nove elos com reinício de processo)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { execFileSync } from 'node:child_process';

describe('MN-N08', () => {
  it('MN-N08 De cada consequência chega-se à humilhação do capítulo 5 depois de reiniciar o processo; no ramo sem traição a cadeia para no elo certo', () => {
    const arq = join(mkdtempSync(join(tmpdir(), 'mn-n08-')), 'o.sqlite'); const roda = (modo) => JSON.parse(execFileSync(process.execPath, ['--no-warnings', 'tools/mn/cadeia-filho.mjs', modo, arq], { encoding: 'utf8' }).trim().split('\n').at(-1));
    const g = roda('gravar'); expect(g.eventos).toBeGreaterThan(600); // um processo grava e termina
    const c = roda('consultar'); // outro processo reabre o banco frio
    for (const id of ['rancor', 'traicao', 'naufragio', 'divida', 'fuga', 'exilio', 'retorno', 'vinganca']) expect(c.principal[id], id).toEqual(['humilhacao']);
    expect(c.caminhoVinganca).toEqual(['vinganca ←efeito', 'retorno ←efeito', 'exilio ←efeito', 'fuga ←efeito', 'divida ←efeito', 'naufragio ←efeito', 'traicao ←efeito', 'rancor ←efeito', 'humilhacao']); // nove elos, 4800 → 5
    // ramo sem traição: a dívida vem do naufrágio por tempestade; a cadeia para na tempestade e não chega à humilhação (que existe no ramo, herdada)
    expect(c.semTraicao).toEqual({ raizes: ['tempestade'], elos: ['naufragio2', 'tempestade'] }); expect(c.humilhacaoNoRamo).toBe(true);
  }, 120000);
});
