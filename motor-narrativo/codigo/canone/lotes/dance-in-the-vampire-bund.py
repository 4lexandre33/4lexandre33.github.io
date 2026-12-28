# Lote Dance in the Vampire Bund (CD-D04). Mangá de Nozomu Tamaki como continuidade principal; o anime da Shaft diverge.
# Só fatos de enredo, nada sexualizado. Fontes: Wikipedia (obra e lista de personagens).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-vampire-bund'; PL='wp-vampire-bund-personagens'
L=Lote('dance-in-the-vampire-bund','vampirismo',PL)
L.src(W,'Dance in the Vampire Bund — Wikipedia','https://en.wikipedia.org/wiki/Dance_in_the_Vampire_Bund')
JW='jawp-vampire-bund'; L.src(JW,'ダンス イン ザ ヴァンパイアバンド — Wikipedia (japonês)','https://ja.wikipedia.org/wiki/ダンス_イン_ザ_ヴァンパイアバンド')
L.src(PL,'List of Dance in the Vampire Bund characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Dance_in_the_Vampire_Bund_characters')
L.era('era-oculta','Os vampiros ocultos','antes-da-obra',1,'os vampiros vivem escondidos da humanidade, governados pela linhagem real de Mina Tepes',[W,PL])
L.era('era-bund','O Bund','obra',2,'Mina revela os vampiros ao mundo e cria o Bund, um território autônomo na baía de Tóquio',W)
L.era('era-scarlet','Scarlet Order','obra',3,'as continuações II: Scarlet Order e Age of Scarlet Order',W)
L.plano('mundo','o mundo real','o Japão de hoje, com vampiros e lobisomens',W)
L.lei('lei-bund','o pacto do Bund','Mina paga a dívida nacional do Japão em troca de um território autônomo para os vampiros',W)
for i,n,d in [('humano','humano',None),('vampiro','vampiro',None),('lobisomem','lobisomem','servos da família real'),('dampiro','dampiro',None)]: L.esp(i,n,d,[PL])
L.sis('vampirismo','vampirismo','sangue',['os vampiros bebem sangue e têm força e longevidade','os lobisomens servem a família real','Mina é a única que pode gerar herdeiros reais'],['a luz e a linhagem limitam os vampiros, conforme a obra'],['vampiro','lobisomem','Beowulf'],[W,PL])
for i,n in [('bund-l','o Bund (ilha artificial na baía de Tóquio)'),('escola','a escola de Akira'),('toquio','Tóquio'),('europa','a Europa'),('palacio','o palácio de Mina')]: L.lugar(i,n,None,f=[W,PL])
for i,n,lid in [('realeza','família real de Mina',['mina']),('beowulf','Beowulf (guarda lobisomem)',['wolfgang']),('tres-clas','os Três Clãs',['rozenmann','ivanovic','li']),('governo','governo japonês',[]),('anti-vampiros','os grupos antivampiro',[])]: L.org(i,n,None,lid,PL)
L.fem=set('mina yuki vera nanami lucretia hysterica katie angie camille josee nicole tatiana nelly nella nero mei-ren kurara anna'.split())
p=L.p
p('mina','Mina Tepes','protagonista',['realeza'],['vampirismo real','comando'],[('servo','akira')],tracos=['rainha dos vampiros, de aparência infantil','cria o Bund'],esp='vampiro',f=[W,PL])
p('akira','Akira Kaburagi Regendorf','protagonista',['beowulf'],['transformação em lobo'],[('senhora','mina')],tracos=['lobisomem e guardião de Mina, que esqueceu o passado'],esp='lobisomem',f=[W,PL])
p('yuki','Yuki Saegusa','aliada',[],[],tracos=['estudante e romancista, colega de Akira'],f=PL); p('vera','Veratos (Vera)','aliada',['realeza'],['combate'],tracos=['conselheira de Mina'],esp='vampiro',f=PL)
p('rozenmann','Rozenmann','antagonista',['tres-clas'],[],tracos=['um dos Três Senhores, sequestrou Mina'],esp='vampiro',f=PL); p('ivanovic','Ivanovic','antagonista',['tres-clas'],[],tracos=['um dos Três Senhores, antes chamado Rasputin'],esp='vampiro',f=PL)
p('li','Li','antagonista',['tres-clas'],[],tracos=['um dos Três Senhores'],esp='vampiro',f=PL); p('lucretia','Lucretia','neutra',['realeza'],[],tracos=['antiga rainha e mãe de Mina, morta pelos Três Clãs'],esp='vampiro',f=PL)
p('alphonse','Alphonse Medici Borgiani','aliado',['realeza'],[],tracos=['senhor vampiro leal que cuida dos negócios secretos de Mina'],esp='vampiro',f=PL)
p('nanami','Nanami Shinonome','neutra',[],[],tracos=['presidente do conselho estudantil que vira vampira'],esp='vampiro',f=PL); p('yuzuru','Yuzuru','neutro',[],[],tracos=['vizinho de Nanami, depois vampiro'],esp='vampiro',f=PL)
p('hikosaka','Hikosaka','neutro',[],[],tracos=['estudante que sofria bullying e vira vampiro'],esp='vampiro',f=PL)
p('hysterica','Hysterica (Francesca)','vilã',[],[],tracos=['vampira a serviço do "Terceiro Tipo", morta por Vera'],esp='vampiro',f=PL); p('katie','Katie Maurice','vilã',[],[],tracos=['impostora que se faz passar por Mina'],f=PL)
p('wolfgang','Wolfgang Regendorf','neutro',['beowulf'],[],[('filho','akira')],tracos=['chefe dos Beowulf e pai de Akira'],esp='lobisomem',f=PL)
p('seiji','Seiji Hama','neutro',[],['forma de gato'],tracos=['inspetor de polícia e assassino homem-gato de Rozenmann, depois ajuda Akira'],f=PL)
p('angie','Angel "Angie" Arvenanto','vilã',[],[],tracos=['guarda-costas, revelada espiã da Telomere'],f=PL)
p('remus','Remus','neutro',['beowulf'],[],tracos=['líder dos Oito de Elite'],esp='lobisomem',f=PL); p('romulus','Romulus','neutro',['beowulf'],[],esp='lobisomem',f=PL); p('heinrich','Heinrich','neutro',['beowulf'],[],esp='lobisomem',f=PL)
p('leeroy','Leeroy','neutro',['beowulf'],[],esp='lobisomem',f=PL); p('camille','Camille','neutro',['beowulf'],[],tracos=['membro cego dos Oito de Elite'],esp='lobisomem',f=PL); p('hyunte','Hyunte','neutro',['beowulf'],[],esp='lobisomem',f=PL)
p('goto','Goto','neutro',['beowulf'],[],esp='lobisomem',f=PL); p('shinva','Shinva','neutro',['beowulf'],[],tracos=['faz dupla com Akira depois do salto no tempo'],esp='lobisomem',f=PL)
p('kuze','Ryohei Kuze','neutro',[],[],tracos=['colega que trata Akira como inimigo e depois se desculpa'],f=PL); p('mizoguchi','Katsuichi Mizoguchi','neutro',['governo'],[],tracos=['político que acaba aceitando vampiros na escola'],f=PL)
p('josee','Josée Reiko Gotoh','neutra',[],[],tracos=['conselheira, parceira de Seiji'],f=PL); p('nicole','Nicole Edelman','vilã',[],[],tracos=['repórter que vira terrorista suicida'],f=PL)
p('juneau','Juneau Dermailles','antagonista',[],[],[('herdeiro','jean')],tracos=['nobre hostil aos lobisomens'],esp='vampiro',f=PL)
p('jean','Jean Marais Dermailles','vilão',[],[],tracos=['herdeiro de Juneau, por trás dos ataques à escola'],esp='vampiro',f=PL)
p('tatiana','Tatiana','neutra',['beowulf'],[],tracos=['a única lobisomem mulher conhecida'],esp='lobisomem',f=PL)
p('jiji','Jiji','neutro',[],[],tracos=['criança sem presas que vive no Bund'],f=JW); p('kurara','Kurara','neutra',[],[],f=JW); p('anna','Anna','aliada',[],[],tracos=['vampira sem presas do lado de Mina, irmã adotiva de Jiji e Kurara, colega de Akira e Mina'],f=JW)
p('nelly','Nelly','neutra',['realeza'],[],tracos=['criada'],f=PL); p('nella','Nella','neutra',['realeza'],[],tracos=['criada'],f=PL); p('nero','Nero','neutra',['realeza'],[],tracos=['criada'],f=PL)
p('hirai','Seiichi Hirai','neutro',[],[],tracos=['ator vampiro, só do anime'],esp='vampiro',f=PL); p('tsuchigumo','Tsuchigumo','vilão',[],[],tracos=['vampiro que ataca Mina, só do anime'],esp='vampiro',f=PL); p('saijo','Takashi Saijō','vilão',[],[],tracos=['aliado de Jean, só do anime'],f=PL); p('mei-ren','Mei Ren','vilã',[],['forma de gato'],tracos=['só do anime'],f=PL)
for a,(i,n) in enumerate([('arco-bund','A fundação do Bund'),('arco-tres-clas','Os Três Clãs')]): L.arco(i,n,a+1,'manga',[],f=W)
ev=L.ev
ev('ev-lucretia','os Três Clãs matam Lucretia, mãe de Mina',1,'era-oculta',None,['lucretia','rozenmann','ivanovic','li'],'europa',muda=[('lucretia','vivo',False)],gat=['morte-de-quem-cuidava','golpe-de-estado'],f=PL)
ev('ev-revelacao','Mina aparece num programa de TV e revela ao mundo que os vampiros existem',10,'era-bund','arco-bund',['mina'],'toquio',causas=['ev-lucretia'],gat=['revelacao','verdade-do-mundo'],f=W)
ev('ev-divida','Mina paga a dívida nacional do Japão em troca do território do Bund',11,'era-bund','arco-bund',['mina'],'bund-l',causas=['ev-revelacao'],gat=['negociacao','ascensao-ao-poder'],f=W)
ev('ev-akira','Akira, colega de escola sem memória do passado, descobre que é o lobisomem protetor de Mina',12,'era-bund','arco-bund',['akira','mina'],'escola',causas=['ev-revelacao'],gat=['perda-de-memoria','verdadeira-origem'],f=[W,PL])
ev('ev-escola','Mina entra na escola de Akira para viver entre humanos',13,'era-bund','arco-bund',['mina','akira','yuki'],'escola',causas=['ev-akira'],gat=['estrangeiro-chega'],f=PL)
ev('ev-antivampiros','grupos antivampiro e humanos hostis atacam o Bund e Mina',14,'era-bund','arco-bund',['mina','akira'],'bund-l',causas=['ev-divida'],gat=['ataque-surpresa','injustica-social'],f=W)
ev('ev-nicole','a repórter Nicole Edelman vira terrorista suicida e é morta por Akira e Vera',16,'era-bund','arco-bund',['nicole','akira','vera'],'escola',causas=['ev-antivampiros'],muda=[('nicole','vivo',False)],gat=['ataque-surpresa'],f=PL)
ev('ev-hysterica','Vera mata a vampira Hysterica',15,'era-bund','arco-bund',['vera','hysterica'],'bund-l',causas=['ev-antivampiros'],muda=[('hysterica','vivo',False)],gat=['duelo-decisivo'],f=PL)
ev('ev-clas','os Três Clãs se opõem a Mina e disputam o poder entre os vampiros',20,'era-bund','arco-tres-clas',['rozenmann','ivanovic','li','mina'],'bund-l',causas=['ev-divida'],gat=['clas-inimigos','eleicao-ou-sucessao'],f=PL)
ev('ev-impostora','Katie Maurice, uma impostora, se faz passar por Mina e toma o trono, que Mina depois recupera',21,'era-bund','arco-tres-clas',['katie','mina'],'bund-l',causas=['ev-clas'],gat=['espiao-no-grupo','mascara-caida'],f=PL)
ev('ev-telomere','a primeira parte termina com a líder da Telomere, sósia de Mina que se dizia a verdadeira, rechaçada por Mina e Akira, num fim só provisório do conflito',25,'era-bund','arco-tres-clas',['mina','akira','angie'],'bund-l',causas=['ev-impostora'],gat=['identidade-do-vilao','primeira-vitoria'],f=JW)
ev('ev-jean','Jean Marais Dermailles, por trás dos ataques à escola, é morto por Mina',22,'era-bund','arco-tres-clas',['jean','mina'],'bund-l',causas=['ev-clas'],muda=[('jean','vivo',False)],gat=['duelo-decisivo'],f=PL)
ev('ev-memoria','Akira se lembra de que é lobisomem ao lutar contra Tsuchigumo',23,'era-bund','arco-tres-clas',['akira','mina'],'bund-l',causas=['ev-akira'],gat=['memorias-de-outra-vida','reencontro'],f=PL)
ev('ev-guerra','a guerra entre os vampiros fiéis a Mina e os Três Clãs decide o futuro do Bund',24,'era-bund','arco-tres-clas',['mina','akira','vera'],'bund-l',causas=['ev-clas','ev-memoria'],gat=['grande-guerra-final'],f=W)
ev('ev-jean-anime','no anime, Jean é morto por Akira, não por Mina',21,'era-bund','arco-tres-clas',['jean','akira'],'escola',causas=['ev-clas'],cont='anime',gat=['duelo-decisivo'],f=PL)
ev('ev-scarlet','Scarlet Order retoma a história depois da guerra, em torno da misteriosa pedra Baby Soul',30,'era-scarlet',None,['mina','akira'],'bund-l',causas=['ev-guerra'],gat=['era-mudou'],f=W)
g=L.gat
g('rainha-revelada','a rainha revelada',3,'a soberana oculta de uma raça escondida aparece em público e anuncia ao mundo que ela existe',['revelacao','verdade-do-mundo'],['ev-revelacao'])
g('territorio-comprado','o território comprado',3,'uma raça compra um pedaço de um país pagando sua dívida e funda nele um enclave autônomo',['negociacao','ascensao-ao-poder'],['ev-divida'])
g('guardiao-esquecido','o guardião esquecido',3,'o protetor jurado de alguém esqueceu quem é e vive como estudante comum',['perda-de-memoria','verdadeira-origem'],['ev-akira','ev-memoria'])
g('clas-rivais','os clãs rivais',3,'casas antigas de uma mesma raça disputam o trono da rainha que mataram a mãe',['clas-inimigos','eleicao-ou-sucessao'],['ev-lucretia','ev-clas'])
g('enclave-atacado','o enclave atacado',3,'humanos hostis atacam o território onde a outra raça vive às claras',['ataque-surpresa','injustica-social'],['ev-antivampiros'])
L.entrada('morador-do-bund','chegar ao Bund logo depois que ele é criado',['insercao','reencarnacao'],'ev-divida')
L.entrada('colega-de-akira','ser colega de Akira quando Mina entra na escola',['insercao','transmigracao'],'ev-escola',corpo='yuzuru')
L.entrada('corpo-de-akira','ser Akira no dia da revelação',['transmigracao'],'ev-revelacao',corpo='akira')
for i,t,o,d in [('bund-t','Bund','Bund','o território dos vampiros'),('beowulf-t','Beowulf','Beowulf','a guarda lobisomem'),('tres-clas-t','Três Clãs','Three Clans','as casas nobres rivais'),('vampiro-t','vampiro','vampire','a raça de Mina'),('lobisomem-t','lobisomem','werewolf','a raça de Akira'),
 ('dampiro-t','dampiro','dhampir','filho de vampiro e humano'),('divida','dívida nacional','national debt','o que Mina pagou'),('baia','baía de Tóquio','Tokyo Bay','onde fica o Bund'),('rainha','rainha','queen','o título de Mina'),('scarlet-order','Scarlet Order','Scarlet Order','a continuação'),
 ('dive','Dive','Dive','spin-off'),('sledgehammer','Memories of Sledgehammer','Memories of Sledgehammer','spin-off'),('shaft','Shaft','Shaft','o estúdio do anime'),('seven-seas','Seven Seas','Seven Seas','a editora americana'),('gekkan','Monthly Comic Flapper','Monthly Comic Flapper','a revista'),
 ('sangue','sangue','blood','o alimento dos vampiros'),('imortalidade','longevidade','longevity','a vida longa dos vampiros'),('herdeiro','herdeiro real','royal heir','o que só Mina pode gerar'),('antivampiro','antivampiro','anti-vampire','grupos hostis'),('enclave','enclave','enclave','território autônomo'),
 ('linhagem','linhagem real','royal bloodline','a casa de Mina'),('guarda','guarda-costas','bodyguard','o papel de Vera'),('memoria','memória perdida','lost memory','o problema de Akira'),('tv','programa de TV','TV broadcast','onde Mina se revela'),('ilha','ilha artificial','artificial island','a forma do Bund'),
 ('regendorf','Regendorf','Regendorf','o sobrenome de Akira'),('tepes','Tepes','Tepes','o sobrenome de Mina'),('anime-original','personagem do anime','anime-only','como Seiji Hama'),('escola-t','escola','school','onde Akira estuda'),('europa-t','Europa','Europe','origem dos clãs')]: L.termo(i,t,o,d,[W] if i in ('shaft','seven-seas','gekkan','dive','sledgehammer','scarlet-order') else [PL])
R=L.regra
R('sobrenatural','sim: vampiros e lobisomens existem e se revelam ao mundo',W)
R('fonte-do-poder','o sangue vampírico e a linhagem; os lobisomens servem a família real',[W,PL],sistemas=['vampirismo'])
R('aquisicao','pelo nascimento numa raça; a fonte não detalha a conversão',PL,sistemas=['vampirismo'])
R('custo','os vampiros dependem de sangue',W)
R('limites','a fonte descreve que só Mina pode gerar herdeiros reais',PL)
R('quem-pode','vampiros, lobisomens e outros seres que se transformam, como os homens-gato',PL)
R('heranca','a coroa passa pela linhagem de Mina; os Três Clãs disputam essa sucessão',PL)
R('tecnologia','a de hoje, sem tecnologia especial descrita na fonte',W)
R('morte','vampiros podem ser mortos; Lucretia e Hysterica morrem',PL)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões na fonte',W)
R('divindades','a fonte não descreve deuses',W)
R('especies','humanos, vampiros, dampiros e lobisomens',PL)
L.gravar({"id":"dance-in-the-vampire-bund","formato":1,"nome":"Dance in the Vampire Bund","criadores":["Nozomu Tamaki"],"generos":["sobrenatural","acao"],"tags":["vampiros","politica"],
 "obras":[{"id":"manga","titulo":"Dance in the Vampire Bund (mangá, 14 volumes)","tipo":"manga","anos":"2005–2012","cont":"manga"},{"id":"spinoffs","titulo":"Dive e Memories of Sledgehammer","tipo":"manga","anos":"2010–2012","cont":"manga"},
  {"id":"scarlet","titulo":"Dance in the Vampire Bund II: Scarlet Order (4 volumes)","tipo":"manga","anos":"2013–2015","cont":"manga"},{"id":"age","titulo":"Dance in the Vampire Bund: Age of Scarlet Order","tipo":"manga","anos":"2018–","cont":"manga"},
  {"id":"anime","titulo":"Dance in the Vampire Bund (anime da Shaft, 12 episódios)","tipo":"anime","anos":"2010","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá e continuações","canonicidade":"principal"},{"id":"anime","nome":"anime da Shaft","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-jean-anime"],"nota":"no anime Akira está sem memória desde uma missão um ano antes, o primeiro episódio é original, Jean é morto por Akira e há personagens só do anime","fonteNota":"jawp-vampire-bund"}],
 "referencias":{"arcos":["A fundação do Bund","Os Três Clãs"],"fonte":W,"personagensNomeados":42,"personagensNomeadosNota":"o elenco da lista de personagens da Wikipedia"}})
