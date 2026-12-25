// Programa MN · MN-L04 (orçamento de memória)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-L04', () => {
  it('MN-L04 RAM sob pressão reduz trabalho opcional ou pausa, nunca perde fatos obrigatórios', async () => {
    const A0 = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-l04-')), 'o.sqlite')); const C = M.criarCacheLRU(A0, 64);
    for (let i = 0; i < 64; i++) await C.put('capitulos', 'k' + i, { i });
    await A0.diario.criarObra('o'); await M.abrirObrigacao(A0.diario, 'o', 'principal', { id: 'prom', devedor: 'c', credor: 'l', objeto: 'barco', cap: 1 });
    let mb = 300; let larguraBusca = 8; let detalhe = 'todos'; const fila = { max: 32 };
    const G = M.criarOrcamentoMemoria({ alvoMB: 200, limiteMB: 260, medirMB: () => mb });
    G.registrar('cache', { prioridade: 0, niveis: 3, aplicar: (n) => C.redimensionar([64, 16, 0][n]) });
    G.registrar('busca', { prioridade: 1, niveis: 3, aplicar: (n) => { larguraBusca = [8, 4, 1][n]; } });
    G.registrar('simulacao', { prioridade: 2, niveis: 3, aplicar: (n) => { detalhe = ['todos', 'dois', 'resumo'][n]; } });
    G.registrar('fila', { prioridade: 3, niveis: 2, aplicar: (n) => { fila.max = [32, 4][n]; } });
    G.registrar('obrigacoes', { obrigatorio: true, aplicar: () => { throw new Error('nunca deveria reduzir o obrigatório'); } });
    // pressão: reduz primeiro o mais barato de perder (cache), depois busca, simulação e fila
    const acoes = []; for (let i = 0; i < 7; i++) acoes.push(G.verificar());
    expect(acoes.map((a) => a.tipo === 'reduzir' ? `${a.consumidor}${a.nivel}` : a.tipo)).toEqual(['cache1', 'cache2', 'busca1', 'busca2', 'simulacao1', 'simulacao2', 'fila1']);
    expect((await C.estatisticas()).cache).toMatchObject({ max: 0, tamanho: 0 }); expect([larguraBusca, detalhe, fila.max]).toEqual([1, 'resumo', 4]);
    // ainda acima do limite com todo o opcional no mínimo: pausa (não descarta nada obrigatório)
    expect(G.verificar()).toMatchObject({ tipo: 'pausar' }); expect(G.niveis().obrigacoes).toBe(0);
    // nada se perdeu: o cache encolheu, mas os dados continuam no armazenamento; a promessa continua aberta e exigível
    expect(await C.get('capitulos', 'k5')).toEqual({ i: 5 }); expect((await M.situacaoDasObrigacoes(A0.diario, 'o', 'principal', { cap: 2 }))[0]).toMatchObject({ id: 'prom', situacao: 'exigivel' });
    // pressão cai: recuperação gradual, um nível por verificação, do mais importante para o menos
    mb = 150; const volta = []; for (let i = 0; i < 8; i++) volta.push(G.verificar());
    expect(volta.slice(0, 3).map((a) => `${a.consumidor}${a.nivel}`)).toEqual(['fila0', 'simulacao1', 'simulacao0']); expect(volta.at(-1).tipo).toBe('normal'); expect([larguraBusca, detalhe, fila.max]).toEqual([8, 'todos', 32]);
    // entre o alvo e o limite com tudo no mínimo: mantém, não pausa
    const G2 = M.criarOrcamentoMemoria({ alvoMB: 100, limiteMB: 200, medirMB: () => 150 }); expect(G2.verificar()).toMatchObject({ tipo: 'manter' });
    expect(() => M.criarOrcamentoMemoria({ alvoMB: 200, limiteMB: 100, medirMB: () => 0 })).toThrow(/limite ≥ alvo/); await A0.fechar();
  });
});
