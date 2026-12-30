import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { textoAnalise, medirClassificador, PARTIDA_EN } from '../../tools/procedural/relatorios-en.mjs';
import { TIPOS_ENTIDADE, LETRAS_ENTIDADE, registrarEntidades, tipoDe } from '../../engine/src/procedural/entidades-narrativas.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
describe('programa EN · fase A', () => {
  it('EN-A01 o documento mede a matriz de tipos × capacidades no ponto de partida (só personagens, lugares e um objeto na ficha; organização só como palavra) e liga cada lacuna a uma tarefa', () => {
    const doc = readFileSync(RAIZ + 'docs/desenvolvimento/ANALISE_ENTIDADES.md', 'utf8'); expect(doc).toBe(textoAnalise(medirClassificador()));
    expect(PARTIDA_EN.fichaProcedural).toEqual(['personagens', 'lugares', 'objeto (um só)']); expect(PARTIDA_EN.funcoes).toBe(226); expect(PARTIDA_EN.papeisNasFuncoes.sort()).toEqual(['A', 'B', 'C', 'O', 'P']);
    expect(doc).toMatch(/organização só como palavra/); for (const t of ['EN-A02', 'EN-B01', 'EN-B03', 'EN-B04', 'EN-C01', 'EN-C02', 'EN-C03', 'EN-D01 a EN-D08', 'EN-E01', 'EN-E02']) expect(doc).toContain(t);
    for (const x of Object.values(TIPOS_ENTIDADE)) expect(doc).toContain(`| ${x.nome} |`);
  });
  it('EN-A02 os 13 tipos têm papel (letra da variável), regra de presença e situações possíveis, e o validador recusa tipo desconhecido', () => {
    expect(Object.keys(TIPOS_ENTIDADE).length).toBe(13);
    for (const [t, x] of Object.entries(TIPOS_ENTIDADE)) { expect(x.presenca, t).toBeTruthy(); expect(Array.isArray(x.situacoes), t).toBe(true); if (t !== 'personagem') expect(x.letra, t).toMatch(/^[A-Z]$/); }
    expect(LETRAS_ENTIDADE).toEqual({ X: 'objeto', V: 'veiculo', K: 'criatura', Q: 'especie', G: 'grupo', R: 'organizacao', N: 'entidade', T: 'tecnica', E: 'evento', Y: 'titulo', M: 'recurso' });
    expect(new Set(Object.values(TIPOS_ENTIDADE).map((x) => x.letra).filter(Boolean)).size).toBe(12);
    expect(registrarEntidades([{ tipo: 'dinossauro-voador', nome: 'x' }]).erros[0]).toMatch(/tipo desconhecido/); expect(tipoDe('Navio')).toBe('veiculo'); expect(tipoDe('Organização')).toBe('organizacao'); expect(tipoDe('nada')).toBeNull();
  });
});
