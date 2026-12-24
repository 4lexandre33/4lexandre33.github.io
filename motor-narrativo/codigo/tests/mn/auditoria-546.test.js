// Programa MN · falhas da auditoria v5.46 reproduzidas na v5.47 (2026-12-24). Ficam como it.fails até a correção;
// quando a tarefa MN correspondente corrigir o defeito, o teste passa a falhar como it.fails e vira it normal.
import { describe, it, expect } from 'vitest';
import { avaliarCanone } from '../../engine/src/index.js';

describe('auditoria v5.46 reproduzida na v5.47', () => {
  // MN-B01 corrigido na reconciliação: tests/mn/fase-b.test.js › MN-B01
  // MN-C06 corrigido na v5.53: tests/mn/fase-c.test.js › MN-C06 (o teste abaixo deixou de ser it.fails)
  it('MN-C06 cena do tipo certo não confirma acontecimento canônico errado', () => {
    const canone = [{ cap: 1, cena: 'luta', descricao: 'Ana salva Rui durante uma luta' }];
    const r = avaliarCanone(canone, [{ numero: 1, plano: ['luta'], texto: 'Houve uma luta diferente. Rui morreu.' }]);
    expect(r.eventos[0].estado).not.toBe('aconteceu');
  });
});
