// v4.44 · P03-G: inversão do fluxo como padrão — o evento é planejado e validado no núcleo antes da frase
// (sem experimento: é o fluxo da obra). `fluxoAntigo` reproduz o fluxo da v4.43 para o A/B.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const o = M.escreverObra({ capitulos: 4, semente: 'fluxo-g', palavras: 1000 });
const N = o.nucleoAPI; const frases = o.capitulos.flatMap((c) => c.frases);

describe('P03-G', () => {
  it('cena planejada como eventos antes de qualquer frase', () => {
    // a cena existe no núcleo antes da primeira frase dela (iniciar_cena), e cada ação da frase é um plano validado
    for (const c of o.capitulos) {
      const ini = N.eventosDoCapitulo?.(c.numero)?.filter((e) => e.tipo === 'iniciar_cena') ?? [];
      expect(ini.length, `cap ${c.numero}`).toBeGreaterThan(0);
    }
    // nenhuma frase cria evento próprio: todo evento apontado vem do plano da frase ou do plano da cena
    expect(frases.filter((f) => f.evOrigem === 'propria')).toEqual([]);
    expect(frases.filter((f) => f.evOrigem === 'plano').length).toBeGreaterThan(10);
    for (const f of frases.filter((x) => x.evOrigem === 'plano')) for (const id of f.ev) { const e = N.eventoPorId(id) || N.buscarEvento(id); expect(e, id).toBeTruthy(); expect(e.violacoes || []).toEqual([]); }
  }, 120000);

  it('realização textual a partir dos eventos planejados', () => {
    // cada frase com conteúdo aponta o evento que realiza; o plano só é confirmado com a frase, então não sobra elíptico
    expect(frases.filter((f) => f.tipo !== 'quebra' && !f.ev).length / frases.length).toBeLessThan(0.1);
    expect(o.capitulos.flatMap((c) => c.elipticos || []).flatMap((x) => x.eventos)).toEqual([]);
    // os eventos das frases estão no instante da cena delas
    for (const c of o.capitulos) for (const f of c.frases.filter((x) => x.evOrigem === 'plano')) for (const id of f.ev) { const e = N.eventoPorId(id) || N.buscarEvento(id); expect(e.instante.cap).toBe(c.numero); }
  });

  it('verificação de correspondência texto × eventos', () => {
    // a frase não desdiz o evento que aponta (pegou × largou, acendeu × apagou, abriu × fechou sobre o mesmo objeto)
    const nomeObj = (e) => { const x = e.papeis?.objeto ?? e.papeis?.paciente; return x && (N.entidadePorId?.(x)?.nome ?? null); };
    let checadas = 0;
    for (const f of frases.filter((x) => x.evOrigem === 'plano')) for (const id of f.ev) { const e = N.eventoPorId(id) || N.buscarEvento(id); const nm = nomeObj(e); if (!nm) continue; checadas++; expect(M.contradizEvento(f.texto, { tipo: e.tipo, objetoNome: nm }), f.texto).toBe(false); }
    expect(checadas).toBeGreaterThan(0);
    // relatório de cobertura por cena: planejados = contados + elípticos
    for (const c of o.capitulos) { expect(c.coberturaPorCena.length).toBeGreaterThan(0); for (const x of c.coberturaPorCena) expect(x.planejados).toBe(x.contados + x.elipticos); }
  });

  it('A/B da inversão contra o fluxo atual', () => {
    // amostra pequena e fixa (a medida completa está em PROGRESSO.md: 96 obras de 8 capítulos e 36 de 40); o mesmo avaliador
    const med = (a) => a.reduce((s, x) => s + x, 0) / a.length; const R = { novo: { nova: [], multi: [], ms: 0, ev: 0 }, antigo: { nova: [], multi: [], ms: 0, ev: 0 } };
    for (const s of ['ab-1', 'ab-2']) for (const [k, exp] of [['novo', { decisaoJunta: true, semPragmatica: true }], ['antigo', { fluxoAntigo: true, semPragmatica: true }]]) { // v4.93: a pragmática (P08-C-03) fica fora, para medir só a inversão do fluxo // v4.56: o fluxo invertido da v4.44 (a decisão separada, padrão desde a v4.56, tem o seu A/B em PROGRESSO.md)
      const t0 = Date.now(); const ob = M.escreverObra({ capitulos: 3, semente: s, palavras: 900, experimento: exp }); R[k].ms += Date.now() - t0; R[k].ev += ob.nucleoAPI.totalEventos();
      for (const c of ob.capitulos) { R[k].nova.push(M.avaliarQualidade(c.texto).nota); R[k].multi.push(M.pontuarCapitulo(c, { ocorrencias: M.criticarCapitulo(c, {}), pesos: M.PESOS_INICIAIS }).total); }
    }
    // os dois fluxos geram textos diferentes; o novo não piora além do ruído desta amostra
    expect(med(R.novo.nova)).toBeGreaterThan(med(R.antigo.nova) - 1); expect(med(R.novo.multi)).toBeGreaterThan(med(R.antigo.multi) - 1);
    // custos registrados: tempo e eventos no núcleo dos dois lados
    for (const k of ['novo', 'antigo']) { expect(R[k].ms).toBeGreaterThan(0); expect(R[k].ev).toBeGreaterThan(0); }
    expect(R.novo.ev / R.antigo.ev).toBeLessThan(1.5);
  }, 240000);
});
