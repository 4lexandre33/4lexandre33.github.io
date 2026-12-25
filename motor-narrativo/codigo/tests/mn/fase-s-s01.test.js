// Programa MN · MN-S01 (técnicas opcionais: benefício × custo em CPU)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { compararTecnicas, decidirTecnica, tabelaMarkdown } from '../../tools/mn/comparar-tecnicas.mjs';

describe('MN-S01', () => {
  it('MN-S01 Tabela de aplicabilidade, A/B com mesmos limites e decisão fundamentada para cada família', async () => {
    const r = await compararTecnicas({ M });
    expect(r.familias.map((f) => f.modulo)).toEqual(['recuperacao-hibrida.js', 'emocoes-multitemporais.js', 'diversidade-niveis.js', 'htn-niveis.js × htn-operadores.js', 'ipocl.js', 'canone.js', 'confirmacao.js']);
    expect(r.orcamento).toBeGreaterThan(0); expect(r.orcamento).toBeCloseTo(r.msCapitulo * 0.05, 0);
    for (const f of r.familias) {
      expect(f.aplicavel, f.familia).toBeTruthy(); expect(f.metrica).toBeTruthy(); expect(Object.keys(f.limites).length).toBeGreaterThan(0); /* um só conjunto de limites para A e B */
      for (const x of [f.A, f.B]) { expect(typeof x.beneficio).toBe('number'); expect(x.ms).toBeGreaterThanOrEqual(0); expect(x.tecnica).toBeTruthy(); }
      expect(decidirTecnica(f, r.orcamento).decisao).toBe(f.decisao); expect(f.motivo).toContain(String(f.B.beneficio)); expect(['incorporar', 'auditar', 'manter-opcional', 'descartar']).toContain(f.decisao);
    }
    /* os benefícios medidos com verdade conhecida */
    const por = Object.fromEntries(r.familias.map((f) => [f.modulo, f]));
    expect(por['recuperacao-hibrida.js'].B.beneficio).toBeGreaterThan(por['recuperacao-hibrida.js'].A.beneficio); expect(por['canone.js'].B.beneficio).toBe(3); expect(por['confirmacao.js'].B.beneficio).toBe(10);
    expect(por['htn-niveis.js × htn-operadores.js']).toMatchObject({ A: { beneficio: 0 }, B: { beneficio: 1 } }); expect(por['diversidade-niveis.js']).toMatchObject({ A: { beneficio: 0 }, B: { beneficio: 1 } });
    const md = tabelaMarkdown(r); expect(md.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Família') && !l.startsWith('|---'))).toHaveLength(7); expect(md).toContain('## Decisões fundamentadas');
    /* a regra: pior ou igual descarta; melhor e caro fica opcional; verificação barata vira auditoria */
    const base = { metrica: 'm', A: { beneficio: 1, ms: 1, tecnica: 'a' }, papel: 'geracao' };
    expect(decidirTecnica({ ...base, B: { beneficio: 1, ms: 0.1, tecnica: 'b' } }, 5).decisao).toBe('descartar');
    expect(decidirTecnica({ ...base, B: { beneficio: 2, ms: 50, tecnica: 'b' } }, 5).decisao).toBe('manter-opcional');
    expect(decidirTecnica({ ...base, papel: 'verificacao', B: { beneficio: 2, ms: 1, tecnica: 'b' } }, 5).decisao).toBe('auditar');
  }, 120000);
});
