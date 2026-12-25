// Programa MN · MN-P06 (ramo divergente e confiança nas previsões)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-P06', () => {
  it('MN-P06 Sobrevivência altera funeral e alianças, fonte original e lembrança do protagonista preservadas', () => {
    // fonte original: o pacote com os marcos canônicos (morte, funeral, aliança que nasce no funeral)
    const pacote = M.converterPacoteV1(pacoteMaresDeVidro(M)).pacote; pacote.fontes = [{ id: 'autor', obra: 'Mares de Vidro' }];
    pacote.marcos = [{ id: 'morte-rui', tipo: 'morrer', participantes: ['R'], janela: { cap: 2, ate: 3 }, politica: 'alteravel', precondicoes: [], resultadoEsperado: 'Rui morto', descricao: 'Rui morre' },
      { id: 'funeral', tipo: 'enterrar', participantes: ['A', 'R'], janela: { cap: 4, ate: 5 }, dependencias: ['morte-rui'], politica: 'alteravel', precondicoes: [], resultadoEsperado: 'enterro', descricao: 'Funeral de Rui' },
      { id: 'alianca-ana-vitor', tipo: 'aliar', participantes: ['A', 'V'], janela: { cap: 5, ate: 8 }, dependencias: ['funeral'], politica: 'alteravel', precondicoes: [], resultadoEsperado: 'aliança', descricao: 'Ana e Vítor se aliam no funeral' },
      { id: 'casamento', tipo: 'casar', participantes: ['A'], janela: { cap: 20, ate: 30 }, politica: 'alteravel', precondicoes: [], resultadoEsperado: 'casamento', descricao: 'Ana casa' }];
    const imp0 = M.impressaoDoCanone(pacote); const camadas = M.criarCamadasDeCanone(pacote);
    // o ramo: o protagonista transmigrado salva Rui
    const N = M.criarNucleo({ personagens: { J: { nome: 'João' }, R: { nome: 'Rui' }, A: { nome: 'Ana' }, V: { nome: 'Vítor' } } });
    for (const t of ['enterrar', 'aliar', 'casar']) N.registrarAcao(t, { pre: [], efe: [] }); N.registrarAcao('salvar', { pre: [], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'salvo', valor: true }] });
    const lembr = [{ obra: 'Mares de Vidro', cap: 2, texto: 'Rui morre afogado' }, { obra: 'Mares de Vidro', cap: 5, texto: 'Ana e Vítor se aliam no funeral' }];
    const K = M.criarConhecimentoDaObra(N, 'J', { lembrancas: lembr, marcos: pacote.marcos });
    N.definirInstante({ cap: 2, cena: 0 }); N.emitir('salvar', { agente: 'J', paciente: 'R' }); N.definirInstante({ cap: 9, cena: 0 });
    const p = M.propagarDivergencia(N, pacote.marcos, { conhecimento: K });
    // sobrevivência: funeral e aliança caem (em cascata), o casamento continua previsto
    expect(p.divergentes).toEqual(['morte-rui']); expect(p.invalidados.map((x) => x.id)).toEqual(['funeral', 'alianca-ana-vitor']); expect(p.ativos).toEqual(['casamento']);
    // confiança nas previsões atualizada com motivo; a dependente cai mais que a independente
    expect(K.previsao('morte-rui').estado).toBe('refutada'); expect(K.previsao('alianca-ana-vitor').confianca).toBeLessThan(K.previsao('casamento').confianca); expect(K.revisoes().some((r) => /depende de/.test(r.motivo))).toBe(true);
    // a fonte original continua igual (impressão do cânone) e a lembrança do protagonista também
    expect(M.impressaoDoCanone(pacote)).toBe(imp0); expect(camadas.efetivo('principal').marcos).toEqual(pacote.marcos); expect(K.lembranca()).toEqual(lembr);
    // registrar a divergência como alteração do ramo não toca no cânone
    camadas.alterar('rui-vive', { op: 'remover', alvo: 'marco:morte-rui', motivo: 'o protagonista salvou Rui' }); expect(camadas.efetivo('rui-vive').marcos.map((m) => m.id)).not.toContain('morte-rui'); expect(camadas.impressao).toBe(imp0);
  });
});
