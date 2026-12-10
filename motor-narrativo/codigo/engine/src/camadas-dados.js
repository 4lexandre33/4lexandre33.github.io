/**
 * Norma C · tabelas das 5 camadas da narrativa.
 *
 *   Camada 1 · Dinâmica      que transformação abstrata acontece (N1–N11)
 *   Camada 2 · Função        que papel dramático ela cumpre (famílias e papéis)
 *   Camada 3 · Elementos     quem ou o que participa do mundo W (O.E, O.S, O.R, O.G)
 *   Camada 4 · Situação      o que de fato existe, acontece ou é verdade em W (EST, EVE, ACA, PRO, REL)
 *   Camada 5 · Discurso      como isso chega ao leitor (D1–D8)
 *
 * Só dados: as regras que usam estas tabelas ficam em camadas.js.
 */

// ───────────────────────── Camada 1 · operações primitivas ─────────────────────────

export const PRIMITIVAS = {
  N1: { sigla: 'EST', nome: 'Estabelecimento', pergunta: 'O que passa a estar constituído e disponível para ser seguido no mundo?', forma: 'Havia / existia / vigia [x] em W.', tensao: -0.04, cor: '#868e96' },
  N2: { sigla: 'PER', nome: 'Perturbação', pergunta: 'O que mudou ou foi desestabilizado na configuração do mundo?', forma: '[x] passou do estado σ1 para o estado σ2.', tensao: 0.34, cor: '#e03131' },
  N3: { sigla: 'DIR', nome: 'Direcionamento', pergunta: 'Para onde aponta a trajetória e que estado quer alcançar ou evitar?', forma: '[e] conduziu a trajetória T na direção de [ρ].', tensao: 0.1, cor: '#1971c2' },
  N4: { sigla: 'OPO', nome: 'Oposição', pergunta: 'O que resiste, bloqueia ou torna incompatível a trajetória ativa?', forma: '[x] instituiu resistência contra a trajetória [T].', tensao: 0.28, cor: '#c2255c' },
  N5: { sigla: 'REV', nome: 'Revelação', pergunta: 'Quem passou a saber o quê, ou que erro foi corrigido em K?', forma: 'A informação [I] tornou-se conhecida para o agente em K.', tensao: 0.12, cor: '#2f9e44' },
  N6: { sigla: 'SEL', nome: 'Seleção', pergunta: 'Que alternativas existiam e qual prevaleceu?', forma: '[e] privilegiou a via [αi] e descartou [αj].', tensao: 0.08, cor: '#f08c00' },
  N7: { sigla: 'RES', nome: 'Resolução', pergunta: 'Como a questão aberta teve seu desfecho determinado?', forma: 'A questão [Q] recebeu o desfecho [D].', tensao: -0.42, cor: '#0c8599' },
  N8: { sigla: 'CON', nome: 'Consequência', pergunta: 'O que passou a decorrer do acontecimento ou desfecho anterior?', forma: 'Em decorrência de [ε], produziu-se [γ].', tensao: -0.08, cor: '#5f3dc4' },
  N9: { sigla: 'OFU', nome: 'Ofuscação', pergunta: 'Que informação válida foi obscurecida, perdida ou degradada em K?', forma: 'A informação [I] teve sua clareza degradada em K.', tensao: 0.18, cor: '#495057' },
  N10: { sigla: 'BIF', nome: 'Bifurcação', pergunta: 'Em que novos caminhos a trajetória se dividiu?', forma: 'A trajetória [T] bifurcou-se em [T1] e [T2].', tensao: 0.16, cor: '#e8590c' },
  N11: { sigla: 'DIS', nome: 'Dissolução', pergunta: 'Que força, trajetória ou vínculo perdeu intensidade até se extinguir?', forma: 'O vetor [x] dissipou-se até perder a vigência.', tensao: -0.24, cor: '#74b816' },
};
export const ORDEM_N = Object.keys(PRIMITIVAS);

// ───────────────────────── Camada 2 · famílias e papéis ─────────────────────────

export const FAMILIAS = {
  N1: { nome: 'Estabelecimento', funcao: 'Fixar estabilidade, vigência e normalidade em W.', papeis: {
    referencia: 'Estado de referência', condicao: 'Condição inicial', normalidade: 'Normalidade', identidade: 'Apresentação de identidade',
    status: 'Status', regra: 'Regra de vigência', vinculo: 'Vínculo relacional', regime: 'Contexto de regime' } },
  N2: { nome: 'Perturbação', funcao: 'Desestabilizar o estado de referência e impor a necessidade de mudança.', papeis: {
    gatilho: 'Gatilho / incidente', intrusao: 'Intrusão', ameaca: 'Ameaça / risco', perda: 'Perda / dano',
    oportunidade: 'Oportunidade / desbloqueio', ruptura: 'Ruptura relacional', crise: 'Crise / colapso', escalacao: 'Escalação' } },
  N3: { nome: 'Direcionamento', funcao: 'Orientar e manter o vetor de um agente rumo a um estado pretendido.', papeis: {
    objetivo: 'Objetivo / meta', intencao: 'Intenção', plano: 'Plano / estratégia', busca: 'Busca / investigação',
    fuga: 'Fuga / afastamento', perseguicao: 'Perseguição / aproximação', travessia: 'Travessia', correcao: 'Correção de curso' } },
  N4: { nome: 'Oposição', funcao: 'Sustentar resistência, limitação ou fricção contra a trajetória ativa.', papeis: {
    obstaculo: 'Obstáculo', bloqueio: 'Impedimento / bloqueio', barramento: 'Barramento espacial', confronto: 'Confronto / ataque',
    cerco: 'Cerco / coerção', sabotagem: 'Sabotagem', desinformacao: 'Desinformação', dilema: 'Dilema interno' } },
  N5: { nome: 'Revelação', funcao: 'Transformar o conhecimento K de um agente, preenchendo lacunas.', papeis: {
    pista: 'Pista / indício', descoberta: 'Descoberta', identificacao: 'Identificação', decifracao: 'Decifração / esclarecimento',
    confirmacao: 'Confirmação / verificação', desmistificacao: 'Desmistificação', segredo: 'Revelação de segredo' } },
  N6: { nome: 'Seleção', funcao: 'Reduzir as alternativas e determinar qual via prevalece.', papeis: {
    delimitacao: 'Delimitação de opções', poda: 'Poda / eliminação', priorizacao: 'Priorização', comparacao: 'Comparação',
    escolha: 'Eleição / escolha', decisao: 'Decisão', veto: 'Veto / descarte' } },
  N7: { nome: 'Resolução', funcao: 'Determinar o desfecho de uma tensão ou questão aberta.', papeis: {
    sucesso: 'Consecução / sucesso', fracasso: 'Derrota / fracasso', resgate: 'Resgate bem-sucedido', abandono: 'Abandono de busca',
    acordo: 'Conciliação / acordo', impasse: 'Permanência de impasse' } },
  N8: { nome: 'Consequência', funcao: 'Propagar as repercussões de um desfecho prévio.', papeis: {
    propagacao: 'Propagação de efeito', alteracao: 'Alteração decorrente', custo: 'Custo / perda derivada', recompensa: 'Recompensa',
    punicao: 'Punição', pendencia: 'Novo conflito / pendência' } },
  // As três famílias abaixo não estavam na Norma C: completam as primitivas expandidas N9–N11.
  N9: { nome: 'Ofuscação', funcao: 'Degradar ou obscurecer o conhecimento K, aumentando a incerteza.', papeis: {
    encobrimento: 'Encobrimento', disfarce: 'Disfarce', esquecimento: 'Esquecimento', mentira: 'Mentira / desinformação deliberada',
    ruido: 'Ruído / confusão', apagamento: 'Apagamento de registro' } },
  N10: { nome: 'Bifurcação', funcao: 'Abrir dois ou mais caminhos novos a partir de uma trajetória.', papeis: {
    encruzilhada: 'Encruzilhada', divisao: 'Divisão do grupo', nova_rota: 'Nova rota', dilema_aberto: 'Dilema aberto', multiplas: 'Oportunidades múltiplas' } },
  N11: { nome: 'Dissolução', funcao: 'Esvaziar ou dissipar uma força, vínculo ou trajetória sem confronto.', papeis: {
    dissipacao: 'Dissipação gradual', esvaziamento: 'Esvaziamento', esquecimento_afetivo: 'Esquecimento afetivo',
    extincao: 'Extinção de vínculo', tregua: 'Trégua tácita', desistencia: 'Desistência gradual' } },
};

export function nomePapel(n, papel) {
  return FAMILIAS[n]?.papeis[papel] || papel;
}
export const TOTAL_PAPEIS = Object.values(FAMILIAS).reduce((s, f) => s + Object.keys(f.papeis).length, 0);

/**
 * Léxico de operações: "N.papel peso: verbos". O mesmo verbo pode estar em mais de uma
 * operação; o contexto (conectores, aspecto, negação, sequência) decide.
 * Verbos com "-se" valem também sem o pronome.
 */
export const VERBOS_OPERACAO = `
N1.referencia 0.55: existir haver viver morar habitar residir permanecer jazer repousar situar-se localizar-se estender-se manter-se habitar
N1.status 0.5: governar reinar comandar liderar chefiar presidir administrar dirigir
N1.regra 0.55: vigorar valer reger vigir
N1.normalidade 0.45: costumar acostumar-se trabalhar estudar frequentar cultivar
N1.vinculo 0.45: pertencer servir
N2.gatilho 0.6: acontecer ocorrer suceder começar irromper estourar soar disparar eclodir deflagrar
N2.intrusao 0.6: invadir irromper adentrar infiltrar-se surgir aparecer emergir despontar materializar-se assomar
N2.ameaca 0.65: ameaçar intimidar desafiar avisar alertar rondar espreitar ameaçar-se
N2.perda 0.65: rebentar aniquilar dizimar devastar arrasar massacrar exterminar despedaçar estilhaçar esmagar demolir pulverizar trucidar chacinar perder ferir machucar morrer matar assassinar destruir roubar furtar sequestrar raptar arrancar quebrar rachar queimar incendiar envenenar sangrar desmaiar adoecer afogar arruinar danificar estragar despedaçar partir-se ceder romper-se rasgar desabar mutilar decepar
N2.oportunidade 0.5: libertar soltar oferecer destravar desbloquear liberar destrancar
N2.ruptura 0.65: trair abandonar romper separar-se brigar discutir expulsar rejeitar humilhar ofender desprezar renegar desonrar
N2.crise 0.7: desabar ruir desmoronar colapsar explodir inundar afundar implodir tremer naufragar alagar transbordar
N2.escalacao 0.55: piorar agravar intensificar aumentar redobrar alastrar-se espalhar-se multiplicar-se recrudescer
N3.objetivo 0.5: querer precisar desejar almejar visar ansiar cobiçar
N3.intencao 0.55: pretender tencionar intentar propor-se
N3.plano 0.6: planejar tramar arquitetar conspirar preparar organizar calcular traçar armar maquinar
N3.busca 0.6: procurar buscar investigar vasculhar rastrear examinar interrogar inspecionar explorar pesquisar sondar averiguar esquadrinhar
N3.fuga 0.62: escapulir debandar fugir escapar evadir-se esconder-se afastar-se recuar retirar-se esquivar-se evitar safar-se
N3.perseguicao 0.6: perseguir seguir caçar aproximar-se acompanhar acossar
N3.travessia 0.45: atravessar cruzar viajar percorrer navegar cavalgar marchar avançar dirigir-se rumar partir caminhar correr subir descer escalar voar nadar
N3.correcao 0.5: desviar retornar voltar reconsiderar reajustar corrigir regressar
N4.obstaculo 0.62: opor-se impedir dificultar atrapalhar emperrar travar atrasar estorvar
N4.bloqueio 0.62: bloquear barrar deter conter vedar interditar proibir negar recusar segurar
N4.barramento 0.6: trancar fechar murar obstruir entupir cercar-se
N4.confronto 0.62: emboscar assaltar acometer arremeter atacar golpear lutar enfrentar confrontar combater duelar investir socar chutar esfaquear apunhalar atirar agredir esmurrar
N4.cerco 0.62: cercar encurralar sitiar coagir forçar obrigar chantagear pressionar prender capturar aprisionar acuar
N4.sabotagem 0.65: sabotar adulterar minar
N4.desinformacao 0.5: despistar iludir ludibriar
N4.dilema 0.55: hesitar vacilar relutar titubear
N5.descoberta 0.65: descobrir encontrar achar flagrar deparar-se
N5.pista 0.5: notar reparar observar farejar mostrar
N5.identificacao 0.62: reconhecer identificar
N5.decifracao 0.6: decifrar desvendar entender compreender traduzir esclarecer solucionar deduzir concluir perceber
N5.confirmacao 0.6: confirmar verificar comprovar constatar atestar
N5.desmistificacao 0.7: desmascarar desmentir
N5.segredo 0.65: revelar confessar admitir denunciar delatar contar
N6.escolha 0.7: escolher optar eleger selecionar preferir
N6.decisao 0.65: decidir deliberar determinar
N6.veto 0.6: vetar rejeitar descartar
N6.poda 0.6: eliminar excluir riscar
N6.priorizacao 0.6: priorizar
N6.comparacao 0.55: comparar pesar ponderar
N7.sucesso 0.62: encerrar conseguir vencer conquistar triunfar derrotar realizar cumprir completar superar estancar alcançar dominar subjugar
N7.fracasso 0.65: fracassar falhar sucumbir render-se
N7.resgate 0.65: salvar resgatar socorrer
N7.abandono 0.6: desistir
N7.acordo 0.6: pacificar reconciliar-se perdoar pactuar concordar negociar aceitar
N7.impasse 0.6: empatar estagnar
N8.recompensa 0.65: premiar-se gratificar conceder recompensar premiar condecorar agraciar
N8.punicao 0.65: punir castigar condenar banir exilar multar sentenciar degredar
N8.custo 0.55: custar sacrificar
N8.alteracao 0.4: tornar-se transformar-se resultar decorrer
N8.propagacao 0.5: repercutir propagar-se
N9.encobrimento 0.6: ocultar esconder encobrir camuflar acobertar abafar
N9.disfarce 0.62: disfarçar fingir mascarar
N9.esquecimento 0.62: esquecer
N9.mentira 0.62: mentir enganar falsificar forjar
N9.ruido 0.55: confundir embaralhar turvar obscurecer embaçar nublar
N9.apagamento 0.55: apagar borrar
N10.encruzilhada 0.7: bifurcar-se ramificar-se dividir-se
N10.divisao 0.6: dispersar-se
N11.dissipacao 0.65: dissipar-se dissolver-se esvanecer desvanecer evaporar extinguir-se minguar esfriar enfraquecer arrefecer esmorecer amainar definhar desbotar
N11.extincao 0.5: sumir desaparecer
`;

/** Verbos que, sem complemento de lugar ou meta, são só movimento (travessia fraca). */
export const MOVIMENTO_FRACO = new Set('caminhar correr subir descer andar voar nadar partir'.split(' '));

// ───────────────────────── Camada 3 · ontologia ─────────────────────────

export const ONTOLOGIA = {
  'O.E1': { grupo: 'Entidade', nome: 'Personagem / ser', def: 'Agente consciente individual, humano ou não-humano.' },
  'O.E2': { grupo: 'Entidade', nome: 'Objeto', def: 'Artefato inanimado manipulável.' },
  'O.E3': { grupo: 'Entidade', nome: 'Substância', def: 'Meio material, fluido, elemento ou matéria-prima.' },
  'O.E4': { grupo: 'Entidade', nome: 'Lugar', def: 'Sítio, recipiente espacial ou geografia delimitada.' },
  'O.E5': { grupo: 'Entidade', nome: 'Coletivo', def: 'Conjunto de agentes atuando como unidade temporária.' },
  'O.E6': { grupo: 'Entidade', nome: 'Instituição', def: 'Organização persistente com papéis formais.' },
  'O.E7': { grupo: 'Entidade', nome: 'Documento / signo', def: 'Suporte que porta ou inscreve informação.' },
  'O.S1': { grupo: 'Estado', nome: 'Físico', def: 'Integridade, condição corporal, material ou existencial.' },
  'O.S2': { grupo: 'Estado', nome: 'Epistêmico', def: 'Conhecimento, crença, ignorância, dúvida ou suspeita.' },
  'O.S3': { grupo: 'Estado', nome: 'Deôntico', def: 'Obrigação, proibição, autorização ou direito.' },
  'O.S4': { grupo: 'Estado', nome: 'Afetivo', def: 'Disposição emocional de um agente ou grupo.' },
  'O.R1': { grupo: 'Relação', nome: 'Identidade', def: 'x = y.' },
  'O.R2': { grupo: 'Relação', nome: 'Composição', def: 'Parte e todo.' },
  'O.R3': { grupo: 'Relação', nome: 'Parentesco', def: 'Vínculo genealógico ou familiar.' },
  'O.R4': { grupo: 'Relação', nome: 'Posse / pertencimento', def: 'Propriedade ou pertença a grupo.' },
  'O.R5': { grupo: 'Relação', nome: 'Hierarquia / autoridade', def: 'Comando, tutela ou subordinação.' },
  'O.R6': { grupo: 'Relação', nome: 'Aliança / hostilidade', def: 'Cooperação ou antagonismo vigente.' },
  'O.R7': { grupo: 'Relação', nome: 'Social', def: 'Amizade, coleguismo, convivência.' },
  'O.R8': { grupo: 'Relação', nome: 'Espacial', def: 'Posição relativa: dentro, sobre, junto.' },
  'O.R9': { grupo: 'Relação', nome: 'Comunicativa', def: 'Canal ativo de comunicação.' },
  'O.R10': { grupo: 'Relação', nome: 'Representação', def: 'Um signo representa outra entidade.' },
  'O.G1': { grupo: 'Regra', nome: 'Física local', def: 'Regularidades materiais, biológicas e espaciais de W.' },
  'O.G2': { grupo: 'Regra', nome: 'Lógica', def: 'Invariantes de possibilidade e impossibilidade.' },
  'O.G3': { grupo: 'Regra', nome: 'Normativa', def: 'Leis, normas morais ou sociais, tabus.' },
  'O.G4': { grupo: 'Regra', nome: 'Mágica / sobrenatural', def: 'Leis do sistema de poder da obra.' },
  'O.G5': { grupo: 'Regra', nome: 'Ritual / procedimento', def: 'Sequência de atos que ativa um efeito.' },
  'O.G6': { grupo: 'Regra', nome: 'Promessa vinculante', def: 'Compromisso que institui dever.' },
  'O.G7': { grupo: 'Regra', nome: 'Capacitiva de classe', def: 'Poderes ou limites de uma espécie ou grupo.' },
};

/** Categoria.subtipo do catálogo do motor → código ontológico e família de cobertura. */
export const CATEGORIA_PARA_O = {
  'personagem.coletivo': ['O.E5', 'Coletivos'], personagem: ['O.E1', 'Agentes'], criatura: ['O.E1', 'Agentes'],
  lugar: ['O.E4', 'Espaços'], 'objeto.escrita': ['O.E7', 'Informação e conteúdo'], 'objeto.comida': ['O.E3', 'Recursos'],
  'objeto.valor': ['O.E2', 'Recursos'], 'objeto.tecnologia': ['O.E2', 'Objetos e tecnologia'], objeto: ['O.E2', 'Objetos e tecnologia'],
  'natureza.materia': ['O.E3', 'Recursos'], 'natureza.fenomeno': ['O.E3', 'Ambiente'], 'natureza.planta': ['O.E2', 'Ambiente'],
  'corpo.parte': ['O.E2', 'Agentes'], 'corpo.marca': ['O.E7', 'Informação e conteúdo'],
  'grupo.familia': ['O.E5', 'Coletivos'], 'grupo.equipe': ['O.E5', 'Coletivos'], 'grupo.instituicao': ['O.E6', 'Organizações'],
  'grupo.militar': ['O.E6', 'Organizações'], 'grupo.faccao': ['O.E6', 'Organizações'],
  'poder.energia': ['O.E3', 'Recursos'], 'poder.ritual': ['O.G5', 'Estruturas normativas'], poder: ['O.G4', 'Estruturas normativas'],
  'abstrato.segredo': ['O.E7', 'Informação e conteúdo'], 'abstrato.relacao': ['O.R7', 'Relações e estruturas abstratas'],
  'abstrato.valor': ['O.S3', 'Relações e estruturas abstratas'],
};

/** Palavras que dizem o tipo de um estado (O.S), por radical. */
export const ESTADOS_TIPO = {
  'O.S1': 'ferid machucad quebrad partid rachad abert fechad selad trancad lacrad vazi chei mort viv intact destruíd destroçad emperrad molhad encharcad sujo suj limp cansad exaust doent sangr acord adormecid inconscient desmaiad queimad congelad derretid inundad aceso acesa apagad escur ilumin cego cega surd frágil fortificad armad desarmad nu nua ves cobert sozinh',
  'O.S2': 'sabia sabiam ignorava ignoravam desconhecia desconheciam acreditava acreditavam suspeitava suspeitavam duvidava duvidavam imaginava supunha supunham julgava pensava achava convenc cert incert ignorant cient alheio alheia enganad iludid',
  'O.S3': 'proibid obrigad pres devia deviam condenad autorizad permitid livre suspens banid exilad jurad comprometid encarregad responsável respons proscrit foragid procurad',
  'O.S4': 'triste feliz alegre eufóric medo apavorad assustad furios irritad ansios calm nervos aflit pavor raiva angústi angusti saudos envergonhad orgulhos desesperad aliviad emocionad comovid apaixonad enciumad entediad confiante tens temeros radiante melancólic magoad ressentid',
};

/** Padrões de relação (O.R) em português. Cada um: [código, regex]. */
export const PADROES_RELACAO = [
  ['O.R1', /\b(era|eram|é|são) (o mesmo|a mesma|na verdade|ninguém menos que|o próprio|a própria)\b/i],
  ['O.R2', /\b(parte (integrante )?d[eoa]s?|faz(ia)? parte|compunha|compõe|pedaço d[eoa])\b/i],
  ['O.R3', /\b(irmã|irmão|irmãos|irmãs|pai|pais|mãe|mães|filh[oa]s?|ti[oa]s?|avô|avó|avós|net[oa]s?|prim[oa]s?|esposa|marido|sobrinh[oa]s?|cunhad[oa]s?|genro|nora|sogr[oa]s?|gêmeos?|gêmeas?|herdeir[oa]s?|linhagem|parentes?)\b/i],
  ['O.R4', /\b(pertencia|pertenciam|pertence|pertencem|era d[eoa]|possuía|possuíam|dono|dona|proprietári[oa]|membro d[eoa])\b/i],
  ['O.R5', /\b(comandava|comandavam|mestre d[eoa]|senhor d[eoa]|senhora d[eoa]|rei d[eoa]|rainha d[eoa]|servo|serva|subordinad[oa]|líder d[eoa]|lideravam?|obedecia|obedeciam|jurisdição|autoridade sobre|discípul[oa]|aprendiz|vassal[oa]|súdit[oa]|capitão|general)\b/i],
  ['O.R6', /\b(aliad[oa]s?|aliança|inimig[oa]s?|rival|rivais|inimizade|em guerra|adversári[oa]s?|nêmesis|odiavam-se|consórcio)\b/i],
  ['O.R7', /\b(amig[oa]s?|amizade|colega|colegas|vizinh[oa]s?|companheir[oa]s?|namorad[oa]|parceir[oa]s?|confidente)\b/i],
  ['O.R8', /\b(sobre|sob|dentro d[eoa]|em cima d[eoa]|embaixo d[eoa]|ao lado d[eoa]|atrás d[eoa]|diante d[eoa]|junto a|junto d[eoa]|separad[oa]s? (por|de|pel[oa]s?)|entre)\b/i],
  ['O.R9', /\b(rádio|telepatia|telepático|mantinha contato|mantinham contato|canal|comunicador|linha direta|correspondiam-se|mensageiro)\b/i],
  ['O.R10', /\b(representava|representa|simbolizava|simboliza|significava|significa|brasão|emblema|símbolo d[eoa]|insígnia)\b/i],
];
/** Estes padrões só valem como relação se houver um verbo de ligação ou estado na frase. */
export const LIGACAO = /\b(encontra-se|encontram-se|acha-se|acham-se|era|eram|é|são|estava|estavam|está|estão|ficava|ficavam|permanecia|permaneciam|tornou-se|tornaram-se|havia|jazia|repousava|mantinha|mantinham)\b/i;

/** Regras do mundo (O.G). */
export const PADROES_REGRA = [
  ['O.G6', /\b(jurou|juraram|juramento|prometeu|prometeram|promessa|voto (solene|de)|pacto|contrato|compromisso|palavra de honra)\b/i],
  ['O.G5', /\b(ritual|rito|protocolo|cerimonial|só (abre|funciona|ativa|desperta) (se|quando)|em uníssono|na ordem certa|sequência exata|três vezes)\b/i],
  ['O.G4', /\b(feitiço|magia|maldição|encantamento|runa|runas|energia amaldiçoada|chakra|mana|técnica (amaldiçoada|inata)|selo mágico|sangue (real|da linhagem)|poder (ancestral|sagrado))\b/i],
  ['O.G3', /\b(é proibido|era proibido|proibid[oa] (de|a)|ninguém (pode|podia|deve|devia|ousa|ousava)|lei|leis|decreto|tabu|não é permitido|não era permitido|é obrigatório|era obrigatório|regra|regras|código de honra)\b/i],
  ['O.G7', /\b(por natureza|imunes?|imunidade|apenas (os|as) \S+ (podem|conseguem|enxergam|sabem)|todo (vampiro|dragão|elfo|demônio|feiticeiro)|toda (bruxa|fada|criatura))\b/i],
  ['O.G2', /\b(impossível|não pode(m)? estar (simultaneamente |ao mesmo tempo )?em du[ao]s|jamais poderia existir)/i],
  ['O.G1', /\b(sempre que|toda vez que|ao (sol|anoitecer|amanhecer)|a gravidade|derrete|congela|evapora) /i],
];
/** Marca genérica de regra (precisa de presente/imperfeito habitual). */
export const MARCA_REGRA = /\b(sempre|nunca|jamais|apenas|somente|só|todo|toda|todos|todas|ninguém|qualquer)\b/i;

// ───────────────────────── Camada 4 · situação ─────────────────────────

export const TIPOS_SITUACAO = {
  EST: { nome: 'Estado', def: 'Condição estável num intervalo [t1, t2].' },
  EVE: { nome: 'Evento', def: 'Ocorrência pontual, sem agência deliberada.' },
  ACA: { nome: 'Ação', def: 'Ato voluntário de um agente consciente.' },
  PRO: { nome: 'Processo', def: 'Acontecimento contínuo, que consome duração.' },
  REL: { nome: 'Relação concreta', def: 'Vínculo fático, espacial ou deôntico ativo.' },
};
/** Verbos sem agência deliberada mesmo com sujeito humano. */
export const INVOLUNTARIO = new Set('cair tropeçar escorregar morrer falecer desmaiar sangrar adoecer nascer sonhar dormir tremer suar chorar corar engasgar tossir espirrar bocejar envelhecer crescer sofrer afogar-se perder esquecer'.split(' '));
export const DURATIVO = /\b(aos poucos|pouco a pouco|gradualmente|lentamente|devagar|continuava|continuavam|seguia|seguiam|começou a|começaram a|começava a|passou a|ia se|iam se|foi se|foram se|enquanto|por horas|durante (horas|dias|meses|anos|a noite)|sem parar|cada vez mais)\b/i;

// ───────────────────────── Camada 5 · discurso ─────────────────────────

export const DISCURSO = {
  D1: { nome: 'Representar', tipo: 'conteúdo', pergunta: 'O que está acontecendo no mundo ficcional, como ocorrência cênica?', subs: {
    'D1.1': 'Acontecimento', 'D1.2': 'Ação', 'D1.3': 'Estado em cena', 'D1.4': 'Mudança em cena', 'D1.5': 'Processo' } },
  D2: { nome: 'Descrever', tipo: 'conteúdo', pergunta: 'Como é ou como se apresenta determinado elemento?', subs: {
    'D2.1': 'Entidade / corpo', 'D2.2': 'Espaço', 'D2.3': 'Objeto', 'D2.4': 'Gesto / porte', 'D2.5': 'Atmosfera' } },
  D3: { nome: 'Expor', tipo: 'conteúdo', pergunta: 'O que é preciso saber para interpretar a situação?', subs: {
    'D3.1': 'Contextualizar', 'D3.2': 'Anteceder', 'D3.3': 'Conceituar', 'D3.4a': 'Explicar (causal)', 'D3.4b': 'Explicar (procedural)',
    'D3.4c': 'Explicar (condicional)', 'D3.4d': 'Explicar (final)', 'D3.5': 'Especificar', 'D3.6': 'Relacionar' } },
  D4: { nome: 'Interiorizar', tipo: 'conteúdo', pergunta: 'O que se passa no interior da experiência da personagem?', subs: {
    'D4.1': 'Percepção', 'D4.2': 'Cognição', 'D4.3': 'Crença / dúvida', 'D4.4': 'Memória', 'D4.5': 'Imaginação', 'D4.6': 'Emoção',
    'D4.7': 'Desejo', 'D4.8': 'Intenção', 'D4.9': 'Decisão interna', 'D4.10': 'Planejamento' } },
  D5: { nome: 'Enunciar', tipo: 'conteúdo', pergunta: 'Que ato comunicativo está sendo vocalizado?', subs: {
    'D5.1': 'Assertivo', 'D5.2': 'Interrogativo', 'D5.3': 'Diretivo', 'D5.4': 'Comissivo', 'D5.5': 'Expressivo', 'D5.6': 'Declarativo', 'D5.7': 'Fático' } },
  D6: { nome: 'Avaliar', tipo: 'conteúdo', pergunta: 'Que valor, julgamento ou leitura é projetado sobre o fato?', subs: {
    'D6.1': 'Juízo ético / prático', 'D6.2': 'Juízo epistêmico', 'D6.3': 'Interpretar', 'D6.4': 'Ironia / contraste', 'D6.5': 'Comentar', 'D6.6': 'Refletir' } },
  D7: { nome: 'Focalizar', tipo: 'controle', pergunta: 'A partir de qual consciência ou limite de visão a cena é filtrada?', subs: {
    'D7.1': 'Grau (zero, externa, interna)', 'D7.2': 'Estabilidade (fixa, variável, múltipla)', 'D7.3': 'Alcance de K (quem sabe o quê)' } },
  D8: { nome: 'Estruturar', tipo: 'controle', pergunta: 'Em que ordem, ritmo e arquitetura a informação chega?', subs: {
    'D8.1': 'Temporal', 'D8.2': 'Informacional', 'D8.3': 'Discursiva', 'D8.4': 'Distância' } },
};

/** Função do motor → código D. Enunciar do motor (voz do narrador) vira D6.5 na Norma C. */
export const FUNCAO_PARA_D = { representar: 'D1', descrever: 'D2', expor: 'D3', interiorizar: 'D4', enunciar: 'D6', avaliar: 'D6', focalizar: 'D7', estruturar: 'D8' };

/** funcao.subtipo[.subsubtipo] do motor → subtipo D. */
export const SUBTIPO_PARA_D = {
  'representar.gesto': 'D2.4', 'representar.sumario': 'D1.1', 'representar.habito': 'D1.3', 'representar.movimento': 'D1.2', 'representar.acao': 'D1.2',
  'descrever.topografia': 'D2.2', 'descrever.prosopografia': 'D2.1', 'descrever.etopeia': 'D2.1', 'descrever.cronografia': 'D2.5', 'descrever.objeto': 'D2.3',
  'descrever.sensorial': 'D2.5', 'descrever.atmosfera': 'D2.5', 'descrever.dinamica': 'D2.4',
  'expor.antecedente': 'D3.2', 'expor.regra_mundo': 'D3.3', 'expor.causa': 'D3.4a', 'expor.apresentacao': 'D3.5', 'expor.relacao': 'D3.6', 'expor.rumor': 'D3.1',
  'interiorizar.pensamento': 'D4.2', 'interiorizar.pensamento.crenca': 'D4.3', 'interiorizar.memoria': 'D4.4', 'interiorizar.emocao': 'D4.6', 'interiorizar.corpo': 'D4.1',
  'interiorizar.desejo': 'D4.7', 'interiorizar.desejo.intencao': 'D4.8', 'interiorizar.decisao': 'D4.9', 'interiorizar.duvida': 'D4.3', 'interiorizar.imaginacao': 'D4.5',
  'interiorizar.intuicao': 'D4.3',
  'enunciar.intrusao': 'D6.5', 'enunciar.apelo_leitor': 'D6.5', 'enunciar.metanarrativa': 'D6.5', 'enunciar.testemunho': 'D6.5', 'enunciar.incerteza': 'D6.2', 'enunciar.agora_narrador': 'D6.5',
  'avaliar.juizo': 'D6.1', 'avaliar.modalizacao': 'D6.2', 'avaliar.ironia': 'D6.4', 'avaliar.gnomico': 'D6.6', 'avaliar.intensificacao': 'D6.3', 'avaliar.comparacao': 'D6.3', 'avaliar.moral': 'D6.1',
  'focalizar.percepcao': 'D7.1', 'focalizar.cabecalho': 'D7.2', 'focalizar.aparencia': 'D7.1', 'focalizar.limite': 'D7.3', 'focalizar.explicito': 'D7.1',
  'estruturar.quebra': 'D8.3', 'estruturar.titulo': 'D8.3', 'estruturar.elipse': 'D8.1', 'estruturar.transicao_espaco': 'D8.3', 'estruturar.analepse': 'D8.1',
  'estruturar.prolepse': 'D8.1', 'estruturar.paralela': 'D8.3', 'estruturar.gancho': 'D8.2', 'estruturar.orientacao': 'D8.1', 'estruturar.moldura': 'D8.3', 'estruturar.repeticao': 'D8.3',
};

/** Atos de fala (D5), testados nesta ordem. */
export const ATOS_DE_FALA = [
  ['D5.6', /\b(eu (os|vos|te|o|a) declaro|declaro (aberta|encerrada|guerra)|está(s)? (demitid|pres[oa]|expuls|banid|perdoad)|sentencio|batizo|nomeio|condeno|abençoo|amaldiçoo|em nome d[eoa])/i],
  ['D5.4', /\b(prometo|juro|vou |irei |hei de|farei|eu mesmo vou|pode deixar|conte comigo|não vou deixar|vou te|vou lhe|garanto)/i],
  ['D5.3', /^(?:\s*)(?:por favor|fiquem|venham|corram|fujam|saiam|parem|esperem|voltem|sigam|olhem|calem|vá|venha|pare|corra|fuja|saia|entre|fique|cale|espere|escute|ouça|olhe|me (dê|diga|ajude|solte)|não (faça|vá|toque|olhe|se mexa)|faça|traga|leve|abra|feche|mate|ataque|largue|solte|segure|vamos)\b|\b(você (deve|precisa|tem que)|eu ordeno|ordeno|exijo|quero que)\b/i],
  ['D5.7', /^(?:\s*)(alô|oi|olá|ei|psiu|hm+|hum+|ahn?|ué|bom dia|boa (tarde|noite)|tchau|adeus|até (logo|mais)|tudo bem|está me ouvindo|entendeu|certo)\b[\s,!?.…]*$/i],
  ['D5.5', /\b(obrigad[oa]|desculp|perdão|sinto muito|parabéns|que bom|que pena|graças a deus|maldito|maldita|droga|merda|porra|ai|ah|oh|uau|caramba|nossa|meu deus|que (lindo|horror|alívio|bom|triste))\b|!$/i],
];

// ───────────────────────── Manipular · frases-modelo por papel ─────────────────────────

/**
 * Frases-modelo para inserir um papel. {A} agente, {B} outro, {L} lugar, {O} objeto.
 * São pontos de partida para o escritor reescrever, não frases prontas.
 */
export const MODELOS_PAPEL = {
  'N1.referencia': ['{L} permanecia em silêncio, como em todas as noites.', 'Havia em {L} {O} que ninguém ousava tocar.'],
  'N1.condicao': ['Naquele tempo, {A} ainda não sabia o que o esperava.'],
  'N1.normalidade': ['Todas as manhãs, {A} repetia o mesmo caminho até {L}.'],
  'N1.identidade': ['{A} era conhecido em {L} por nunca recuar.'],
  'N1.status': ['{A} era o líder de {L} desde a última guerra.'],
  'N1.regra': ['Ninguém podia entrar em {L} sem permissão.'],
  'N1.regime': ['Sob o domínio do conselho, {L} vivia em silêncio.'],
  'N1.vinculo': ['{A} e {B} estavam ligados por uma promessa antiga.'],
  'N2.gatilho': ['Foi então que {O} desapareceu de {L}.', 'De repente, um estrondo sacudiu {L}.'],
  'N2.intrusao': ['Um estranho entrou em {L} sem bater.'],
  'N2.ameaca': ['— Se você der mais um passo, não sai daqui vivo — ameaçou {B}.'],
  'N2.perda': ['{O} se partiu nas mãos de {A}.'],
  'N2.oportunidade': ['A porta de {L} ficou destrancada, pela primeira vez em anos.'],
  'N2.ruptura': ['{B} virou as costas para {A} e não olhou para trás.'],
  'N2.crise': ['O teto de {L} desabou de uma só vez.'],
  'N2.escalacao': ['E, como se não bastasse, a situação piorou.'],
  'N3.objetivo': ['{A} precisava recuperar {O} antes do amanhecer.'],
  'N3.intencao': ['{A} pretendia ir até {L} naquela mesma noite.'],
  'N3.plano': ['{A} traçou um plano: primeiro {L}, depois {O}.'],
  'N3.busca': ['{A} vasculhou {L} em busca de {O}.'],
  'N3.fuga': ['{A} fugiu de {L} sem olhar para trás.'],
  'N3.perseguicao': ['{A} seguiu {B} pelas ruas escuras.'],
  'N3.travessia': ['{A} atravessou {L} em direção ao norte.'],
  'N3.correcao': ['No meio do caminho, {A} mudou de rumo.'],
  'N4.obstaculo': ['Mas {O} estava emperrado e não cedia.', 'Algo impediu {A} de seguir adiante.'],
  'N4.bloqueio': ['Os guardas barraram a passagem de {A}.'],
  'N4.barramento': ['A porta de {L} estava trancada por dentro.'],
  'N4.confronto': ['{B} atacou {A} antes que ele pudesse reagir.'],
  'N4.cerco': ['Cercaram {A} por todos os lados.'],
  'N4.sabotagem': ['Alguém tinha sabotado {O} durante a noite.'],
  'N4.desinformacao': ['{B} despistou {A} com uma pista falsa.'],
  'N4.dilema': ['{A} hesitou: ir em frente era trair {B}.'],
  'N5.pista': ['{A} notou uma marca estranha em {O}.'],
  'N5.descoberta': ['{A} descobriu que {O} nunca estivera em {L}.'],
  'N5.identificacao': ['{A} reconheceu {B} pelo tom da voz.'],
  'N5.decifracao': ['{A} finalmente entendeu o que a inscrição dizia.'],
  'N5.confirmacao': ['{A} confirmou o que temia.'],
  'N5.desmistificacao': ['Na verdade, {B} não passava de um impostor.'],
  'N5.segredo': ['— Fui eu quem escondeu {O} — confessou {B}.'],
  'N6.delimitacao': ['Restavam apenas dois caminhos.'],
  'N6.poda': ['{A} descartou a ideia de voltar.'],
  'N6.priorizacao': ['Antes de tudo, {A} precisava salvar {B}.'],
  'N6.comparacao': ['{A} pesou as duas opções em silêncio.'],
  'N6.escolha': ['{A} escolheu {O}, deixando o resto para trás.'],
  'N6.decisao': ['{A} decidiu ficar.'],
  'N6.veto': ['{A} recusou a proposta de {B}.'],
  'N7.sucesso': ['Por fim, {A} conseguiu recuperar {O}.'],
  'N7.fracasso': ['{A} tentou, mas falhou.'],
  'N7.resgate': ['{A} salvou {B} no último instante.'],
  'N7.abandono': ['{A} desistiu de procurar.'],
  'N7.acordo': ['{A} e {B} selaram a paz com um aperto de mão.'],
  'N7.impasse': ['Nenhum dos dois cedeu, e a questão ficou em aberto.'],
  'N8.propagacao': ['A notícia se espalhou por toda {L}.'],
  'N8.alteracao': ['Desde então, {L} nunca mais foi a mesma.'],
  'N8.custo': ['A vitória custou a {A} {O}.'],
  'N8.recompensa': ['Em troca, {A} recebeu {O}.'],
  'N8.punicao': ['Por isso, {A} foi banido de {L}.'],
  'N8.pendencia': ['Mas agora havia um novo problema.'],
  'N9.encobrimento': ['{B} escondeu {O} antes que alguém visse.'],
  'N9.disfarce': ['{B} fingiu não conhecer {A}.'],
  'N9.esquecimento': ['{A} já não se lembrava do caminho até {L}.'],
  'N9.mentira': ['— Nunca vi {O} — mentiu {B}.'],
  'N9.ruido': ['A fumaça apagou as marcas que levavam a {L}.'],
  'N9.apagamento': ['Alguém arrancou as páginas do registro.'],
  'N10.encruzilhada': ['O túnel se dividia em dois caminhos.'],
  'N10.divisao': ['O grupo se separou: uns foram para {L}, outros ficaram.'],
  'N10.nova_rota': ['A explosão abriu uma segunda saída.'],
  'N10.dilema_aberto': ['{A} podia salvar {B} ou {O}, mas não os dois.'],
  'N10.multiplas': ['De repente, havia três caminhos possíveis.'],
  'N11.dissipacao': ['Com o passar dos anos, o rancor se dissolveu.'],
  'N11.esvaziamento': ['Aos poucos, a guerra perdeu o sentido.'],
  'N11.esquecimento_afetivo': ['{A} já não sentia raiva de {B}.'],
  'N11.extincao': ['A amizade entre {A} e {B} foi se apagando.'],
  'N11.tregua': ['Sem que ninguém dissesse nada, pararam de lutar.'],
  'N11.desistencia': ['Pouco a pouco, {A} deixou de procurar.'],
};

// ───────────────────────── v1.1 · nomes de ação, particípios, antônimos, cenário ─────────────────────────

/** Substantivos que nomeiam uma operação ("a fuga de Kenji", "a traição"). */
export const NOMES_OPERACAO = {
  fuga: ['N3', 'fuga'], escapada: ['N3', 'fuga'], fugida: ['N3', 'fuga'], busca: ['N3', 'busca'], procura: ['N3', 'busca'], investigação: ['N3', 'busca'],
  perseguição: ['N3', 'perseguicao'], caçada: ['N3', 'perseguicao'], plano: ['N3', 'plano'], viagem: ['N3', 'travessia'], jornada: ['N3', 'travessia'], missão: ['N3', 'objetivo'],
  traição: ['N2', 'ruptura'], separação: ['N2', 'ruptura'], rompimento: ['N2', 'ruptura'], briga: ['N2', 'ruptura'], invasão: ['N2', 'intrusao'], chegada: ['N2', 'intrusao'],
  morte: ['N2', 'perda'], assassinato: ['N2', 'perda'], destruição: ['N2', 'perda'], roubo: ['N2', 'perda'], sequestro: ['N2', 'perda'], ferimento: ['N2', 'perda'],
  explosão: ['N2', 'crise'], incêndio: ['N2', 'crise'], desabamento: ['N2', 'crise'], inundação: ['N2', 'crise'], terremoto: ['N2', 'crise'], colapso: ['N2', 'crise'], queda: ['N2', 'crise'],
  ameaça: ['N2', 'ameaca'], ataque: ['N4', 'confronto'], emboscada: ['N4', 'confronto'], batalha: ['N4', 'confronto'], luta: ['N4', 'confronto'], guerra: ['N4', 'confronto'],
  cerco: ['N4', 'cerco'], armadilha: ['N4', 'obstaculo'], bloqueio: ['N4', 'bloqueio'], sabotagem: ['N4', 'sabotagem'],
  descoberta: ['N5', 'descoberta'], revelação: ['N5', 'segredo'], confissão: ['N5', 'segredo'], pista: ['N5', 'pista'],
  decisão: ['N6', 'decisao'], escolha: ['N6', 'escolha'], recusa: ['N6', 'veto'],
  vitória: ['N7', 'sucesso'], conquista: ['N7', 'sucesso'], triunfo: ['N7', 'sucesso'], derrota: ['N7', 'fracasso'], fracasso: ['N7', 'fracasso'], resgate: ['N7', 'resgate'],
  salvamento: ['N7', 'resgate'], acordo: ['N7', 'acordo'], tratado: ['N7', 'acordo'], paz: ['N7', 'acordo'], trégua: ['N11', 'tregua'], empate: ['N7', 'impasse'], impasse: ['N7', 'impasse'],
  punição: ['N8', 'punicao'], castigo: ['N8', 'punicao'], exílio: ['N8', 'punicao'], recompensa: ['N8', 'recompensa'], prêmio: ['N8', 'recompensa'],
  mentira: ['N9', 'mentira'], disfarce: ['N9', 'disfarce'], esquecimento: ['N9', 'esquecimento'],
};
/** Verbos que, com um nome de ação como sujeito, fazem dele causa (Consequência). */
export const VERBOS_CAUSA = new Set('deixar custar obrigar fazer levar trazer provocar causar resultar render valer garantir conceder dar gerar forçar condenar acarretar desencadear'.split(' '));

/** Particípios irregulares (σ depois). */
export const PARTICIPIOS = {
  abrir: 'aberto', reabrir: 'reaberto', cobrir: 'coberto', descobrir: 'descoberto', encobrir: 'encoberto', escrever: 'escrito', fazer: 'feito', desfazer: 'desfeito',
  dizer: 'dito', ver: 'visto', pôr: 'posto', vir: 'vindo', morrer: 'morto', matar: 'morto', ganhar: 'ganho', gastar: 'gasto', pagar: 'pago', prender: 'preso',
  acender: 'aceso', eleger: 'eleito', entregar: 'entregue', soltar: 'solto', salvar: 'salvo', aceitar: 'aceito', imprimir: 'impresso', suspender: 'suspenso',
  romper: 'rompido', expulsar: 'expulso', limpar: 'limpo', secar: 'seco', encher: 'cheio', fechar: 'fechado', trancar: 'trancado',
};
/** Pares de estados opostos (σ antes ↔ σ depois). */
export const OPOSTOS = {
  aberto: 'fechado', fechado: 'aberto', destrancado: 'trancado', trancado: 'destrancado', morto: 'vivo', vivo: 'morto', aceso: 'apagado', apagado: 'aceso',
  quebrado: 'inteiro', partido: 'inteiro', rachado: 'inteiro', destruído: 'intacto', preso: 'livre', solto: 'preso', libertado: 'preso', cheio: 'vazio', vazio: 'cheio',
  salvo: 'em perigo', ferido: 'ileso', curado: 'ferido', acordado: 'adormecido', adormecido: 'acordado', molhado: 'seco', seco: 'molhado', perdido: 'possuído',
  roubado: 'guardado', derrotado: 'de pé', vencido: 'de pé', inundado: 'seco', queimado: 'intacto', congelado: 'líquido', derretido: 'sólido', desaparecido: 'presente',
};

/** Substantivos de cenário que o catálogo e o WordNet não classificam. */
export const CENARIO = {
  'O.E4': 'cripta masmorra catacumba câmara salão sacristia basílica capela templo santuário caverna gruta túnel corredor recinto pátio claustro torre muralha cidadela fortaleza taverna estalagem dormitório vila aldeia praça porto cais beco viela clareira desfiladeiro vale planície estepe pântano ruína ruínas arena colégio escola academia castelo palácio mansão cabana acampamento',
  'O.E2': 'comporta trava tranca alavanca selo urna relicário amuleto medalhão anel colar adaga espada lâmina lança machado arco escudo armadura elmo baú cofre chave mapa bússola lanterna tocha vela vaso cálice taça frasco pergaminho grimório livro diário carta bilhete tabuleta estandarte bandeira coroa cetro trono cadeira mesa cama porta portão janela barco balsa navio carroça cavalo',
  'O.E3': 'água sangue fogo fumaça vapor névoa neblina gelo neve lama areia sal veneno ácido óleo vinho poção mana éter cinzas cinza pólvora lava',
  'O.E5': 'multidão tropa patrulha bando gangue horda enxame plateia torcida comitiva caravana família grupo equipe esquadrão exército',
  'O.E6': 'guilda ordem conselho tribunal igreja clã reino império república governo academia irmandade seita confraria liga senado polícia',
  'O.E7': 'pergaminho grimório livro diário carta bilhete mapa tabuleta inscrição inscrições runa runas símbolo brasão selo contrato registro documento arquivo',
};
/** Sentido do WordNet → código ontológico. */
export const SENTIDO_PARA_O = {
  'noun.person': 'O.E1', 'noun.animal': 'O.E1', 'noun.artifact': 'O.E2', 'noun.object': 'O.E2', 'noun.plant': 'O.E2', 'noun.body': 'O.E2',
  'noun.substance': 'O.E3', 'noun.food': 'O.E3', 'noun.location': 'O.E4', 'noun.group': 'O.E5', 'noun.communication': 'O.E7',
};
export const FAMILIA_DO_O = { 'O.E1': 'Agentes', 'O.E2': 'Objetos e tecnologia', 'O.E3': 'Recursos', 'O.E4': 'Espaços', 'O.E5': 'Coletivos', 'O.E6': 'Organizações', 'O.E7': 'Informação e conteúdo' };

/** Carga de valor de cada papel (para a virada da cena): + bom para o sujeito, − ruim. */
export const CARGA = {
  N2: -1, N4: -1, N9: -1, N3: 0, N1: 0, N6: 0, N10: 0, N11: 0, N5: 1, N7: 1, N8: 0,
  'N7.fracasso': -1, 'N7.abandono': -1, 'N7.impasse': 0, 'N8.custo': -1, 'N8.punicao': -1, 'N8.recompensa': 1, 'N8.pendencia': -1, 'N2.oportunidade': 1,
};
