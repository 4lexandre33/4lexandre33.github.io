// v5.27 · P15-D-01: orçamentos adaptativos por subsistema (agentes, cascata, revisão) com comportamento seguro.
// O relógio é injetado para que o estouro seja determinístico.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const base = { capitulos: 8, semente: 'r1', universo: 'jujutsu', palavras: 800 };
const hs = (o) => o.capitulos.map((c) => M.hashTexto(c.texto));
/** cada medição custa `custo(n)` ms, onde n conta as medições (duas leituras do relógio por medição) */
const relogioDe = (custo) => { let t = 0, k = 0; return () => { k++; if (k % 2 === 0) t += custo(k / 2); return t; }; };

describe('orçamentos adaptativos (seção 68)', () => {
  it('orçamentos adaptativos por subsistema com comportamento seguro', () => {
    const livre = M.escreverObra(base);
    // orçamento folgado: nada estoura, nada degrada, o texto é o mesmo de sem orçamento
    const folgado = M.escreverObra({ ...base, orcamentos: { agentes: 1e5, cascata: 1e5, revisao: 1e5 } });
    expect(hs(folgado)).toEqual(hs(livre)); expect(folgado.observabilidade.orcamentos.registro).toEqual([]);
    expect(livre.observabilidade.orcamentos).toBeNull();

    // orçamento estourado sempre: desce um nível por capítulo até o mais baixo, registra cada degradação e nunca para
    const op = { ...base, orcamentos: { agentes: 10, cascata: 10, revisao: 10 }, relogioOrcamento: relogioDe(() => 40) };
    const caro = M.escreverObra(op); const O = caro.observabilidade.orcamentos;
    expect(caro.capitulos).toHaveLength(8); expect(caro.capitulos.every((c) => c.texto && c.palavras > 100)).toBe(true);
    expect(O.niveis).toEqual({ agentes: 2, cascata: 2, revisao: 2 });
    for (const s of M.SUBSISTEMAS_ORCAMENTO) {
      const r = O.registro.filter((x) => x.subsistema === s);
      expect(r.slice(0, 2).map((x) => [x.cap, x.de, x.para])).toEqual([[1, 0, 1], [2, 1, 2]]);
      expect(r[0]).toMatchObject({ gasto: 40, orcamento: 10, motivo: 'estourou o orçamento', efeito: M.DEGRADACAO[s][1] });
      expect(r.slice(2).every((x) => x.de === 2 && x.para === 2 && /nível mais baixo/.test(x.motivo))).toBe(true);
      expect(O.porSubsistema[s]).toMatchObject({ estouros: 8, medicoes: 8, gastoMedio: 40 });
    }
    // degradar é fazer menos, nunca corromper: o salvo é válido e a retomada de um checkpoint sai idêntica
    expect(M.validarSalvo(M.salvarObra(caro, op)).ok).toBe(true);
    let ck = null; const ctl = { checkpoint: false, parar: false };
    const it1 = M.gerarObra({ ...op, relogioOrcamento: relogioDe(() => 40), controle: ctl, aoCheckpoint: (c) => { ck = c; } });
    const c1 = it1.next().value; const c2 = it1.next().value; ctl.checkpoint = ctl.parar = true; it1.next();
    const salvo = { tipo: 'motor-narrativo/obra', versaoSalvo: 1, opcoes: op, capitulosPlanejados: 8, capitulosGerados: 2, hashes: [c1, c2].map((c) => M.hashTexto(c.texto)), capitulos: [], checkpoint: JSON.parse(JSON.stringify(ck)) };
    const resto = [...M.retomarObra(salvo, M.gerarObra, { relogioOrcamento: relogioDe(() => 40) })].map((c) => M.hashTexto(c.texto));
    expect([...salvo.hashes, ...resto]).toEqual(hs(caro));

    // adaptativo: caro nos 3 primeiros capítulos, barato depois → degrada e depois volta, um nível por vez
    const volta = M.escreverObra({ ...base, capitulos: 10, orcamentos: { agentes: 10 }, relogioOrcamento: relogioDe((n) => (n <= 3 ? 40 : 1)) }).observabilidade.orcamentos;
    expect(volta.registro.map((x) => [x.cap, x.de, x.para])).toEqual([[1, 0, 1], [2, 1, 2], [3, 2, 2], [6, 2, 1], [9, 1, 0]]);
    expect(volta.registro[3].motivo).toBe('3 capítulos dentro do orçamento'); expect(volta.niveis.agentes).toBe(0);

    // orçamento inválido é recusado com motivo
    expect(M.validarOrcamentos({ agentes: -1, memoria: 5, revisao: NaN }).erros).toEqual(['orçamento de agentes deve ser um número de 0 a 600000 ms (recebido: -1)', 'subsistema sem orçamento: memoria (conhecidos: agentes, cascata, revisao)', 'orçamento de revisao deve ser um número de 0 a 600000 ms (recebido: NaN)']);
    expect(() => M.escreverObra({ ...base, capitulos: 1, orcamentos: { agentes: -1 } })).toThrow(/orçamentos inválidos/);
  }, 900000);
});
