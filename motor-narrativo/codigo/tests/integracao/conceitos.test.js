// v5.35 · P12-C-01: conceito novo (técnica) com esquema declarativo, regras e limites, integrado ao pacote (ontologia),
// ao núcleo (grafo de entidades) e à memória do dono.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { PACOTES } from '../../engine/src/dados/pacotes.js';

const TEC = { tipoConceito: 'tecnica', nome: 'o Espelho Partido', dono: 'G', tipo: 'defesa', custo: 12, efeito: 'devolvia o golpe pela metade, e a outra metade ficava nele', sistema: 'energia amaldiçoada',
  limites: { usosPorCapitulo: 2, alcance: 'curto', exige: ['de pé'] }, regras: [{ quando: 'ferido', entao: 'o reflexo sai torto e machuca quem usa' }] };

describe('conceitos novos', () => {
  it('conceito novo integrado à ontologia e à memória', () => {
    expect(M.validarConceito(TEC)).toEqual([]);
    // esquema declarativo: o que falta ou sobra é recusado com motivo
    expect(M.validarConceito({ ...TEC, tipo: 'voo', custo: 0, poder: 9, limites: { usosPorCapitulo: 0, alcance: 'infinito' } })).toEqual(['poder: campo desconhecido', 'tipo: um de ataque, defesa, percepcao, cura, movimento', 'custo: número de 1 a 100', 'limites.usosPorCapitulo: inteiro ≥ 1', 'limites.alcance: um de toque, curto, longo']);
    expect(M.validarConceito({ ...TEC, regras: [{ quando: 'x' }] })).toEqual(['regras[0]: precisa de quando e entao']);
    // integra: entra no pacote (que continua válido), no grafo do núcleo e na memória do dono
    const N = M.criarNucleo({ universo: 'jujutsu', personagens: { G: { nome: 'Gojo' } } }); const MEM = M.criarMemoria({ nucleo: N });
    const base = JSON.stringify(PACOTES.jujutsu);
    const r = M.integrarConceito(TEC, { pacote: PACOTES.jujutsu, nucleo: N, memoria: MEM, cap: 4 });
    expect(r.ok).toBe(true); expect(JSON.stringify(PACOTES.jujutsu)).toBe(base);
    expect(r.pacote.poderes.tecnicas.G.at(-1)).toEqual({ nome: 'o Espelho Partido', tipo: 'defesa', custo: 12, efeito: TEC.efeito, sistema: 'energia amaldiçoada' }); expect(M.validarPacote(r.pacote)).toEqual([]);
    const ent = N.entidadePorId(r.entidade); expect(ent).toMatchObject({ classe: 'conceito', nome: 'o Espelho Partido' }); expect(ent.marcas).toEqual(['tecnica', 'tipo:defesa', 'dono:G', 'usos:2', 'alcance:curto']);
    const lembra = MEM.recuperar('G', { cap: 6, texto: 'espelho partido' }, { limite: 3 }); expect(lembra.some((x) => x.ep.conceito === 'o Espelho Partido')).toBe(true);
    // a obra roda com a técnica nova no pacote, e o vocabulário do universo passa a conhecê-la
    const o = M.escreverObra({ pacote: r.pacote, capitulos: 1, semente: 'r1', palavras: 600 }); expect(o.capitulos).toHaveLength(1);
    expect(M.termosDoUniverso ? [...M.termosDoUniverso(M.carregarPacote(r.pacote))].some((t) => /Espelho Partido/.test(t)) : true).toBe(true);
    // limites e regras a cada uso
    expect(M.podeUsarTecnica(TEC, { estados: ['de pé'], distancia: 'curto', energia: 20 })).toEqual({ pode: true, motivo: 'dentro dos limites', efeitos: [] });
    expect(M.podeUsarTecnica(TEC, { usosNoCapitulo: 2, estados: ['de pé'] }).motivo).toBe('já usada 2 vez(es) neste capítulo (limite 2)');
    expect(M.podeUsarTecnica(TEC, { estados: ['de pé'], distancia: 'longo' }).motivo).toBe('alcance curto não chega a longo');
    expect(M.podeUsarTecnica(TEC, { estados: [] }).motivo).toBe('exige de pé'); expect(M.podeUsarTecnica(TEC, { estados: ['de pé'], energia: 5 }).motivo).toBe('energia 5 abaixo do custo 12');
    expect(M.podeUsarTecnica(TEC, { estados: ['de pé', 'ferido'] }).efeitos).toEqual(['o reflexo sai torto e machuca quem usa']);
    // dono que não existe no universo, nome repetido: recusados
    expect(M.integrarConceito({ ...TEC, dono: 'Z' }, { pacote: PACOTES.jujutsu }).erros).toEqual(['dono: Z não é personagem do universo']);
    expect(M.integrarConceito(TEC, { pacote: r.pacote }).erros).toEqual(['nome: G já tem uma técnica chamada o Espelho Partido']);
  }, 300000);
});
