// Programa MN · fase Q (prosa, linguagem e interesse mensurável)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-Q', () => {
  it('MN-Q04 Reativar luto por gatilho específico, testar decaimento no tempo ficcional e mascaramento social', () => {
    const ficha = M.criarClasseDePersonagem('gente').instanciar('caetano', { autocontrole: 80 }); const V = M.criarVidaEmocional(ficha);
    V.sentir('tristeza', 8, 1, { gatilhos: ['violino do pai'], motivo: 'morte do pai' });
    const c1 = V.ler(1).emocao.tristeza; const c3 = V.ler(3).emocao.tristeza ?? 0; const c10 = V.ler(10).emocao.tristeza ?? 0;
    expect(c3).toBeLessThan(c1); expect(c10).toBeLessThan(0.01); // decai no tempo ficcional (meia-vida de meio capítulo)
    expect(V.ler(10).estado.estresse).toBeGreaterThan(V.ler(10).emocao.tristeza ?? 0); // o estado persiste mais que a emoção
    expect(ficha.ler('traumas')).toEqual(['morte do pai']); expect(ficha.historico().at(-1)).toMatchObject({ campo: 'traumas', motivo: 'emoção tristeza 8 no capítulo 1' }); // traço duradouro na ficha
    // gatilho específico reativa; coisa parecida não
    expect(V.encontrar('um violino qualquer', 10)).toBeNull(); expect(V.ler(10).emocao.tristeza ?? 0).toBeLessThan(0.01);
    const r10 = V.encontrar('violino do pai', 10); expect(r10).toMatchObject({ emocao: 'tristeza', passou: 9, origem: 'morte do pai' }); expect(V.ler(10).emocao.tristeza).toBeGreaterThan(0.5);
    // a lembrança enfraquece com o tempo: reencontrar no capítulo 90 reativa menos
    const V2 = M.criarVidaEmocional(M.criarClasseDePersonagem('gente').instanciar('c2', { autocontrole: 80 })); V2.sentir('tristeza', 8, 1, { gatilhos: ['violino do pai'], motivo: 'morte do pai' });
    expect(V2.encontrar('violino do pai', 90).forca).toBeLessThan(r10.forca);
    // mascaramento: no velório público ele mostra pouco; sozinho mostra o que sente
    const pub = V.mostrar(10, { publico: true }); const priv = V.mostrar(10); expect(pub.mostrada.tristeza).toBeLessThan(pub.sentida.tristeza); expect(pub.mascarando).toContain('tristeza');
    expect(priv.mostrada).toEqual(priv.sentida); expect(priv.mascarando).toEqual([]);
    // quem tem pouco autocontrole mascara menos
    const solta = M.criarVidaEmocional(M.criarClasseDePersonagem('gente').instanciar('s', { autocontrole: 10 })); solta.sentir('tristeza', 8, 1); expect(solta.mostrar(1, { publico: true }).fator).toBeGreaterThan(pub.fator);
    expect(V.registro.map((x) => x.tipo)).toEqual(expect.arrayContaining(['sentiu', 'sem gatilho', 'reativou']));
  });
});
