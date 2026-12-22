// v5.11 · P18-E-01 (seção 148): acordo como entidade do núcleo, com pendência no canal obrigatório da memória
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('acordos, reciprocidade e negociação', () => {
  it('acordo como entidade do núcleo', () => {
    const N = M.criarNucleo({ universo: 'teste' }); const MEM = M.criarMemoria({ nucleo: N }); const PEN = M.criarPendenciasDeAcordo(N, MEM);
    expect([...M.ESTADOS_ACORDO]).toEqual(['proposto', 'aceito', 'em_curso', 'cumprido', 'quebrado', 'renegociado', 'vencido']);
    N.definirInstante({ cap: 1 });
    // proposta: partes, prestação, contrapartida, prazo, garantia e testemunhas, como entidade de classe 'acordo'
    const ev = N.emitir('propor_acordo', { agente: 'Tomé', destinatario: 'Lia', acordo: 'conserto do barco', prestacao: 'consertar o barco', contrapartida: 'três redes de pesca', prazo: 5, garantia: 'a palavra do pai' }, { testemunhas: ['Bento'] });
    let a = M.acordo(N, 'conserto do barco'); expect(N.entidadePorId(a.id).classe).toBe('acordo');
    expect(a).toMatchObject({ partes: ['Tomé', 'Lia'], proponente: 'Tomé', prazo: 5, testemunhas: ['Bento'], estado: 'proposto', garantias: [{ de: 'Tomé', oque: 'a palavra do pai' }] });
    expect(a.prestacoes).toEqual([{ de: 'Tomé', para: 'Lia', oque: 'consertar o barco', feita: false, cap: null, contrapartida: false }, { de: 'Lia', para: 'Tomé', oque: 'três redes de pesca', feita: false, cap: null, contrapartida: true }]);
    expect(a.historico[0]).toMatchObject({ estado: 'proposto', evento: ev, por: 'Tomé' });
    // só uma parte aceita (pré-condição do núcleo); proposto ainda não é pendência
    expect(N.previa('aceitar_acordo', { agente: 'Bento', acordo: 'conserto do barco' })).toEqual(['parte_acordo']);
    expect(PEN.sincronizar(1)).toMatchObject({ gravadas: 0 }); expect(N.consultas.acordosPendentes()).toEqual([]);
    N.emitir('aceitar_acordo', { agente: 'Lia', acordo: 'conserto do barco' }, { testemunhas: ['Caio'] });
    a = M.acordo(N, 'conserto do barco'); expect(a.estado).toBe('aceito'); expect(a.testemunhas).toEqual(['Bento', 'Caio']);
    // pendência no canal obrigatório: as duas partes guardam o acordo como episódio pendente, que volta em qualquer consulta
    expect(PEN.sincronizar(1)).toMatchObject({ gravadas: 2 }); expect(PEN.sincronizar(1)).toMatchObject({ gravadas: 2 });
    for (let i = 0; i < 40; i++) MEM.gravar('Tomé', { cap: 2, oque: 'pescou no cais ' + i, tema: 'pesca', importancia: 0.3 });
    const lembra = MEM.recuperar('Tomé', { cap: 3, texto: 'pescou no cais' }, { limite: 3 });
    expect(lembra.some((x) => x.ep.acordo === a.id && x.ep.pendente)).toBe(true); expect(lembra.find((x) => x.ep.acordo === a.id).ep.oque).toMatch(/deve consertar o barco; espera três redes de pesca até o capítulo 5/);
    expect(N.consultas.acordosPendentes({ cap: 3 })[0]).toMatchObject({ nome: 'conserto do barco', restam: 2, falta: [{ de: 'Tomé', oque: 'consertar o barco' }, { de: 'Lia', oque: 'três redes de pesca' }] });
    // cumprir: em curso, depois cumprido; a pendência sai do canal
    N.definirInstante({ cap: 3 }); N.emitir('cumprir_prestacao', { agente: 'Tomé', acordo: 'conserto do barco' }); expect(M.acordo(N, 'conserto do barco').estado).toBe('em_curso');
    N.emitir('cumprir_prestacao', { agente: 'Lia', acordo: 'conserto do barco' }); a = M.acordo(N, 'conserto do barco'); expect(a.estado).toBe('cumprido'); expect(a.prestacoes.every((x) => x.feita && x.cap === 3)).toBe(true);
    expect(PEN.sincronizar(3)).toMatchObject({ resolvidas: 2 }); expect(MEM.recuperar('Tomé', { cap: 4, texto: 'pescou no cais' }, { limite: 3 }).some((x) => x.ep.acordo === a.id && x.ep.pendente)).toBe(false);
    // transição inválida não muda nada e fica no histórico como recusa
    N.emitir('renegociar_acordo', { agente: 'Tomé', acordo: 'conserto do barco', prazo: 9 }); expect(M.acordo(N, 'conserto do barco').historico.at(-1)).toMatchObject({ recusado: 'renegociar', estado: 'cumprido' });
    // quebrar, com quem quebrou; renegociar, com os termos de antes; vencer pelo prazo; aderir e dar garantia
    N.emitir('propor_acordo', { agente: 'Caio', destinatario: 'Lia', acordo: 'trégua', prestacao: 'não pescar no recife', contrapartida: 'não pescar na baía', prazo: 10 }); N.emitir('aceitar_acordo', { agente: 'Lia', acordo: 'trégua' });
    N.emitir('quebrar_acordo', { agente: 'Caio', acordo: 'trégua', motivo: 'a fome apertou' }); expect(M.acordo(N, 'trégua')).toMatchObject({ estado: 'quebrado', quebradoPor: 'Caio' }); expect(M.acordo(N, 'trégua').historico.at(-1)).toMatchObject({ estado: 'quebrado', por: 'Caio', motivo: 'a fome apertou' });
    N.emitir('propor_acordo', { agente: 'Bento', destinatario: 'Tomé', acordo: 'aulas', prestacao: 'ensinar a navegar', contrapartida: 'pagar duas moedas', prazo: 4 }); N.emitir('aceitar_acordo', { agente: 'Tomé', acordo: 'aulas' });
    N.emitir('aderir_acordo', { paciente: 'Lia', destinatario: 'Bento', acordo: 'aulas', prestacao: 'emprestar o bote' }); N.emitir('dar_garantia', { agente: 'Tomé', acordo: 'aulas', garantia: 'o anel da mãe' });
    N.emitir('renegociar_acordo', { agente: 'Tomé', acordo: 'aulas', contrapartida: 'ensinar a ler', prazo: 6 });
    a = M.acordo(N, 'aulas'); expect(a.estado).toBe('renegociado'); expect(a.prazo).toBe(6); expect(a.partes).toEqual(['Bento', 'Tomé', 'Lia']); expect(a.garantias).toEqual([{ de: 'Tomé', oque: 'o anel da mãe' }]);
    expect(a.prestacoes.find((x) => x.de === 'Bento').oque).toBe('ensinar a ler'); expect(a.historico.at(-1).antes.prazo).toBe(4);
    PEN.sincronizar(4); expect(N.consultas.acordosPendentes({ de: 'Lia' }).map((x) => x.nome)).toEqual(['aulas']);
    expect(M.vencerAcordos(N, 6)).toEqual([]); const v = M.vencerAcordos(N, 7); expect(v).toHaveLength(1); expect(M.acordo(N, 'aulas').estado).toBe('vencido');
    expect(PEN.sincronizar(7).resolvidas).toBe(5); expect(N.consultas.acordosPendentes()).toEqual([]);
    // tudo passa pelo contrato de eventos e entidades do núcleo
    expect(M.validarHistorico(N).erros).toEqual([]);
  });

  it('avaliação do acordo por valor esperado e reavaliação', () => {
    // valor esperado: o que recebe × confiança × chance de a outra parte cumprir − o que custa
    expect(M.valorEsperado({ recebe: 1, custa: 0.3, confianca: 0.8, prob: 0.75 })).toBe(0.3);
    // A ajuda B por troca só se compensa…
    const troca = M.avaliarAcordo({ recebe: 1, custa: 0.3, confianca: 0.8, prob: 0.75 }); expect(troca).toMatchObject({ compensa: true, aceita: true, porOutraFonte: null }); expect(troca.explicacao).toMatch(/^compensa: 1 × confiança 0.8 × chance 0.75 − custo 0.3 = 0.3/);
    const ruim = M.avaliarAcordo({ recebe: 1, custa: 0.6, confianca: 0.4, prob: 0.5 }); expect(ruim).toMatchObject({ compensa: false, aceita: false }); expect(ruim.explicacao).toMatch(/nenhuma outra fonte basta/);
    // …ou se outra fonte basta (benevolência, lealdade, dever)
    const leal = M.avaliarAcordo({ recebe: 1, custa: 0.6, confianca: 0.4, prob: 0.5, fontes: { lealdade: 0.7, benevolencia: 0.3 } }); expect(leal).toMatchObject({ compensa: false, aceita: true, porOutraFonte: 'lealdade' }); expect(leal.explicacao).toMatch(/mas lealdade basta \(0.7\)/);
    expect(M.avaliarAcordo({ recebe: 1, custa: 0.6, confianca: 0.4, prob: 0.5, fontes: { interesse: 0.9 } }).aceita).toBe(false);
    // a chance de cumprir vem do que a parte fez nos acordos do núcleo
    const N = M.criarNucleo({ universo: 'teste' }); N.definirInstante({ cap: 1 });
    const acordo = (nome, a, b, extra = {}) => { N.emitir('propor_acordo', { agente: a, destinatario: b, acordo: nome, prestacao: 'p', contrapartida: 'c', valor: 0.4, preco: 1, ...extra }); N.emitir('aceitar_acordo', { agente: b, acordo: nome }); };
    const lia = () => N.acharEntidade('Lia'); const tome = () => N.acharEntidade('Tomé');
    acordo('redes', 'Tomé', 'Lia', { prazo: 9 });
    const AV = M.criarAvaliadorDeAcordos(N, { perfilDe: () => ({ confianca: 0.8, fontes: {} }) });
    expect(M.probabilidadeDeCumprir(N, lia())).toBe(0.6);
    expect(M.termosPara(N.estadoInterno.acordos[N.acharEntidade('acordo:redes')], tome())).toEqual({ recebe: 1, custa: 0.4 });
    const t0 = AV.avaliar('redes', 'Tomé'); expect(t0).toMatchObject({ aceita: true, valorEsperado: 0.08 });
    // reavalia a cada acontecimento relevante: Lia quebra outros acordos → a chance de ela cumprir cai → para Tomé deixa de compensar
    AV.observar();
    N.emitir('mover', { agente: 'Bento', destino: 'cais' }); expect(AV.observar()).toEqual([]); expect(AV.contagem.ignorados).toBeGreaterThan(0);
    acordo('trégua', 'Caio', 'Lia'); acordo('pesca', 'Bento', 'Lia');
    N.emitir('quebrar_acordo', { agente: 'Lia', acordo: 'trégua', motivo: 'a fome' }); N.emitir('quebrar_acordo', { agente: 'Lia', acordo: 'pesca', motivo: 'a fome' });
    const rs = AV.observar().filter((r) => r.acordo === 'redes' && r.parte === 'Tomé');
    expect(rs.length).toBeGreaterThan(0); expect(rs.at(-1)).toMatchObject({ motivo: 'Lia quebrou outro acordo', aceita: false, decisao: 'deixaria de cumprir' });
    expect(rs.at(-1).depois).toBeLessThan(t0.valorEsperado); expect(M.probabilidadeDeCumprir(N, lia())).toBeLessThan(0.6);
    expect(rs.some((r) => r.mudou)).toBe(true); expect(AV.contagem.mudaramDeLado).toBeGreaterThan(0);
    // mudança na relação entre as partes e prestação feita também disparam reavaliação
    N.emitir('mudar_relacao', { agente: 'Tomé', paciente: 'Lia', delta: -3 }, { campo: 'confianca' }); expect(AV.observar().map((r) => r.motivo)).toContain('a relação entre as partes mudou');
    N.emitir('cumprir_prestacao', { agente: 'Tomé', acordo: 'redes' }); expect(AV.observar().find((r) => r.acordo === 'redes').motivo).toBe('uma prestação foi feita');
    // com lealdade forte, Tomé mantém mesmo sem compensar
    const AV2 = M.criarAvaliadorDeAcordos(N, { perfilDe: (p) => ({ confianca: 0.8, fontes: p === tome() ? { lealdade: 0.8 } : {} }) });
    acordo('remos', 'Tomé', 'Lia'); AV2.observar(); expect(AV2.avaliar('remos', 'Tomé')).toMatchObject({ compensa: false, aceita: true, porOutraFonte: 'lealdade' });
    // nos agentes: a confiança vem da relação e a chance, da honestidade do outro
    const AG = M.criarAgentes({ P: { G: { nome: 'G', papel: 'protagonista' }, X: { nome: 'X', papel: 'aliado' } }, semente: 's' });
    const baixo = AG.avaliarAcordo('X', 'G', { recebe: 1, custa: 0.35 }); AG.R.X.G = { ...(AG.R.X.G || {}), confianca: 8 }; const alto = AG.avaliarAcordo('X', 'G', { recebe: 1, custa: 0.35 });
    expect(alto.confianca).toBeGreaterThan(baixo.confianca); expect(alto.valorEsperado).toBeGreaterThan(baixo.valorEsperado);
    expect(Object.keys(AG.perfilParaAcordo('X', 'G').fontes)).toEqual(['benevolencia', 'lealdade', 'dever']);
  });
});
