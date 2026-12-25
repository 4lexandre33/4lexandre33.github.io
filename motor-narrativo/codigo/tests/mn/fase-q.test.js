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

describe('MN-Q02', () => {
  it('MN-Q02 Entregar e receber equivalentes atualizam uma vez, nome ambíguo impede confirmação', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, C: { nome: 'Caetano' } } }); N.emitir('mover', { agente: 'L', local: 'cais' }); N.emitir('mover', { agente: 'C', local: 'cais' });
    N.emitir('pegar', { agente: 'L', objeto: { lugar: 'cais', nome: 'chave' } }); const chave = Object.keys(N.estado.posse).find((k) => N.entidadePorId(k).nome === 'chave');
    // "Lara entrega a chave a Caetano" e "Caetano recebe a chave de Lara" no mesmo capítulo: um evento só, posse muda uma vez
    const a = M.transferir(N, { tipo: 'entregar', quem: 'L', para: 'C', objeto: 'chave' }); expect(a).toMatchObject({ ok: true, confirmado: true, repetido: false });
    const b = M.transferir(N, { tipo: 'receber', quem: 'C', de: 'L', objeto: chave }); expect(b).toMatchObject({ ok: true, evento: a.evento, repetido: true });
    expect(N.eventos.filter((e) => e.tipo === 'transferir')).toHaveLength(1); expect(N.estado.posse[chave]).toBe(N.pers('C'));
    // direção: Lara já não tem a chave, então não pode entregá-la de novo num novo relato (outra referência)
    expect(M.transferir(N, { tipo: 'entregar', quem: 'L', para: 'C', objeto: chave, ref: 'outra cena' })).toMatchObject({ ok: false, motivo: expect.stringMatching(/não tem o objeto/) });
    // nome ambíguo: Caetano tem duas "moedas"; entregar "moeda" sem dizer qual não confirma e devolve os candidatos
    N.emitir('pegar', { agente: 'C', objeto: { lugar: 'cais', nome: 'moeda' } }); N.emitir('pegar', { agente: 'C', objeto: { lugar: 'farol', nome: 'moeda' } });
    const amb = M.transferir(N, { tipo: 'entregar', quem: 'C', para: 'L', objeto: 'moeda' }); expect(amb).toMatchObject({ ok: false, confirmado: false, ambiguo: true }); expect(amb.candidatos).toHaveLength(2);
    expect(N.eventos.filter((e) => e.tipo === 'transferir')).toHaveLength(1); // nada foi transferido
    const certa = M.transferir(N, { tipo: 'entregar', quem: 'C', para: 'L', objeto: amb.candidatos[1] }); expect(certa.confirmado).toBe(true); expect(N.estado.posse[amb.candidatos[1]]).toBe(N.pers('L')); expect(N.estado.posse[amb.candidatos[0]]).toBe(N.pers('C'));
    expect(M.transferir(N, { tipo: 'entregar', quem: 'L', para: 'C', objeto: 'espada' })).toMatchObject({ ok: false, motivo: 'L não tem "espada"' });
  });
});

describe('MN-Q05', () => {
  /* núcleo mínimo: medirInteresse só lê N.eventos (eventos confirmados com instante, papéis e efeitos) */
  let seq = 0; const ev = (cap, cena, tipo, papeis = {}, efeitos = []) => ({ id: 'e' + (++seq), tipo, papeis, efeitos, instante: { cap, cena } });
  it('MN-Q05 Cena tranquila altera expectativa ou relação, estagnação detectada sem forçar luta', () => {
    const eventos = [
      ev(1, 1, 'mudar_relacao', { agente: 'L', paciente: 'O', delta: -2 }, [{ tipo: 'relacao', sujeito: 'L', objeto: 'O', valor: -2 }]), /* calma, muda relação */
      ev(1, 2, 'objetivo', { agente: 'L', estado: 'falhou' }), /* calma, muda expectativa */
      ev(2, 1, 'ferir', { agente: 'O', paciente: 'L' }, [{ tipo: 'fisico', sujeito: 'L' }]), /* risco */
      ev(3, 1, 'passear', { agente: 'L' }), ev(3, 2, 'mover', { agente: 'L' }), /* calmas vazias */
      ev(4, 1, 'passear', { agente: 'O' }), ev(5, 1, 'mover', { agente: 'O' }), ev(6, 1, 'agir_fora_de_cena', { agente: 'C' }),
      ev(7, 1, 'contar', { agente: 'C', paciente: 'L', fato: 'carta' }, [{ tipo: 'sabe', sujeito: 'L', objeto: 'carta' }]), ev(8, 1, 'mudar_relacao', { agente: 'C', paciente: 'L' }), ev(9, 1, 'passear', { agente: 'C' }),
    ];
    const r = M.medirInteresse({ eventos }, { genero: 'romance', janela: 3 });
    const cls = Object.fromEntries(r.cenas.map((s) => [`${s.cap}:${s.cena}`, s.classe]));
    expect(cls).toMatchObject({ '1:1': 'tranquila-com-funcao', '1:2': 'tranquila-com-funcao', '2:1': 'risco', '3:1': 'tranquila-vazia' });
    expect(r.cenas.find((s) => s.cap === 1 && s.cena === 1).funcoes).toEqual(['relacao']); expect(r.cenas.find((s) => s.cap === 1 && s.cena === 2).funcoes).toEqual(['expectativa']);
    expect(r.cenas.some((s) => s.cap === 6)).toBe(false); /* fora de cena não conta como cena */
    const [j1, j2, j3] = r.janelas;
    expect(j1).toMatchObject({ de: 1, ate: 3, estagnada: false }); /* tem risco e calmas com função */
    expect(j2).toMatchObject({ de: 4, ate: 6, estagnada: true, tranquilasVazias: 2, mudou: [] }); /* o capítulo 6 só tem bastidor */ /* parada */
    expect(j2.recomendacoes.map((x) => x.alavanca)[0]).toBe('relacao'); /* romance: alavanca de maior peso primeiro */
    expect(JSON.stringify(j2.recomendacoes)).not.toMatch(/lut|comb|ataq|ferir|briga/i); /* nunca força luta */
    expect(j3).toMatchObject({ estagnada: false, risco: 0 }); /* negativo: janela calma, sem luta, que muda informação e relação não é estagnada */
    expect(r.decisoes).toEqual([expect.objectContaining({ janela: '4-6', decisao: 'estagnada', efeito: 'sugerir relacao (sem combate)' })]);
    /* gênero muda a pesagem: os mesmos eventos de mistério sugerem revelação primeiro, e romance pesa mais a cena de relação */
    const rm = M.medirInteresse({ eventos }, { genero: 'misterio', janela: 3 }); expect(rm.janelas[1].recomendacoes[0].alavanca).toBe('revelacao');
    expect(r.cenas[0].interesse).toBeGreaterThan(rm.cenas[0].interesse); expect(M.medirInteresse({ eventos }, { genero: 'inexistente' }).genero).toBe('neutro');
  });
  it('MN-Q05 exercício no gerador real: janelas medidas, nenhuma estagnada, custo baixo e determinismo', () => {
    const o = M.escreverObra({ universo: 'ilhas-de-sal', semente: 'q05', capitulos: 9, palavras: 600 });
    const t0 = performance.now(); const r = M.medirInteresse(o.nucleoAPI, { genero: 'aventura' }); const ms = performance.now() - t0;
    expect(r.janelas.map((j) => [j.de, j.ate])).toEqual([[1, 3], [4, 6], [7, 9]]); expect(r.janelas.every((j) => !j.estagnada && j.cenas > 0 && j.ritmo > 0)).toBe(true);
    expect(r.janelas.reduce((t, j) => t + j.tranquilasComFuncao, 0)).toBeGreaterThan(0); expect(ms).toBeLessThan(200);
    expect(JSON.stringify(M.medirInteresse(o.nucleoAPI, { genero: 'aventura' }))).toBe(JSON.stringify(r));
  }, 120000);
});
