// Programa MN · fase F (planejamento e personagens)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-F', () => {
  it('MN-F01 Planejador explica quando metas são incompatíveis sem inventar saída', () => {
    // final do caso Lara: irmão encontrado, dívida do barco paga, Lara escolhe se revela a origem
    const F = (o) => M.criarFinalAutoral({ final: [{ sujeito: 'irmao', predicado: 'encontrado' }, { sujeito: 'barco', predicado: 'divida_paga' }], derrota: [{ sujeito: 'lara', predicado: 'vivo', valor: false }],
      limites: [{ sujeito: 'caetano', predicado: 'vivo', valor: false, motivo: 'o autor não quer a morte de Caetano' }], irreversiveis: [{ predicado: 'vivo', de: false, para: true, motivo: 'sem ressurreição neste universo' }], ...o });
    expect(F().compatibilidade()).toEqual({ compativel: true, conflitos: [] });
    // incompatível: final que exige o que o limite proíbe, final contraditório, final que é derrota — com a explicação, sem saída inventada
    const c1 = F({ final: [{ sujeito: 'caetano', predicado: 'vivo', valor: false }] }).compatibilidade(); expect(c1.compativel).toBe(false);
    expect(c1.conflitos[0]).toMatchObject({ tipo: 'final_proibido', explicacao: expect.stringMatching(/o autor não quer a morte de Caetano/) });
    const c2 = F({ final: [{ sujeito: 'irmao', predicado: 'encontrado' }, { sujeito: 'irmao', predicado: 'encontrado', valor: false }] }).compatibilidade(); expect(c2.conflitos[0].tipo).toBe('final_contraditorio');
    const c3 = F({ final: [{ sujeito: 'lara', predicado: 'vivo', valor: false }] }).compatibilidade(); expect(c3.conflitos.map((c) => c.tipo)).toEqual(expect.arrayContaining(['final_e_derrota']));
    // num estado do mundo: pendente enquanto possível; impossível quando exige desfazer o irreversível
    const estado = (mundo) => (s, p) => mundo[`${s}.${p}`];
    const vivo = F({ final: [{ sujeito: 'irmao', predicado: 'vivo' }] });
    expect(vivo.avaliar(estado({ 'irmao.vivo': true })).viavel).toBe(true);
    const r = vivo.avaliar(estado({ 'irmao.vivo': false, 'lara.vivo': true }));
    expect(r.viavel).toBe(false); expect(r.finais[0].situacao).toBe('impossivel'); expect(r.diagnostico[0]).toMatch(/sem ressurreição neste universo/);
    // derrota e limite violado entram no diagnóstico; nenhuma condição nova aparece como "solução"
    const r2 = F().avaliar(estado({ 'lara.vivo': false, 'caetano.vivo': false }));
    expect(r2.viavel).toBe(false); expect(r2.diagnostico).toEqual(expect.arrayContaining([expect.stringMatching(/derrota já aconteceu/), expect.stringMatching(/limite autoral violado/)]));
    expect(r2.finais.map((f) => f.condicao)).toEqual(F().final); // o plano não inventou metas
    // estado em que tudo vale: final cumprido
    expect(F().avaliar(estado({ 'irmao.encontrado': true, 'barco.divida_paga': true, 'lara.vivo': true })).finais.every((f) => f.situacao === 'cumprida')).toBe(true);
  });
});

describe('MN-F02', () => {
  it('MN-F02 Cada cena serve objetivo rastreável e horizonte distante aceita alternativas', () => {
    const finais = [{ id: 'irmao', descricao: 'encontrar o irmão' }, { id: 'divida', descricao: 'pagar a dívida do barco' }];
    const P = M.criarPlanoHierarquico({ capitulos: 1000, porVolume: 100, porArco: 20, condicoesFinais: finais, horizonte: 5 });
    expect(P.volumes).toHaveLength(10); expect(P.arcos).toHaveLength(50);
    // horizonte próximo: capítulos 1–5 detalhados, seis cenas cada, cada cena com a mudança dramática e a cadeia até o final
    for (let c = 1; c <= 5; c++) { const cap = P.capitulo(c); expect(cap.cenas).toHaveLength(6);
      for (const s of cap.cenas) { expect(s.mudanca).toBeTruthy(); const cad = P.cadeia(s.id); expect(cad[0]).toBe(s.id + ':obj'); expect(['irmao', 'divida']).toContain(cad.at(-1)); expect(cad).toHaveLength(5); } } /* cena → capítulo → arco → volume → condição final */
    expect(P.capitulo(6)).toBeNull(); // além do horizonte, nada de cena fixa
    // horizonte distante: cada arco com pelo menos dois caminhos e sem caminho escolhido
    const longe = P.distantes(); expect(longe.length).toBe(49); for (const a of longe) { expect(a.alternativas.length).toBeGreaterThanOrEqual(2); expect(new Set(a.alternativas).size).toBe(2); expect(a.detalhe).toBeNull(); }
    // avançar: os próximos capítulos ganham cenas; o arco que entra no horizonte escolhe um caminho; os de depois continuam abertos
    P.avancar(19); expect(P.capitulo(23)).not.toBeNull(); expect(P.arcos[1].detalhe).toMatchObject({ caminho: P.arcos[1].alternativas[0], escolhidoNoCapitulo: 21 }); expect(P.arcos[5].detalhe).toBeNull();
    expect(P.horizonte()).toEqual({ de: 19, ate: 23 });
    // cada volume serve a uma condição do final, alternando entre as duas
    expect(P.volumes.map((v) => v.objetivo.serve).slice(0, 4)).toEqual(['irmao', 'divida', 'irmao', 'divida']);
  });
});

describe('MN-F03', () => {
  it('MN-F03 Dois agentes com informação diferente escolhem planos explicáveis', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } }, epistemicaEstrita: true });
    for (const p of ['A', 'B']) N.emitir('mudar_estado', { objeto: N.pers(p), atributo: 'dinheiro', valor: 3 });
    const molde = M.criarClasseDePersonagem('ladra', { valores: { liberdade: 80, seguranca: 50 }, autocontrole: 50 });
    const fa = molde.instanciar('ana'); const fb = molde.instanciar('bia');
    // só Ana sabe da passagem secreta e do guarda corrupto; Bia não sabe de nada
    N.emitir('saber', { agente: 'A', fato: 'passagem_secreta_ate_mapa' }); N.emitir('saber', { agente: 'A', fato: 'guarda_de_mapa_aceita_suborno' });
    const obj = { tipo: 'obter', alvo: 'mapa' }; const a = M.gerarAlternativas(N, 'A', fa, obj); const b = M.gerarAlternativas(N, 'B', fb, obj);
    expect(a.geradas).toEqual(expect.arrayContaining(['pegar mapa pela passagem secreta', 'subornar o guarda de mapa'])); expect(a.naoConsiderou).toEqual([]);
    expect(b.geradas).not.toContain('pegar mapa pela passagem secreta'); expect(b.naoConsiderou.map((x) => [x.maneira, x.premissa])).toEqual([['subornar o guarda de mapa', 'guarda_de_mapa_aceita_suborno'], ['pegar mapa pela passagem secreta', 'passagem_secreta_ate_mapa']]);
    // planos diferentes e explicáveis: Ana usa o que sabe; Bia escolhe entre o que pode pensar
    expect(a.plano.maneira).toBe('pegar mapa pela passagem secreta'); expect(a.plano.sustentadaPor).toBe('passagem_secreta_ate_mapa'); expect(a.plano.conta.ganhos.length).toBeGreaterThan(0);
    expect(b.plano.maneira).not.toBe(a.plano.maneira); expect(b.plano.sustentadaPor).toBeNull(); expect(b.infactiveis.map((x) => x.acao)).toContain('comprar mapa'); // sem dinheiro: gerada, mas infactível
    // custo conta: com dinheiro suficiente Bia passa a poder comprar, e a conta explica por quê
    N.emitir('mudar_estado', { objeto: N.pers('B'), atributo: 'dinheiro', valor: 9 }); const b2 = M.gerarAlternativas(N, 'B', fb, obj); expect(b2.factiveis.map((x) => x.acao)).toContain('comprar mapa');
    // intenção assumida soma bônus declarado e pode decidir
    const fi = molde.instanciar('bia2', { intencoes: ['esperar'] }); const bi = M.gerarAlternativas(N, 'B', fi, obj, { bonusIntencao: 50 }); expect(bi.plano).toMatchObject({ maneira: 'esperar uma chance de ter mapa', intencao: true });
    // objetivo sem maneiras no catálogo: nenhum plano, sem inventar
    expect(M.gerarAlternativas(N, 'A', fa, { tipo: 'voar', alvo: 'lua' }).plano).toBeNull();
  });
});
