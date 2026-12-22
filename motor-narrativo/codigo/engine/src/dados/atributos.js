/**
 * Registro de atributos do agente (seção 152, P18-I-01) — DADOS.
 *
 * Famílias: traços, valores, necessidades, desejos, medos, hábitos, competências, crenças centrais, papéis, estilos.
 * Cada dimensão declara: família, faixa (ou valores, se categórica), o neutro, os efeitos causais (em decisão, fala,
 * percepção ou emoção, e onde no motor) e a sonda que a ablação usa para provar o efeito (engine/src/atributos.js).
 * Só entra no registro a dimensão cuja ablação mostra efeito; as que o simulador guarda mas que nada usa ficam em
 * SEM_EFEITO, com o motivo, para não serem declaradas. Um gênero acrescenta dimensões por `estenderAtributos`.
 */
const t = (id, efeitos) => ({ id, familia: 'tracos', faixa: [0, 1], neutro: 0.5, sonda: 'traco', efeitos });
const v = (id, efeitos) => ({ id, familia: 'valores', faixa: [-10, 10], neutro: 0, sonda: 'valor', efeitos });
const d = (id) => ({ id, familia: 'desejos', faixa: [0, 10], neutro: 5, sonda: 'desejo', efeitos: [{ em: 'decisao', via: 'personalidadeDe (DES) e fontes.desejoForte', descricao: 'puxa os traços e acende a fonte desejo' }] });
const c = (id) => ({ id, familia: 'competencias', faixa: [0, 4], neutro: 0, sonda: 'competencia', efeitos: [{ em: 'decisao', via: 'agentes.chanceDeSucesso', descricao: `a prática em ${id} aumenta a chance de sucesso estimada (e o que o agente escolhe tentar)` }] });
const DEC = (via, descricao) => ({ em: 'decisao', via, descricao });
const FALA = (via, descricao) => ({ em: 'fala', via, descricao });
const PERC = (via, descricao) => ({ em: 'percepcao', via, descricao });
const EMO = (via, descricao) => ({ em: 'emocao', via, descricao });

export const ATRIBUTOS = Object.freeze([
  // ── traços (18) ──
  t('ambicao', [DEC('criterios.pesosDoAgente', 'pesa custo-benefício e custo de oportunidade'), DEC('fontes.interesse/desejo', 'acende o interesse')]),
  t('curiosidade', [DEC('fontes.curiosidade', 'acende a curiosidade'), DEC('agentes.necessidades', 'aumenta a necessidade intelectual')]),
  t('impulsividade', [DEC('fontes.impulso', 'acende o impulso'), FALA('dialogo.perfilVoz', 'menos formal'), DEC('criterios.pesosDoAgente', 'pesa menos o risco e a reversibilidade')]),
  t('prudencia', [DEC('criterios.pesosDoAgente', 'pesa o risco'), DEC('fontes.medo', 'sente mais medo'), FALA('dialogo.perfilVoz', 'hesita mais')]),
  t('empatia', [DEC('fontes.benevolencia', 'acende a benevolência'), DEC('criterios.pesosDoAgente', 'pesa a moral'), FALA('dialogo.perfilVoz', 'argumenta pela emoção')]),
  t('agressividade', [DEC('fontes.justica', 'acende a vingança'), FALA('dialogo.perfilVoz', 'fala agressiva; sob pressão ataca')]),
  t('honestidade', [DEC('criterios.pesosDoAgente', 'pesa a moral'), FALA('dialogo.perfilVoz', 'abaixo de 0,3 argumenta como manipulador'), EMO('psicologia.criticoPsicologico', 'mentir contraria o traço')]),
  t('lealdade', [DEC('fontes.lealdade/dever', 'acende lealdade e dever'), DEC('criterios.pesosDoAgente', 'pesa a moral')]),
  t('orgulho', [DEC('criterios.pesosDoAgente', 'pesa identidade e reputação'), DEC('fontes.honra', 'acende a honra'), FALA('dialogo.perfilVoz', 'hesita menos; argumenta pela autoridade')]),
  t('disciplina', [DEC('criterios.pesosDoAgente', 'pesa viabilidade'), DEC('fontes.dever', 'acende o dever'), FALA('dialogo.perfilVoz', 'mais formal')]),
  t('autocontrole', [DEC('fontes.impulso/emocao', 'segura o impulso e a emoção do momento'), FALA('dialogo.perfilVoz', 'sob pressão se fecha')]),
  t('inteligencia', [DEC('criterios.pesosDoAgente', 'pesa custo de oportunidade e viabilidade'), FALA('dialogo.perfilVoz', 'falas mais longas e complexas; argumenta pela razão')]),
  t('criatividade', [DEC('criterios.pesosDoAgente', 'pesa a oportunidade')]),
  t('risco', [DEC('criterios.pesosDoAgente', 'pesa menos o risco'), DEC('fontes.medo', 'sente menos medo'), FALA('dialogo.perfilVoz', 'hesita menos')]),
  t('adaptabilidade', [DEC('criterios.pesosDoAgente', 'pesa menos a identidade'), DEC('fontes.norma', 'segue menos o costume')]),
  t('sociabilidade', [DEC('criterios.pesosDoAgente', 'pesa a reputação'), FALA('dialogo.perfilVoz', 'fala mais, com mais humor, menos objetiva')]),
  t('paciencia', [DEC('criterios.pesosDoAgente', 'pesa menos a urgência')]),
  t('competitividade', [DEC('fontes.interesse', 'acende o interesse')]),
  // ── valores (12) ──
  ...['lealdade', 'justica', 'disciplina', 'franqueza', 'cuidado', 'contrato', 'piedade', 'protecaoDosFortes', 'tradicao', 'obediencia', 'verdade', 'liberdade'].map((k) => v(k, [DEC('personalidadeDe (VAL)', 'move os traços'), DEC('criterios.moral', 'a opção que o fere perde nota moral'), DEC('fontes.ideologia', 'valor forte acende a ideologia')])),
  // ── desejos (16) ──
  ...['poder', 'independencia', 'curiosidade', 'aceitacao', 'ordem', 'poupanca', 'honra', 'idealismo', 'contato', 'familia', 'status', 'vinganca', 'romance', 'comer', 'exercicio', 'tranquilidade'].map(d),
  // ── necessidades (4 com efeito; as outras 4 em SEM_EFEITO) ──
  { id: 'fisica', familia: 'necessidades', faixa: [0, 1], neutro: 0, sonda: 'necessidade', efeitos: [DEC('fontes.necessidade/prazer', 'o corpo pede descanso; objetivo de descanso')] },
  { id: 'material', familia: 'necessidades', faixa: [0, 1], neutro: 0, sonda: 'necessidade', efeitos: [DEC('fontes.necessidade/interesse', 'faltam recursos; objetivo de trabalho')] },
  { id: 'social', familia: 'necessidades', faixa: [0, 1], neutro: 0, sonda: 'necessidade', efeitos: [DEC('fontes.necessidade', 'está sozinho demais; objetivo de convívio')] },
  { id: 'intelectual', familia: 'necessidades', faixa: [0, 1], neutro: 0, sonda: 'necessidade', efeitos: [DEC('fontes.curiosidade', 'há algo que não entende; objetivo de estudo')] },
  // ── medos (2) ──
  { id: 'medoDeAlguem', familia: 'medos', faixa: [0, 10], neutro: 0, sonda: 'medo', alvo: 'medo', efeitos: [DEC('fontes.medo', 'tem medo de alguém')] },
  { id: 'autoridadeTemida', familia: 'medos', faixa: [0, 10], neutro: 0, sonda: 'medo', alvo: 'autoridade', efeitos: [DEC('fontes.coercao', 'quem manda e é temido obriga')] },
  // ── hábitos (3) ──
  { id: 'repeticao', familia: 'habitos', faixa: [0, 10], neutro: 0, sonda: 'habito', efeitos: [DEC('fontes.habito', 'vem fazendo sempre a mesma coisa')] },
  { id: 'habitoFormado', familia: 'habitos', faixa: [0, 1], neutro: 0, sonda: 'habito', efeitos: [DEC('agentes.passo', 'a ação que virou hábito tem o hábito como fonte'), DEC('fontes.compulsao', 'condição da compulsão')] },
  { id: 'dissonancias', familia: 'habitos', faixa: [0, 5], neutro: 0, sonda: 'habito', efeitos: [DEC('fontes.compulsao', 'o hábito que continua contra o valor vira compulsão'), EMO('psicologia.criticoPsicologico', 'a compulsão explica agir contra o traço')] },
  // ── competências (12: a prática em cada tag de ação) ──
  ...['cuidado', 'descanso', 'engano', 'estudo', 'ideal', 'investigar', 'plano', 'politica', 'social', 'trabalho', 'treino', 'violencia'].map(c),
  // ── crenças centrais (3) ──
  { id: 'mentira', familia: 'crencas', tipo: 'texto', neutro: '', sonda: 'crenca', efeitos: [FALA('motivos.escolhaPelaCrenca', 'a crença falsa aparece na recusa de ajuda'), PERC('motivos.lerFerida', 'o outro lê o personagem por ela')] },
  { id: 'ferida', familia: 'crencas', tipo: 'texto', neutro: '', sonda: 'crenca', efeitos: [EMO('motivos.revelacao', 'a autorrevelação nomeia a ferida')] },
  { id: 'necessidade', familia: 'crencas', tipo: 'texto', neutro: '', sonda: 'crenca', efeitos: [DEC('temas.temasDoPerfil', 'a necessidade interna escolhe o tema da obra')] },
  // ── papéis (1, categórico) ──
  { id: 'papel', familia: 'papeis', valores: ['protagonista', 'mentor', 'aliado', 'antagonista', 'figurante'], neutro: 'aliado', sonda: 'papel', efeitos: [DEC('fontes.dever (papelDeDever)', 'mentor obriga'), FALA('dialogo.perfilVoz', 'mentor e figurante argumentam pela autoridade'), DEC('motivos.gerarPerfil', 'ferida, crença e arco do perfil gerado')] },
  // ── estilos (2) ──
  { id: 'voz', familia: 'estilos', valores: ['formal', 'severo', 'frio', 'calmo', 'seco', 'debochado'], neutro: 'seco', sonda: 'estilo', efeitos: [FALA('dialogo.perfilVoz', 'formalidade, humor e expressões da fala')] },
  { id: 'ironia', familia: 'estilos', faixa: [0, 1], neutro: 0, sonda: 'estilo', efeitos: [FALA('dialogo.perfilVoz', 'traço irônico ou debochado: fala irônica')] },
]);

/** Dimensões que o simulador guarda mas que nenhuma sonda mostra mudando algo: ficam fora do registro, com o motivo. */
export const SEM_EFEITO = Object.freeze({
  'necessidades.psicologica': 'sobe com trauma não superado, mas nenhum objetivo, fonte ou critério a lê',
  'necessidades.emocional': 'deriva com a empatia, mas nada a lê',
  'necessidades.existencial': 'deriva com o tempo, mas nada a lê',
  'necessidades.estrategica': 'só pesa dentro da utilidade do simulador (agentes.candidatos), sem sonda pura',
});
