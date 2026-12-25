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

describe('MN-Q03', () => {
  it('MN-Q03 Ouvir mentira não torna fato verdadeiro e suspeita não vira conhecimento', () => {
    const N = M.criarNucleo({ personagens: { O: { nome: 'Orestes' }, L: { nome: 'Lara' }, C: { nome: 'Caetano' } }, epistemicaEstrita: true });
    N.emitir('saber', { agente: 'O', fato: 'orestes_furou_o_barco' }); const st = (q, f) => M.estatutoEpistemico(N, q, f);
    // mentira: Lara crê no falso; o falso não fica verdadeiro no mundo e ninguém passa a sabê-lo
    M.atoDeFala(N, { tipo: 'afirmar', quem: 'O', para: 'L', conteudo: 'o_barco_bateu_na_pedra', verdade: 'orestes_furou_o_barco' });
    expect(st('L', 'o_barco_bateu_na_pedra')).toMatchObject({ verdadeNoMundo: false, sabe: false, registro: { estado: 'ativa' } }); expect(st('L', 'orestes_furou_o_barco').sabe).toBe(false);
    // afirmar verdade que sabe: o ouvinte passa a saber
    M.atoDeFala(N, { tipo: 'afirmar', quem: 'O', para: 'C', conteudo: 'orestes_furou_o_barco' }); expect(st('C', 'orestes_furou_o_barco')).toMatchObject({ verdadeNoMundo: true, sabe: true });
    // pergunta com pressuposição: hipótese, não saber ("onde você escondeu o mapa?" pressupõe que há mapa escondido)
    M.atoDeFala(N, { tipo: 'perguntar', quem: 'C', para: 'L', conteudo: 'onde está o mapa?', pressupoe: 'mapa_escondido' }); expect(st('L', 'mapa_escondido')).toMatchObject({ sabe: false, registro: { tipo: 'hipotese' } });
    // silêncio: nada é transmitido; com desconfiança fica suspeita, que não vira saber
    expect(M.atoDeFala(N, { tipo: 'silenciar', quem: 'O', para: 'L', conteudo: 'orestes_furou_o_barco' })).toEqual({ evento: null, efeito: 'nada transmitido' });
    M.atoDeFala(N, { tipo: 'silenciar', quem: 'O', para: 'L', conteudo: 'orestes_furou_o_barco', desconfia: true }); expect(st('L', 'suspeita:orestes_furou_o_barco')).toMatchObject({ sabe: false, registro: { tipo: 'hipotese' } }); expect(st('L', 'orestes_furou_o_barco').sabe).toBe(false);
    M.atoDeFala(N, { tipo: 'suspeitar', quem: 'L', conteudo: 'orestes_furou_o_barco' }); expect(st('L', 'orestes_furou_o_barco')).toMatchObject({ sabe: false, registro: { tipo: 'hipotese' } }); // suspeitar do certo ainda não é saber
    // compromisso: quem promete fica comprometido; ninguém passa a saber que vai acontecer
    M.atoDeFala(N, { tipo: 'prometer', quem: 'C', para: 'L', conteudo: 'devolver_o_barco' }); expect(st('C', 'promete:devolver_o_barco')).toMatchObject({ registro: { tipo: 'intencao' }, verdadeNoMundo: false });
    expect(() => M.atoDeFala(N, { tipo: 'cantar' })).toThrow(/desconhecido/);
  });
});

describe('MN-Q01', () => {
  it('MN-Q01 Dez variantes de matar separam intenção, negação, relato, sonho, hipótese e resultado', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, R: { nome: 'Rui' } } });
    N.registrarAcao('matar', { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'vivo', valor: false }] });
    const ev = N.eventoPorId(N.emitir('matar', { agente: 'A', paciente: 'R' }));
    const pares = [['sucesso', 'Ana matou Rui.'], ['tentativa', 'Ana tentou matar Rui.'], ['falha', 'Ana tentou matar Rui, sem conseguir.'], ['negado', 'Ana não matou Rui.'], ['intencao', 'Ana pretendia matar Rui.'],
      ['desejo', 'Ana queria matar Rui.'], ['relato', 'Caetano disse que Ana matou Rui.'], ['sonho', 'Ana sonhou que matou Rui.'], ['hipotese', 'Se Ana matasse Rui, tudo mudaria.'], ['possivel', 'Ana podia matar Rui.']];
    const v = pares.map(([r]) => M.compilarEvento(N, ev, { resultado: r, fonte: 'Caetano' }));
    // dez leituras distintas, cada uma a esperada
    expect(v.map((x) => M.lerProposicao(x.principal))).toEqual(pares.map((p) => p[1])); expect(new Set(v.map((x) => M.lerProposicao(x.principal))).size).toBe(10);
    // dez proposições distintas em (polaridade, modalidade, atitude) — intenção e desejo não se confundem, relato e sonho também não
    expect(new Set(v.map((x) => `${x.principal.polaridade}|${x.principal.modalidade}|${x.principal.atitude ?? ''}`)).size).toBe(10);
    // só o resultado realizado põe a morte no mundo; nos outros nove, nenhum fato de morte
    expect(v.map((x) => x.efeitos.length)).toEqual([1, 0, 0, 0, 0, 0, 0, 0, 0, 0]); expect(v[0].efeitos[0]).toMatchObject({ sujeito: 'Rui', predicado: 'fisico', modalidade: 'realizado' });
    // pares mínimos: trocar só a modalidade muda a leitura e o efeito, nunca os participantes
    for (const x of v) expect(x.principal.argumentos).toEqual({ agente: 'Ana', paciente: 'Rui' });
    expect(v.every((x) => M.validarDominio('Fato', { sujeito: 'Rui', predicado: 'morto', polaridade: x.principal.polaridade, modalidade: x.principal.modalidade, fonte: ev.id }).ok !== false)).toBe(true);
  });
});
