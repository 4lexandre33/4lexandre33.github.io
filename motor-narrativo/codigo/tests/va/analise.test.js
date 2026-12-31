import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const AMBS = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
import { VARIAVEIS, textoAnalise, PARTIDA_VA } from '../../tools/procedural/relatorios-va.mjs';
describe('programa VA · fase A', () => {
  it('VA-A01 o documento lista todas as variáveis (pessoas, lugares, entidades e valores) com a fonte e a regra de cada uma no ponto de partida (ficha vazia recusada, entidades só declaradas, valores fixos por tom, objeto padrão fixo) e liga cada lacuna a uma tarefa', () => {
    const doc = readFileSync(RAIZ + 'docs/desenvolvimento/ANALISE_VARIAVEIS.md', 'utf8'); expect(doc).toBe(textoAnalise());
    for (const v of VARIAVEIS) { expect(v.antes && v.agora && v.regra, v.var).toBeTruthy(); expect(v.tarefa, v.var).toMatch(/VA-[A-F]\d\d/); }
    expect(new Set(VARIAVEIS.map((v) => v.tipo))).toEqual(new Set(['pessoa', 'lugar', 'objeto', 'entidade', 'valor', 'léxico']));
    expect(PARTIDA_VA.fichaVazia).toMatch(/pelo menos um personagem/); expect(PARTIDA_VA.objetoPadrao).toBe('amuleto'); expect(PARTIDA_VA.fichaSoComUmPersonagem.entidades).toBeNull();
    expect(doc).toMatch(/ficha vazia → VA-B03/); expect(doc).toMatch(/entidades só declaradas → VA-B04/); expect(doc).toMatch(/valores fixos por tom → VA-C01/); expect(doc).toMatch(/objeto padrão fixo → VA-C03/);
  });
  it('VA-A02 cada bloco registra de onde veio cada pessoa, lugar, entidade e valor que usou, e nenhuma variável fica sem procedência', () => {
    for (const amb of AMBS) for (const s of ['1', '2']) {
      const r = M.escreverProcedural({ semente: s }, { ambientacao: amb });
      for (const b of r.blocos) {
        expect(b.procedencia, b.funcao).toBeTruthy();
        for (const k of [...Object.keys(b.vinc), 'L', 'L2']) expect(['ficha', 'cânone', 'gerado', 'estado', 'padrão'], `${b.funcao} ${k}`).toContain(b.procedencia[k]);
        expect(Object.keys(b.procedencia).some((k) => k.startsWith('valor:'))).toBe(true);
      }
    }
    const r = M.escreverProcedural({ personagens: [{ nome: 'Ana', genero: 'f' }, { nome: 'Rui', papel: 'antagonista' }], lugares: ['vila', 'porto'], objeto: 'chave', semente: '3' });
    expect(r.blocos[0].procedencia.A).toBe('ficha'); expect(r.blocos[0].procedencia['valor:aposta']).toBe('estado');
  }, 120000);
});
