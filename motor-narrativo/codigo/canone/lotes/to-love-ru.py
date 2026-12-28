# Lote To Love-Ru (CD-D01). Mangá (To Love-Ru e To Love-Ru Darkness) como continuidade principal. Comédia ecchi com estudantes:
# só fatos de enredo, nada sexualizado. Fontes: Wikipedia (obra e lista de personagens).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-to-love-ru'; PL='wp-to-love-ru-personagens'
L=Lote('to-love-ru','invencoes',PL)
L.src(W,'To Love Ru — Wikipedia','https://en.wikipedia.org/wiki/To_Love_Ru')
EP='wp-to-love-ru-episodios'; L.src(EP,'List of To Love Ru episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_To_Love_Ru_episodes')
L.src(PL,'List of To Love Ru characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_To_Love_Ru_characters')
L.era('era-guerras','As guerras galácticas','antes-da-obra',1,'Gid Lucion Deviluke vence as guerras galácticas e encolhe ao tamanho de um bebê depois delas',PL)
L.era('era-to-love-ru','To Love-Ru','obra',2,'o mangá de 2006 a 2009: Lala chega à Terra e fica noiva de Rito por acidente',W)
L.era('era-darkness','To Love-Ru Darkness','obra',3,'o mangá de 2010 a 2017: o arco da Darkness, de Momo e Yami',W)
L.plano('terra','Terra','Sainan e a cidade de Rito',W); L.plano('galaxia','a galáxia','os planetas de Deviluke, Memorze, Plantas e outros',PL)
L.lei('lei-trono','a sucessão de Deviluke','o rei quer que Lala volte para casar com um pretendente e assumir o trono',W)
for i,n,d in [('humano','humano',None),('devilukeano','devilukeano','povo de Deviluke'),('memorziano','memorziano','muda entre duas identidades'),('charmiano','charmiano','raça de encanto, da qual Sephie é a última pura'),('flayme','flayme',None),('bioarma','arma viva','criada por biotecnologia'),('fantasma','fantasma',None),('plantiano','planta de Plantas',None),('robo','robô',None),('gaamano','gaamano','povo de Gaama')]: L.esp(i,n,d,[PL])
L.sis('invencoes','tecnologia alienígena e poderes de raça','raça e tecnologia',['as invenções de Lala, feitas pelo D-Dial, causam boa parte das confusões','as princesas de Deviluke falam com animais e plantas','Golden Darkness e Mea são armas vivas'],['a fonte não descreve limites formais'],['invenção','poder de raça','transformação'],[W,PL])
for i,n,d in [('sainan','Colégio Sainan',None),('casa-yuki','casa dos Yuki',None),('deviluke-l','planeta Deviluke',None),('memorze','planeta Memorze',None),('plantas-l','planeta Plantas',None),('gaama-l','planeta Gaama',None),('clinica','clínica de Mikado',None)]: L.lugar(i,n,d,f=PL)
for i,n,lid in [('realeza','família real de Deviluke',['gid']),('guarda','Guarda Real de Deviluke',['zastin']),('yuki','família Yuki',['saibai']),('tenjouin','grupo de Saki',['saki']),('clube-momo','Clube Vênus Momo',['nakajima'])]: L.org(i,n,None,lid,PL)
L.fem=set('lala haruna mikan yui yami nana momo mea nemesis risa mio run saki rin aya ryouko oshizu celine kyouko tearju sephie ringo akiho azenda'.split())
p=L.p
p('rito','Rito Yuuki','protagonista',['yuki'],['jardinagem'],[('irmã','mikan')],tracos=['estudante de 15 anos do Colégio Sainan','fica noivo de Lala por acidente'],f=[W,PL])
p('lala','Lala Satalin Deviluke','protagonista',['realeza'],['invenções','D-Dial'],[('pai','gid'),('mãe','sephie'),('irmã','nana'),('irmã','momo')],tracos=['primeira princesa de Deviluke, fugida de casa'],esp='devilukeano',f=[W,PL])
p('haruna','Haruna Sairenji','aliada',[],[],[('irmã','akiho')],tracos=['a paixão de Rito'],f=[W,PL]); p('mikan','Mikan Yuuki','família',['yuki'],[],[('irmão','rito')],tracos=['cuida da casa'],f=PL)
p('yui','Yui Kotegawa','neutra',[],[],[('irmão','yuu')],tracos=['colega séria e rígida'],f=[W,PL])
p('yami','Golden Darkness (Yami)','neutra',[],['transformação do corpo'],tracos=['assassina galáctica contratada por Lacospo para matar Rito','criada por Tearju','fica vivendo na Terra'],esp='bioarma',f=[W,PL])
p('nana','Nana Astar Deviluke','neutra',['realeza'],['fala com animais'],[('irmã','momo')],esp='devilukeano',f=[W,PL]); p('momo','Momo Belia Deviluke','neutra',['realeza'],['fala com plantas'],[('irmã','nana')],tracos=['heroína de Darkness, com o plano de um harém em torno de Rito'],esp='devilukeano',f=[W,PL])
p('mea','Mea Kurosaki','neutra',[],['Psycho Dive'],tracos=['"irmã" de Yami, arma viva','hospedava Nemesis sem saber'],esp='bioarma',f=PL); p('nemesis','Nemesis','antagonista',[],['fusão com hospedeiros'],tracos=['entidade de matéria escura','depois vive no corpo de Rito'],f=PL)
p('peke','Peke','aliado',['realeza'],['forma roupas'],esp='robo',f=[W,PL]); p('risa','Risa Momioka','neutra',[],[],f=PL); p('mio','Mio Sawada','neutra',[],[],f=PL)
p('run','Run e Ren Elise Jewelria','neutro',[],['troca de identidade'],tracos=['amigos de infância de Lala, da realeza de Memorze','separam-se em dois corpos em Darkness'],esp='memorziano',f=[W,PL])
p('saki','Saki Tenjouin','rival',['tenjouin'],[],tracos=['rival de Lala'],f=[W,PL]); p('rin','Rin Kujou','neutra',['tenjouin'],['kendô'],f=PL); p('aya','Aya Fujisaki','neutra',['tenjouin'],[],f=PL)
p('saruyama','Kenichi Saruyama','neutro',[],[],tracos=['melhor amigo de Rito'],f=PL); p('zastin','Zastin','neutro',['guarda'],['espada'],tracos=['comandante da Guarda Real e guarda-costas de Lala'],esp='devilukeano',f=[W,PL])
p('ryouko','Ryouko Mikado','neutra',[],['medicina'],tracos=['enfermeira e médica de alienígenas','colega antiga de Tearju'],f=[W,PL]); p('oshizu','Oshizu','neutra',[],['telecinese'],tracos=['fantasma de 400 anos num corpo artificial'],esp='fantasma',f=PL)
p('celine','Celine','neutra',[],[],tracos=['flor alienígena que virou bebê'],esp='plantiano',f=PL); p('kyouko','Kyouko Kirisaki','neutra',[],[],tracos=['ídolo meio humana, meio flayme'],esp='flayme',f=PL)
p('tearju','Tearju Lunatique','neutra',[],['biotecnologia'],tracos=['cientista que criou Golden Darkness'],f=PL); p('gid','Gid Lucion Deviluke','neutro',['realeza'],['poder de destruição'],[('filha','lala'),('esposa','sephie')],tracos=['rei de Deviluke','luta com Nemesis'],esp='devilukeano',f=[W,PL])
p('sephie','Sephie Michaela Deviluke','neutra',['realeza'],['encanto'],tracos=['rainha, a última charmiana pura'],esp='charmiano',f=PL)
p('saibai','Saibai Yuuki','família',['yuki'],[],tracos=['pai de Rito, mangaká'],f=PL); p('ringo','Ringo Yuuki','família',['yuki'],[],tracos=['mãe de Rito, estilista'],f=PL)
p('akiho','Akiho Sairenji','família',[],[],[('irmã','haruna')],f=PL); p('yuu','Yuu Kotegawa','família',[],[],[('irmã','yui')],f=PL); p('motemitsu','Taizou Motemitsu','neutro',[],[],f=PL)
p('lacospo','Lacospo','vilão',[],[],tracos=['príncipe de Gaama, pretendente de Lala, que contratou Yami'],esp='gaamano',f=PL)
p('kuro','Kuro','neutro',[],['arma Hades'],tracos=['assassino que depois para de matar'],f=PL); p('azenda','Azenda','vilã',[],[],tracos=['quer vingança contra Yami'],f=PL); p('nakajima','Nakajima','neutro',['clube-momo'],[],f=PL)
for a,(i,n) in enumerate([('arco-noivado','O noivado acidental'),('arco-darkness','O arco da Darkness')]): L.arco(i,n,a+1,'manga' if a==0 else 'darkness',[],f=W)
ev=L.ev
ev('ev-guerras','Gid Lucion Deviluke vence as guerras galácticas e encolhe ao tamanho de um bebê',1,'era-guerras',None,['gid'],'deviluke-l',gat=['ascensao-ao-poder','limite-atingido'],f=PL)
ev('ev-lala-chega','Lala, princesa fugida de Deviluke, chega à Terra e fica noiva de Rito por acidente',10,'era-to-love-ru','arco-noivado',['lala','rito','peke'],'casa-yuki',causas=['ev-guerras'],gat=['estrangeiro-chega','primeiro-encontro-com-amor'],f=[W,PL])
ev('ev-zastin','o rei quer Lala de volta para casar com um pretendente; Zastin, comandante da guarda, acaba apoiando o noivado',11,'era-to-love-ru','arco-noivado',['zastin','gid','lala','rito'],'casa-yuki',causas=['ev-lala-chega'],gat=['dever-contra-desejo','competicao-de-amor'],f=[W,PL])
ev('ev-pretendentes','Rito ajuda Lala a se adaptar à Terra enquanto enfrenta os pretendentes dela',12,'era-to-love-ru','arco-noivado',['rito','lala','lacospo'],'sainan',causas=['ev-zastin'],gat=['competicao-de-amor','desafio-de-rival'],f=W)
ev('ev-yami','Lacospo, pretendente de Gaama, contrata a assassina Golden Darkness para matar Rito; ela desiste e fica vivendo na Terra',13,'era-to-love-ru','arco-noivado',['lacospo','yami','rito'],'sainan',causas=['ev-pretendentes'],gat=['alvo-com-recompensa','aliado-improvavel'],f=PL)
ev('ev-tearju','Ryouko traz para a Terra Tearju, a cientista que criou Golden Darkness',14,'era-to-love-ru','arco-noivado',['ryouko','tearju','yami'],'clinica',causas=['ev-yami'],gat=['verdadeira-origem','reencontro'],f=PL)
ev('ev-irmas','Nana e Momo, irmãs mais novas de Lala, vêm morar na casa de Rito',15,'era-to-love-ru','arco-noivado',['nana','momo','rito'],'casa-yuki',causas=['ev-lala-chega'],gat=['estrangeiro-chega'],f=W)
ev('ev-fim-1','o primeiro mangá termina com Rito percebendo que ama Haruna, sem fazer uma escolha formal',16,'era-to-love-ru','arco-noivado',['rito','haruna','lala'],'sainan',causas=['ev-pretendentes'],gat=['declaracao','amadurecimento'],f=W)
ev('ev-plano-momo','em Darkness, Momo arma o plano de um harém em torno de Rito',20,'era-darkness','arco-darkness',['momo','rito'],'casa-yuki',causas=['ev-fim-1','ev-irmas'],gat=['competicao-de-amor'],f=[W,PL,EP])
ev('ev-mea','Mea Kurosaki, "irmã" de Yami e arma viva, entra no Sainan; sem saber, ela hospeda Nemesis',21,'era-darkness','arco-darkness',['mea','yami','nemesis'],'sainan',causas=['ev-yami'],gat=['espiao-no-grupo','segredo-guardado'],f=PL)
ev('ev-nemesis','Nemesis, entidade de matéria escura que se funde com hospedeiros, é ferida de morte por Gid e passa a viver no corpo de Rito',22,'era-darkness','arco-darkness',['nemesis','gid','rito'],None,causas=['ev-mea'],gat=['mudanca-de-corpo','derrota-esmagadora'],f=PL)
ev('ev-run-ren','Run e Ren se separam em dois corpos',23,'era-darkness','arco-darkness',['run'],None,causas=['ev-plano-momo'],gat=['transformacao'],f=PL)
ev('ev-fim-darkness','Darkness termina como uma pausa no caminho, deixando aberto o que vem depois',24,'era-darkness','arco-darkness',['rito','momo','yami'],'sainan',causas=['ev-nemesis','ev-run-ren'],gat=['misterio'],f=W)
ev('ev-anime-2008','a primeira temporada do anime, de 2008, conta sobretudo histórias originais em vez de adaptar o mangá',30,'era-to-love-ru',None,['rito','lala'],'sainan',cont='anime-2008',gat=['o-enredo-diverge'],f=EP)
g=L.gat
g('noiva-por-acidente','a noiva por acidente',3,'um garoto comum fica noivo de uma princesa alienígena sem querer, e o casamento vira assunto de Estado galáctico',['estrangeiro-chega','competicao-de-amor'],['ev-lala-chega','ev-zastin'])
g('assassina-que-fica','a assassina que fica',3,'a matadora contratada para eliminar o herói desiste do trabalho e passa a morar na cidade dele',['alvo-com-recompensa','aliado-improvavel'],['ev-yami'])
g('invencao-desastrosa','a invenção desastrosa',3,'cada aparelho novo da princesa inventora resolve um problema e cria três',['projeto-secreto','plano-falha'],['ev-lala-chega'])
g('pretendentes-em-fila','os pretendentes em fila',3,'príncipes de outros planetas aparecem um a um para disputar a noiva',['competicao-de-amor','desafio-de-rival'],['ev-pretendentes'])
g('arma-viva','a arma viva',3,'uma garota criada como arma descobre que pode ter outra vida',['androide-com-sentimentos','verdadeira-origem'],['ev-yami','ev-mea'])
g('hospede-escuro','o hóspede escuro',3,'uma entidade se esconde no corpo de alguém próximo e manipula de dentro',['mudanca-de-corpo','espiao-no-grupo'],['ev-mea','ev-nemesis'])
L.entrada('aluno-do-sainan','entrar como colega de turma de Rito no Sainan',['insercao','reencarnacao'],'ev-lala-chega')
L.entrada('corpo-de-rito','ser Rito no dia em que Lala chega',['transmigracao'],'ev-lala-chega',corpo='rito')
L.entrada('aluno-em-darkness','chegar ao Sainan no começo de Darkness',['insercao','transmigracao'],'ev-plano-momo',corpo='saruyama')
for i,t,o,d in [('deviluke-t','Deviluke','Deviluke','o planeta de Lala'),('d-dial','D-Dial','D-Dial','aparelho de onde Lala tira as invenções'),('golden-darkness-t','Golden Darkness','Golden Darkness','o codinome de Yami'),('darkness-t','Darkness','Darkness','a transformação ligada a Yami'),('psycho-dive','Psycho Dive','Psycho Dive','o controle mental de Mea'),
 ('materia-escura','matéria escura','dark matter','a natureza de Nemesis'),('charmiano-t','charmiano','Charmian','a raça de Sephie'),('memorze-t','Memorze','Memorze','o planeta de Run e Ren'),('plantas-t','Plantas','Plantas','o planeta de Celine'),('gaama-t','Gaama','Gaama','o planeta de Lacospo'),
 ('flayme-t','flayme','Flayme','a raça meio de Kyouko'),('guarda-t','Guarda Real','Royal Guard','os soldados de Zastin'),('sainan-t','Sainan','Sainan High','o colégio'),('magical-kyouko','Magical Kyouko','Magical Kyouko','o programa de Kyouko'),('hades-t','Hades','Hades','a arma de orichalcum de Kuro'),
 ('orichalcum','orichalcum','orichalcum','o metal da arma de Kuro'),('peke-t','Peke','Peke','o robô que forma roupas de Lala'),('clube-momo-t','Clube Vênus Momo','Venus Momo Club','fã-clube de Momo'),('pretendente','pretendente','suitor','candidato a marido de Lala'),('noivado','noivado','engagement','o compromisso acidental de Rito e Lala'),
 ('trono-t','trono de Deviluke','throne','o que o marido de Lala herdaria'),('guerras-t','guerras galácticas','galactic wars','as guerras que Gid venceu'),('bioarma-t','arma viva','living weapon','Yami e Mea'),('fantasma-t','fantasma','ghost','Oshizu'),('mangaka','mangaká','manga artist','a profissão do pai de Rito'),
 ('kendo','kendô','kendo','a arte de Rin'),('telecinese','telecinese','telekinesis','o poder de Oshizu'),('harem','plano do harém','harem plan','o plano de Momo em Darkness'),('jump-square','Jump Square','Jump Square','a revista de Darkness'),('jump','Weekly Shōnen Jump','Weekly Shōnen Jump','a revista do primeiro mangá')]: L.termo(i,t,o,d,[W] if i in ('jump-square','jump','darkness-t','harem') else [PL])
R=L.regra
R('sobrenatural','em parte: há alienígenas de muitas raças, uma entidade de matéria escura e um fantasma; quase tudo vem de outros planetas',PL)
R('fonte-do-poder','a raça e a tecnologia alienígena: as invenções de Lala, os dons das princesas de Deviluke e as armas vivas criadas por biotecnologia',[W,PL],sistemas=['invencoes'])
R('aquisicao','pelo nascimento numa raça alienígena ou por criação em laboratório, como Yami a partir do DNA de Tearju',PL,sistemas=['invencoes'])
R('custo','a fonte não descreve custo dos poderes; as invenções de Lala costumam sair do controle',W)
R('limites','Gid encolheu ao tamanho de um bebê depois das guerras galácticas; a fonte não descreve outros limites',PL)
R('quem-pode','alienígenas de raças com dons e as armas vivas; os humanos não têm poderes',PL)
R('heranca','os dons passam pela família real de Deviluke; Sephie é a última charmiana pura',PL)
R('tecnologia','alta: invenções de Lala, robôs como Peke, corpos artificiais e biotecnologia que cria armas vivas',PL)
R('morte','Oshizu é um fantasma de 400 anos num corpo artificial; Nemesis, ferida de morte, passa a viver no corpo de Rito',PL)
R('tempo-e-dimensoes','a fonte não descreve viagem no tempo nem outras dimensões; há viagem entre planetas',PL)
R('divindades','a fonte não descreve deuses',W)
R('especies','humanos, devilukeanos, memorzianos, charmianos, flayme, uma planta de Plantas, gaamanos, armas vivas, um fantasma e robôs',PL)
L.gravar({"id":"to-love-ru","formato":1,"nome":"To Love-Ru","criadores":["Saki Hasemi","Kentaro Yabuki"],"generos":["comedia","romance","ficcao-cientifica"],"tags":["alienigenas","escola","comedia-romantica"],
 "obras":[{"id":"manga","titulo":"To Love-Ru (mangá, 18 volumes)","tipo":"manga","anos":"2006–2009","cont":"manga"},{"id":"darkness","titulo":"To Love-Ru Darkness (mangá, 18 volumes)","tipo":"manga","anos":"2010–2017","cont":"manga"},
  {"id":"anime-2008","titulo":"To Love-Ru (anime, 26 episódios)","tipo":"anime","anos":"2008","cont":"anime-2008"},{"id":"motto","titulo":"Motto To Love-Ru","tipo":"anime","anos":"2010","cont":"motto"},
  {"id":"darkness-anime","titulo":"To Love-Ru Darkness e Darkness 2nd (anime)","tipo":"anime","anos":"2012–2015","cont":"darkness-anime"},{"id":"ovas","titulo":"OVAs de To Love-Ru e Darkness","tipo":"anime","anos":"2009–2017","cont":"ovas"}],
 "continuidades":[{"id":"manga","nome":"mangá (To Love-Ru e Darkness)","canonicidade":"principal"}]+[{"id":"anime-2008","nome":"anime de 2008","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-anime-2008"],"nota":"a maior parte da temporada é original do anime"}]+[{"id":c,"nome":n,"canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":EP,"nota":nota}} for c,n,nota in [('motto','Motto To Love-Ru','a partir daqui o anime segue o mangá à risca'),('darkness-anime','anime de Darkness','adapta a continuação Darkness; as OVAs se passam depois de Motto'),('ovas','OVAs','histórias paralelas lançadas com volumes do mangá')]],
 "referencias":{"arcos":["O noivado acidental","O arco da Darkness"],"fonte":W,"personagensNomeados":35,"personagensNomeadosNota":"o elenco da lista de personagens da Wikipedia"}})
