/**
 * Motor narrativo — v4.38 · P09-A: frames semânticos (seção 83).
 *
 * Um frame descreve uma situação: os papéis (obrigatórios ou não, cada um com os tipos de entidade que aceita), as
 * construções que o português usa para dizê-la e o efeito semântico no mundo. A biblioteca tem frames abstratos
 * (transferência, movimento, percepção, comunicação, cognição, relação, conflito…) e os concretos herdam deles, mudando
 * verbos, estreitando tipos ou somando papéis. Composição: um frame pode ser feito de dois (comprar = pagar + receber),
 * com os papéis unidos e os efeitos somados. Expansão procedural: `expandirVerbos` acrescenta sinônimos do léxico a um
 * frame. `validarFrame` confere tudo (tipos conhecidos, construções que só usam papéis declarados, obrigatórios
 * realizáveis, efeito conhecido, herança sem ciclo).
 */

/** Tipos de papel, com herança (o tipo aceita também os subtipos). */
export const TIPOS_DE_PAPEL = {
  entidade: null, ser: 'entidade', agente_capaz: 'ser', personagem: 'agente_capaz', criatura: 'agente_capaz', grupo: 'agente_capaz',
  entidade_receptora: 'entidade', coisa: 'entidade', entidade_transferivel: 'coisa', objeto: 'entidade_transferivel', recurso: 'entidade_transferivel', dinheiro: 'recurso',
  informacao: 'entidade', fato: 'informacao', mensagem: 'informacao', lugar: 'entidade', caminho: 'lugar', parte_do_corpo: 'coisa', emocao: 'entidade', evento: 'entidade', instrumento: 'coisa', tempo: 'entidade', quantidade: 'entidade',
};
// quem pode receber: ser ou grupo (registrado à parte porque é herança múltipla)
const RECEPTORES = new Set(['ser', 'agente_capaz', 'personagem', 'criatura', 'grupo', 'lugar']);
export function tipoAceita(tipo, real) {
  if (tipo === 'entidade_receptora' && RECEPTORES.has(real)) return true;
  for (let t = real, k = 0; t && k < 12; t = TIPOS_DE_PAPEL[t], k++) if (t === tipo) return true;
  return false;
}

/** Efeitos semânticos e a ação do núcleo que realiza cada um (quando há). */
export const EFEITOS_SEMANTICOS = {
  transferir_posse: 'transferir_propriedade', mudar_lugar: 'mover', perceber: 'saber', comunicar: 'saber', saber: 'saber', crer: 'rumor',
  ferir: 'ferir', curar: 'curar', matar: 'morrer', criar: null, destruir: 'destruir', mudar_estado: 'mudar_estado', mudar_relacao: 'mudar_relacao',
  pegar: 'pegar', soltar: 'largar', abrir: 'abrir', fechar: 'fechar', acender: 'acender', apagar: 'apagar', guardar: 'guardar', tentar: 'resolver_cena',
  decidir: 'escolher', prometer: 'objetivo', enganar: 'mentir', revelar: 'desmentir', sentir: null, pagar: 'pagar', ensinar: 'ensinar_habilidade', praticar: 'praticar_habilidade',
  nenhum: null,
};

const P = (tipos, obrigatorio = true) => ({ obrigatorio, tipos: [].concat(tipos) });
/** Frames abstratos: papéis, construções e efeito. Os concretos herdam. */
const ABSTRATOS = {
  evento_geral: { categoria: 'acao', papeis: { agente: P('agente_capaz') }, construcoes: ['agente + verbo'], efeitoSemantico: 'nenhum' },
  transferencia: { pai: 'evento_geral', categoria: 'acao', papeis: { agente: P('agente_capaz'), tema: P('entidade_transferivel'), destinatario: P('entidade_receptora') }, construcoes: ['agente + verbo + tema + a + destinatario', 'agente + pronome_indireto + verbo + tema'], efeitoSemantico: 'transferir_posse' },
  manipulacao: { pai: 'evento_geral', categoria: 'acao', papeis: { agente: P('agente_capaz'), objeto: P(['objeto', 'parte_do_corpo']), instrumento: P('instrumento', false) }, construcoes: ['agente + verbo + objeto', 'agente + verbo + objeto + com + instrumento'], efeitoSemantico: 'mudar_estado' },
  movimento: { pai: 'evento_geral', categoria: 'movimento', papeis: { agente: P('agente_capaz'), destino: P('lugar', false), origem: P('lugar', false), caminho: P('caminho', false) }, construcoes: ['agente + verbo', 'agente + verbo + para + destino', 'agente + verbo + de + origem', 'agente + verbo + por + caminho'], efeitoSemantico: 'mudar_lugar' },
  percepcao: { pai: 'evento_geral', categoria: 'percepcao', papeis: { agente: P('ser'), estimulo: P('entidade') }, construcoes: ['agente + verbo + estimulo'], efeitoSemantico: 'perceber' },
  comunicacao: { pai: 'evento_geral', categoria: 'comunicacao', papeis: { agente: P('ser'), mensagem: P('informacao'), destinatario: P('ser', false) }, construcoes: ['agente + verbo + mensagem', 'agente + verbo + a + destinatario + que + mensagem', 'agente + pronome_indireto + verbo + mensagem'], efeitoSemantico: 'comunicar' },
  cognicao: { pai: 'evento_geral', categoria: 'pensamento', papeis: { agente: P('ser'), conteudo: P(['informacao', 'evento']) }, construcoes: ['agente + verbo + conteudo', 'agente + verbo + que + conteudo'], efeitoSemantico: 'saber' },
  emocao_frame: { pai: 'evento_geral', categoria: 'emocao', papeis: { agente: P('ser'), estimulo: P('entidade', false), emocao: P('emocao', false) }, construcoes: ['agente + verbo', 'agente + verbo + estimulo'], efeitoSemantico: 'sentir' },
  relacao_social: { pai: 'evento_geral', categoria: 'relacao', papeis: { agente: P('ser'), paciente: P(['ser', 'grupo']) }, construcoes: ['agente + verbo + paciente', 'agente + se + verbo + com + paciente'], efeitoSemantico: 'mudar_relacao' },
  conflito: { pai: 'evento_geral', categoria: 'conflito', papeis: { agente: P('agente_capaz'), paciente: P(['ser', 'objeto']), instrumento: P('instrumento', false) }, construcoes: ['agente + verbo + paciente', 'agente + verbo + paciente + com + instrumento'], efeitoSemantico: 'ferir' },
  cuidado: { pai: 'evento_geral', categoria: 'acao', papeis: { agente: P('agente_capaz'), paciente: P('ser') }, construcoes: ['agente + verbo + paciente'], efeitoSemantico: 'curar' },
  mudanca_de_estado: { pai: 'evento_geral', categoria: 'mudanca', papeis: { agente: P('agente_capaz', false), objeto: P(['objeto', 'lugar', 'coisa']) }, construcoes: ['agente + verbo + objeto', 'objeto + se + verbo'], efeitoSemantico: 'mudar_estado' },
  criacao: { pai: 'evento_geral', categoria: 'acao', papeis: { agente: P('agente_capaz'), produto: P(['objeto', 'informacao']), material: P('recurso', false) }, construcoes: ['agente + verbo + produto', 'agente + verbo + produto + com + material'], efeitoSemantico: 'criar' },
  decisao: { pai: 'evento_geral', categoria: 'pensamento', papeis: { agente: P('ser'), opcao: P(['evento', 'informacao']) }, construcoes: ['agente + verbo + opcao', 'agente + verbo + por + opcao'], efeitoSemantico: 'decidir' },
  aprendizado: { pai: 'evento_geral', categoria: 'acao', papeis: { agente: P('ser'), conteudo: P('informacao'), destinatario: P('ser', false) }, construcoes: ['agente + verbo + conteudo', 'agente + verbo + conteudo + a + destinatario'], efeitoSemantico: 'praticar' },
};

/** Frames concretos: [nome, pai, verbos, efeito?, ajuste?] — o ajuste estreita tipos ou soma papéis. */
const CONCRETOS = [
  // transferência
  ['entregar', 'transferencia', 'entregar|passar|repassar'], ['dar', 'transferencia', 'dar|ofertar|presentear'], ['devolver_f', 'transferencia', 'devolver|restituir', 'transferir_posse'],
  ['emprestar_f', 'transferencia', 'emprestar|ceder'], ['vender', 'transferencia', 'vender|negociar', 'transferir_posse', { papeis: { preco: P('dinheiro', false) }, construcoes: ['agente + verbo + tema + a + destinatario + por + preco'] }],
  ['pagar_f', 'transferencia', 'pagar|quitar|remunerar', 'pagar', { papeis: { tema: P('dinheiro') } }], ['doar', 'transferencia', 'doar|legar'], ['enviar', 'transferencia', 'enviar|mandar|despachar'],
  ['roubar', 'transferencia', 'roubar|furtar|surrupiar', 'transferir_posse', { papeis: { destinatario: P('entidade_receptora', false), vitima: P('ser', false) }, construcoes: ['agente + verbo + tema', 'agente + verbo + tema + de + vitima'] }],
  ['receber', 'transferencia', 'receber|ganhar|obter', 'transferir_posse', { construcoes: ['destinatario + verbo + tema', 'destinatario + verbo + tema + de + agente'] }],
  // manipulação
  ['pegar_f', 'manipulacao', 'pegar|apanhar|agarrar|segurar', 'pegar'], ['soltar_f', 'manipulacao', 'soltar|largar|deixar cair', 'soltar'], ['abrir_f', 'manipulacao', 'abrir|destrancar|escancarar', 'abrir'],
  ['fechar_f', 'manipulacao', 'fechar|trancar|cerrar', 'fechar'], ['acender_f', 'manipulacao', 'acender|iluminar|inflamar', 'acender'], ['apagar_f', 'manipulacao', 'apagar|extinguir|abafar', 'apagar'],
  ['guardar_f', 'manipulacao', 'guardar|esconder|ocultar', 'guardar', { papeis: { recipiente: P(['objeto', 'lugar'], false) }, construcoes: ['agente + verbo + objeto + em + recipiente'] }],
  ['quebrar', 'manipulacao', 'quebrar|partir|rachar|estilhaçar', 'destruir'], ['consertar', 'manipulacao', 'consertar|reparar|remendar', 'mudar_estado'], ['limpar', 'manipulacao', 'limpar|lavar|esfregar', 'mudar_estado'],
  ['empurrar', 'manipulacao', 'empurrar|arrastar|puxar', 'mudar_estado'], ['jogar', 'manipulacao', 'jogar|atirar|arremessar|lançar', 'mudar_estado'], ['cortar', 'manipulacao', 'cortar|fatiar|serrar', 'mudar_estado'],
  ['tocar_f', 'manipulacao', 'tocar|roçar|acariciar', 'nenhum'], ['vestir', 'manipulacao', 'vestir|calçar|pôr', 'mudar_estado'], ['amarrar', 'manipulacao', 'amarrar|prender|atar', 'mudar_estado'],
  // movimento
  ['ir', 'movimento', 'ir|seguir|rumar'], ['chegar', 'movimento', 'chegar|alcançar'], ['sair', 'movimento', 'sair|partir|deixar'], ['entrar', 'movimento', 'entrar|adentrar'],
  ['correr', 'movimento', 'correr|disparar|galopar'], ['fugir', 'movimento', 'fugir|escapar|evadir'], ['voltar', 'movimento', 'voltar|regressar|retornar'], ['subir', 'movimento', 'subir|escalar|galgar'],
  ['descer', 'movimento', 'descer|baixar'], ['atravessar', 'movimento', 'atravessar|cruzar|transpor'], ['seguir_alguem', 'movimento', 'seguir|perseguir|rastrear', 'mudar_lugar', { papeis: { alvo: P('ser') }, construcoes: ['agente + verbo + alvo'] }],
  ['nadar', 'movimento', 'nadar|mergulhar'], ['voar', 'movimento', 'voar|planar'], ['esconder_se', 'movimento', 'esconder-se|abrigar-se|ocultar-se'],
  // percepção
  ['ver', 'percepcao', 'ver|enxergar|avistar|notar'], ['ouvir', 'percepcao', 'ouvir|escutar'], ['cheirar', 'percepcao', 'cheirar|farejar'], ['sentir_tato', 'percepcao', 'sentir|apalpar'],
  ['provar', 'percepcao', 'provar|saborear'], ['observar', 'percepcao', 'observar|vigiar|espreitar|espiar'], ['reconhecer', 'percepcao', 'reconhecer|identificar'], ['descobrir', 'percepcao', 'descobrir|encontrar|achar'],
  // comunicação
  ['dizer', 'comunicacao', 'dizer|falar|contar'], ['perguntar', 'comunicacao', 'perguntar|indagar|questionar'], ['responder', 'comunicacao', 'responder|retrucar|replicar'], ['avisar', 'comunicacao', 'avisar|alertar|advertir'],
  ['prometer_f', 'comunicacao', 'prometer|jurar|garantir', 'prometer'], ['mentir_f', 'comunicacao', 'mentir|enganar|iludir', 'enganar'], ['confessar', 'comunicacao', 'confessar|admitir|revelar', 'revelar'],
  ['ordenar', 'comunicacao', 'ordenar|mandar|exigir'], ['pedir', 'comunicacao', 'pedir|solicitar|implorar|suplicar'], ['ameacar', 'comunicacao', 'ameaçar|intimidar'], ['convencer', 'comunicacao', 'convencer|persuadir'],
  ['elogiar', 'comunicacao', 'elogiar|louvar'], ['insultar', 'comunicacao', 'insultar|ofender|xingar', 'mudar_relacao'], ['gritar', 'comunicacao', 'gritar|berrar|bradar'], ['sussurrar', 'comunicacao', 'sussurrar|murmurar|cochichar'],
  ['negar', 'comunicacao', 'negar|desmentir'], ['explicar', 'comunicacao', 'explicar|esclarecer'], ['escrever', 'comunicacao', 'escrever|redigir|anotar'],
  // cognição e decisão
  ['saber_f', 'cognicao', 'saber|conhecer'], ['lembrar', 'cognicao', 'lembrar|recordar|rememorar'], ['esquecer', 'cognicao', 'esquecer|olvidar', 'nenhum'], ['pensar', 'cognicao', 'pensar|refletir|ponderar', 'nenhum'],
  ['crer', 'cognicao', 'crer|acreditar|supor', 'crer'], ['duvidar', 'cognicao', 'duvidar|desconfiar|suspeitar', 'nenhum'], ['entender', 'cognicao', 'entender|compreender|perceber'], ['imaginar', 'cognicao', 'imaginar|sonhar|fantasiar', 'nenhum'],
  ['planejar', 'cognicao', 'planejar|tramar|arquitetar', 'nenhum'], ['calcular', 'cognicao', 'calcular|estimar|avaliar', 'nenhum'],
  ['decidir_f', 'decisao', 'decidir|resolver|determinar'], ['escolher', 'decisao', 'escolher|optar|preferir'], ['hesitar', 'decisao', 'hesitar|vacilar', 'nenhum'], ['desistir', 'decisao', 'desistir|renunciar|abandonar'],
  // emoção
  ['temer', 'emocao_frame', 'temer|recear'], ['amar', 'emocao_frame', 'amar|adorar|querer'], ['odiar', 'emocao_frame', 'odiar|detestar|abominar'], ['alegrar_se', 'emocao_frame', 'alegrar-se|exultar'],
  ['entristecer', 'emocao_frame', 'entristecer-se|lamentar'], ['irritar_se', 'emocao_frame', 'irritar-se|enfurecer-se|zangar-se'], ['envergonhar_se', 'emocao_frame', 'envergonhar-se|corar'], ['invejar', 'emocao_frame', 'invejar|cobiçar'],
  ['chorar', 'emocao_frame', 'chorar|soluçar|prantear'], ['rir', 'emocao_frame', 'rir|gargalhar|sorrir'],
  // relação
  ['ajudar', 'relacao_social', 'ajudar|auxiliar|apoiar|socorrer'], ['abracar', 'relacao_social', 'abraçar|envolver'], ['beijar', 'relacao_social', 'beijar'], ['perdoar', 'relacao_social', 'perdoar|desculpar'],
  ['trair', 'relacao_social', 'trair|apunhalar pelas costas'], ['confiar', 'relacao_social', 'confiar|fiar-se'], ['proteger', 'relacao_social', 'proteger|defender|resguardar'], ['abandonar_alguem', 'relacao_social', 'abandonar|largar'],
  ['acompanhar', 'relacao_social', 'acompanhar|escoltar'], ['obedecer', 'relacao_social', 'obedecer|acatar'], ['desafiar', 'relacao_social', 'desafiar|provocar|afrontar'], ['casar', 'relacao_social', 'casar|desposar'],
  // conflito
  ['atacar', 'conflito', 'atacar|investir|golpear'], ['bater', 'conflito', 'bater|socar|esmurrar'], ['ferir_f', 'conflito', 'ferir|machucar|lesionar'], ['matar', 'conflito', 'matar|assassinar|eliminar', 'matar'],
  ['defender_se', 'conflito', 'defender-se|bloquear|aparar', 'nenhum'], ['esquivar', 'conflito', 'esquivar-se|desviar', 'nenhum'], ['prender_alguem', 'conflito', 'prender|capturar|aprisionar', 'mudar_estado'], ['envenenar', 'conflito', 'envenenar|intoxicar'],
  // cuidado
  ['curar_f', 'cuidado', 'curar|tratar|sarar'], ['alimentar', 'cuidado', 'alimentar|nutrir', 'mudar_estado'], ['consolar', 'cuidado', 'consolar|confortar|acalmar', 'mudar_relacao'], ['cuidar', 'cuidado', 'cuidar|zelar|velar'],
  // mudança de estado
  ['quebrar_se', 'mudanca_de_estado', 'quebrar-se|partir-se', 'destruir'], ['incendiar', 'mudanca_de_estado', 'incendiar|queimar|arder'], ['congelar', 'mudanca_de_estado', 'congelar|gelar'], ['derreter', 'mudanca_de_estado', 'derreter|fundir'],
  ['crescer', 'mudanca_de_estado', 'crescer|aumentar'], ['murchar', 'mudanca_de_estado', 'murchar|secar|definhar'], ['enferrujar', 'mudanca_de_estado', 'enferrujar|corroer'],
  // criação e aprendizado
  ['construir', 'criacao', 'construir|erguer|montar'], ['forjar', 'criacao', 'forjar|moldar|fabricar'], ['cozinhar', 'criacao', 'cozinhar|preparar|assar'], ['desenhar', 'criacao', 'desenhar|pintar|esboçar'], ['compor', 'criacao', 'compor|criar|inventar'],
  ['estudar', 'aprendizado', 'estudar|pesquisar'], ['treinar', 'aprendizado', 'treinar|praticar|exercitar'], ['ensinar_f', 'aprendizado', 'ensinar|instruir|treinar', 'ensinar', { papeis: { destinatario: P('ser') } }],
];

/** Frames compostos: dois frames que acontecem juntos (papéis unidos; renomeia quando o mesmo papel tem sentido diferente). */
const COMPOSTOS = [
  { frame: 'comprar', compoe: [['pagar_f', { tema: 'preco', destinatario: 'vendedor' }], ['receber', { agente: 'vendedor', destinatario: 'agente' }]], verbos: ['comprar', 'adquirir'], construcoes: ['agente + verbo + tema + de + vendedor', 'agente + verbo + tema + de + vendedor + por + preco'] },
  { frame: 'trocar', compoe: [['entregar', {}], ['receber', { tema: 'contrapartida', agente: 'destinatario', destinatario: 'agente' }]], verbos: ['trocar', 'permutar', 'barganhar'], construcoes: ['agente + verbo + tema + por + contrapartida + com + destinatario'] },
  { frame: 'sequestrar', compoe: [['prender_alguem', {}], ['ir', { agente: 'agente' }]], verbos: ['sequestrar', 'raptar'], construcoes: ['agente + verbo + paciente', 'agente + verbo + paciente + para + destino'] },
  { frame: 'testemunhar', compoe: [['ver', { estimulo: 'mensagem' }], ['dizer', {}]], verbos: ['testemunhar', 'atestar'], construcoes: ['agente + verbo + mensagem + a + destinatario'] },
];

const LIB = new Map();
for (const [nome, f] of Object.entries(ABSTRATOS)) LIB.set(nome, { frame: nome, abstrato: true, verbos: [], ...f });
for (const [nome, pai, verbos, efeito, ajuste = {}] of CONCRETOS) LIB.set(nome, { frame: nome, pai, verbos: verbos.split('|'), ...(efeito ? { efeitoSemantico: efeito } : {}), ...(ajuste.papeis ? { papeis: ajuste.papeis } : {}), ...(ajuste.construcoes ? { construcoes: ajuste.construcoes } : {}) });
for (const c of COMPOSTOS) LIB.set(c.frame, { ...c });

/** Frame completo: herda do pai (o filho sobrescreve papel por papel e soma construções) e junta os componentes. */
export function resolverFrame(nome, lib = LIB, visto = new Set()) {
  const f = lib.get(nome); if (!f) return null; if (visto.has(nome)) throw new Error(`herança em ciclo: ${[...visto, nome].join(' → ')}`); visto.add(nome);
  let r = { frame: nome, categoria: f.categoria ?? null, papeis: {}, construcoes: [], efeitos: [], verbos: [...(f.verbos || [])], linhagem: [nome], componentes: [] };
  if (f.pai) { const p = resolverFrame(f.pai, lib, new Set(visto)); r = { ...r, categoria: f.categoria ?? p.categoria, papeis: { ...p.papeis }, construcoes: [...p.construcoes], efeitos: [...p.efeitos], linhagem: [nome, ...p.linhagem] }; }
  if (f.compoe) for (const [comp, ren] of f.compoe) {
    const c = resolverFrame(comp, lib, new Set(visto)); r.componentes.push(comp); r.categoria ??= c.categoria;
    for (const [papel, def] of Object.entries(c.papeis)) { const n = ren[papel] || papel; if (!r.papeis[n]) r.papeis[n] = { ...def, tipos: [...def.tipos] }; }
    r.efeitos.push(...c.efeitos);
  }
  for (const [papel, def] of Object.entries(f.papeis || {})) r.papeis[papel] = { ...def, tipos: [...def.tipos] };
  if (f.construcoes) r.construcoes = [...f.construcoes, ...r.construcoes.filter((x) => !f.construcoes.includes(x))];
  // a construção herdada só fica se disser todos os papéis obrigatórios do filho (o "agente + verbo" genérico não serve à transferência)
  const obrig = Object.entries(r.papeis).filter(([, d]) => d.obrigatorio).map(([p]) => p);
  const diz = (c) => { const t = c.split('+').map((x) => x.trim()); return obrig.every((p) => t.includes(p) || (p === 'destinatario' && t.includes('pronome_indireto'))); };
  if (r.construcoes.some(diz)) r.construcoes = r.construcoes.filter(diz);
  if (f.efeitoSemantico) r.efeitos = f.compoe ? [...r.efeitos, f.efeitoSemantico] : [f.efeitoSemantico];
  r.efeitos = [...new Set(r.efeitos)]; r.efeitoSemantico = r.efeitos[0] ?? 'nenhum';
  return r;
}

const TOKENS_FIXOS = new Set(['verbo', 'a', 'de', 'com', 'para', 'por', 'em', 'que', 'se', 'pronome_indireto', 'pronome_direto']);
/** Validador: tipos conhecidos, construções só com papéis declarados, todo obrigatório realizável, efeito conhecido, herança sem ciclo. */
export function validarFrame(nome, lib = LIB) {
  const erros = []; let r;
  try { r = resolverFrame(nome, lib); } catch (e) { return [e.message]; }
  if (!r) return [`frame desconhecido: ${nome}`];
  const f = lib.get(nome);
  if (!f.abstrato && !r.verbos.length) erros.push(`${nome}: sem verbo`);
  if (!Object.keys(r.papeis).length) erros.push(`${nome}: sem papéis`);
  for (const [p, d] of Object.entries(r.papeis)) for (const t of d.tipos) if (!(t in TIPOS_DE_PAPEL)) erros.push(`${nome}: papel ${p} com tipo desconhecido ${t}`);
  if (!r.construcoes.length) erros.push(`${nome}: sem construção`);
  for (const c of new Set([...(f.construcoes || []), ...r.construcoes])) for (const tk of c.split('+').map((x) => x.trim())) if (!TOKENS_FIXOS.has(tk) && !(tk in r.papeis)) erros.push(`${nome}: construção "${c}" usa ${tk}, que não é papel`);
  for (const c of f.construcoes || []) { const t = c.split('+').map((x) => x.trim()); if (!t.includes('verbo')) erros.push(`${nome}: construção "${c}" sem verbo`); }
  for (const [p, d] of Object.entries(r.papeis)) if (d.obrigatorio && !r.construcoes.some((c) => c.split('+').map((x) => x.trim()).includes(p)) && !r.construcoes.some((c) => c.includes('pronome_indireto') && p === 'destinatario')) erros.push(`${nome}: papel obrigatório ${p} não aparece em nenhuma construção`);
  for (const e of r.efeitos) if (!(e in EFEITOS_SEMANTICOS)) erros.push(`${nome}: efeito desconhecido ${e}`);
  if (!r.categoria) erros.push(`${nome}: sem categoria`);
  return erros;
}

/** Instância: confere os papéis (obrigatórios e tipos). papeis: { papel: { tipo, nome } }. */
export function instanciar(nome, papeis, lib = LIB) {
  const r = resolverFrame(nome, lib); if (!r) return { ok: false, erros: [`frame desconhecido: ${nome}`] };
  const erros = [];
  for (const [p, d] of Object.entries(r.papeis)) { const v = papeis[p]; if (!v) { if (d.obrigatorio) erros.push(`falta ${p}`); continue; } if (!d.tipos.some((t) => tipoAceita(t, v.tipo))) erros.push(`${p}: ${v.tipo} não serve (aceita ${d.tipos.join(', ')})`); }
  for (const p of Object.keys(papeis)) if (!(p in r.papeis)) erros.push(`papel ${p} não existe em ${nome}`);
  return { ok: !erros.length, erros, frame: r, acao: EFEITOS_SEMANTICOS[r.efeitoSemantico] ?? null };
}

const IRREG = { dar: 'deu', ir: 'foi', ser: 'foi', ver: 'viu', dizer: 'disse', pôr: 'pôs', ter: 'teve', fazer: 'fez', trazer: 'trouxe', saber: 'soube', poder: 'pôde', querer: 'quis', vir: 'veio', crer: 'creu', ler: 'leu', rir: 'riu', compor: 'compôs', sair: 'saiu', cair: 'caiu' };
/** Pretérito perfeito, 3ª do singular (regulares e os irregulares comuns; o clítico do pronominal vai depois). */
export function perfeito3(inf) {
  const [v, ...resto] = inf.split(' '); const m = /^(.+?)(-se)$/.exec(v); const base = m ? m[1] : v; const cl = m ? '-se' : '';
  const f = IRREG[base] ?? (base.endsWith('ar') ? base.slice(0, -2) + 'ou' : base.endsWith('er') ? base.slice(0, -2) + 'eu' : base.endsWith('ir') ? base.slice(0, -2) + 'iu' : base);
  return [f + cl, ...resto].join(' ');
}
/** Realiza a instância numa construção (a primeira cujos papéis estão todos presentes), com o verbo na forma dada. */
export function realizar(nome, papeis, { verbo = null, lib = LIB } = {}) {
  const r = resolverFrame(nome, lib); const usaveis = r.construcoes.filter((c) => c.split('+').map((x) => x.trim()).every((t) => TOKENS_FIXOS.has(t) || papeis[t]));
  const c = usaveis.sort((a, b) => b.split('+').length - a.split('+').length)[0]; if (!c) return null;
  const v = verbo || perfeito3(r.verbos[0]);
  const txt = c.split('+').map((x) => x.trim()).map((t) => (t === 'verbo' ? v : t === 'pronome_indireto' ? 'lhe' : t === 'pronome_direto' ? 'o' : TOKENS_FIXOS.has(t) ? t : papeis[t].nome)).join(' ');
  const CONTR = { 'de o': 'do', 'de a': 'da', 'de os': 'dos', 'de as': 'das', 'em o': 'no', 'em a': 'na', 'em os': 'nos', 'em as': 'nas', 'a o': 'ao', 'a os': 'aos', 'a a': 'à', 'a as': 'às', 'por o': 'pelo', 'por a': 'pela', 'por os': 'pelos', 'por as': 'pelas' };
  const t2 = txt.replace(/\b(de|em|a|por) (o|a|os|as)\b/g, (m) => CONTR[m] || m);
  return { construcao: c, texto: t2.charAt(0).toUpperCase() + t2.slice(1) + '.' };
}

/** Expansão procedural: soma ao frame sinônimos verbais do léxico (relacoesDe), limitados. Devolve os verbos novos. */
export function expandirVerbos(nome, relacoes, { limite = 6, lib } = {}) {
  if (!lib || lib === LIB) throw new Error('expandirVerbos muda a biblioteca: passe uma cópia (novaBiblioteca())'); // sem estado mutável no módulo
  const f = lib.get(nome); if (!f || !relacoes) return [];
  const novos = []; for (const v of [...(f.verbos || [])]) { const r = relacoes(v.split(' ')[0]); for (const s of r?.S || []) { const w = String(s).toLowerCase(); if (/^[\p{L}-]+(ar|er|ir|or)$/u.test(w) && !f.verbos.includes(w) && !novos.includes(w)) novos.push(w); if (novos.length >= limite) break; } if (novos.length >= limite) break; }
  f.verbos.push(...novos); return novos;
}

/** Frame pelo verbo (o primeiro concreto que o tem). */
export const frameDoVerbo = (verbo, lib = LIB) => [...lib.values()].find((f) => !f.abstrato && (f.verbos || []).includes(verbo))?.frame ?? null;

export const BIBLIOTECA_FRAMES = LIB;
export const listarFrames = ({ concretos = true } = {}) => [...LIB.values()].filter((f) => !concretos || !f.abstrato).map((f) => f.frame);
/** Uma biblioteca nova (cópia) para estender sem mexer na compartilhada. */
export const novaBiblioteca = () => new Map([...LIB].map(([k, v]) => [k, structuredClone(v)]));
