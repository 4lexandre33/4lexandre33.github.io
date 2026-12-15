// v4.29 · P15-F: observabilidade — rastreio frase → sintaxe → evento → intenção → cena → arco, e inspetor por capítulo
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('P15-F-01', () => {
  it('rastreio frase → sintaxe → evento → intenção → arco', () => {
    const o = M.escreverObra({ capitulos: 6, semente: 'rastreio-f', palavras: 900, plano: [] }); // sem plano fixo: todo arco é decidido
    let n = 0, comEvento = 0; const niveis = {};
    for (let c = 1; c <= o.capitulos.length; c++) {
      const cap = o.capitulos[c - 1];
      cap.frases.forEach((f, i) => {
        const r = M.rastrear(o, c, i); n++;
        expect(r.erro).toBeUndefined();
        expect(r.sintaxe?.funcaoLida, f.texto).toBeTruthy();
        if (f.ev?.length) { comEvento++; expect(r.eventos.map((e) => e.id)).toEqual(f.ev); }
        expect(r.cena, f.texto).toBeTruthy(); expect(r.arco.cenas).toContain(r.cena.tipo);
        expect(r.intencao, f.texto).toBeTruthy();
        expect(r.decisao, f.texto).toBeTruthy(); niveis[r.decisao.nivel] = (niveis[r.decisao.nivel] || 0) + 1;
        // o arco leva à decisão do protagonista: escolha, opções com utilidade e plano
        expect(r.arco.decisao.decisor).toBe('protagonista'); expect(r.arco.decisao.escolha).toBe(r.arco.tipo); expect(r.arco.decisao.opcoes.length).toBeGreaterThan(1);
      });
    }
    expect(comEvento / n).toBeGreaterThan(0.85);
    expect(Object.keys(niveis)).toEqual(expect.arrayContaining(['cena']));
    console.log('rastreio:', { frases: n, comEvento, decisaoPorNivel: niveis });
  }, 300000);
});

describe('P15-F-02', () => {
  it('inspetor de mundo, agentes e candidatos no site', () => {
    const o = M.escreverObra({ capitulos: 14, semente: 'inspetor', palavras: 800, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} });
    for (const n of [1, 7, 14]) {
      const x = o.inspecionar(n); expect(x?.cap, `cap ${n}`).toBe(n);
      const g = x.mundo.personagens.find((p) => p.nome === 'Gojo'); expect(g).toBeTruthy(); expect(typeof g.vivo).toBe('boolean');
      expect(x.agentes.some((a) => a.id === 'G' && a.intencao)).toBe(true);
      expect(x.candidatos.recusadas).toBe(Object.values(x.candidatos.porMotivo).reduce((s, v) => s + v, 0)); expect(x.candidatos.amostra.length).toBeLessThanOrEqual(8);
      expect(x.candidatos.recusadas).toBeGreaterThan(0);
    }
    expect(o.inspecionar(14).candidatos.aceitas).toBeGreaterThan(20);
    // o capítulo 1 já saiu da memória (12 últimos) e volta do frio; a obra em JSON leva os 12 últimos para o site
    expect(o.observabilidade.inspetor.map((x) => x.cap)).toEqual([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
    const json = JSON.parse(JSON.stringify(o)); expect(json.observabilidade.inspetor[11].mundo.personagens.length).toBeGreaterThan(3);
    // o retrato é o mundo daquele capítulo (não o atual): o número de eventos cresce de um capítulo para o outro
    expect(o.inspecionar(7).mundo.eventos).toBeLessThan(o.inspecionar(14).mundo.eventos);
  }, 300000);
});
