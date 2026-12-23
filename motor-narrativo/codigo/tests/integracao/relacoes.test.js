// v4.87 · P05-F-01 (seção 51): relações direcionais nas 19 dimensões, com causa rastreável em cada mudança,
// e reputação percebida que pode divergir da real
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P0 = () => ({ G: { id: 'G', nome: 'Gojo', tracos: [] }, S: { id: 'S', nome: 'Shoko', tracos: [] }, M: { id: 'M', nome: 'Megumi', tracos: [] }, X: { id: 'X', nome: 'Xis', tracos: [] } });

describe('relacionamentos com causa rastreável', () => {
  it('dimensões relacionais completas (afeto a reputação)', { timeout: 600000 }, () => {
    expect(M.DIMENSOES).toEqual(['afeto', 'confianca', 'respeito', 'medo', 'rivalidade', 'admiracao', 'gratidao', 'ressentimento', 'dependencia', 'obrigacao', 'intimidade', 'atracao', 'inveja', 'interesse', 'divida', 'autoridade', 'lealdade', 'hostilidade', 'reputacao']);
    const AG = M.criarAgentes({ P: P0(), semente: 't', evolucaoRelacional: false }); // a evolução gradual (P05-F-03) tem teste próprio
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
  it('percepção da relação diferente da realidade', { timeout: 600000 }, () => {
    const AG = M.criarAgentes({ P: P0(), semente: 'p', evolucaoRelacional: false });
    // o que é dito ou feito diante do outro chega à percepção dele (em parte); o que é só sentido, não
    AG.mudarRelacao('S', 'G', 'afeto', 2, 'conversa: consolar', 1); expect(AG.perc.G.S.afeto).toBeCloseTo(1.4, 2);
    AG.mudarRelacao('S', 'G', 'confianca', -4, 'raiva: o que ele escondeu', 2); expect(AG.perc.G.S.confianca).toBeCloseTo(-1.2, 2); // raiva escapa um pouco (0,3)
    AG.mudarRelacao('X', 'G', 'confianca', -5, 'descobriu o mandante', 2); expect(AG.perc.G?.X?.confianca || 0).toBe(0); // descoberta solitária: nada aparece
    AG.mudarRelacao('S', 'G', 'ressentimento', 2, 'conversa: acusar', 3); expect(AG.perc.G.S.ressentimento).toBeCloseTo(0.42, 2); // íntima: aparece pouco
    // A acha que B confia nele; B não confia: Xis mente para Gojo e Gojo passa a achar que Xis confia nele
    AG.mudarPercepcao('G', 'X', 'confianca', 1.5, 'Xis contou que estava do lado dele', 4);
    expect(AG.perc.G.X.confianca).toBe(1.5); const realXG = AG.R.X.G.confianca; expect(realXG).toBeLessThan(-4); // a prudência de Xis modula o tamanho
    const dv = AG.divergencias(); const gx = dv.find((d) => d.quem === 'Gojo' && d.sobre === 'Xis' && d.dim === 'confianca');
    expect(gx).toEqual({ quem: 'Gojo', sobre: 'Xis', dim: 'confianca', acha: 1.5, real: realXG, diferenca: +(1.5 - realXG).toFixed(2) });
    // ambos registrados: a relação real no histórico de relações, a percebida no histórico de percepção, cada um com a sua causa
    expect(AG.historicoRel.find((h) => h.de === 'Xis' && h.dim === 'confianca')).toMatchObject({ para: 'Gojo', delta: realXG, causa: 'descobriu o mandante' });
    expect(AG.historicoPerc.at(-1)).toMatchObject({ quem: 'Gojo', sobre: 'Xis', dim: 'confianca', delta: 1.5, causa: 'Xis contou que estava do lado dele' });
    expect(AG.historicoPerc.find((h) => h.quem === 'Gojo' && h.sobre === 'Shoko' && h.dim === 'afeto').causa).toBe('percebeu: conversa: consolar');
    // relação de longa data: cada um sabe mais ou menos onde está com o outro
    AG.mudarRelacao('M', 'G', 'lealdade', 5, 'papel inicial', 0); expect(AG.perc.G.M.lealdade).toBe(4);
    const E = AG.exportar().percepcao; expect(E.totalDivergencias).toBeGreaterThan(0); expect(E.divergencias[0].quem).toBeTruthy(); expect(E.ocultasPorCausa['descobriu o mandante']).toBe(-realXG);

    // na obra: a mentira cria a falsa percepção; a revelação a corrige na direção do real; antagonistas subestimam o ódio do protagonista
    const o = M.escreverObra({ experimento: { coletivosNaTrama: false }, capitulos: 24, semente: 'r6', universo: 'jujutsu', palavras: 1500 }); const pc = o.agentes.percepcao;
    expect(pc.enganos).toBeGreaterThan(0); expect(pc.correcoes).toBeGreaterThan(0);
    expect(pc.divergencias.some((d) => d.dim === 'hostilidade' && d.sobre === 'Gojo' && d.diferenca < -3)).toBe(true);
    for (const h of pc.ultimas) expect(h.causa).toBeTruthy();
  });
  it('eventos transformadores e evolução gradual', { timeout: 600000 }, () => {
    const AG = M.criarAgentes({ P: P0(), semente: 'e' });
    for (const a of Object.values(AG.A)) Object.assign(a.tracos, { prudencia: 0.5, empatia: 0.5, orgulho: 0.5, risco: 0.5, competitividade: 0.5 }); // modulação neutra (×1)
    // gradual: no mesmo capítulo, um par e uma dimensão mudam no máximo 1,5 pelo caminho comum; o excesso é contido e contado
    for (let k = 0; k < 4; k++) AG.mudarRelacao('G', 'X', 'confianca', 1, 'conversa: elogiar', 1);
    expect(AG.R.G.X.confianca).toBe(1.5); expect(AG.exportar().evolucao.contidas).toBe(3); // a 2ª foi cortada pela metade; a 3ª e a 4ª, inteiras
    for (let k = 0; k < 4; k++) AG.mudarRelacao('G', 'X', 'confianca', 1, 'conversa: elogiar', 2);
    expect(AG.R.G.X.confianca).toBe(3); // no capítulo seguinte, mais 1,5
    // traição: muda de uma vez, sem limite, e fica marcada como transformadora
    const d = AG.mudarRelacao('G', 'X', 'confianca', -7, 'traição: Xis mentiu', 3, null, { transformador: true });
    expect(d).toBe(-7); expect(AG.R.G.X.confianca).toBe(-4); expect(AG.historicoRel.at(-1)).toMatchObject({ causa: 'traição: Xis mentiu', transformador: true, delta: -7 });
    // a cicatriz: por 8 capítulos, a confiança volta a 30%; depois, no ritmo normal
    AG.mudarRelacao('G', 'X', 'confianca', 1, 'conversa: desculpar-se', 5); expect(AG.R.G.X.confianca).toBe(-3.7);
    AG.mudarRelacao('G', 'X', 'confianca', -1, 'conversa: acusar', 6); expect(AG.R.G.X.confianca).toBe(-4.7); // na mesma direção da ferida, normal
    AG.mudarRelacao('G', 'X', 'confianca', 1, 'conversa: desculpar-se', 12); expect(AG.R.G.X.confianca).toBe(-3.7);
    expect(AG.exportar().evolucao).toMatchObject({ transformadores: 1, cicatrizadas: 1 });
    // o ponto de partida (papel inicial) não é evolução: entra inteiro
    AG.mudarRelacao('S', 'G', 'lealdade', 8, 'papel inicial', 0); expect(AG.R.S.G.lealdade).toBe(8);
    // convivência: quem dividiu cena no capítulo anterior se aproxima devagar (afeto 0,15 e intimidade 0,1, menos perto do máximo)
    AG.presenca.set('6:1', new Set(['G', 'M'])); AG.conviver(7);
    expect(AG.R.G.M.afeto).toBe(0.15); expect(AG.R.M.G.intimidade).toBe(0.1); expect(AG.historicoRel.at(-1).causa).toBe('convivência');
    AG.mudarRelacao('G', 'S', 'hostilidade', 4, 'papel inicial', 0); AG.presenca.set('7:1', new Set(['G', 'S'])); AG.conviver(8);
    expect(AG.R.G.S.afeto).toBe(0); // hostilidade entre os dois: a convivência não aproxima
    let n = 0; for (let c = 8; c < 40; c++) { AG.presenca.set(`${c}:1`, new Set(['G', 'M'])); AG.conviver(c + 1); n++; }
    expect(AG.R.G.M.afeto).toBeGreaterThan(3); expect(AG.R.G.M.afeto).toBeLessThan(4.5); // 33 capítulos juntos: devagar, e cada vez mais devagar

    // na obra: a mentira descoberta é traição (de uma vez); o resto muda aos poucos, e a convivência soma
    const o = M.escreverObra({ experimento: { coletivosNaTrama: false }, capitulos: 24, semente: 'r6', universo: 'jujutsu', palavras: 1500 }); const e = o.agentes.evolucao;
    expect(e.transformadores).toBeGreaterThan(0); expect(e.ultimosTransformadores.some((x) => /^traição: .* mentiu$/.test(x.causa) && x.dim === 'confianca' && x.pedido <= -3)).toBe(true); // −4 ou mais, modulado pela prudência
    expect(e.contidas).toBeGreaterThan(0); expect(e.conviveu).toBeGreaterThan(20);
    // sem a evolução (experimento), nada disso acontece
    const s0 = M.escreverObra({ capitulos: 8, semente: 'r6', universo: 'jujutsu', palavras: 1200, experimento: { coletivosNaTrama: false, semEvolucaoRelacional: true } }).agentes.evolucao;
    expect(s0).toMatchObject({ contidas: 0, transformadores: 0, conviveu: 0 });
  });
});
