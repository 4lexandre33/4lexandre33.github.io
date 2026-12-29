# Lote Eiyuu Kyoushitsu (CE-D22). Light novels de Shin Araki como continuidade principal; mangás e anime de 2023 como secundárias.
# Só fatos de enredo, nada sexualizado.
# Fontes: Wikipedia, Anime News Network e a wiki Fandom.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-eiyuu-kyoushitsu'; ANN='ann-eiyuu-kyoushitsu'; FD='fandom-eiyuu-kyoushitsu'; AT='apple-tv-eiyuu-kyoushitsu'
L=Lote('eiyuu-kyoushitsu','herois',W)
L.src(W,'Classroom for Heroes — Wikipedia','https://en.wikipedia.org/wiki/Classroom_for_Heroes')
L.src(ANN,'Classroom For Heroes (light novel) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=24761')
L.src(AT,'Classroom for Heroes — Apple TV','https://tv.apple.com/ca/show/hero-classroom/umc.cmc.2yfxy4qy52u9q615sqoat2egi')
L.src(FD,'Eiyuu Kyoushitsu Wiki','https://eiyuu-kyoushitsu.fandom.com/wiki/File:Heckert_GNU.svg')
L.era('era-lorde','O herói e o Lorde Demônio','antes-da-obra',1,'há muito tempo, um herói venceu o Lorde Demônio, e a Academia Rosewood foi criada para formar heróis',W)
L.era('era-rosewood','A Academia Rosewood','obra',2,'Blade, o antigo herói, entra na academia querendo uma vida comum e amigos',[W,ANN])
L.plano('reino','o reino','um mundo de fantasia com heróis, demônios e magia',W)
L.lei('lei-herois','os heróis','a Academia Rosewood só aceita quem tem mais potencial para ser herói',ANN)
for i,n,d in [('humano','humano',None),('demonio','demônio',None),('dragao','dragão',None)]: L.esp(i,n,d,[W,FD])
L.sis('herois','heróis e magia','magia',['os alunos treinam para ser heróis','Arnest herda a espada da casa Flaming','o rei cria um treino em realidade virtual'],['a espada amaldiçoada muda a cor do cabelo de quem a usa'],['herói','Imperatriz das Chamas','Lorde Demônio'],[W,FD])
for i,n in [('rosewood','a Academia Rosewood'),('castelo','o castelo do rei'),('casa-flaming','a casa Flaming'),('realidade-virtual','o treino em realidade virtual'),('vila','a capital')]: L.lugar(i,n,None,f=[W,FD])
for i,n,lid in [('rosewood-o','Academia Rosewood',['gilgamesh']),('flaming','casa Flaming',['arnest']),('amigos','grupo de amigos de Blade',['blade'])]: L.org(i,n,None,lid,[W,FD])
L.fem=set('arnest sophie claire yessica maria iona dione'.split())
p=L.p
p('blade','Blade','protagonista',['amigos'],['força de herói'],tracos=['antigo herói que venceu o Lorde Demônio e ficou perto da morte','quer fazer amigos e viver uma vida comum'],f=[W,ANN])
p('arnest','Arnest Flaming','protagonista',['flaming','rosewood-o'],['espada de fogo'],tracos=['melhor aluna, a "Imperatriz das Chamas"','o rei pede que ela guie Blade'],f=[W,ANN,FD])
p('sophie','Sophie','aliada',['amigos'],[],f=W); p('claire','Claire','aliada',['amigos'],[],f=W); p('yessica','Yessica','aliada',['amigos'],[],f=W)
p('maria','Maria (Mao)','aliada',['amigos'],[],tracos=['a filha do Lorde Demônio'],esp='demonio',f=W); p('iona','Iona','aliada',['amigos'],[],f=W)
p('clay','Clay','aliado',['amigos'],[],esp='dragao',f=W); p('kassim','Kassim','aliado',['amigos'],[],f=W); p('cuchulainn','Cú Chulainn','aliada',['rosewood-o'],[],f=W)
p('gilgamesh','Rei Gilgamesh','neutro',['rosewood-o'],[],tracos=['o rei que pede a Arnest que cuide de Blade'],f=[W,ANN]); p('dione','Dione','neutra',[],[],tracos=['antiga companheira de Blade'],f=AT)
p('asmodeus','Asmodeus','vilão',[],[],tracos=['demônio vencido por Arnest'],esp='demonio',f=FD)
for a,(i,n) in enumerate([('arco-chegada','A chegada de Blade'),('arco-amigos','Amigos e demônios')]): L.arco(i,n,a+1,'ln',[],f=[W,FD])
ev=L.ev
ev('ev-lorde','um herói vence o Lorde Demônio, e a Academia Rosewood é fundada',1,'era-lorde',None,['blade'],'castelo',gat=['guerra-acabou','escola-de-herois'],f=W)
ev('ev-morte','depois de vencer o Lorde Demônio, Blade fica à beira da morte e decide buscar uma vida comum',2,'era-lorde',None,['blade'],'castelo',causas=['ev-lorde'],gat=['aposentado-volta-a-ativa','amadurecimento'],f=W)
ev('ev-chegada','Blade entra em Rosewood e o rei pede a Arnest que o guie',10,'era-rosewood','arco-chegada',['blade','arnest','gilgamesh'],'rosewood',causas=['ev-morte'],gat=['convite-para-escola','missao-recebida'],f=[ANN,W])
ev('ev-rival','Arnest, irritada, quer que Blade seja expulso',11,'era-rosewood','arco-chegada',['arnest','blade'],'rosewood',causas=['ev-chegada'],gat=['desafio-de-rival','primeiro-encontro-com-rival'],f=W)
ev('ev-poder','Blade mostra um poder que rivaliza com o de Arnest',12,'era-rosewood','arco-chegada',['blade','arnest'],'rosewood',causas=['ev-rival'],gat=['identidade-dupla','rival-mais-forte'],f=ANN)
ev('ev-filha','Maria, a filha do Lorde Demônio, aparece na academia',13,'era-rosewood','arco-chegada',['maria','blade'],'rosewood',causas=['ev-poder'],gat=['estrangeiro-chega','verdadeira-origem'],f=W)
ev('ev-amigos','Blade faz amizade com Sophie, Claire, Yessica e os outros',14,'era-rosewood','arco-chegada',['blade','sophie','claire','yessica'],'rosewood',causas=['ev-filha'],gat=['grupo-formado','recrutar-companheiro'],f=W)
ev('ev-vr','o rei lança um treino em realidade virtual que abre uma briga entre Claire, Yessica, Clay e Kassim; Blade tenta reunir o grupo',20,'era-rosewood','arco-amigos',['gilgamesh','claire','yessica','clay','kassim','blade'],'realidade-virtual',causas=['ev-amigos'],gat=['grupo-dividido','reconciliacao'],f=W)
ev('ev-dione','Blade reencontra a antiga companheira Dione',21,'era-rosewood','arco-amigos',['blade','dione'],'vila',causas=['ev-vr'],gat=['reencontro'],f=AT)
ev('ev-espada','Arnest herda a espada amaldiçoada da casa Flaming, que muda a cor do cabelo de quem a usa',22,'era-rosewood','arco-amigos',['arnest'],'casa-flaming',causas=['ev-dione'],gat=['heranca','objeto-amaldicoado'],f=FD)
ev('ev-asmodeus','Arnest vence o demônio Asmodeus',23,'era-rosewood','arco-amigos',['arnest','asmodeus','blade'],'rosewood',causas=['ev-espada'],gat=['duelo-decisivo','primeira-vitoria'],f=FD)
ev('ev-epilogo','depois da vitória, Arnest volta à academia transformada, com outro penteado',24,'era-rosewood','arco-amigos',['arnest'],'rosewood',causas=['ev-asmodeus'],gat=['amadurecimento','era-mudou'],f=FD)
g=L.gat
g('heroi-aposentado','o herói aposentado',3,'o herói que salvou o mundo só quer amigos e uma vida comum',['aposentado-volta-a-ativa','convite-para-escola'],['ev-morte','ev-chegada'])
g('melhor-aluna-rival','a melhor aluna rival',3,'a primeira da escola recebe ordem de guiar o novato que a ameaça',['desafio-de-rival','missao-recebida'],['ev-rival'])
g('filha-do-inimigo','a filha do inimigo',3,'a filha do vilão derrotado vira colega do herói',['estrangeiro-chega','aliado-improvavel'],['ev-filha'])
g('espada-da-familia','a espada da família',3,'a herdeira recebe a espada amaldiçoada da casa',['heranca','objeto-amaldicoado'],['ev-espada'])
g('amigos-que-brigam','os amigos que brigam',3,'um treino novo divide o grupo e o herói tenta reuni-lo',['grupo-dividido','reconciliacao'],['ev-vr'])
L.entrada('aluno-de-rosewood','ser aluno de Rosewood quando Blade chega',['insercao','reencarnacao'],'ev-chegada')
L.entrada('corpo-de-blade','ser Blade no primeiro dia',['transmigracao'],'ev-chegada',corpo='blade')
L.entrada('amigo-de-blade','ser um dos amigos de Blade',['insercao','transmigracao'],'ev-amigos',corpo='kassim')
for i,t,o,d,f in [('rosewood-t','Academia Rosewood','Rosewood Academy','a escola de heróis',W),('lorde-t','Lorde Demônio','Demon Lord','o vilão vencido',W),('imperatriz','Imperatriz das Chamas','Empress of Flames','o apelido de Arnest',W),('heroi-t','herói','hero','o que os alunos querem ser',W),('rei-t','rei','king','quem governa e cuida da academia',ANN),
 ('flaming-t','casa Flaming','House of Flaming','a família de Arnest',FD),('espada-t','espada amaldiçoada','cursed sword','a herança de Arnest',FD),('vr','realidade virtual','virtual reality','o treino novo',W),('asmodeus-t','Asmodeus','Asmodeus','o demônio vencido',FD),('mao','Mao','Mao','outro nome de Maria',W),
 ('araki','Shin Araki','Shin Araki','o autor',W),('morisawa','Haruyuki Morisawa','Haruyuki Morisawa','o ilustrador',W),('actas','Actas','Actas','o estúdio do anime',W),('yen','Yen Press','Yen Press','a editora em inglês',W),('comikey','Comikey','Comikey','o mangá em inglês',W),
 ('hero-classroom','Hero Classroom','Hero Classroom','o título do mangá em inglês',W),('drama-cd','drama CD','drama CD','a adaptação em áudio',W),('dash-x','Dash X Bunko','Dash X Bunko','o selo das novels',W),('shueisha','Shueisha','Shueisha','a editora',W),('expulsao','expulsão','expulsion','o que Arnest quer para Blade',W),
 ('penteado','penteado','hairdo','a mudança de Arnest',FD),('cabelo-vermelho','cabelo vermelho','red hair','efeito da espada',FD),('transferido','aluno transferido','transfer student','Blade',ANN),('potencial','potencial','potential','o critério de entrada',ANN),('amizade','amizade','friendship','o que Blade busca',W),
 ('vida-comum','vida comum','ordinary life','o sonho de Blade',W),('sophie-t','série de Sophie','The Sophie Series','episódios do anime',W),('passaro-sagrado','pássaro sagrado','sacred bird','tema de um episódio',W),('general','general','general','tema de um episódio',W),('2023','2023','2023','o ano do anime',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: há um Lorde Demônio, demônios e heróis de poder enorme',W)
R('fonte-do-poder','o treino de herói e armas como a espada da casa Flaming; Blade tem a força de quem venceu o Lorde Demônio',[W,FD],sistemas=['herois'])
R('aquisicao','pelo treino na Academia Rosewood e por herança de família',[ANN,FD])
R('custo','a espada da casa Flaming é amaldiçoada e muda o cabelo de quem a usa',FD)
R('limites','a fonte não registra limites gerais',W)
R('quem-pode','a academia aceita os alunos com mais potencial para ser herói',ANN)
R('heranca','quem empunha a espada vira o próximo chefe da casa Flaming',FD)
R('tecnologia','fantasia com treino em realidade virtual',W)
R('morte','definitiva; Blade quase morreu depois da guerra',W)
R('tempo-e-dimensoes','não há viagem no tempo registrada',W)
R('divindades','não há deuses registrados',W)
R('especies','humanos, demônios e dragões',W)
L.gravar({"id":"eiyuu-kyoushitsu","formato":1,"nome":"Eiyuu Kyoushitsu","criadores":["Shin Araki"],"generos":["fantasia","comedia"],"tags":["academia","heroi-aposentado"],
 "obras":[{"id":"ln","titulo":"Eiyuu Kyoushitsu (light novels)","tipo":"light-novel","anos":"2015–","cont":"ln"},{"id":"manga","titulo":"Eiyuu Kyoushitsu (mangás)","tipo":"manga","anos":"2015–","cont":"ln"},{"id":"anime","titulo":"Classroom for Heroes (anime, 12 episódios)","tipo":"anime","anos":"2023","cont":"anime"}],
 "continuidades":[{"id":"ln","nome":"light novels e mangás","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"adapta o começo das novels"}}],
 "referencias":{"arcos":["A chegada de Blade","Amigos e demônios"],"fonte":W,"personagensNomeados":13,"personagensNomeadosNota":"Wikipedia e Fandom"}})
