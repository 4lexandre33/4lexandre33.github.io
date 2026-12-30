/**
 * Motor procedural — EN-D05 a EN-D07: núcleos das famílias 20 (entidades e o sobrenatural), 21 (poderes e técnicas) e
 * 22 (mundo vivo: fenômenos, eventos, títulos e recursos). Letras: N entidade, T técnica, E evento, Y título, M recurso.
 */
export const NUCLEOS_ENTIDADES_2 = Object.freeze({
  /* 20 · entidades e o sobrenatural */
  manifestacaoDaEntidade: [
    'O ar ficou frio de repente, e as velas se apagaram uma a uma. Então {N.o} se manifestou diante de {A}, e nada mais parecia real.',
    '{A} sentiu antes de ver: uma presença enorme, antiga, que enchia {L} inteir{L:o|a}. Era {N.o}, e estava acordad{N:o|a}.',
    'Primeiro um sussurro, depois uma sombra que não pertencia a ninguém. {N.o} tinha despertado, e {A} estava no caminho.',
  ],
  pactoComEntidade: [
    '{N.o} ofereceu poder, e {A} aceitou. O preço não foi dito em voz alta, e isso era o que mais assustava.',
    '{A} selou o pacto com {N.o} com uma gota de sangue e uma promessa. Sentiu a força chegar, e algo partir.',
    'Era loucura, e {A} sabia. Mesmo assim, fez o acordo com {N.o}, porque não havia outra saída.',
  ],
  cobrancaDoPacto: [
    '{N.o} voltou para cobrar o que era seu. {A} sempre soube que esse dia chegaria, mas não esperava que fosse tão cedo.',
    'O preço do pacto veio sem aviso, e doeu. {N.o} não perdoava dívidas, e {A} pagou cada parte.',
    '{A} acordou com a voz {N.do} dentro da cabeça, lembrando o acordo. Era hora de pagar.',
  ],
  invocacao: [
    '{A} desenhou os símbolos no chão e disse as palavras antigas. O silêncio que veio depois foi quebrado pela chegada {N.do}.',
    'Com as mãos trêmulas, {A} chamou {N.o}. A resposta veio como um trovão dentro do peito.',
    '{A} sabia que invocar {N.o} era perigoso, mas não havia mais ninguém a quem recorrer. Respirou fundo e começou.',
  ],
  possessao: [
    'Os olhos de {O} ficaram vazios, e a voz que saiu da boca não era a de sempre. {N.o} tinha tomado conta de {O}.',
    '{A} viu {O} se mover de um jeito errado, como se alguém puxasse os fios. Era {N.o}, usando aquele corpo.',
    'Por um momento, {O} sorriu de um jeito que não era seu. {A} soube na hora que {N.o} estava ali dentro.',
  ],
  selamento: [
    '{A} completou o selo no último segundo, e {N.o} foi puxad{N:o|a} de volta para onde veio. O silêncio depois foi quase doloroso.',
    'Com o resto das forças, {A} prendeu {N.o}. Não era para sempre, mas era o bastante por agora.',
    'As correntes de luz se fecharam em volta {N.do}, e {A} caiu de joelhos, exaust{A:o|a}, mas viv{A:o|a}.',
  ],
  oferenda: [
    '{A} deixou a oferenda no altar e esperou. Diziam que {N.o} gostava de quem respeitava os costumes antigos.',
    'Comida, flores e uma vela acesa: era tudo o que {A} tinha para oferecer {N.ao}. Teria de bastar.',
    'Os moradores {L.do} faziam oferendas {N.ao} há gerações. {A} entendeu que não era só superstição. Havia algo ali que respondia.',
  ],
  profecia: [
    '{N.o} falou em enigmas, mas uma frase ficou gravada na mente de {A}: alguém ia cair antes da lua cheia.',
    'A profecia {N.do} era curta e cruel. {A} passou a noite tentando entender o que cada palavra queria dizer.',
    '{A} ouviu a previsão {N.do} e sentiu o futuro ficar mais estreito, como um corredor sem saída.',
  ],
  /* 21 · poderes e técnicas */
  aprenderTecnica: [
    '{A} repetiu o movimento mil vezes até o corpo lembrar sozinho. No fim do dia, {T.o} enfim respondeu.',
    'Aprender {T.o} custou suor, quedas e um orgulho machucado. Mas {A} conseguiu, e ninguém podia tirar isso.',
    'Foi numa tentativa qualquer, sem esperar nada, que {A} acertou {T.o} pela primeira vez. Ficou parad{A:o|a}, sem acreditar, e depois riu sozinh{A:o|a}.',
  ],
  demonstracaoDeTecnica: [
    '{A} usou {T.o} diante de todos, e o silêncio que veio depois disse mais do que qualquer aplauso.',
    'Quem duvidava de {A} mudou de ideia ao ver {T.o} em ação. Não era truque: era força de verdade.',
    '{A} respirou fundo e liberou {T.o}. O chão tremeu, e os curiosos recuaram alguns passos. Ninguém ousou comentar.',
  ],
  evolucaoDaTecnica: [
    'Algo mudou {T.no}: estava mais forte, mais preciso, mais de {A} do que nunca. O corpo inteiro sentia a diferença.',
    'Depois de tanto treino, {A} levou {T.o} a um nível novo. A sensação foi de abrir uma porta que não sabia que existia.',
    '{A} descobriu um jeito diferente de usar {T.o}, e o resultado surpreendeu até a si mesm{A:o|a}.',
  ],
  limiteDaTecnica: [
    '{A} forçou {T.o} além do limite e pagou o preço: as mãos tremiam e a visão ficou turva.',
    'Por mais que tentasse, {T.o} não ia além daquilo. {A} encontrou o próprio limite, e doeu admitir.',
    '{T.o} falhou no pior momento. {A} percebeu que ainda tinha muito a aprender. A lição veio dura, mas veio.',
  ],
  tecnicaAnulada: [
    '{B} anulou {T.o} como quem apaga uma vela. {A} ficou parad{A:o|a}, sem entender como tinha sido possível.',
    'Pela primeira vez, {T.o} não funcionou. {B} sorriu, e {A} sentiu o medo de estar desarmad{A:o|a}.',
    '{A} tentou de novo, e de novo, mas {T.o} não respondia. {B} tinha encontrado a fraqueza.',
  ],
  /* 22 · mundo vivo */
  tempestade: [
    'O céu escureceu em minutos, e a tempestade caiu com fúria sobre {L}. {A} procurou abrigo enquanto o vento arrancava telhas.',
    'Raios cortavam o céu e a chuva vinha de lado. {A} nunca tinha visto uma tempestade assim.',
    'A tempestade durou a noite inteira. Quando amanheceu, {L} parecia outro lugar, e {A} também se sentia outr{A:o|a}.',
  ],
  desastre: [
    'Primeiro o chão tremeu, depois veio o barulho. Quando a poeira baixou, metade {L.do} estava em ruínas, e {A} ajudou como pôde.',
    'O incêndio começou de madrugada e se espalhou depressa. {A} correu de casa em casa acordando quem ainda dormia.',
    'Ninguém {L.no} estava preparado para aquilo. {A} viu o desastre levar casas, planos e certezas. Restou ajudar quem pudesse.',
  ],
  festival: [
    'As ruas {L.do} se encheram de cor, música e cheiro de comida: era {E.o}. Por um dia, {A} esqueceu os problemas.',
    '{E.o} começou ao pôr do sol, com lanternas e tambores. {A} se deixou levar pela multidão.',
    'Todo ano, {L} parava para {E.o}. {A} entendeu por que as pessoas esperavam tanto por aquele momento.',
  ],
  eventoPublico: [
    '{E.o} atraiu gente de todo canto, e {A} estava no meio da multidão quando tudo aconteceu.',
    'No fim {E.do}, {L} inteir{L:o|a} comentava a mesma coisa. {A} sabia que aquele dia ia ser lembrado.',
    '{A} assistiu {E.ao} até o fim, atent{A:o|a} a cada detalhe. Nem tudo o que viu foi o que parecia.',
  ],
  guerraAoLonge: [
    'As notícias de uma guerra distante chegavam aos pedaços. {A} ouvia os nomes dos lugares e pensava em quem vivia lá.',
    'Longe dali, uma guerra mudava o mapa do mundo. {A} sentia os efeitos nos preços, nos rostos e nos silêncios.',
    'Ninguém {L.no} lutava, mas todos sentiam a guerra ao longe. {A} sabia que, cedo ou tarde, ela chegaria mais perto.',
  ],
  promocao: [
    '{A} recebeu {Y.o} diante de todos. Era uma honra, e também um peso que ia carregar dali em diante.',
    'Ninguém esperava que {A} chegasse {Y.ao} tão cedo. {A} também não, mas aceitou de cabeça erguida.',
    'Com {Y.o}, vieram respeito, inveja e responsabilidades. {A} sentiu tudo isso de uma vez. Ninguém tinha avisado que pesava tanto.',
  ],
  perdaDoTitulo: [
    '{A} perdeu {Y.o} numa tarde fria, com poucas palavras e muitos olhares. Doeu mais do que esperava.',
    'Tiraram {Y.o} de {A} sem cerimônia. O que antes era orgulho virou cicatriz. {A} engoliu a raiva e seguiu em frente.',
    'Sem {Y.o}, {A} descobriu quem estava a seu lado de verdade. Eram menos do que imaginava, mas valiam mais.',
  ],
  recompensa: [
    '{A} recebeu {M.o} como pagamento pelo trabalho. Não era muito, mas era honesto, e fazia diferença.',
    'Pela primeira vez em semanas, {A} tinha {M.o} suficiente para respirar. Guardou com cuidado. Sabia que não ia durar, mas ajudava.',
    'A recompensa veio em {M}, e {A} contou duas vezes para ter certeza de que era real.',
    'Depois de dias de trabalho duro, {A} recebeu {M.o} prometid{M:o|a}. Segurou com as duas mãos, como quem segura uma pequena vitória contra o mundo.',
    'Ninguém esperava que {A} fosse recompensad{A:o|a}, muito menos com {M.o}. Foi um gesto simples, mas que mudou o humor do dia inteiro.',
  ],
  escassez: [
    '{M.o} estava acabando, e {A} fazia contas todas as noites. Cada escolha agora tinha um preço.',
    'A falta {M.do} começou a pesar. {A} cortou o que podia e ainda assim não bastava.',
    'Sem {M.o} suficiente, {A} teve de escolher entre o necessário e o urgente. Nenhuma das escolhas era boa.',
    'Os dias foram passando e {M.o} foi sumindo junto. {A} começou a pular refeições e a contar cada coisa duas vezes antes de gastar.',
    'Quando {M.o} chegou ao fim, {A} sentiu um aperto no estômago que não era só de fome. Era preciso encontrar outra saída, e depressa.',
  ],
  comercio: [
    '{A} trocou parte {M.do} por aquilo de que precisava, depois de muita conversa no mercado {L.do}.',
    'Negociar não era o forte de {A}, mas com {M.o} na mão conseguiu um bom acordo.',
    '{A} gastou {M.o} com cuidado, sabendo que cada moeda contava. No fim do dia, sobrou pouco, mas o suficiente para seguir.',
    'No mercado {L.do}, {A} pechinchou por um bom tempo, oferecendo {M.o} aos poucos. No fim, saiu com o que precisava e um pouco de orgulho.',
    '{A} sabia que {M.o} não ia durar para sempre, então escolheu bem com quem negociar. Cada troca foi pensada como uma jogada de xadrez.',
  ],
});
