// Programa MN · MN-R03, R04, R05, R06 (escala extrema: projeção, runner retomável e relatório separado)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { amostrasDe } from '../../tools/mn/escala-parcial.mjs';
const E = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/ESCALA_PARCIAL.json', import.meta.url)));
const MD = readFileSync(new URL('../../docs/desenvolvimento/ESCALA_PARCIAL.md', import.meta.url), 'utf8');
describe('MN-R03/R04/R05/R06', () => {
  it('MN-R03 Exibir espaço disponível, custo marginal, filas, pontos de pausa e limites antes do ensaio', () => {
    expect(E.R03.espacoLivreBytes).toBeGreaterThan(1e9); expect(E.R03.custoMarginal.a).toBeGreaterThan(0); expect(E.R03.custoMarginal.amostras).toBeGreaterThanOrEqual(1000);
    expect(E.R03.fila.lotesDe10Para100mil).toBe(10000); expect(E.R03.pontosDePausa).toMatch(/lote confirmado/); expect(E.R03.limites.observacao).toMatch(/checkpoint/);
    expect(E.R03.projecao.linhas.map((l) => l.capitulos)).toEqual([1000, 10000, 50000, 100000]);
    expect(amostrasDe({ lotes: [{ ate: 10, ms: 100 }, { ate: 20, ms: 200 }], bytes: 2000 })).toHaveLength(20);
  });
  it('MN-R04 relatório parcial: 50 mil e 100 mil projetados, sem execução', () => {
    expect(E.R04.homologado).toBe(false); expect(E.R04.projecao50000.extrapolacao).toBe(true); expect(E.R04.projecao100000.capitulos).toBe(100000);
  });
  it('MN-R05 Distinguir orçamento teórico de um bilhão de palavras de execução real, não exigir para o perfil principal', () => {
    expect(E.R05.orcamentoTeorico.palavras).toBe(1e9); expect(E.R05.execucaoReal).toBeNull(); expect(E.R05.exigidoNoPerfilPrincipal).toBe(false); expect(E.R05.projecao.capitulos).toBe(100000);
  });
  it('MN-R06 Só rotular 100 mil integrais com manifesto completo, indexação, consultas remotas e provas de restauração', () => {
    expect(E.R06.rotulo100milIntegrais).toBe(false); expect(E.R06.motivo).toMatch(/manifesto completo/); expect(MD).toMatch(/Rótulo "100 mil integrais": não/); expect(MD).toMatch(/Nada aqui é rotulado como executado/);
  });
});
