/**
 * Motor narrativo — v4.8 · Linguagem universal de ações (P03-B, seção 33 da especificação mestra).
 *
 * Cada operador é um dado, não um código: id, família, categoria (primitivo, composto, parametrizado, especializado),
 * papéis semânticos com tipos aceitos, pré-condições, efeitos, efeitos de fracasso, duração, custo, recursos, risco,
 * probabilidade, consequências, condições de interrupção, observabilidade, regras de universo e realizações linguísticas.
 * `instalarAcoes(nucleo)` registra os operadores no núcleo (que valida condições e efeitos); `executar` emite um operador
 * (e os passos de um composto); `realizar` escreve uma frase a partir do mesmo evento; `planejar` encadeia operadores
 * por busca sobre a projeção do núcleo — sem programar cada sequência à mão.
 */
import { aplicarEvento, CONDICOES, EFEITOS } from './nucleo.js';

// ── pequenos construtores para escrever os operadores como dados
const vivo = (p = 'agente') => ({ tipo: 'vivo', sujeito: '$' + p });
const naoFerido = (p = 'agente') => ({ tipo: 'nao_ferido', sujeito: '$' + p });
const temObj = (p = 'agente', o = 'objeto') => ({ tipo: 'portador', sujeito: '$' + p, objeto: '$' + o });
const existe = (o = 'objeto') => ({ tipo: 'existe', sujeito: '$' + o });
const livre = (p = 'agente', o = 'objeto') => ({ tipo: 'livre_ou_dono', sujeito: '$' + p, objeto: '$' + o });
const junto = (a = 'agente', b = 'paciente') => ({ tipo: 'no_lugar', sujeito: '$' + a, objeto: '$' + b });
const sabe = (p, fato) => ({ tipo: 'sabe', sujeito: '$' + p, objeto: '$' + fato });
const minimo = (p, attr, v) => ({ tipo: 'minimo', sujeito: '$' + p, objeto: attr, valor: v });
const maximo = (p, attr, v) => ({ tipo: 'maximo', sujeito: '$' + p, objeto: attr, valor: v });
const descansado = (p = 'agente') => [maximo(p, 'sono', 20), maximo(p, 'fome', 30)]; // v4.10 · P03-D-02: exausto ou faminto não faz esforço
const estado = (s, attr, v) => ({ tipo: 'estado', sujeito: '$' + s, objeto: attr, valor: v });
const soma = (s, attr, v, fator) => ({ tipo: 'incrementa', sujeito: '$' + s, objeto: attr, valor: v, ...(fator ? { fator } : {}) });
const em = (s, l) => ({ tipo: 'esta_em', sujeito: '$' + s, objeto: '$' + l });
const dono = (o, p) => ({ tipo: 'dono', sujeito: '$' + o, objeto: p == null ? null : '$' + p });
const aprende = (p, fato) => ({ tipo: 'sabe', sujeito: '$' + p, objeto: '$' + fato });
const rel = (a, b, campo, v) => ({ tipo: 'relacao', sujeito: '$' + a, objeto: '$' + b, valor: v, campo });
const P = (tipos, obrigatorio = true) => ({ tipos, obrigatorio });
const AG = { agente: P(['personagem']) };

/** Valores padrão: quem não declara um campo herda estes (o validador confere que o resultado está completo). */
const PADRAO = { categoria: 'primitivo', pre: [], efe: [], falha: [], duracao: { min: 1, max: 1, unidade: 'momento' }, custo: { energia: 1 }, recursos: [], risco: 0, probabilidade: 1, consequencias: [], interrupcao: [], observavel: 'visivel', universos: {} };
const op = (id, familia, campos) => ({ ...PADRAO, id, familia, ...campos, papeis: { ...AG, ...(campos.papeis || {}) } });

export const FAMILIAS = ['movimento', 'manipulacao', 'percepcao', 'comunicacao', 'cognicao', 'aprendizado', 'producao', 'economia', 'sociedade', 'poder', 'investigacao', 'emocao', 'relacoes', 'organizacao', 'conhecimento'];

export const OPERADORES = [
  // ── movimento
  op('caminhar', 'movimento', { papeis: { destino: P(['lugar']) }, pre: [vivo()], efe: [em('agente', 'destino')], duracao: { min: 1, max: 3, unidade: 'momento' }, custo: { energia: 3 }, interrupcao: ['ferido(agente)'], realizacoes: ['{agente} caminhou até {destino}.', '{agente} foi a pé até {destino}.'] }),
  op('viajar', 'movimento', { categoria: 'parametrizado', papeis: { destino: P(['lugar']), instrumento: P(['objeto', 'texto'], false) }, pre: [vivo(), naoFerido(), ...descansado()], efe: [em('agente', 'destino')], duracao: { min: 1, max: 5, unidade: 'dia' }, custo: { energia: 20, tempo: 1 }, risco: 0.1, probabilidade: 0.9, falha: [estado('agente', 'atrasado', true)], interrupcao: ['ferido(agente)', 'tempestade'], realizacoes: ['{agente} viajou até {destino}{ de instrumento}.', 'Foram dias de estrada até {destino}.'] }),
  op('fugir', 'movimento', { papeis: { destino: P(['lugar']), paciente: P(['personagem'], false) }, pre: [vivo()], efe: [em('agente', 'destino'), estado('agente', 'fugitivo', true)], custo: { energia: 15 }, risco: 0.3, probabilidade: 0.7, falha: [{ tipo: 'fisico', sujeito: '$agente', objeto: 'ferido', valor: true }], consequencias: ['quem perseguia passa a procurar'], realizacoes: ['{agente} fugiu para {destino}.', 'Sem olhar para trás, {agente} correu até {destino}.'] }),
  op('seguir', 'movimento', { papeis: { paciente: P(['personagem']), destino: P(['lugar']) }, pre: [vivo(), vivo('paciente')], efe: [em('agente', 'destino')], observavel: 'oculto', risco: 0.15, probabilidade: 0.85, realizacoes: ['{agente} seguiu {paciente} sem ser visto até {destino}.'] }),
  op('alcancar', 'movimento', { papeis: { paciente: P(['personagem']) }, pre: [vivo(), vivo('paciente')], efe: [estado('agente', 'alcancou', '$paciente')], probabilidade: 0.7, realizacoes: ['{agente} alcançou {paciente}.'] }),
  // ── corpo (v4.10 · P03-D-02): o tempo passa no corpo; comer e dormir zeram fome e sono; ferimento tem gravidade
  op('passar_tempo', 'movimento', { papeis: { horas: P(['numero']) }, pre: [], efe: [{ tipo: 'tempo_corpo', sujeito: '$agente', valor: '$horas' }], observavel: 'oculto', realizacoes: ['As horas passaram para {agente}.'] }),
  // v4.10 · P03-D-05: nível de detalhe — fora de cena o personagem vive em nível agregado (rotina: come e dorme); ao voltar
  // à cena recebe de uma vez o que passou (ferimento grave cura pelos dias), coerente com a simulação detalhada
  op('viver_fora_de_cena', 'movimento', { papeis: { horas: P(['numero']), dia: P(['numero']) }, pre: [], efe: [{ tipo: 'tempo_corpo', sujeito: '$agente', valor: '$horas', rotina: true }, estado('agente', 'vistoDia', '$dia')], observavel: 'oculto', realizacoes: ['O tempo passou para {agente} longe dali.'] }),
  op('comer', 'producao', { papeis: { objeto: P(['objeto', 'texto'], false) }, pre: [vivo()], efe: [estado('agente', 'fome', 0)], realizacoes: ['{agente} comeu.', '{agente} matou a fome.'] }),
  op('dormir', 'emocao', { papeis: {}, pre: [vivo()], efe: [estado('agente', 'sono', 0)], duracao: { min: 6, max: 9, unidade: 'hora' }, realizacoes: ['{agente} dormiu.', '{agente} caiu no sono.'] }),
  op('ferir_gravemente', 'manipulacao', { papeis: { paciente: P(['personagem']), grau: P(['numero']) }, pre: [vivo(), vivo('paciente')], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'ferido', valor: true }, estado('paciente', 'gravidade', '$grau')], realizacoes: ['{agente} feriu {paciente}.'] }),
  // ── manipulação
  op('pegar_coisa', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo(), existe(), livre()], efe: [dono('objeto', 'agente')], realizacoes: ['{agente} pegou {objeto}.', '{agente} recolheu {objeto} do chão.'] }),
  op('entregar', 'manipulacao', { categoria: 'composto', papeis: { objeto: P(['objeto']), destinatario: P(['personagem']) }, pre: [vivo(), temObj(), junto('agente', 'destinatario')], efe: [dono('objeto', 'destinatario')], passos: [{ op: 'pegar_coisa', papeis: { objeto: 'objeto' }, seNecessario: true }, { op: 'dar', papeis: { objeto: 'objeto', destinatario: 'destinatario' } }], realizacoes: ['{agente} entregou {objeto} a {destinatario}.'] }),
  op('dar', 'manipulacao', { papeis: { objeto: P(['objeto']), destinatario: P(['personagem']) }, pre: [vivo(), temObj()], efe: [dono('objeto', 'destinatario')], realizacoes: ['{agente} deu {objeto} a {destinatario}.', '{agente} pôs {objeto} nas mãos de {destinatario}.'] }),
  op('carregar', 'manipulacao', { papeis: { objeto: P(['objeto']), destino: P(['lugar']) }, pre: [vivo(), temObj(), naoFerido()], efe: [em('agente', 'destino')], custo: { energia: 8 }, realizacoes: ['{agente} carregou {objeto} até {destino}.'] }),
  op('guardar_coisa', 'manipulacao', { papeis: { objeto: P(['objeto']), recipiente: P(['objeto']) }, pre: [vivo(), existe(), existe('recipiente'), { tipo: 'cabe', sujeito: '$objeto', objeto: '$recipiente' }], efe: [{ tipo: 'contido', sujeito: '$objeto', objeto: '$recipiente' }], realizacoes: ['{agente} guardou {objeto} dentro de {recipiente}.'] }),
  op('quebrar', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo(), existe()], efe: [{ tipo: 'destruido', sujeito: '$objeto' }], risco: 0.05, consequencias: ['o dono pode cobrar'], realizacoes: ['{agente} quebrou {objeto}.', '{objeto} se partiu nas mãos de {agente}.'] }),
  // ── verbos que a prosa aplica às coisas do mundo (P03-B-01): `mundo` diz quais infinitivos realizam o operador, qual
  // evento o núcleo recebe e o que muda na instância — mundo.js e obra.js leem daqui (antes eram tabelas próprias)
  op('acender', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo()], efe: [estado('objeto', 'aceso', true)], mundo: { verbos: ['acender'], evento: 'acender', estado: { aceso: true } }, realizacoes: ['{agente} acendeu {objeto}.'] }),
  op('apagar', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo()], efe: [estado('objeto', 'aceso', false)], mundo: { verbos: ['apagar'], evento: 'apagar', estado: { aceso: false } }, realizacoes: ['{agente} apagou {objeto}.'] }),
  op('abrir', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo()], efe: [estado('objeto', 'aberto', true)], mundo: { verbos: ['abrir'], evento: 'abrir', estado: { aberto: true } }, realizacoes: ['{agente} abriu {objeto}.'] }),
  op('fechar', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo()], efe: [estado('objeto', 'aberto', false)], mundo: { verbos: ['fechar'], evento: 'fechar', estado: { aberto: false } }, realizacoes: ['{agente} fechou {objeto}.'] }),
  op('pegar', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo(), existe(), livre()], efe: [dono('objeto', 'agente')], mundo: { verbos: ['pegar', 'segurar', 'guardar', 'recolher', 'esconder', 'erguer'], evento: 'pegar', posse: 'agente' }, realizacoes: ['{agente} pegou {objeto}.'] }),
  op('largar', 'manipulacao', { papeis: { objeto: P(['objeto']) }, pre: [vivo()], efe: [dono('objeto', null)], mundo: { verbos: ['largar', 'devolver', 'chutar', 'espalhar'], evento: 'largar', posse: null }, realizacoes: ['{agente} largou {objeto}.'] }),
  // ── percepção
  op('observar', 'percepcao', { papeis: { tema: P(['personagem', 'objeto', 'lugar']), fato: P(['texto'], false) }, pre: [vivo()], efe: [aprende('agente', 'fato')], observavel: 'oculto', realizacoes: ['{agente} observou {tema} com atenção.', '{agente} reparou em {tema}.'] }),
  op('ouvir', 'percepcao', { papeis: { fato: P(['texto']) }, pre: [vivo()], efe: [aprende('agente', 'fato')], observavel: 'oculto', realizacoes: ['{agente} ouviu que {fato}.'] }),
  op('reconhecer', 'percepcao', { papeis: { paciente: P(['personagem']), fato: P(['texto']) }, pre: [vivo(), junto('agente', 'paciente')], efe: [aprende('agente', 'fato')], probabilidade: 0.8, realizacoes: ['{agente} reconheceu {paciente}.'] }),
  op('procurar', 'percepcao', { papeis: { objeto: P(['objeto']), local: P(['lugar']) }, pre: [vivo()], efe: [estado('agente', 'procurou', '$objeto')], duracao: { min: 1, max: 4, unidade: 'momento' }, probabilidade: 0.6, falha: [estado('agente', 'frustrado', true)], realizacoes: ['{agente} procurou {objeto} por {local}.'] }),
  // ── comunicação
  op('perguntar', 'comunicacao', { papeis: { paciente: P(['personagem']), tema: P(['texto']) }, pre: [vivo(), vivo('paciente'), junto()], efe: [estado('agente', 'perguntou', '$tema')], realizacoes: ['{agente} perguntou a {paciente} sobre {tema}.'] }),
  op('explicar', 'comunicacao', { papeis: { paciente: P(['personagem']), fato: P(['texto']) }, pre: [vivo(), sabe('agente', 'fato'), junto()], efe: [aprende('paciente', 'fato')], realizacoes: ['{agente} explicou a {paciente} que {fato}.'] }),
  op('ensinar', 'comunicacao', { categoria: 'parametrizado', papeis: { paciente: P(['personagem']), tema: P(['texto']) }, pre: [vivo(), junto(), minimo('agente', 'dominio', 3)], efe: [soma('paciente', 'dominio', 1)], duracao: { min: 1, max: 7, unidade: 'dia' }, custo: { energia: 10, tempo: 1 }, realizacoes: ['{agente} ensinou {tema} a {paciente}.'] }),
  op('negociar', 'comunicacao', { papeis: { paciente: P(['personagem']), tema: P(['texto']) }, pre: [vivo(), vivo('paciente'), junto()], efe: [estado('agente', 'acordo', '$tema')], risco: 0.2, probabilidade: 0.5, falha: [rel('paciente', 'agente', 'confianca', -1)], realizacoes: ['{agente} negociou com {paciente} sobre {tema}.'] }),
  // ── cognição
  op('deduzir', 'cognicao', { papeis: { fato: P(['texto']), evidencia: P(['texto'], false) }, pre: [vivo()], efe: [aprende('agente', 'fato')], observavel: 'oculto', probabilidade: 0.7, realizacoes: ['{agente} juntou as peças: {fato}.'] }),
  op('recordar', 'cognicao', { papeis: { fato: P(['texto']) }, pre: [vivo(), sabe('agente', 'fato')], efe: [estado('agente', 'lembrou', '$fato')], observavel: 'oculto', realizacoes: ['{agente} lembrou que {fato}.'] }),
  op('suspeitar', 'cognicao', { papeis: { paciente: P(['personagem']), fato: P(['texto']) }, pre: [vivo()], efe: [{ tipo: 'cre', sujeito: '$agente', objeto: '$fato' }], observavel: 'oculto', realizacoes: ['{agente} passou a suspeitar de {paciente}.'] }),
  op('comparar', 'cognicao', { papeis: { tema: P(['objeto', 'texto']), objeto: P(['objeto', 'texto']) }, pre: [vivo()], efe: [estado('agente', 'comparou', '$tema')], observavel: 'oculto', realizacoes: ['{agente} comparou {tema} com {objeto}.'] }),
  // ── aprendizado
  op('estudar', 'aprendizado', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [soma('agente', 'dominio', 1)], duracao: { min: 1, max: 3, unidade: 'dia' }, custo: { energia: 6, tempo: 1 }, realizacoes: ['{agente} estudou {tema}.'] }),
  op('praticar', 'aprendizado', { categoria: 'parametrizado', papeis: { tema: P(['texto']) }, pre: [vivo(), naoFerido(), ...descansado()], efe: [soma('agente', 'dominio', 1)], custo: { energia: 12 }, risco: 0.1, probabilidade: 0.8, falha: [soma('agente', 'cansaco', 1)], realizacoes: ['{agente} praticou {tema} até o corpo pedir trégua.'] }),
  op('dominar', 'aprendizado', { papeis: { tema: P(['texto']) }, pre: [vivo(), minimo('agente', 'dominio', 5)], efe: [estado('agente', 'domina', '$tema')], realizacoes: ['{agente} enfim dominou {tema}.'] }),
  // ── produção
  op('fabricar', 'producao', { papeis: { objeto: P(['objeto']), recurso: P(['texto'], false) }, pre: [vivo()], efe: [dono('objeto', 'agente'), estado('objeto', 'feito', true)], recursos: ['material'], duracao: { min: 1, max: 5, unidade: 'dia' }, custo: { energia: 15, tempo: 2 }, probabilidade: 0.8, realizacoes: ['{agente} fabricou {objeto}.'] }),
  op('reparar', 'producao', { papeis: { objeto: P(['objeto']) }, pre: [vivo(), existe()], efe: [estado('objeto', 'quebrado', false)], probabilidade: 0.75, realizacoes: ['{agente} consertou {objeto}.'] }),
  op('modificar', 'producao', { papeis: { objeto: P(['objeto']), tema: P(['texto']) }, pre: [vivo(), existe(), temObj()], efe: [estado('objeto', 'modificado', '$tema')], realizacoes: ['{agente} modificou {objeto}: {tema}.'] }),
  op('cultivar', 'producao', { papeis: { local: P(['lugar']), tema: P(['texto']) }, pre: [vivo()], efe: [soma('local', 'colheita', 1)], duracao: { min: 7, max: 60, unidade: 'dia' }, realizacoes: ['{agente} cultivou {tema} em {local}.'] }),
  // ── economia
  op('comprar', 'economia', { papeis: { objeto: P(['objeto']), paciente: P(['personagem']), preco: P(['numero']) }, pre: [vivo(), minimo('agente', 'dinheiro', '$preco')], efe: [dono('objeto', 'agente'), soma('agente', 'dinheiro', '$preco', -1), soma('paciente', 'dinheiro', '$preco')], realizacoes: ['{agente} comprou {objeto} de {paciente}.'] }),
  op('vender', 'economia', { papeis: { objeto: P(['objeto']), paciente: P(['personagem']), preco: P(['numero']) }, pre: [vivo(), temObj(), minimo('paciente', 'dinheiro', '$preco')], efe: [dono('objeto', 'paciente'), soma('agente', 'dinheiro', '$preco'), soma('paciente', 'dinheiro', '$preco', -1)], realizacoes: ['{agente} vendeu {objeto} a {paciente}.'] }),
  op('emprestar_dinheiro', 'economia', { papeis: { paciente: P(['personagem']), preco: P(['numero']) }, pre: [vivo(), minimo('agente', 'dinheiro', '$preco')], efe: [soma('agente', 'dinheiro', '$preco', -1), soma('paciente', 'dinheiro', '$preco'), soma('paciente', 'divida', '$preco')], consequencias: ['dívida a cobrar'], realizacoes: ['{agente} emprestou dinheiro a {paciente}.'] }),
  op('investir', 'economia', { papeis: { tema: P(['texto']), preco: P(['numero']) }, pre: [vivo(), minimo('agente', 'dinheiro', '$preco')], efe: [soma('agente', 'dinheiro', '$preco', -1), soma('agente', 'investido', '$preco'), estado('agente', 'investiu', '$tema')], risco: 0.4, probabilidade: 0.6, falha: [estado('agente', 'perdeu', '$tema')], realizacoes: ['{agente} pôs o que tinha em {tema}.'] }),
  // ── sociedade
  op('contratar', 'sociedade', { papeis: { paciente: P(['personagem']), tema: P(['texto']), preco: P(['numero']) }, pre: [vivo(), vivo('paciente'), minimo('agente', 'dinheiro', '$preco')], efe: [estado('paciente', 'trabalha_para', '$agente'), soma('agente', 'dinheiro', '$preco', -1), soma('paciente', 'dinheiro', '$preco')], realizacoes: ['{agente} contratou {paciente} para {tema}.'] }),
  op('aliar', 'sociedade', { papeis: { paciente: P(['personagem']) }, pre: [vivo(), vivo('paciente'), junto()], efe: [estado('agente', 'aliado', '$paciente'), rel('paciente', 'agente', 'confianca', 1)], probabilidade: 0.6, realizacoes: ['{agente} e {paciente} selaram uma aliança.'] }),
  op('nomear', 'sociedade', { papeis: { paciente: P(['personagem']), tema: P(['texto']) }, pre: [vivo()], efe: [estado('paciente', 'cargo', '$tema')], realizacoes: ['{agente} nomeou {paciente} {tema}.'] }),
  op('promover', 'sociedade', { papeis: { paciente: P(['personagem']) }, pre: [vivo()], efe: [soma('paciente', 'posto', 1)], realizacoes: ['{agente} promoveu {paciente}.'] }),
  // ── poder (genérico; cada universo especializa)
  op('ativar', 'poder', { papeis: { tema: P(['texto']) }, pre: [vivo(), minimo('agente', 'dominio', 1)], efe: [estado('agente', 'ativo', '$tema')], custo: { energia: 10 }, risco: 0.1, probabilidade: 0.9, realizacoes: ['{agente} ativou {tema}.'] }),
  op('canalizar', 'poder', { papeis: { tema: P(['texto']) }, pre: [vivo(), naoFerido()], efe: [soma('agente', 'carga', 1)], custo: { energia: 15 }, realizacoes: ['{agente} canalizou {tema}.'] }),
  op('absorver', 'poder', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [soma('agente', 'carga', 2)], risco: 0.25, probabilidade: 0.7, falha: [{ tipo: 'fisico', sujeito: '$agente', objeto: 'ferido', valor: true }], realizacoes: ['{agente} absorveu {tema}.'] }),
  op('neutralizar', 'poder', { papeis: { paciente: P(['personagem']), tema: P(['texto']) }, pre: [vivo(), junto(), minimo('agente', 'carga', 1)], efe: [estado('paciente', 'neutralizado', true), soma('agente', 'carga', -1)], probabilidade: 0.6, realizacoes: ['{agente} neutralizou {tema} de {paciente}.'] }),
  // ── investigação
  op('coletar_evidencia', 'investigacao', { papeis: { local: P(['lugar']), fato: P(['texto']) }, pre: [vivo()], efe: [aprende('agente', 'fato'), soma('agente', 'pistas', 1)], probabilidade: 0.7, realizacoes: ['Em {local}, {agente} achou um indício: {fato}.'] }),
  op('testar_hipotese', 'investigacao', { papeis: { fato: P(['texto']) }, pre: [vivo(), minimo('agente', 'pistas', 2)], efe: [aprende('agente', 'fato')], probabilidade: 0.6, falha: [estado('agente', 'hipotese_descartada', '$fato')], realizacoes: ['{agente} pôs a hipótese à prova: {fato}.'] }),
  // ── emoção
  op('expressar', 'emocao', { papeis: { tema: P(['texto']), paciente: P(['personagem'], false) }, pre: [vivo()], efe: [estado('agente', 'expressou', '$tema')], realizacoes: ['{agente} deixou {tema} aparecer.'] }),
  op('regular', 'emocao', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [estado('agente', 'regulou', '$tema')], observavel: 'oculto', realizacoes: ['{agente} respirou fundo e segurou {tema}.'] }),
  op('reprimir', 'emocao', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [soma('agente', 'tensao', 1)], observavel: 'oculto', consequencias: ['a tensão volta depois'], realizacoes: ['{agente} engoliu {tema}.'] }),
  op('superar', 'emocao', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [estado('agente', 'superou', '$tema')], duracao: { min: 7, max: 90, unidade: 'dia' }, realizacoes: ['{agente} deixou {tema} para trás.'] }),
  // ── relações
  op('aproximar', 'relacoes', { papeis: { paciente: P(['personagem']) }, pre: [vivo(), junto()], efe: [rel('agente', 'paciente', 'afeto', 1)], realizacoes: ['{agente} se aproximou de {paciente}.'] }),
  op('reconciliar', 'relacoes', { papeis: { paciente: P(['personagem']) }, pre: [vivo(), vivo('paciente'), junto()], efe: [rel('agente', 'paciente', 'confianca', 2), rel('paciente', 'agente', 'confianca', 2)], probabilidade: 0.5, falha: [rel('paciente', 'agente', 'confianca', -1)], realizacoes: ['{agente} e {paciente} fizeram as pazes.'] }),
  op('afastar', 'relacoes', { papeis: { paciente: P(['personagem']) }, pre: [vivo()], efe: [rel('agente', 'paciente', 'afeto', -1)], realizacoes: ['{agente} se afastou de {paciente}.'] }),
  // ── organização
  op('fundar', 'organizacao', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [estado('agente', 'fundou', '$tema')], duracao: { min: 30, max: 365, unidade: 'dia' }, realizacoes: ['{agente} fundou {tema}.'] }),
  op('administrar', 'organizacao', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [soma('agente', 'influencia', 1)], realizacoes: ['{agente} administrou {tema}.'] }),
  op('expandir', 'organizacao', { papeis: { tema: P(['texto']) }, pre: [vivo(), minimo('agente', 'influencia', 2)], efe: [soma('agente', 'influencia', 2)], risco: 0.2, probabilidade: 0.7, realizacoes: ['{agente} expandiu {tema}.'] }),
  op('dissolver', 'organizacao', { papeis: { tema: P(['texto']) }, pre: [vivo()], efe: [estado('agente', 'dissolveu', '$tema')], realizacoes: ['{agente} dissolveu {tema}.'] }),
  op('ressuscitar', 'poder', { categoria: 'parametrizado', papeis: { paciente: P(['personagem']) }, pre: [vivo()], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'vivo', valor: true }], risco: 0.5, probabilidade: 0.3, realizacoes: ['{agente} trouxe {paciente} de volta.'] }),
  // ── conhecimento
  op('descobrir', 'conhecimento', { papeis: { fato: P(['texto']) }, pre: [vivo()], efe: [aprende('agente', 'fato')], realizacoes: ['{agente} descobriu que {fato}.'] }),
  op('compreender', 'conhecimento', { papeis: { fato: P(['texto']) }, pre: [vivo(), sabe('agente', 'fato')], efe: [estado('agente', 'compreendeu', '$fato')], observavel: 'oculto', realizacoes: ['Só então {agente} entendeu o que significava {fato}.'] }),
  op('transmitir', 'conhecimento', { papeis: { paciente: P(['personagem']), fato: P(['texto']) }, pre: [vivo(), sabe('agente', 'fato'), junto()], efe: [aprende('paciente', 'fato')], realizacoes: ['{agente} contou a {paciente} que {fato}.'] }),
];

const CAMPOS = ['id', 'familia', 'categoria', 'papeis', 'pre', 'efe', 'falha', 'duracao', 'custo', 'recursos', 'risco', 'probabilidade', 'consequencias', 'interrupcao', 'observavel', 'universos', 'realizacoes'];
/** Confere um operador: todos os campos, tipos de condição/efeito que o núcleo conhece, papéis usados declarados. */
export function validarOperador(o) {
  const e = [];
  for (const c of CAMPOS) if (o[c] === undefined) e.push(`${o.id}: falta ${c}`);
  if (!FAMILIAS.includes(o.familia)) e.push(`${o.id}: família desconhecida ${o.familia}`);
  if (!['primitivo', 'composto', 'parametrizado', 'especializado'].includes(o.categoria)) e.push(`${o.id}: categoria ${o.categoria}`);
  for (const c of o.pre || []) if (!CONDICOES.has(c.tipo)) e.push(`${o.id}: condição ${c.tipo}`);
  for (const f of [...(o.efe || []), ...(o.falha || [])]) if (!EFEITOS.has(f.tipo)) e.push(`${o.id}: efeito ${f.tipo}`);
  const usados = JSON.stringify([o.pre, o.efe, o.falha]).match(/"\$(\w+)"/g)?.map((x) => x.slice(2, -1)) || [];
  for (const u of new Set(usados)) if (!o.papeis[u]) e.push(`${o.id}: papel ${u} usado e não declarado`);
  if (!(o.probabilidade >= 0 && o.probabilidade <= 1) || !(o.risco >= 0 && o.risco <= 1)) e.push(`${o.id}: risco/probabilidade fora de [0,1]`);
  if (!Array.isArray(o.realizacoes) || !o.realizacoes.length) e.push(`${o.id}: sem realização linguística`);
  for (const t of o.realizacoes || []) for (const m of t.match(/\{[^}]+\}/g) || []) { const k = m.slice(1, -1).trim().split(' ').pop(); if (!o.papeis[k]) e.push(`${o.id}: realização usa papel ${k} não declarado`); }
  if (o.categoria === 'composto' && !(o.passos || []).length) e.push(`${o.id}: composto sem passos`);
  if (o.mundo && (!Array.isArray(o.mundo.verbos) || !o.mundo.verbos.length || !o.mundo.evento)) e.push(`${o.id}: mundo precisa de verbos e evento`);
  if (!/^[a-z_]{2,40}$/.test(o.id || '')) e.push(`${o.id}: id inválido (letras minúsculas e _)`);
  return e;
}

/** Registra os operadores no núcleo (os do universo e os genéricos). Devolve os ids registrados. */
export function instalarAcoes(nucleo, { pacote = null } = {}) {
  const ids = []; const { operadores: extras, leis } = acoesDoPacote(pacote);
  // v4.10 · P03-D-06: as leis do universo (cosmologia) entram nas pré-condições — proibido vira condição 'lei' (recusa dura)
  const preDe = (o) => [...o.pre, ...leis.filter((l) => (l.proibe || []).includes(o.id)).map((l) => ({ tipo: 'lei', sujeito: '$agente', objeto: l.id })), ...leis.flatMap((l) => l.exige?.[o.id] || [])];
  for (const o of [...OPERADORES, ...extras]) { if (nucleo.operadores().includes(o.id)) continue; nucleo.registrarAcao(o.id, { pre: preDe(o), efe: o.efe, falha: o.falha, observavel: o.observavel }); ids.push(o.id); }
  return ids;
}
export const operador = (id, extras = []) => extras.find((o) => o.id === id) || OPERADORES.find((o) => o.id === id) || null;
/** Operador escrito em JSON (pacote de universo): campos ausentes recebem os padrões; depois passa por validarOperador. */
export const operadorDeDados = (o) => op(o.id, o.familia, o);
/** Operadores e realizações declarados por um pacote (`acoes.json`): { operadores: [...], realizacoes: { id: [...] } }. */
export function acoesDoPacote(pacote) {
  const a = pacote?.acoes; if (!a) return { operadores: [], realizacoes: {}, leis: [] };
  return { operadores: (a.operadores || []).map(operadorDeDados), realizacoes: a.realizacoes || {}, leis: a.leis || [] };
}
/** Verbo da prosa → operador do mundo (o primeiro cujo infinitivo começa o verbo, na ordem declarada). */
const VERBOS_MUNDO = OPERADORES.filter((o) => o.mundo).map((o) => [new RegExp(`^(${o.mundo.verbos.join('|')})`), o]);
export const verboDoMundo = (inf) => VERBOS_MUNDO.find(([rx]) => rx.test(inf))?.[1] || null;

/**
 * Executa um operador no núcleo. Composto: executa os passos (os marcados `seNecessario` só se a pré-condição do passo
 * seguinte falharia) e depois o próprio operador. sorte (0–1): comparado à probabilidade — abaixo dela, sucesso; acima,
 * os efeitos de fracasso (tentativa fracassada, que fica no histórico). Devolve { ok, eventos }.
 */
export function executar(nucleo, id, papeis, { sorte = 0, causas = [], intencao, pacote = null, tentativa = true, emissao = {}, consumir = false, meio = 'a_pe' } = {}) {
  const o = operador(id, acoesDoPacote(pacote).operadores); if (!o) throw new Error(`operador desconhecido: ${id}`);
  const eventos = [];
  for (const p of o.passos || []) {
    const pp = Object.fromEntries(Object.entries(p.papeis).map(([k, v]) => [k, papeis[v]])); pp.agente = papeis.agente;
    if (p.seNecessario) { const prox = o.passos[o.passos.indexOf(p) + 1]; const alvo = prox ? prox.op : id; const pp2 = prox ? { ...Object.fromEntries(Object.entries(prox.papeis).map(([k, v]) => [k, papeis[v]])), agente: papeis.agente } : papeis; if (!(nucleo.previa(alvo, pp2) || []).length) continue; } // só se o passo seguinte falharia sem ele
    const r = executar(nucleo, p.op, pp, { sorte, causas, intencao, pacote, tentativa, emissao }); eventos.push(...r.eventos); if (!r.ok) return { ok: false, eventos };
  }
  if (o.categoria === 'composto') return { ok: true, eventos };
  const fracassou = sorte > o.probabilidade;
  // toda ação da linguagem é tentativa por padrão: condição que falha vira fracasso registrado. O mundo usa tentativa:false
  // (verbo da prosa: restrição dura recusa o evento) e emissão transacional (só confirma se a frase for aceita)
  const ev = nucleo.emitir(id, papeis, { causas: [...causas, ...eventos].filter(Boolean), intencao: intencao === undefined ? id : intencao, ...(tentativa ? { tentativa: true, fracassou } : {}), ...emissao });
  if (emissao.transacional) return { ok: !nucleo.ultimoPendenteRecusado?.(), eventos, pendente: true };
  if (ev) eventos.push(ev);
  const e = ev ? nucleo.eventoPorId(ev) : null;
  const ok = !!ev && e?.estadoAcao !== 'fracassada';
  // v4.24 · P03-E-06: quem pede consumo paga o operador: a duração avança o relógio (a viagem leva o tempo da rota, pelo
  // meio de transporte) e a energia do agente cai pelo custo. Tentativa fracassada também gasta tempo e energia.
  if (consumir && ev) {
    let minutos = (Number(o.custo?.tempo) || 0) * 60;
    if (['caminhar', 'viajar'].includes(id) && papeis.destino) { const origem = e.local, r = origem ? nucleo.rota(origem, nucleo.lugarId(papeis.destino) ?? papeis.destino, { meio }) : null; if (r) minutos = r.minutos; }
    if (minutos > 0) eventos.push(nucleo.emitir('avancar_tempo', { minutos }, { causas: [ev], fonte: 'duração de ' + id }));
    const energia = Number(o.custo?.energia) || 0; if (energia > 0 && papeis.agente) eventos.push(nucleo.emitir('gastar_energia', { agente: papeis.agente, custo: energia }, { causas: [ev], fonte: 'custo de ' + id }));
  }
  return { ok, eventos };
}

/**
 * v4.10 · P03-D-05: quem entra em cena recebe o tempo que viveu fora dela, numa emissão só (nível agregado). Devolve as
 * horas aplicadas (0 se já estava em cena naquele dia ou se é a primeira vez que aparece — então só marca o dia).
 */
export function reentrarEmCena(nucleo, id, dia) {
  const visto = nucleo.estadoDe(id, 'vistoDia');
  if (visto === undefined) { nucleo.emitir('viver_fora_de_cena', { agente: id, horas: 0, dia }, { fonte: 'simulacao', intencao: 'entrou na história' }); return 0; }
  const dias = dia - visto; if (dias <= 0) return 0;
  nucleo.emitir('viver_fora_de_cena', { agente: id, horas: dias * 24, dia }, { fonte: 'simulacao', intencao: 'voltou à cena' }); return dias * 24;
}

/** Frase para um evento do operador, com os nomes dos papéis (a mesma representação, realizações diferentes). */
export function realizar(id, nomes, { pacote = null, variante = 0 } = {}) {
  const A = acoesDoPacote(pacote); const o = operador(id, A.operadores); if (!o) return null;
  const lista = A.realizacoes[id] || o.realizacoes;
  const t = lista[variante % lista.length];
  const f = t.replace(/\{([^}]+)\}/g, (_, k) => { const ps = k.trim().split(' '); const papel = ps.pop(); const v = nomes[papel]; if (v == null) return ''; return ps.length ? ` ${ps.join(' ')} ${v}` : v; });
  return f.charAt(0).toUpperCase() + f.slice(1);
}

/**
 * Planejamento por busca em largura sobre operadores declarativos: a partir da projeção E do núcleo, procura a sequência
 * mais curta de operadores (com papéis tirados de `candidatos`) cujo estado final satisfaz `meta(E)`. Não executa nada.
 * candidatos: { agente: [...], destino: [...], objeto: [...], ... } (valores já como ids de entidade, como na projeção).
 */
// v4.23 · P05-B: transições dos operadores, compartilhadas pelo planejador em largura (planejar) e pelo A* (planejador.js)
const resPapel = (v, papeis) => (typeof v === 'string' && v[0] === '$' ? papeis[v.slice(1)] ?? null : v);
/** A condição vale no estado E com estes papéis? (as mesmas condições das pré-condições dos operadores) */
export function condicaoVale(E, c, papeis) {
  const s = resPapel(c.sujeito, papeis), o = resPapel(c.objeto, papeis);
  switch (c.tipo) { case 'vivo': return (E.fisico[s] || {}).vivo !== false; case 'nao_ferido': return !(E.fisico[s] || {}).ferido; case 'portador': return E.posse[o] === s; case 'livre_ou_dono': return !E.posse[o] || E.posse[o] === s; case 'existe': return !E.estado[s]?.destruido;
    case 'minimo': return (Number(E.estado[s]?.[o]) || 0) >= Number(resPapel(c.valor, papeis)); case 'maximo': return (Number(E.estado[s]?.[o]) || 0) <= Number(resPapel(c.valor, papeis)); case 'estado_igual': return E.estado[s]?.[o] === resPapel(c.valor, papeis); case 'sabe': return (E.saber[o] || []).includes(s);
    case 'no_lugar': { const ls = E.local[s], lo = E.local[o] || E.lugarDe[o] || o; return !ls || ls === lo; } case 'esta_em': return E.local[s] === o; default: return true; }
}
export function combinacoesDePapeis(o, candidatos) { const papeis = Object.keys(o.papeis).filter((k) => o.papeis[k].obrigatorio); let out = [{}]; for (const p of papeis) { const vs = candidatos[p] || []; if (!vs.length) return []; out = out.flatMap((x) => vs.map((v) => ({ ...x, [p]: v }))); } return out; }
export function aplicarOperadorEmClone(E, o, papeis) { const E2 = structuredClone(E); aplicarEvento(E2, { tipo: o.id, papeis, efeitos: o.efe.map((c) => ({ ...c, sujeito: resPapel(c.sujeito, papeis), objeto: resPapel(c.objeto, papeis), valor: resPapel(c.valor, papeis) })), testemunhas: [] }); return E2; }

export function planejar(E0, meta, { operadores = OPERADORES.filter((o) => o.categoria !== 'composto'), candidatos = {}, profundidade = 4, limite = 20000 } = {}) {
  const chave = (E) => JSON.stringify([E.local, E.posse, E.estado, E.saber]);
  const combos = (o) => { const papeis = Object.keys(o.papeis).filter((k) => o.papeis[k].obrigatorio); let out = [{}]; for (const p of papeis) { const vs = candidatos[p] || []; if (!vs.length) return []; out = out.flatMap((x) => vs.map((v) => ({ ...x, [p]: v }))); } return out; };
  const res = (v, papeis) => (typeof v === 'string' && v[0] === '$' ? papeis[v.slice(1)] ?? null : v);
  const ok = (E, c, papeis) => { const s = res(c.sujeito, papeis), o = res(c.objeto, papeis);
    switch (c.tipo) { case 'vivo': return (E.fisico[s] || {}).vivo !== false; case 'nao_ferido': return !(E.fisico[s] || {}).ferido; case 'portador': return E.posse[o] === s; case 'livre_ou_dono': return !E.posse[o] || E.posse[o] === s; case 'existe': return !E.estado[s]?.destruido;
      case 'minimo': return (Number(E.estado[s]?.[o]) || 0) >= Number(c.valor); case 'estado_igual': return E.estado[s]?.[o] === c.valor; case 'sabe': return (E.saber[o] || []).includes(s);
      case 'no_lugar': { const ls = E.local[s], lo = E.local[o] || E.lugarDe[o] || o; return !ls || ls === lo; } default: return true; } };
  let fila = [{ E: E0, plano: [] }]; const visto = new Set([chave(E0)]); let n = 0;
  for (let d = 0; d < profundidade && fila.length; d++) {
    const prox = [];
    for (const { E, plano } of fila) for (const o of operadores) for (const papeis of combos(o)) {
      if (++n > limite) return null;
      if (!o.pre.every((c) => ok(E, c, papeis))) continue;
      const E2 = structuredClone(E); aplicarEvento(E2, { tipo: o.id, papeis, efeitos: o.efe.map((c) => ({ ...c, sujeito: res(c.sujeito, papeis), objeto: res(c.objeto, papeis), valor: res(c.valor, papeis) })), testemunhas: [] });
      const k = chave(E2); if (visto.has(k)) continue; visto.add(k);
      const p2 = [...plano, { op: o.id, papeis }]; if (meta(E2)) return p2; prox.push({ E: E2, plano: p2 });
    }
    fila = prox;
  }
  return null;
}

/** v4.21 · P04-A-04: custo efetivo de um operador para quem tem domínio d ∈ [0, 1) (memória procedural): a energia cai até a metade. */
export function custoDoOperador(id, dominio = 0) {
  const o = operador(id); if (!o) return null; const d = Math.max(0, Math.min(1, dominio || 0));
  return Object.fromEntries(Object.entries(o.custo || {}).map(([k, v]) => [k, k === 'energia' ? Math.max(1, Math.round(v * (1 - 0.5 * d))) : v]));
}
