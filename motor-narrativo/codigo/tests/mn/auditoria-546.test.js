// Programa MN · falhas da auditoria v5.46 reproduzidas na v5.47 (2026-12-24). Ficam como it.fails até a correção;
// quando a tarefa MN correspondente corrigir o defeito, o teste passa a falhar como it.fails e vira it normal.
import { describe, it, expect } from 'vitest';
import { escreverObra, avaliarCanone } from '../../engine/src/index.js';

describe('auditoria v5.46 reproduzida na v5.47', () => {
  it.fails('MN-B01 sem destino de armazenamento, capítulo fora da janela não perde o texto', () => {
    const r = escreverObra({ semente: 'mn-b01', capitulos: 3, palavras: 1000, limites: { capitulosEmMemoria: 1 } });
    const caps = r.capitulos || r;
    for (const c of caps) if (c.arquivado) expect(c.texto.length, `capítulo ${c.numero} arquivado sem destino`).toBeGreaterThan(0);
  }, 300000);
  it.fails('MN-C06 cena do tipo certo não confirma acontecimento canônico errado', () => {
    const canone = [{ cap: 1, cena: 'luta', descricao: 'Ana salva Rui durante uma luta' }];
    const r = avaliarCanone(canone, [{ numero: 1, plano: ['luta'], texto: 'Houve uma luta diferente. Rui morreu.' }]);
    expect(r.eventos[0].estado).not.toBe('aconteceu');
  });
});
