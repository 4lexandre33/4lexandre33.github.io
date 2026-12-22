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
});
