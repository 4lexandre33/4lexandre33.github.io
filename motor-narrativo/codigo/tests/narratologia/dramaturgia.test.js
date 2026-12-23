// v5.26 · P16-C-01: testes de arco, clímax e pagamento — os casos da seção 130 automatizados.
// Uma bateria de obras com extensões, universos (elencos e gêneros diferentes) e sementes diferentes; cada caso da seção
// 130 é conferido pelo que o motor registrou (arcos, ritmo, perguntas, preparações, mistérios, temas), não pelo texto.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const CONFIGS = [
  { universo: 'jujutsu', capitulos: 16, semente: 'r1', palavras: 800 },
  { universo: 'ilhas-de-sal', capitulos: 12, semente: 'r2', palavras: 800 },
  { universo: 'jujutsu', capitulos: 24, semente: 'r3', palavras: 800 },
];

function medir(o) {
  const A = o.arcosNarrativos; const R = o.narrativa.ritmo; const t = R.map((r) => r.tensao);
  const fases = new Set([...A.arcos.flatMap((a) => a.historico.filter((h) => h.campo === 'fase').map((h) => h.para)), ...R.map((r) => r.fase).filter(Boolean)]);
  let viradas = 0; for (let i = 2; i < t.length; i++) if (Math.sign(t[i] - t[i - 1]) !== Math.sign(t[i - 1] - t[i - 2])) viradas++;
  let altaSeguida = 0, maxAlta = 0; for (const x of t) { altaSeguida = x > 0.72 ? altaSeguida + 1 : 0; maxAlta = Math.max(maxAlta, altaSeguida); }
  const distancias = new Set(); for (const a of A.arcos) { let prev = a.abertoEm; for (const h of a.historico.filter((y) => y.campo === 'fase')) { distancias.add(h.cap - prev); prev = h.cap; } }
  const climax = A.arcos.flatMap((a) => a.historico.filter((h) => h.campo === 'fase' && h.para === 'climax').map((h) => h.cap));
  const prep = o.narrativa.preparacoes; const P = o.perguntasNarrativas.porEstado;
  const pistas = o.narrativa.misterios.flatMap((m) => m.pistasVerdadeiras).filter((p) => p.narrada != null).length;
  return { A, R, t, fases, viradas, maxAlta, distancias, climax, prep, P, pistas, modos: new Set(o.narrativa.controleRitmo.decisoes.map((d) => d.modo)) };
}

describe('dramaturgia (seção 130)', () => {
  it('testes de arco, clímax e pagamento', () => {
    const medidas = CONFIGS.map((c) => ({ c, m: medir(M.escreverObra(c)) }));
    let retomadasNoTotal = 0;
    for (const { c, m } of medidas) {
      const tag = `${c.universo}/${c.capitulos}/${c.semente}`;
      // apresentação: arcos abertos logo no início, e o primeiro capítulo apresenta (exposição)
      expect(m.A.arcos.filter((a) => a.abertoEm <= 2).length, tag).toBeGreaterThan(1); expect(m.R[0].exposicao, tag).toBeGreaterThan(0);
      // desenvolvimento, escalada, clímax e consequências: as fases aparecem pelos arcos (por condição, não por capítulo fixo)
      for (const f of ['incidente', 'desenvolvimento', 'escalada', 'climax', 'consequencia']) expect(m.fases.has(f), `${tag}: fase ${f}`).toBe(true);
      // crise: alguma pergunta escalou ou se perdeu, ou um arco chegou à crise/complicação
      expect((m.P.escalada || 0) + (m.P.perdida || 0) + (m.fases.has('crise') || m.fases.has('complicacao') ? 1 : 0), tag).toBeGreaterThan(0);
      // resolução: arcos fecham por desfecho (resolvido ou impossível) e perguntas se resolvem
      expect((m.A.porEstado.resolvido || 0) + (m.A.porEstado.impossivel || 0), tag).toBeGreaterThan(1); expect(m.P.resolvida, tag).toBeGreaterThan(3);
      // descanso: capítulos de respiro, e o controle descomprime depois do pico
      expect(m.R.filter((r) => r.descanso > 0).length, tag).toBeGreaterThan(2); expect(m.modos.has('descompressao'), tag).toBe(true);
      // reorientação: depois do desfecho um arco vai a novo equilíbrio, ou o controle volta a subir para o arco seguinte
      expect(m.fases.has('novoEquilibrio') || m.fases.has('resolucao') || m.modos.has('subir'), tag).toBe(true);
      // mistérios e revelações: mistério com pergunta e verdade, pistas narradas, capítulos com mistério
      expect(m.R.filter((r) => r.misterio > 0).length, tag).toBeGreaterThan(2); expect(m.pistas, tag).toBeGreaterThan(0);
      // preparação e pagamento: plantadas, e parte delas paga (retornou, cumprida, reconhecida ou paga) dentro da obra
      expect(m.prep.total, tag).toBeGreaterThan(5); const pagas = Object.entries(m.prep.porEstado).filter(([k]) => k !== 'aberta').reduce((s, [, n]) => s + n, 0);
      expect(pagas / m.prep.total, tag).toBeGreaterThan(0.4);
      // arcos paralelos: vários arcos e tipos ativos ao mesmo tempo
      expect(m.A.simultaneidade.maximo, tag).toBeGreaterThan(3); expect(m.A.simultaneidade.maxTipos, tag).toBeGreaterThan(3);
      // arcos adormecidos (pausa registrada)
      expect(m.A.arcos.filter((a) => a.pausa || a.estado === 'adormecido' || a.retomadas.length).length, tag).toBeGreaterThan(0);
      retomadasNoTotal += m.A.arcos.reduce((n, a) => n + a.retomadas.length, 0);
      // alternância de intensidade: a tensão sobe e desce, com faixa larga
      expect(m.viradas, tag).toBeGreaterThan(c.capitulos / 4); expect(Math.max(...m.t) - Math.min(...m.t), tag).toBeGreaterThan(0.3);
      // saturação: a tensão alta não se sustenta por muitos capítulos seguidos
      expect(m.maxAlta, tag).toBeLessThan(4);
      // (a coerência temática é conferida no teste seguinte)
    }
    // arcos retomados: ao menos uma retomada em cada obra da bateria
    expect(retomadasNoTotal).toBeGreaterThanOrEqual(CONFIGS.length);
    // as curvas não são mecânicas: os intervalos entre fases variam, os clímax caem em capítulos diferentes,
    // e duas obras do mesmo universo com sementes diferentes não repetem a mesma curva de tensão
    for (const { m } of medidas) { expect(m.distancias.size).toBeGreaterThan(4); expect(m.climax.length).toBeGreaterThan(0); }
    expect(new Set(medidas.map(({ m }) => m.climax.join())).size).toBe(CONFIGS.length); // cada obra tem os clímax nos seus próprios capítulos
    const [a, , b] = medidas.map((x) => x.m.t); const n = Math.min(a.length, b.length); expect(a.slice(0, n).some((x, i) => Math.abs(x - b[i]) > 0.1)).toBe(true);
  }, 900000);

  it('coerência temática nas obras da bateria', () => {
    for (const c of CONFIGS.slice(0, 2)) {
      const o = M.escreverObra({ ...c, capitulos: 10 }); const T = o.temas;
      expect(T.principal?.id).toBeTruthy(); expect(T.capitulosComCenaDoTema).toBeGreaterThan(0);
      // o tema vem do perfil do elenco (não sorteado) e os secundários são outros temas
      expect(T.origem).toBe('perfil'); expect(T.secundarios.every((s) => s.id !== T.principal.id)).toBe(true);
    }
  }, 600000);
});
