import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { CATALOGO_ENTIDADES } from '../../engine/src/procedural/catalogo-entidades.js';
import { POR_ID, CATALOGO } from '../../engine/src/procedural/catalogo.js';
import { NUCLEOS } from '../../engine/src/procedural/nucleos.js';
import { DESDOBRAMENTO_ENTIDADES } from '../../engine/src/procedural/movimentos-entidades.js';
import { validarMovimento } from '../../engine/src/procedural/escalas.js';
import { LETRAS_ENTIDADE } from '../../engine/src/procedural/entidades-narrativas.js';
import { contagemEntidades, textoFuncoes, medirClassificador } from '../../tools/procedural/relatorios-en.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
function familia(n, ids) {
  const fs = CATALOGO_ENTIDADES.filter((f) => f.familia === n); expect(fs.map((f) => f.id).sort()).toEqual([...ids].sort());
  for (const f of fs) {
    expect(POR_ID[f.id], f.id).toBe(f); expect(CATALOGO.some((x) => x.id === f.id)).toBe(false); expect(f.entidades).toBe(true);
    expect(f.papeis.split('').filter((l) => LETRAS_ENTIDADE[l]).length + (f.id === 'tempestade' || f.id === 'desastre' || f.id === 'guerraAoLonge' ? 1 : 0), f.id).toBeGreaterThan(0);
    expect(Array.isArray(f.efEnt) && Array.isArray(f.condEnt)).toBe(true); expect(NUCLEOS[f.id].length, f.id).toBeGreaterThanOrEqual(3);
    for (const t of NUCLEOS[f.id]) expect(validarMovimento(t, { camada: 'nucleo', papeis: ['A', ...f.papeis.split('')] }), f.id).toEqual([]);
  }
  expect(DESDOBRAMENTO_ENTIDADES[n].length).toBeGreaterThanOrEqual(8); for (const t of DESDOBRAMENTO_ENTIDADES[n]) expect(validarMovimento(t, { camada: 'desdobramento' })).toEqual([]);
  expect(fs.some((f) => f.efEnt.length || f.abre)).toBe(true);
}
describe('programa EN · fase D', () => {
  it('EN-D01 as 10 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(16, ['descobertaDeObjeto', 'obterObjeto', 'usarObjeto', 'perderObjeto', 'recuperarObjeto', 'rouboDeObjeto', 'objetoQuebrado', 'repararObjeto', 'darObjeto', 'segredoDoObjeto']));
  it('EN-D02 as 6 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(17, ['embarque', 'navegacao', 'avaria', 'consertoDoVeiculo', 'abordagem', 'naufragio']));
  it('EN-D03 as 9 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(18, ['avistamentoDeCriatura', 'ataqueDeCriatura', 'fugaDaCriatura', 'domarCriatura', 'criaturaAliada', 'cacadaDeCriatura', 'naturezaDaEspecie', 'encontroComEspecie', 'preconceito']));
  it('EN-D04 as 12 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(19, ['apresentacaoDoGrupo', 'entradaNoGrupo', 'reuniaoDoGrupo', 'conflitoNoGrupo', 'saidaDoGrupo', 'rivalidadeEntreGrupos', 'ordemDaOrganizacao', 'perseguicaoDaOrganizacao', 'recompensaPelaCabeca', 'infiltracaoNaOrganizacao', 'negociacaoComOrganizacao', 'hierarquiaDaOrganizacao']));
  it('EN-D05 as 8 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(20, ['manifestacaoDaEntidade', 'pactoComEntidade', 'cobrancaDoPacto', 'invocacao', 'possessao', 'selamento', 'oferenda', 'profecia']));
  it('EN-D06 as 5 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(21, ['aprenderTecnica', 'demonstracaoDeTecnica', 'evolucaoDaTecnica', 'limiteDaTecnica', 'tecnicaAnulada']));
  it('EN-D07 as 10 funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio', () => familia(22, ['tempestade', 'desastre', 'festival', 'eventoPublico', 'guerraAoLonge', 'promocao', 'perdaDoTitulo', 'recompensa', 'escassez', 'comercio']));
  it('EN-D08 as 60 funções novas têm, cada uma, pelo menos 1.000 combinações distintas de 70 a 150 palavras com os elencos e entidades de medida', () => {
    const c = contagemEntidades(); expect(c.length).toBe(60); for (const x of c) expect(x.meio, x.funcao).toBeGreaterThanOrEqual(1000);
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/FUNCOES_DE_ENTIDADE.md', 'utf8')).toBe(textoFuncoes(c, medirClassificador()));
  }, 600000);
});
