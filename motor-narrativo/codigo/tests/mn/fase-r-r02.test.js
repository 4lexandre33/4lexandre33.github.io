// Programa MN · MN-R02 (100 mil passos completos de estado, com informações remotas)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { cemMilEstado } from '../../tools/mn/cem-mil-estado.mjs';

describe('MN-R02', () => {
  it('MN-R02 Incluir agenda, agentes, emoções, leitor e causas, distinguir de 100 mil textos', async () => {
    /* ao vivo, com poucos passos: cada parte do estado anda e o remoto continua consultável */
    const r = await cemMilEstado({ M, passos: 3000, marcos: [100, 3000] }); const f = r.tabela.at(-1);
    expect(r.natureza).toMatch(/sem texto/); expect(r.natureza).toMatch(/não é "100 mil capítulos com texto"/); expect(r.falhas).toEqual([]);
    expect(f.eventos).toBeGreaterThan(1000); expect(f.emocoes).toBeGreaterThan(1000); expect(f.ecos).toBeGreaterThan(500); expect(f.ecosConferidos).toBe(f.ecos);
    expect(f.agendaPendentes).toBeLessThan(60); expect(f.leitor.cap).toBe(3000);
    expect(f.remoto).toEqual({ fatoDoPasso1SabidoPor: 1, primeiroEventoConsultavel: true, causaDoUltimoEcoConsultavel: true });
    /* a agenda diferida com índice de pendentes faz o mesmo que antes: vence na ordem de prazo e id, conta por causa e importa */
    const G = M.criarAgendaDiferida({ profundidadeMaxima: 1, porCausaMaxima: 2 }); G.agendar({ causa: 'e1', chave: 'a', vence: 3, evento: { tipo: 't' } }); G.agendar({ causa: 'e1', chave: 'b', vence: 2, evento: { tipo: 't' } });
    expect(G.agendar({ causa: 'e1', chave: 'c', vence: 2, evento: { tipo: 't' } })).toMatchObject({ estado: 'recusado' }); expect(G.vencer(2, () => 'x')).toEqual(['e1#b']);
    expect(M.importarAgendaDiferida(G.exportar()).pendentes().map((x) => x.id)).toEqual(['e1#a']); expect(G.vencer(5, () => null)).toEqual([]); expect(G.item('e1#a').estado).toBe('frustrado');
    /* a rodada registrada de 100 mil passos */
    const J = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/CEM_MIL_ESTADO.json', import.meta.url)));
    expect(J.passos).toBe(100000); const u = J.tabela.at(-1); expect(u.passos).toBe(100000); expect(J.natureza).toMatch(/sem texto/);
    expect(u.ecosConferidos).toBe(u.ecos); expect(u.ecos).toBeGreaterThan(30000); expect(u.emocoes).toBeGreaterThan(60000); expect(u.remoto).toEqual({ fatoDoPasso1SabidoPor: 1, primeiroEventoConsultavel: true, causaDoUltimoEcoConsultavel: true });
    expect(u.msPorPassoNoTrecho).toBeLessThan(1); expect(u.agendaPendentes).toBeLessThan(60);
  }, 300000);
});
