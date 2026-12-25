// Programa MN · MN-P02 (reencarnação, transmigração, troca e retorno)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-P02', () => {
  it('MN-P02 Corpo criança não herda maturidade física, identidade não duplica e transferência é explícita', () => {
    const R = M.criarRegistroDeAlmas();
    R.criarCorpo('adulto', { idadeFisica: 34, habilidadesFisicas: { forca: 70, correr: 60 }, itens: ['relógio'], identidade: { nome: 'João' } });
    R.criarCorpo('crianca', { idadeFisica: 6, habilidadesFisicas: { forca: 10, correr: 30 }, itens: ['pião'], identidade: { nome: 'Tiago' } });
    R.criarCorpo('guerreira', { idadeFisica: 25, habilidadesFisicas: { espada: 90 }, itens: ['espada'], identidade: { nome: 'Mei' } });
    R.criarAlma('joao', { origem: { mundo: 'Terra' }, idadeVivida: 34, habilidadesMentais: { xadrez: 80 } }, 'adulto');
    R.criarAlma('mei', { origem: { mundo: 'Han' }, idadeVivida: 25, habilidadesMentais: { estrategia: 70 } }, 'guerreira');
    // transferência implícita é recusada
    expect(() => R.transferirAlma('joao', 'crianca')).toThrow(/explícita/);
    // reencarnação num corpo de criança: maturidade é da alma (idade vivida, xadrez), o corpo é de criança (idade, força)
    R.transferirAlma('joao', 'crianca', { motivo: 'reencarnação', cap: 1 }); const t = R.pessoa('crianca');
    expect(t).toMatchObject({ idadeFisica: 6, idadeVivida: 34, nomePublico: 'Tiago', itens: ['pião'] }); expect(t.habilidades).toEqual({ forca: 10, correr: 30, xadrez: 80 }); expect(t.habilidades.forca).toBeLessThan(70);
    expect(R.pessoa('adulto').alma).toBeNull(); // o corpo antigo ficou sem alma, sem cópia
    // troca entre dois corpos ocupados
    R.transferirAlma('mei', 'crianca', { motivo: 'troca de corpos', cap: 5, troca: true }); expect(R.pessoa('crianca').alma).toBe('mei'); expect(R.pessoa('guerreira').alma).toBe('joao');
    expect(R.pessoa('guerreira').habilidades).toEqual({ espada: 90, xadrez: 80 }); expect(R.pessoa('crianca').habilidades).toEqual({ forca: 10, correr: 30, estrategia: 70 });
    // retorno ao corpo original (explícito), com a memória das passagens
    R.transferirAlma('joao', 'adulto', { motivo: 'retorno', cap: 9 }); const j = R.pessoa('adulto');
    expect(j).toMatchObject({ alma: 'joao', idadeFisica: 34, itens: ['relógio'] }); expect(j.memorias.filter((m) => m.tipo === 'transmigracao').map((m) => [m.de, m.para])).toEqual([['adulto', 'crianca'], ['crianca', 'guerreira'], ['guerreira', 'adulto']]); expect(j.memorias[1].deslocadaPor).toBe('mei');
    // identidade não duplica em nenhum momento
    expect(R.conferirConservacao()).toEqual([]); expect(R.historico().map((h) => h.motivo)).toEqual(['nascimento', 'nascimento', 'reencarnação', 'troca de corpos', 'retorno']);
    expect(Object.values(['adulto', 'crianca', 'guerreira'].map((c) => R.pessoa(c).alma)).filter(Boolean)).toEqual(['joao', 'mei']);
  });
});
