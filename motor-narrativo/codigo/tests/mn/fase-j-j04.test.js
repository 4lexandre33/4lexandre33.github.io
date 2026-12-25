// Programa MN · MN-J04 (100 capítulos com arquivo frio e ramificação)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { rodarEnsaioJ04 } from '../../tools/mn/ensaio-j04.mjs';

describe('MN-J04', () => {
  it('MN-J04 Retomar em outro processo, alterar ramo e conferir nenhum efeito no original', async () => {
    const r = await rodarEnsaioJ04({ M, capitulos: 100, palavras: 300, tamanho: 10 });
    /* referência num processo; outro processo morre no meio da gravação de um lote; um terceiro retoma */
    expect(r.referencia.capitulos).toBe(100); expect(r.interrupcao.morto).toBe('SIGKILL'); expect(r.interrupcao.capitulosAteAQueda).toBeGreaterThan(0); expect(r.interrupcao.capitulosAteAQueda).toBeLessThan(100);
    expect(r.retomada).toEqual({ capitulos: 100, semPularNemRepetir: true, igualAReferencia: true, eventosIguais: true });
    /* arquivo frio: indexado num processo, consultado em outro, igual à varredura integral do diário */
    expect(r.frio.indexados).toBe(r.referencia.eventos); expect(r.frio.igualAIntegral).toBe(true); expect(r.frio.comResposta).toBeGreaterThan(5);
    /* ramo: alteração material aprovada noutro processo; o original não muda */
    expect(r.ramo).toMatchObject({ tipo: 'material', aplicada: true, ramo: 'alt', preservado: 'principal' });
    expect(r.original).toMatchObject({ manifestoIgual: true, seloIntacto: true, volumeIgual: true, eventosIguais: true, capitulosIguais: true, cenaSemVersaoNova: true });
    expect(r.alternativo).toMatchObject({ temTextoNovo: true, semOAcontecimento: true });
  }, 600000);
});
