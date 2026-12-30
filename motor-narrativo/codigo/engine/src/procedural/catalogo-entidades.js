/**
 * Motor procedural — EN-D01 a EN-D07: as 60 funções de entidades (famílias 16 a 22), além das 226 do documento.
 *
 * Papéis de entidade (letras da variável; procedural/entidades-narrativas.js): X objeto, V veículo, K criatura, Q espécie,
 * G grupo, R organização, N entidade sobrenatural, T técnica, E evento, Y título, M recurso. Os papéis de pessoa são os
 * mesmos do catálogo (A, B, C, O, P).
 *   efEnt     efeitos nas entidades (aplicarEfeitosEntidade)       condEnt  condições das entidades (condicaoEntidade)
 *   apresenta a letra da entidade que este bloco apresenta: as outras funções só usam entidades já apresentadas
 * Estas funções só entram quando a história tem entidades (ficha.entidades, opcoes.entidades ou o universo do cânone).
 * Módulo só de dados.
 */
export const FAMILIAS_ENTIDADES = Object.freeze({ 16: 'objetos', 17: 'veiculos', 18: 'criaturas', 19: 'grupos', 20: 'sobrenatural', 21: 'tecnicas', 22: 'mundoVivo' });
export const FIOS_ENTIDADES = Object.freeze({
  perda: { pagam: ['recuperarObjeto'], obrigatorio: false },
  pacto: { pagam: ['cobrancaDoPacto'], obrigatorio: false },
  recompensa: { pagam: ['perseguicaoDaOrganizacao', 'negociacaoComOrganizacao'], obrigatorio: false },
});
const f = (id, familia, papeis, emocao, tensao, o = {}) => Object.freeze({
  id, familia, nomeFamilia: FAMILIAS_ENTIDADES[familia], papeis, emocao, tensao, escala: 'bloco', efeitos: o.ef || [], condicoes: o.cond || [],
  efEnt: o.efEnt || [], condEnt: o.condEnt || [], apresenta: o.apresenta || null, abre: o.abre || null, fecha: o.fecha || [], exigeFio: !!o.exigeFio,
  vezes: o.vezes ?? null, fanfic: false, inicio: false, fim: false, motor: false, tons: null, entidades: true, informativa: !!o.informativa,
});
const AF = (a, b, d) => ({ rel: [a, b, d] });
const DONO = (l) => ({ dono: [l, 'A'] }); const SIT = (l, s) => ({ situacao: [l, s] }); const CONH = (l) => ({ conhecida: l });
export const CATALOGO_ENTIDADES = Object.freeze([
  /* 16 · objetos */
  f('descobertaDeObjeto', 16, 'X', 'curiosidade', 0, { apresenta: 'X', condEnt: [{ desconhecida: 'X' }], efEnt: [{ conhecer: 'X' }] }),
  f('obterObjeto', 16, 'X', 'determinacao', 0, { condEnt: [CONH('X'), { semDono: 'X' }, { naoSituacao: ['X', ['quebrado']] }], efEnt: [{ obter: ['A', 'X'] }] }),
  f('usarObjeto', 16, 'X', 'determinacao', 1, { condEnt: [DONO('X'), SIT('X', ['inteiro'])] }),
  f('perderObjeto', 16, 'X', 'medo', 1, { condEnt: [DONO('X')], efEnt: [{ perder: 'X' }], abre: 'perda' }),
  f('recuperarObjeto', 16, 'X', 'alivio', -1, { condEnt: [CONH('X'), { naoDono: ['X', 'A'] }], efEnt: [{ obter: ['A', 'X'] }], fecha: ['perda'], exigeFio: true }),
  f('rouboDeObjeto', 16, 'XB', 'raiva', 2, { condEnt: [DONO('X')], efEnt: [{ roubar: ['B', 'X'] }], abre: 'perda' }),
  f('objetoQuebrado', 16, 'X', 'tristeza', 1, { condEnt: [DONO('X'), SIT('X', ['inteiro'])], efEnt: [{ quebrar: 'X' }] }),
  f('repararObjeto', 16, 'X', 'esperanca', -1, { condEnt: [CONH('X'), SIT('X', ['quebrado'])], efEnt: [{ reparar: 'X' }] }),
  f('darObjeto', 16, 'XO', 'ternura', 0, { condEnt: [DONO('X')], efEnt: [{ dar: ['O', 'X'] }], ef: [AF('A', 'O', 1), AF('O', 'A', 1)] }),
  f('segredoDoObjeto', 16, 'X', 'curiosidade', 1, { condEnt: [CONH('X')], abre: 'pressagio' }),
  /* 17 · veículos e viagem */
  f('embarque', 17, 'V', 'esperanca', 0, { apresenta: 'V', condEnt: [{ naoDono: ['V', 'A'] }, SIT('V', ['inteiro'])], efEnt: [{ embarcar: ['A', 'V'] }] }),
  f('navegacao', 17, 'V', 'curiosidade', 0, { condEnt: [DONO('V'), SIT('V', ['inteiro'])] }),
  f('avaria', 17, 'V', 'medo', 1, { condEnt: [DONO('V'), SIT('V', ['inteiro'])], efEnt: [{ quebrar: 'V' }] }),
  f('consertoDoVeiculo', 17, 'V', 'esperanca', -1, { condEnt: [DONO('V'), SIT('V', ['avariado'])], efEnt: [{ reparar: 'V' }] }),
  f('abordagem', 17, 'VB', 'medo', 2, { condEnt: [DONO('V')] }),
  f('naufragio', 17, 'V', 'tristeza', 2, { condEnt: [DONO('V'), SIT('V', ['inteiro', 'avariado'])], efEnt: [{ afundar: 'V' }], vezes: 1 }),
  /* 18 · criaturas e espécies */
  f('avistamentoDeCriatura', 18, 'K', 'curiosidade', 1, { apresenta: 'K', condEnt: [{ desconhecida: 'K' }], efEnt: [{ conhecer: 'K' }] }),
  f('ataqueDeCriatura', 18, 'K', 'medo', 2, { condEnt: [CONH('K'), SIT('K', ['selvagem', 'hostil'])], efEnt: [{ enfurecer: 'K' }] }),
  f('fugaDaCriatura', 18, 'K', 'alivio', -1, { condEnt: [SIT('K', ['hostil'])], efEnt: [{ afastar: 'K' }] }),
  f('domarCriatura', 18, 'K', 'ternura', -1, { condEnt: [CONH('K'), SIT('K', ['selvagem', 'hostil'])], efEnt: [{ domar: ['A', 'K'] }] }),
  f('criaturaAliada', 18, 'K', 'alegria', 0, { condEnt: [DONO('K'), SIT('K', ['domada'])] }),
  f('cacadaDeCriatura', 18, 'K', 'determinacao', 1, { condEnt: [CONH('K'), SIT('K', ['selvagem', 'hostil'])] }),
  f('naturezaDaEspecie', 18, 'Q', 'curiosidade', 0, { apresenta: 'Q', condEnt: [{ desconhecida: 'Q' }], efEnt: [{ conhecer: 'Q' }] }),
  f('encontroComEspecie', 18, 'QO', 'curiosidade', 0, { condEnt: [CONH('Q')] }),
  f('preconceito', 18, 'Q', 'raiva', 1, { condEnt: [CONH('Q')] }),
  /* 19 · grupos e organizações */
  f('apresentacaoDoGrupo', 19, 'G', 'curiosidade', 0, { apresenta: 'G', condEnt: [{ desconhecida: 'G' }], efEnt: [{ conhecer: 'G' }] }),
  f('entradaNoGrupo', 19, 'G', 'alegria', -1, { condEnt: [CONH('G'), { naoMembro: ['A', 'G'] }, { naoSituacao: ['G', ['desfeito']] }], efEnt: [{ afiliar: ['A', 'G'] }] }),
  f('reuniaoDoGrupo', 19, 'G', 'determinacao', 0, { condEnt: [{ membro: ['A', 'G'] }], efEnt: [{ unir: 'G' }] }),
  f('conflitoNoGrupo', 19, 'G', 'raiva', 1, { condEnt: [{ membro: ['A', 'G'] }, SIT('G', ['unido'])], efEnt: [{ dividir: 'G' }] }),
  f('saidaDoGrupo', 19, 'G', 'tristeza', 1, { condEnt: [{ membro: ['A', 'G'] }], efEnt: [{ sair: ['A', 'G'] }] }),
  f('rivalidadeEntreGrupos', 19, 'GR', 'desconfianca', 1, { condEnt: [CONH('G'), CONH('R')] }),
  f('ordemDaOrganizacao', 19, 'R', 'desconfianca', 1, { condEnt: [CONH('R')] }),
  f('perseguicaoDaOrganizacao', 19, 'R', 'medo', 2, { condEnt: [{ procura: ['R', 'A'] }] }),
  f('recompensaPelaCabeca', 19, 'R', 'medo', 1, { condEnt: [CONH('R'), { naoProcura: ['R', 'A'] }], efEnt: [{ procurar: ['R', 'A'] }], abre: 'recompensa' }),
  f('infiltracaoNaOrganizacao', 19, 'R', 'determinacao', 1, { condEnt: [CONH('R')] }),
  f('negociacaoComOrganizacao', 19, 'R', 'desconfianca', 0, { condEnt: [CONH('R')] }),
  f('hierarquiaDaOrganizacao', 19, 'R', 'curiosidade', 0, { apresenta: 'R', condEnt: [{ desconhecida: 'R' }], efEnt: [{ conhecer: 'R' }] }),
  /* 20 · entidades e o sobrenatural */
  f('manifestacaoDaEntidade', 20, 'N', 'medo', 2, { apresenta: 'N', condEnt: [{ naoSituacao: ['N', ['selada', 'manifesta']] }], efEnt: [{ manifestar: 'N' }] }),
  f('pactoComEntidade', 20, 'N', 'determinacao', 1, { condEnt: [SIT('N', ['manifesta']), { semPacto: 'N' }], efEnt: [{ pacto: ['A', 'N'] }], abre: 'pacto' }),
  f('cobrancaDoPacto', 20, 'N', 'medo', 2, { condEnt: [{ pacto: ['A', 'N'] }], efEnt: [{ quitar: 'N' }], fecha: ['pacto'], exigeFio: true }),
  f('invocacao', 20, 'N', 'determinacao', 1, { condEnt: [CONH('N'), SIT('N', ['adormecida', 'selada'])], efEnt: [{ manifestar: 'N' }] }),
  f('possessao', 20, 'NO', 'medo', 2, { condEnt: [SIT('N', ['manifesta'])] }),
  f('selamento', 20, 'N', 'alivio', -2, { condEnt: [SIT('N', ['manifesta'])], efEnt: [{ selar: 'N' }] }),
  f('oferenda', 20, 'N', 'esperanca', 0, { apresenta: 'N', condEnt: [{ naoSituacao: ['N', ['selada']] }], efEnt: [{ conhecer: 'N' }] }),
  f('profecia', 20, 'N', 'curiosidade', 1, { apresenta: 'N', condEnt: [{ naoSituacao: ['N', ['selada']] }], efEnt: [{ conhecer: 'N' }], abre: 'pressagio' }),
  /* 21 · poderes e técnicas */
  f('aprenderTecnica', 21, 'T', 'determinacao', 0, { apresenta: 'T', condEnt: [{ semDono: 'T' }], efEnt: [{ aprender: ['A', 'T'] }] }),
  f('demonstracaoDeTecnica', 21, 'T', 'determinacao', 1, { apresenta: 'T', condEnt: [DONO('T'), { naoSituacao: ['T', ['anulada']] }], efEnt: [{ conhecer: 'T' }] }),
  f('evolucaoDaTecnica', 21, 'T', 'esperanca', 1, { condEnt: [DONO('T'), SIT('T', ['conhecida', 'anulada'])], efEnt: [{ dominar: 'T' }] }),
  f('limiteDaTecnica', 21, 'T', 'vergonha', 1, { condEnt: [DONO('T'), CONH('T'), { naoSituacao: ['T', ['anulada']] }] }),
  f('tecnicaAnulada', 21, 'TB', 'medo', 2, { condEnt: [DONO('T'), CONH('T'), { naoSituacao: ['T', ['anulada']] }], efEnt: [{ anular: 'T' }] }),
  /* 22 · mundo vivo: fenômenos, eventos, títulos e recursos */
  f('tempestade', 22, '', 'medo', 1),
  f('desastre', 22, '', 'medo', 2, { vezes: 1 }),
  f('festival', 22, 'E', 'alegria', -1, { apresenta: 'E', condEnt: [SIT('E', ['anunciado'])], efEnt: [{ anunciar: 'E' }] }),
  f('eventoPublico', 22, 'E', 'curiosidade', 1, { condEnt: [SIT('E', ['acontecendo'])], efEnt: [{ encerrar: 'E' }] }),
  f('guerraAoLonge', 22, '', 'tristeza', 1, { vezes: 1, informativa: true }),
  f('promocao', 22, 'Y', 'alegria', -1, { apresenta: 'Y', condEnt: [SIT('Y', ['vago'])], efEnt: [{ titular: ['A', 'Y'] }] }),
  f('perdaDoTitulo', 22, 'Y', 'vergonha', 1, { condEnt: [DONO('Y')], efEnt: [{ destituir: 'Y' }] }),
  f('recompensa', 22, 'M', 'alegria', -1, { apresenta: 'M', efEnt: [{ ganhar: ['A', 'M'] }] }),
  f('escassez', 22, 'M', 'medo', 1, { condEnt: [CONH('M')], efEnt: [{ gastar: 'M' }] }),
  f('comercio', 22, 'M', 'curiosidade', 0, { condEnt: [CONH('M'), { quantidade: ['M', '>=', 1] }], efEnt: [{ gastar: 'M' }] }),
]);
/** A função que apresenta cada tipo de entidade quando ela entra na história. */
export const APRESENTACAO_DO_TIPO = Object.freeze({ objeto: 'descobertaDeObjeto', veiculo: 'embarque', criatura: 'avistamentoDeCriatura', especie: 'naturezaDaEspecie', grupo: 'apresentacaoDoGrupo', organizacao: 'hierarquiaDaOrganizacao', entidade: 'manifestacaoDaEntidade', tecnica: 'demonstracaoDeTecnica', evento: 'festival', titulo: 'promocao', recurso: 'recompensa' });
