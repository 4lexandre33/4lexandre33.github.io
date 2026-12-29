# Lote Shinmai Maou no Testament (CE-D28). Inclui o anime, Burst e os Burst Specials, tratados como uma só franquia.
# Light novels de Tetsuto Uesu como continuidade principal; anime, Departures e especiais como secundárias.
# Obra com conteúdo sexual explícito ligado ao contrato: aqui só fatos de enredo, sem descrição física e sem nenhuma situação sexual;
# as protagonistas são colegiais.
# Fontes: Wikipedia (obra e episódios), TV Tropes e Anime News Network.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-shinmai-maou'; WE='wp-shinmai-episodios'; TT='tvtropes-shinmai-maou'; ANN='ann-shinmai-maou'
L=Lote('shinmai-maou-no-testament','contrato-mestre-servo',W)
L.src(W,'The Testament of Sister New Devil — Wikipedia','https://en.wikipedia.org/wiki/The_Testament_of_Sister_New_Devil')
L.src(WE,'List of The Testament of Sister New Devil episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_The_Testament_of_Sister_New_Devil_episodes')
L.src(TT,'The Testament of Sister New Devil — TV Tropes (obra e personagens)','https://www.tvtropes.org/pmwiki/pmwiki.php/Literature/TheTestamentOfSisterNewDevil')
L.src(ANN,'The Testament of Sister New Devil — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=16888')
L.era('era-vila','A Vila dos Heróis','antes-da-obra',1,'Basara cresce no clã dos heróis; quando um espírito maligno ameaça Yuki, o Banishing Shift dele sai de controle e abre uma cratera',W)
L.era('era-irmas','As irmãs demônias','obra',2,'o pai de Basara se casa de novo e ele ganha duas meias-irmãs, Mio e Maria, perseguidas por demônios e heróis',[WE,ANN])
L.plano('terra','Japão de hoje','onde Basara mora',W); L.plano('reino-demonio','o Reino Demoníaco','onde acontece o torneio para proteger Mio',WE)
L.lei('lei-contrato','o contrato de mestre e servo','um contrato mágico liga mestre e servo, permite saber onde o outro está e pune a deslealdade do servo; quanto maior o nível, mais forte o grupo',[W,TT])
for i,n,d in [('humano','humano',None),('demonio','demônio',None),('sucubo','súcubo',None),('heroi','herói',None)]: L.esp(i,n,d,[W,TT])
L.sis('contrato-mestre-servo','contrato e poderes','contrato',['o contrato de mestre e servo fortalece mestre e servos','Basara tem o Banishing Shift, que apaga o que toca','Mio herdou o poder do antigo Lorde Demônio'],['deslealdade do servo traz punição'],['mestre','servo','herói','Lorde Demônio'],[W,TT,WE])
for i,n in [('casa-toujou','a casa dos Toujou'),('escola','a escola de Basara'),('enfermaria','a enfermaria'),('vila-herois','a Vila dos Heróis'),('reino-l','o Reino Demoníaco'),('cratera','a cratera')]: L.lugar(i,n,None,f=[W,WE])
for i,n,lid in [('toujou','casa Toujou',['basara']),('herois','clã dos heróis',['jin']),('faccao-leohart','facção do atual Lorde Demônio',['leohart']),('faccao-ramsus','facção moderada',['ramsus'])]: L.org(i,n,None,lid,[W,WE,TT])
L.fem=set('mio maria yuki kurumi zest chisato lukia liala shella'.split())
p=L.p
p('basara','Basara Toujou','protagonista',['toujou','herois'],['Banishing Shift'],[('meia-irmã','mio'),('amiga de infância','yuki')],tracos=['ex-membro do clã dos heróis','decide proteger as meias-irmãs em vez de abandoná-las'],f=[W,WE])
p('mio','Mio Naruse','protagonista',['toujou'],['magia de fogo','poder do antigo Lorde Demônio'],tracos=['princesa demônia, herdeira do antigo Lorde Demônio'],esp='demonio',f=[W,TT])
p('maria','Maria Naruse','aliada',['toujou'],['magia de súcubo'],tracos=['guarda de Mio; firma o contrato ao contrário, com Basara de mestre','depois é forçada a trair Mio para Zolgia'],esp='sucubo',f=[W,TT])
p('yuki','Yuki Nonaka','aliada',['toujou','herois'],['espada espiritual Sakuya'],[('irmã','kurumi')],tracos=['amiga de infância de Basara, a segunda a firmar contrato com ele'],esp='heroi',f=W)
p('kurumi','Kurumi Nonaka','aliada',['herois'],['magia de água'],esp='heroi',f=[W,TT]); p('zest','Zest','aliada',['toujou'],[],tracos=['criada para combate; serve Zolgia antes de mudar de lado'],esp='demonio',f=[TT,WE])
p('jin','Jin Toujou','família',['herois'],[],tracos=['pai de Basara'],f=[ANN,WE]); p('chisato','Chisato Hasegawa','neutra',[],[],tracos=['enfermeira da escola que aconselha Basara'],f=[WE,ANN])
p('takigawa','Yahiro Takigawa','neutro',['faccao-leohart'],[],tracos=['colega de Basara'],esp='demonio',f=ANN)
p('zolgia','Zolgia','vilão',[],[],tracos=['demônio que sente os pensamentos dos servos mais fortes'],esp='demonio',f=[TT,ANN])
p('leohart','Leohart','antagonista',['faccao-leohart'],[],tracos=['o atual Lorde Demônio'],esp='demonio',f=WE); p('ramsus','Ramsus','neutro',['faccao-ramsus'],[],esp='demonio',f=ANN)
p('lukia','Lukia','neutra',[],[],f=ANN); p('liala','Liala','neutra',[],[],f=ANN); p('sakazaki','Mamoru Sakazaki','neutro',[],[],f=ANN); p('takashi','Takashi Hayase','rival',['herois'],[],esp='heroi',f=ANN); p('shella','Shella','neutra',[],[],f=TT)
for a,(i,n) in enumerate([('arco-irmas','As novas irmãs'),('arco-zolgia','Zolgia e Zest'),('arco-torneio','O torneio no Reino Demoníaco')]): L.arco(i,n,a+1,'ln',[],f=[W,WE,TT])
ev=L.ev
ev('ev-cratera','vendo um espírito maligno ameaçar Yuki, Basara perde o controle do Banishing Shift e abre uma grande cratera',1,'era-vila',None,['basara','yuki'],'cratera',gat=['despertar-na-crise','culpa-por-morte'],f=W)
ev('ev-irmas','o pai de Basara se casa de novo, e ele ganha as meias-irmãs Mio e Maria',10,'era-irmas','arco-irmas',['basara','mio','maria','jin'],'casa-toujou',causas=['ev-cratera'],gat=['familia-adotiva','estrangeiro-chega'],f=[ANN,WE])
ev('ev-contrato','Mio tenta forçar um contrato com Basara, mas Maria o faz ao contrário, com Basara de mestre',11,'era-irmas','arco-irmas',['mio','maria','basara'],'casa-toujou',causas=['ev-irmas'],gat=['pacto-de-vinculo','plano-falha'],f=[W,WE])
ev('ev-expulsa','Basara expulsa Mio e Maria de casa sem saber da situação delas e depois decide protegê-las',12,'era-irmas','arco-irmas',['basara','mio','maria'],'casa-toujou',causas=['ev-contrato'],gat=['dever-contra-desejo','reconciliacao'],f=[TT,ANN])
ev('ev-escola','na escola, a maldição de Mio a deixa exausta; Chisato aconselha Basara a escolher bem amigos e inimigos',13,'era-irmas','arco-irmas',['mio','basara','chisato'],'enfermaria',causas=['ev-expulsa'],gat=['encontro-com-mentor','maldicao'],f=WE)
ev('ev-yuki','Yuki ameaça Mio; o clã dos heróis passa a ordem de matar Mio',14,'era-irmas','arco-irmas',['yuki','mio','basara'],'escola',causas=['ev-escola'],gat=['ordem-imoral','amigo-feito-inimigo'],f=[WE,TT])
ev('ev-takashi','com poder novo, Basara e Mio enfrentam Takashi e Kurumi, que querem eliminá-la',15,'era-irmas','arco-irmas',['basara','mio','takashi','kurumi'],'escola',causas=['ev-yuki'],gat=['duelo-decisivo','despertar-de-poder'],f=TT)
ev('ev-nonaka','as irmãs Nonaka mudam de lado depois de lutar contra Basara; Yuki firma contrato com ele',20,'era-irmas','arco-zolgia',['yuki','kurumi','basara'],'casa-toujou',causas=['ev-takashi'],gat=['aliado-improvavel','pacto-de-vinculo'],f=[TT,W])
ev('ev-maria-trai','Maria é forçada a trair Mio para Zolgia',21,'era-irmas','arco-zolgia',['maria','mio','zolgia'],'reino-l',causas=['ev-nonaka'],gat=['traicao-de-amigo','chantagem'],f=TT)
ev('ev-barreira','Basara desfaz a barreira de Zolgia que bloqueava o rastreio do contrato, com Yuki por perto',22,'era-irmas','arco-zolgia',['basara','yuki','zolgia'],'reino-l',causas=['ev-maria-trai'],gat=['invasao','plano-falha'],f=TT)
ev('ev-zest','Basara impede Zolgia de matar Zest, que muda de lado',23,'era-irmas','arco-zolgia',['basara','zolgia','zest'],'reino-l',causas=['ev-barreira'],gat=['aliado-improvavel','inimigo-ferido-a-merce'],f=TT)
ev('ev-zolgia-cai','Zolgia é derrotado',24,'era-irmas','arco-zolgia',['zolgia','basara'],'reino-l',causas=['ev-zest'],gat=['primeira-vitoria'],incerto=True,f=TT)
ev('ev-torneio','Basara, Mio, Maria, Yuki, Kurumi e Zest entram num torneio no Reino Demoníaco para proteger Mio',30,'era-irmas','arco-torneio',['basara','mio','maria','yuki','kurumi','zest'],'reino-l',causas=['ev-zolgia-cai'],gat=['torneio','viagem-obrigatoria'],f=WE)
ev('ev-faccoes','o torneio opõe a facção do atual Lorde Demônio à facção moderada de Ramsus',31,'era-irmas','arco-torneio',['leohart','ramsus','basara'],'reino-l',causas=['ev-torneio'],gat=['clas-inimigos','lealdade-dividida'],f=[WE,ANN])
ev('ev-leohart','Basara e os outros enfrentam o atual Lorde Demônio, Leohart',32,'era-irmas','arco-torneio',['basara','leohart','mio'],'reino-l',causas=['ev-faccoes'],gat=['duelo-decisivo','rival-mais-forte'],f=WE)
ev('ev-casamento','no fim do volume 7, Basara está num casamento de fato com Mio, Yuki e Zest',33,'era-irmas','arco-torneio',['basara','mio','yuki','zest'],'casa-toujou',causas=['ev-leohart'],gat=['varios-pretendentes','festa-ou-celebracao'],f=TT)
ev('ev-jin','Jin Toujou é o pai de Basara',34,'era-irmas','arco-torneio',['jin','basara'],'reino-l',causas=['ev-casamento'],gat=['pai-lendario-ausente','reencontro'],incerto=True,f=ANN)
g=L.gat
g('irmas-demonias','as irmãs demônias',3,'o rapaz ganha meias-irmãs que são demônias perseguidas',['familia-adotiva','estrangeiro-chega'],['ev-irmas'])
g('contrato-invertido','o contrato invertido',3,'a demônia tenta prender o rapaz num contrato e acaba presa a ele',['pacto-de-vinculo','plano-falha'],['ev-contrato'])
g('heroi-exilado','o herói exilado',3,'o herói que perdeu o controle do poder deixa o clã e é caçado por ele',['culpa-por-morte','exilio'],['ev-cratera'])
g('amiga-de-infancia-cacadora','a amiga de infância caçadora',3,'a amiga de infância recebe ordem de matar a protegida do herói',['ordem-imoral','amigo-feito-inimigo'],['ev-yuki'])
g('torneio-no-inferno','o torneio no reino dos demônios',3,'o herói e as aliadas lutam num torneio do reino inimigo para proteger a irmã',['torneio','clas-inimigos'],['ev-torneio','ev-faccoes'])
L.entrada('colega-de-basara','ser colega de turma de Basara',['insercao','reencarnacao'],'ev-escola')
L.entrada('corpo-de-basara','ser Basara no dia em que as irmãs chegam',['transmigracao'],'ev-irmas',corpo='basara')
L.entrada('heroi-do-cla','ser membro do clã dos heróis',['insercao','transmigracao'],'ev-yuki',corpo='takashi')
for i,t,o,d,f in [('contrato-t','contrato de mestre e servo','master-servant contract','o laço mágico',W),('banishing','Banishing Shift','Banishing Shift','o poder de Basara',W),('sakuya','Sakuya','Sakuya','a espada de Yuki',W),('lorde-demonio','Lorde Demônio','Demon Lord','o governante dos demônios',WE),('vila-herois-t','Vila dos Heróis','Village of Heroes','o clã de Basara',W),
 ('cla-herois','clã dos heróis','hero clan','quem caça demônios',WE),('sucubo-t','súcubo','succubus','a espécie de Maria',W),('reino-t','Reino Demoníaco','Demon Realm','onde ocorre o torneio',WE),('maldicao-t','maldição','curse','o que pune a deslealdade',W),('espirito-maligno','espírito maligno','Evil Spirit','o que atacou Yuki',W),
 ('cratera-t','cratera','crater','o resultado do descontrole de Basara',W),('rastreio','rastreio','tracking','saber onde o outro está',W),('barreira','barreira','magical barrier','o bloqueio de Zolgia',TT),('nivel','nível do contrato','contract level','o que fortalece o grupo',TT),('faccao-moderada','facção moderada','moderate faction','a de Ramsus',WE),
 ('uesu','Tetsuto Uesu','Tetsuto Uesu','o autor',W),('nekosuke','Nekosuke Ōkuma','Nekosuke Ōkuma','o ilustrador',W),('sneaker','Kadokawa Sneaker Bunko','Kadokawa Sneaker Bunko','o selo',W),('production-ims','Production IMS','Production IMS','o estúdio do anime',W),('burst','Burst','Shinmai Maou no Testament Burst','a segunda temporada',WE),
 ('departures','Departures','Shinmai Maou no Testament Departures','o especial de 2018',W),('burst-specials','Burst Specials','Burst Specials','os especiais da segunda temporada',WE),('dual-flare','Dual Flare','Dual Flare','a dupla do encerramento',ANN),('meia-irma','meia-irmã','step-sister','Mio e Maria',ANN),('enfermeira','enfermeira','school nurse','Chisato',WE),
 ('torneio-t','torneio','tournament','no Reino Demoníaco',WE),('volume-7','volume 7','volume 7','onde o casamento de fato aparece',TT),('fogo','magia de fogo','fire magic','a de Mio',TT),('agua','magia de água','water magic','a de Kurumi',TT),('antigo-lorde','antigo Lorde Demônio','former Demon Lord','o pai de Mio',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: demônios, heróis, espíritos e magia',W)
R('fonte-do-poder','o contrato de mestre e servo, a magia dos demônios e o Banishing Shift de Basara',[W,TT],sistemas=['contrato-mestre-servo'])
R('aquisicao','por nascimento no clã dos heróis ou entre os demônios; o contrato aumenta a força',[W,TT])
R('custo','a deslealdade do servo é punida pelo contrato; o Banishing Shift fora de controle destruiu uma área',[W,TT])
R('limites','Mio tem menos treino que as outras; a fonte não fixa outros limites gerais',TT)
R('quem-pode','demônios, heróis e quem firma o contrato',W)
R('heranca','Mio herdou o poder do antigo Lorde Demônio',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva, sem volta registrada',W)
R('tempo-e-dimensoes','há o Reino Demoníaco, outra dimensão',WE)
R('divindades','há referências a deuses; a fonte não detalha',TT)
R('especies','humanos, heróis, demônios e súcubos',[W,TT])
L.gravar({"id":"shinmai-maou-no-testament","formato":1,"nome":"Shinmai Maou no Testament","criadores":["Tetsuto Uesu"],"generos":["acao","fantasia"],"tags":["demonios","contrato","ecchi"],
 "obras":[{"id":"ln","titulo":"Shinmai Maou no Testament (light novels)","tipo":"light-novel","anos":"2012–2020","cont":"ln"},{"id":"anime","titulo":"Shinmai Maou no Testament (anime)","tipo":"anime","anos":"2015","cont":"anime"},{"id":"burst","titulo":"Shinmai Maou no Testament Burst (anime)","tipo":"anime","anos":"2015","cont":"anime"},{"id":"burst-specials","titulo":"Burst Specials","tipo":"especial","anos":"2016","cont":"anime"},{"id":"departures","titulo":"Departures (OVA)","tipo":"ova","anos":"2018","cont":"anime"}],
 "continuidades":[{"id":"ln","nome":"light novels","canonicidade":"principal"},{"id":"anime","nome":"anime, Burst, especiais e Departures","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WE,"nota":"Burst adapta do quarto ao sétimo volume"}}],
 "referencias":{"arcos":["As novas irmãs","Zolgia e Zest","O torneio no Reino Demoníaco"],"fonte":W,"personagensNomeados":17,"personagensNomeadosNota":"Wikipedia, TV Tropes e ANN"}})
