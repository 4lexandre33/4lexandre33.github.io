// Programa MN · fase R (desempenho e homologação)
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';

describe('MN-R', () => {
  it('MN-R01 Cada execução indica quantos capítulos foram planejados, simulados, escritos, verificados, arquivados e reabertos', () => {
    const r = JSON.parse(execFileSync(process.execPath, ['--no-warnings', 'tools/mn/bench-etapas.mjs', '--capitulos', '4', '--palavras', '500', '--tamanho', '2'], { encoding: 'utf8' }).trim().split('\n').at(-1));
    expect(Object.keys(r.capitulos)).toEqual(['planejados', 'simulados', 'escritos', 'verificados', 'arquivados', 'reabertos']);
    expect(r.capitulos).toEqual({ planejados: 4, simulados: 4, escritos: 4, verificados: 4, arquivados: 4, reabertos: 4 });
    // tempos separados por etapa: planejamento, simulação + realização, revisão, armazenamento e reabertura
    for (const k of ['planejamento', 'simulacaoERealizacao', 'revisao', 'armazenamento', 'reabertura']) expect(typeof r.ms[k], k).toBe('number');
    expect(r.eventos).toBeGreaterThan(50);
  }, 300000);
});
