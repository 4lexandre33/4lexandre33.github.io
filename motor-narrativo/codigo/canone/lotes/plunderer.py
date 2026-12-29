# Lote Plunderer (CE-D11). Mangá de Suu Minazuki como continuidade principal; anime de 2020 como secundária.
# Só fatos de enredo, nada sexualizado; Hina é adolescente: sem descrição física.
# Fontes: Wikipedia (obra e episódios), Anime News Network e Anibase (fichas de personagens).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-plunderer'; WE='wp-plunderer-episodios'; ANN='ann-plunderer'; AB='anibase-plunderer'
L=Lote('plunderer','count',W)
L.src(W,'Plunderer (manga) — Wikipedia','https://en.wikipedia.org/wiki/Plunderer_(manga)')
L.src(WE,'List of Plunderer episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_Plunderer_episodes')
L.src(ANN,'Plunderer — Anime News Network (enciclopédia e resenhas)','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=20675')
L.src(AB,'Plunderer — Anibase','https://anibase.net/en/anime/1D2al/Plunderer')
L.era('era-japao','O Japão antes da Guerra do Abandono','antes-da-obra',1,'300 anos antes, no Japão, jovens de uma escola militar experimental viram os Ases da Guerra do Abandono',[AB,WE])
L.era('era-alcia','Alcia, ano 305','obra',2,'no ano 305 do calendário de Alcia, cada pessoa tem um Count no corpo',[ANN,W])
L.plano('alcia','Alcia','o mundo dos Counts',W); L.plano('abismo','o Abismo','para onde vai quem chega a Count zero',[W,WE]); L.plano('japao','o Japão de 300 anos atrás','com tecnologia muito superior à de Alcia',[WE,AB])
L.lei('lei-count','o Count','todo habitante de Alcia tem um número no corpo; Count mais alto dá mais autoridade, e quem chega a zero é puxado para o Abismo',[WE,W])
for i,n,d in [('humano','humano',None),('as','Ás','humano modificado por cirurgia genética')]: L.esp(i,n,d,[W,AB])
L.sis('count','Counts, Ballots e Ases','numero',['cada Count mede uma coisa diferente, como quilômetros andados ou dúvidas','num duelo, o vencedor toma o Count do perdedor','os Ases têm um segundo Count, de estrela branca, e uma habilidade'],['Count zero leva ao Abismo'],['Ás','Ballot original','Count negativo'],[W,AB,WE])
for i,n in [('irinis','o banho público de Irinis'),('fieni','Fieni, cidade natal de Hina'),('taverna','a taverna móvel de Nana'),('linden','a cidade de Linden'),('escola-militar','a escola militar experimental'),('capital','a capital de Alcia')]: L.lugar(i,n,None,f=[WE,AB])
for i,n,lid in [('exercito','Exército Real de Alcia',['alan']),('ases','os Ases',['licht']),('althing','o Althing',['schmelman'])]: L.org(i,n,None,lid,[W,AB])
L.fem=set('hina nana lynn tsukina mizuka pelmo'.split())
p=L.p
p('licht','Licht Bach (Rihito Sakai)','protagonista',['ases'],['velocidade','espada','ler mentes'],[('par','hina'),('irmão adotivo','tokikaze')],tracos=['mascarado de Count -999 que é um Ás lendário','órfão criado pela família Sakai há mais de 300 anos'],esp='as',f=[W,AB])
p('hina','Hina Farrow','protagonista',[],['Ballot original'],[('mãe','tsukina')],tracos=['viajante cujo Count conta centenas de quilômetros andados'],f=[W,WE,AB])
p('nana','Nana Bassler','aliada',['ases'],['enviar pessoas ao passado'],tracos=['dona da taverna móvel; a primeira sobrevivente da cirurgia dos Ases'],esp='as',f=[W,WE])
p('lynn','Lynn May','aliada',['exercito'],['controlar balas'],tracos=['oficial do exército que se apaixona por Licht'],esp='as',f=[WE,AB])
p('jail','Jail Murdoch','aliado',['exercito'],[],tracos=['primeiro-tenente rígido; Count real 12.500, disfarçado de 900'],f=[W,WE])
p('pele','Pele Poporo (Gespenst Zerlegen)','aliado',['exercito'],[],tracos=['sargento que gosta de Lynn'],f=[AB,ANN])
p('alan','Alan','neutro',['exercito','ases'],[],tracos=['comandante supremo do exército, um Ás com três Ballots originais'],esp='as',f=AB)
p('tokikaze','Tokikaze Sakai','antagonista',['ases'],[],[('irmão adotivo','licht')],tracos=['o "Rei dos Abatidos"; viveu 300 anos na superfície e invadiu Alcia antes de buscar a paz'],esp='as',f=AB)
p('mizuka','Mizuka Sonohara','neutra',['ases'],[],esp='as',f=AB); p('taketora','Taketora Doan','antagonista',['althing'],[],tracos=['general das Forças Especiais'],esp='as',f=AB)
p('schmelman','Schmelman Bach','vilão',['althing'],[],f=AB); p('tsukina','Tsukina','família',[],[],tracos=['mãe de Hina, puxada para o Abismo'],f=WE); p('pelmo','Pelmo','neutra',[],[],f=WE); p('alexandrov','Alexandrov','neutro',['ases'],[],esp='as',f=AB)
for a,(i,n) in enumerate([('arco-as','O Ás lendário'),('arco-passado','A viagem ao passado e o Althing')]): L.arco(i,n,a+1,'manga',[],f=[WE,AB])
ev=L.ev
ev('ev-escola','300 anos antes, no Japão, Rihito Sakai e colegas entram numa escola militar experimental',1,'era-japao',None,['licht','tokikaze','mizuka'],'escola-militar',gat=['escola-de-herois','projeto-secreto'],f=AB)
ev('ev-guerra','os Ases põem fim à Guerra do Abandono',2,'era-japao',None,['licht','tokikaze','alan'],'escola-militar',causas=['ev-escola'],gat=['grande-guerra-final'],f=W)
ev('ev-tsukina','a mãe de Hina chega a Count zero e é puxada para o Abismo, pedindo que ela ache o Ás lendário',10,'era-alcia','arco-as',['tsukina','hina'],'fieni',causas=['ev-guerra'],muda=[('tsukina','vivo',False)],gat=['morte-de-quem-cuidava','missao-recebida'],f=[WE,W])
ev('ev-irinis','depois de cinco anos, Hina chega a Irinis e conhece Licht e Nana',11,'era-alcia','arco-as',['hina','licht','nana'],'irinis',causas=['ev-tsukina'],gat=['encontro-com-mentor','estrangeiro-chega'],f=WE)
ev('ev-impostor','Licht, Ás de estrela branca, salva Hina de um falso Ás do exército, mas diz não ser quem ela procura',12,'era-alcia','arco-as',['licht','hina'],'irinis',causas=['ev-irinis'],gat=['identidade-dupla','despertar-na-crise'],f=[W,WE])
ev('ev-lynn','Licht conhece Lynn, e Jail chega à cidade dela',13,'era-alcia','arco-as',['licht','lynn','jail'],'capital',causas=['ev-impostor'],gat=['primeiro-encontro-com-rival'],f=WE)
ev('ev-jail','Jail revela o Count real de 12.500 e encurrala Licht em velocidade',14,'era-alcia','arco-as',['jail','licht','lynn'],'capital',causas=['ev-lynn'],gat=['rival-mais-forte','mascara-caida'],f=[WE,W])
ev('ev-linden','em Linden, Jail, Lynn e Pele acham a cidade aniquilada por algo desconhecido',15,'era-alcia','arco-as',['jail','lynn','pele'],'linden',causas=['ev-jail'],gat=['massacre-da-familia','misterio'],f=WE)
ev('ev-passado','Nana manda Jail, Lynn, Pele e Hina 300 anos ao passado, onde encontram o jovem Rihito',20,'era-alcia','arco-passado',['nana','jail','lynn','pele','hina','licht'],'escola-militar',causas=['ev-linden'],gat=['regressao-no-tempo','verdade-do-mundo'],f=[W,AB])
ev('ev-promessa','no passado, Hina promete nunca deixar Licht sozinho de novo',21,'era-alcia','arco-passado',['hina','licht'],'escola-militar',causas=['ev-passado'],gat=['juramento','declaracao'],f=W)
ev('ev-tokikaze','Tokikaze rouba Ballots e invade Alcia, depois recua e trabalha pela paz',22,'era-alcia','arco-passado',['tokikaze','licht'],'capital',causas=['ev-promessa'],gat=['invasao','reconciliacao'],incerto=True,f=AB)
ev('ev-althing','o grupo descobre a conspiração de 300 anos do Althing e a verdade sobre o Abismo',23,'era-alcia','arco-passado',['licht','hina','schmelman','taketora'],'capital',causas=['ev-tokikaze'],gat=['governo-mundial-esconde','identidade-do-vilao'],f=[W,AB])
ev('ev-escolha','graças a Hina, Jail, Lynn e Nana, Licht enxerga o erro do caminho que seguia',24,'era-alcia','arco-passado',['licht','hina','jail','lynn','nana'],'capital',causas=['ev-althing'],gat=['amadurecimento','pedido-de-perdao'],f=ANN)
g=L.gat
g('mundo-dos-numeros','o mundo dos números',3,'cada pessoa tem um número no corpo, e quem chega a zero é puxado para o abismo',['lei-injusta','morte-de-quem-cuidava'],['ev-tsukina'])
g('heroi-que-nega','o herói que se nega',3,'o mascarado bobo é o herói lendário, mas diz não ser quem a garota procura',['identidade-dupla','encontro-com-mentor'],['ev-impostor'])
g('volta-ao-passado','a volta ao passado',3,'os heróis são mandados ao passado e veem como o mundo foi feito',['regressao-no-tempo','verdade-do-mundo'],['ev-passado'])
g('irmao-adotivo-inimigo','o irmão adotivo inimigo',3,'o irmão de criação do herói passou séculos na superfície e volta para invadir',['amigo-feito-inimigo','invasao'],['ev-tokikaze'])
g('conselho-secreto','o conselho secreto',3,'um conselho governa o mundo e esconde a verdade sobre a origem dele',['governo-mundial-esconde','identidade-do-vilao'],['ev-althing'])
L.entrada('viajante-de-alcia','ser um viajante de Alcia no ano 305',['insercao','reencarnacao'],'ev-irinis')
L.entrada('corpo-de-licht','ser Licht quando Hina chega a Irinis',['transmigracao'],'ev-irinis',corpo='licht')
L.entrada('soldado-de-alcia','ser soldado sob o comando de Jail',['insercao','transmigracao'],'ev-lynn',corpo='pele')
for i,t,o,d,f in [('count-t','Count','Count','o número no corpo',W),('abismo-t','Abismo','Abyss','para onde vai quem chega a zero',W),('as-t','Ás','Ace','herói da Guerra do Abandono',W),('ballot','Ballot original','Original Ballot','um dos sete objetos que controlam os Counts',W),('guerra-abandono','Guerra do Abandono','Waste War','a guerra de 300 anos atrás',AB),
 ('alcia-t','Alcia','Alcia','o mundo da história',W),('calendario','calendário de Alcia','Alcian calendar','o ano 305',ANN),('estrela','estrela branca','white star','a marca do Count dos Ases',WE),('negativo','Count negativo','negative Count','o -999 de Licht',W),('duelo','duelo de Count','Count battle','o vencedor toma o Count do perdedor',AB),
 ('althing-t','Althing','Althing','o conselho que governa Alcia',W),('exercito-t','Exército Real','Alcian Royal Army','as forças de Alcia',W),('cirurgia','cirurgia dos Ases','Ace genetic surgery','o que criou os Ases',W),('sujeito-7','Sujeito de Teste nº 7','Test Subject no. 7','o nome de Nana na cirurgia',W),('abatidos','Rei dos Abatidos','King of the Shot-Down','o título de Tokikaze',AB),
 ('golpes-relampago','Ás dos Golpes Relâmpago','Ace of Flashing Strikes','o título de Licht',WE),('golpes-conscientes','Ás dos Golpes Conscientes','Ace of Conscious Strikes','o título de Nana',W),('red-baron','Barão Vermelho','Red Baron','o nome que a mãe de Hina usa',ANN),('taverna-t','taverna móvel','mobile tavern','o negócio de Nana',WE),('banho','banho público','foot bath','onde Hina conhece Licht',WE),
 ('irinis-t','Irinis','Irinis','a cidade do encontro',WE),('fieni-t','Fieni','Fieni','a cidade de Hina',WE),('linden-t','Linden','Linden','a cidade aniquilada',WE),('geektoys','GEEKTOYS','GEEKTOYS','o estúdio do anime',AB),('yen','Yen Press','Yen Press','a editora em inglês',ANN),
 ('shonen-ace','Monthly Shōnen Ace','Monthly Shōnen Ace','a revista',W),('21-volumes','21 volumes','21 volumes','o tamanho do mangá',AB),('countless','Countless days','Countless days','um encerramento do anime',WE),('mascara','máscara','mask','o disfarce de Licht',W),('minazuki','Suu Minazuki','Suu Minazuki','o autor',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','em parte: os Counts e o Abismo parecem sobrenaturais, mas a história revela uma origem tecnológica de 300 anos atrás',[W,AB])
R('fonte-do-poder','o Count de cada pessoa e, nos Ases, a cirurgia genética que dá uma habilidade',[W,AB],sistemas=['count'])
R('aquisicao','cada Count registra um aspecto da vida e sobe ou desce conforme o que mede, como quilômetros andados',W)
R('custo','perder o Count inteiro leva ao Abismo',W)
R('limites','Count zero leva ao Abismo; cada Count mede uma só coisa',[W,WE])
R('quem-pode','todos têm Count; só os Ases têm habilidades',W)
R('heranca','não há herança de Count registrada',W)
R('tecnologia','baixa em Alcia; muito alta no Japão de 300 anos atrás',[WE,AB])
R('morte','quem é puxado para o Abismo é tido como morto para sempre; a história revela mais sobre o Abismo',[W,ANN])
R('tempo-e-dimensoes','Nana manda pessoas ao passado com sua habilidade',W)
R('divindades','não há deuses',W)
R('especies','humanos e Ases modificados',W)
L.gravar({"id":"plunderer","formato":1,"nome":"Plunderer","criadores":["Suu Minazuki"],"generos":["acao","fantasia"],"tags":["counts","viagem-no-tempo","ecchi"],
 "obras":[{"id":"manga","titulo":"Plunderer (mangá, 21 volumes)","tipo":"manga","anos":"2014–2022","cont":"manga"},{"id":"anime","titulo":"Plunderer (anime, 24 episódios)","tipo":"anime","anos":"2020","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WE,"nota":"adapta a primeira metade do mangá"}}],
 "referencias":{"arcos":["O Ás lendário","A viagem ao passado e o Althing"],"fonte":W,"personagensNomeados":14,"personagensNomeadosNota":"Wikipedia e Anibase"}})
