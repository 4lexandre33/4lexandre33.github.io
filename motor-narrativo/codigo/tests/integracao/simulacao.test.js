// v4.9 · P03-D — simulação do mundo pela linguagem de ações
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

describe('simulação universal do mundo (P03-D)', () => {
  it('mundo executa os verbos pela linguagem de ações', () => {
    // nenhuma tabela própria de verbo → efeito sobrou no mundo nem na obra: os dois leem o operador declarado
    const mundo = readFileSync(new URL('../../engine/src/mundo.js', import.meta.url), 'utf8'), obra = readFileSync(new URL('../../engine/src/obra.js', import.meta.url), 'utf8');
    expect(mundo).not.toMatch(/\/\^\(pegar\|segurar/); expect(obra).not.toMatch(/VERBO_EVENTO/);
    expect(obra).toMatch(/executarAcao\(NUC_ACOES/);
    // numa obra real, todo evento vindo de um verbo da prosa é o evento do operador que declara aquele verbo
    const r = M.escreverObra({ capitulos: 3, semente: 'sim1', universo: 'ilhas-de-sal', palavras: 1200 }); const N = r.nucleoAPI;
    const deVerbo = N.eventos.filter((e) => e.fonte && M.verboDoMundo(e.fonte));
    expect(deVerbo.length).toBeGreaterThan(0);
    for (const e of deVerbo) expect(e.tipo).toBe(M.verboDoMundo(e.fonte).mundo.evento);
    // e o estado da instância no núcleo bate com o que o operador declara (acender → aceso)
    for (const e of deVerbo.filter((x) => M.verboDoMundo(x.fonte).mundo.estado)) { const [k, v] = Object.entries(M.verboDoMundo(e.fonte).mundo.estado)[0]; expect(e.efeitos.some((f) => f.objeto === k && f.valor === v)).toBe(true); }
  }, 120000);
});
