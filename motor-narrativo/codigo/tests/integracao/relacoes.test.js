// v4.87 · P05-F-01 (seção 51): relações direcionais nas 19 dimensões, com causa rastreável em cada mudança,
// e reputação percebida que pode divergir da real
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P0 = () => ({ G: { id: 'G', nome: 'Gojo', tracos: [] }, S: { id: 'S', nome: 'Shoko', tracos: [] }, M: { id: 'M', nome: 'Megumi', tracos: [] }, X: { id: 'X', nome: 'Xis', tracos: [] } });

describe('relacionamentos com causa rastreável', () => {
  it('dimensões relacionais completas (afeto a reputação)', { timeout: 600000 }, () => {
    expect(M.DIMENSOES).toEqual(['afeto', 'confianca', 'respeito', 'medo', 'rivalidade', 'admiracao', 'gratidao', 'ressentimento', 'dependencia', 'obrigacao', 'intimidade', 'atracao', 'inveja', 'interesse', 'divida', 'autoridade', 'lealdade', 'hostilidade', 'reputacao']);
    const AG = M.criarAgentes({ P: P0(), semente: 't' });
    // direcional: o que Shoko sente por Gojo não é o que Gojo sente por Shoko
    AG.mudarRelacao('S', 'G', 'afeto', 3, 'cuidou do ombro dela', 1); AG.mudarRelacao('G', 'S', 'medo', 1, 'viu o que ela faz com um bisturi', 1);
    expect(AG.R.S.G.afeto).toBeGreaterThan(0); expect(AG.R.G.S.afeto).toBe(0); expect(AG.R.G.S.medo).toBeGreaterThan(0);
    for (const d of M.DIMENSOES) expect(AG.R.S.G).toHaveProperty(d);
    // toda mudança tem causa; a que chega sem é marcada e contada; no limite (±10) nada muda e nada é registrado
    AG.mudarRelacao('S', 'G', 'divida', 2, '', 2); expect(AG.historicoRel.at(-1).causa).toBe('sem causa registrada');
    AG.mudarRelacao('X', 'G', 'hostilidade', 30, 'jurou vingança', 2); const n = AG.historicoRel.length;
    expect(AG.mudarRelacao('X', 'G', 'hostilidade', 5, 'de novo', 3)).toBe(0); expect(AG.historicoRel.length).toBe(n);
    // o histórico reconstrói cada valor: a soma das mudanças registradas é o valor atual (o delta registrado é o aplicado)
    const nome = { G: 'Gojo', S: 'Shoko', M: 'Megumi', X: 'Xis' }; const soma = {};
    for (const h of AG.historicoRel) { const k = `${h.de}>${h.para}>${h.dim}`; soma[k] = +((soma[k] || 0) + h.delta).toFixed(2); }
    for (const [a, rs] of Object.entries(AG.R)) for (const [b, r] of Object.entries(rs)) for (const d of M.DIMENSOES) expect(r[d]).toBeCloseTo(soma[`${nome[a]}>${nome[b]}>${d}`] || 0, 2);
    // reputação: o ato público muda a fama real sempre, mas só quem viu muda a percepção
    AG.reputacao('G', 1.5, 'derrotou a maldição diante da escola', 4, ['S']);
    expect(AG.R.S.G.reputacao).toBeCloseTo(1.5, 2); expect(AG.R.M?.G?.reputacao || 0).toBe(0);
    // boato: Megumi confia em Shoko e ouve dela; a percepção dele se aproxima da dela, com a causa dita
    AG.mudarRelacao('M', 'S', 'confianca', 3, 'Shoko o tratou sem perguntar nada', 4);
    AG.fofocar(6); expect(AG.R.M.G.reputacao).toBeCloseTo(0.38, 2); expect(AG.historicoRel.at(-1)).toMatchObject({ de: 'Megumi', para: 'Gojo', dim: 'reputacao', causa: 'ouviu de Shoko sobre Gojo' });
    AG.fofocar(7); expect(AG.R.M.G.reputacao).toBeCloseTo(0.38, 2); // boato corre a cada dois capítulos
    // percepção × realidade: Xis não viu nem ouviu nada; a média percebida fica abaixo da real
    const E = AG.exportar(); const rg = E.reputacoes.Gojo;
    expect(rg).toMatchObject({ real: 1.5, atos: 1, porQuem: { Shoko: 1.5, Megumi: 0.38 } }); expect(rg.divergencia).toBeLessThan(0); expect(rg.ultimosAtos[0].causa).toBe('derrotou a maldição diante da escola');
    expect(E.mudancasSemCausa).toBe(1);

    // na obra (dois universos): nenhuma mudança sem causa; reputação do protagonista vinda de atos públicos e com causa
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo, palavras: 1200 }); const A = o.agentes;
      expect(A.mudancasSemCausa).toBe(0); for (const h of A.ultimasRelacoes) expect(h.causa).toBeTruthy();
      const nome = Object.keys(A.reputacoes)[0]; const r = A.reputacoes[nome]; expect(r.atos).toBeGreaterThan(0);
      for (const x of r.ultimosAtos) expect(x.causa).toMatch(/viu .* (vencer|falhar)|cumpriu a promessa|mentia/);
      // as mudanças do enredo que antes eram escritas direto (promessa cumprida) agora estão no registro, com causa
      const cumpridas = o.registro.filter((x) => /cumpriu a promessa/.test(x.causa || ''));
      expect(cumpridas.length).toBeGreaterThan(0); for (const x of cumpridas) { expect(x.componente).toMatch(/· confianca$/); expect(x.depois).toBeGreaterThan(x.antes); }
      // e cada uma também é ato público na reputação
      expect(r.ultimosAtos.some((x) => /cumpriu a promessa/.test(x.causa)) || r.atos > r.ultimosAtos.length).toBe(true);
    }
  });
});
