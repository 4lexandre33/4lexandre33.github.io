# Lote Kamen Rider Ex-Aid (2016–2017) (CB-D41). Fontes: Wikipedia e lista de personagens.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-ex-aid'; LC='wp-kr-ex-aid-personagens'
L=KRL('kamen-rider-ex-aid','Kamen Rider Ex-Aid',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Ex-Aid','Kamen Rider Ex-Aid — Wikipedia','heisei','2016–2017')
L.src(LC,'List of Kamen Rider Ex-Aid characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Kamen_Rider_Ex-Aid_characters')
L.plano('mundo-jogo','Mundo do Jogo','o reino digital dos Bugsters',LC)
L.lei('doenca-jogo','Doença do Jogo','a infecção pelo Vírus Bugster',LC)
L.esp('bugster','Bugster','monstro consciente nascido do vírus',LC)
L.sis('poderes-kamen-rider-ex-aid','Gamer Driver e Gashats','níveis de jogo',['o Gashat no Gamer Driver começa no Nível 1','o Level Up leva ao Nível 2, e Gashats especiais liberam formas mais fortes'],['quem usa precisa ser imune ao vírus','os Proto Gashats são instáveis e ferem quem usa','o Muteki Mode dura só 10 segundos'],['Nível 1','Nível 2','Muteki'],LC)
L.lugar('hospital-seito','Hospital Universitário Seito',f=LC); L.lugar('cr','CR (Sala Ciberneural)',f=LC); L.lugar('genm','Genm Corp.',f=LC); L.lugar('next-genome','Instituto Next Genome',f=LC); L.lugar('machina','Machina Vision',f=LC)
for i,n,l in [('cr-org','CR',['haima']),('genm-org','Genm Corp.',['kuroto']),('bugsters-org','os Bugsters',['parado'])]: L.org(i,n,None,l,LC)
L.fem=set('poppy saki lovrica nico sakurako'.split())
L.elenco([('emu','Emu Hojo (Ex-Aid)','herói',['cr-org']),('parado','Parado','neutro',['bugsters-org'],'bugster'),('kuroto','Kuroto Dan (Genm)','vilão',['genm-org']),('masamune','Masamune Dan (Cronus)','vilão',['genm-org']),('hiiro','Hiiro Kagami (Brave)','herói',['cr-org']),('taiga','Taiga Hanaya (Snipe)','herói',[]),('poppy','Poppy Pipopapo','aliado',['cr-org'],'bugster'),('kiriya','Kiriya Kujo (Lazer)','herói',[]),('saki','Saki Momose','aliado',[]),('graphite','Graphite','vilão',['bugsters-org'],'bugster'),
 ('lovrica','Lovrica','vilão',['bugsters-org'],'bugster'),('gamedeus','Gamedeus','vilão',['bugsters-org'],'bugster'),('nico','Nico Saiba','aliado',[]),('hinata','Kyotaro Hinata','aliado',[]),('haima','Haima Kagami','aliado',['cr-org']),('koboshi','Tsukuru Koboshi','neutro',['genm-org']),('nagumo','Kagenari Nagumo','vilão',[]),('sakurako','Sakurako Dan','neutro',[]),('zaizen','Michihiko Zaizen','vilão',[]),('kiyonaga','Kiyonaga Hojo','neutro',[])],[S,LC])
L.ev('ev-infeccao','dezesseis anos antes, Kuroto infecta o pequeno Emu com o Vírus Bugster, que cria o alter ego Parado',1,'era-antes',part=['kuroto','emu','parado'],gat=['segredo-guardado','maldicao'],f=LC)
L.linha('A medicina contra os Bugsters',[
 ('ev-genome','cientistas do Instituto Next Genome raptam Emu para tirar o vírus para Kuroto; Parado se separa dele, e Emu segue a medicina',['emu','parado','zaizen'],['segredo-de-familia','perda-de-memoria'],'next-genome'),
 ('ev-cr','a CR do Hospital Seito desenvolve Gamer Drivers e Gashats para que médicos imunizados virem Kamen Riders',['emu','hiiro','haima','poppy'],['grupo-formado','escola-de-herois'],'cr'),
 ('ev-dia-zero','no Dia Zero, a mãe de Kuroto, Sakurako, morre infectada; Kuroto provoca o surto e culpa Masamune',['kuroto','sakurako','masamune'],['epidemia','morte-de-quem-cuidava'],None,[('sakurako','vivo',False)]),
 ('ev-saki','Saki Momose morre quando o Bugster Graphite sai dela; Taiga não consegue salvá-la',['saki','graphite','taiga','hiiro'],['morte-do-amor','culpa-por-morte'],None,[('saki','vivo',False)]),
 ('ev-kiriya','Kuroto mata Kiriya Kujo, que quase o desmascara, e cria o jogo Kamen Rider Chronicle para reviver Sakurako',['kuroto','kiriya'],['assassinato-testemunhado','jogo-mortal-anunciado'],'genm',[('kiriya','vivo',False)]),
 ('ev-chronicle','Masamune toma o Chronicle, e Gamedeus vira o chefe final',['masamune','gamedeus','nico'],['golpe-de-estado','jogo-mortal-anunciado']),
 ('ev-kuroto','Parado mata Kuroto; depois Poppy o revive como Bugster',['parado','kuroto','poppy'],['inimigo-volta','renascer-com-memorias'],None,[('kuroto','vivo',False),('kuroto','vivo',True)]),
 ('ev-masamune','Emu, Parado e Poppy vencem Masamune; Poppy e Parado se sacrificam, e Masamune morre pelas próprias mãos',['emu','parado','poppy','masamune'],['sacrificio-por-ele','lider-cai'],None,[('masamune','vivo',False)])],[S,LC])
g=L.gat
g('medico-heroi','o médico herói',3,'os heróis são médicos que curam doentes vencendo os monstros dentro deles',['epidemia','escola-de-herois'],['ev-cr'])
g('alter-ego-virus','o alter ego vírus',3,'o vírus dentro do herói vira uma pessoa e um rival',['maldicao','rival-de-infancia'],['ev-infeccao','ev-genome'])
g('jogo-mortal-real','o jogo mortal real',3,'um jogo de realidade aumentada mata quem perde',['jogo-mortal-anunciado'],['ev-kiriya','ev-chronicle'])
g('pai-e-filho-viloes','pai e filho vilões',3,'pai e filho disputam o controle do desastre que causaram',['golpe-de-estado','segredo-de-familia'],['ev-dia-zero','ev-chronicle'])
g('vilao-que-volta-como-virus','o vilão que volta como vírus',3,'o vilão morto volta como o próprio monstro que criou',['inimigo-volta'],['ev-kuroto'])
L.entrada('residente-seito','ser médico residente no Hospital Seito',['insercao','reencarnacao'],'ev-cr')
L.entrada('ride-player','ser um jogador do Kamen Rider Chronicle',['insercao'],'ev-chronicle')
L.entrada('corpo-de-emu','ser Emu Hojo como estagiário',['transmigracao'],'ev-cr',corpo='emu')
L.termos([('virus-bugster','Vírus Bugster','Bugster Virus','vírus de computador que causa a Doença do Jogo'),('bugster-t','Bugster','Bugster','monstro nascido do vírus'),('doenca-t','Doença do Jogo','Game Disease','a infecção'),('gamer-driver','Gamer Driver','Gamer Driver','o cinto de transformação'),('rider-gashat','Rider Gashat','Rider Gashat','cartucho que dá poder aos Riders'),('chronicle-t','Kamen Rider Chronicle','Kamen Rider Chronicle','jogo mortal de realidade aumentada'),('dia-zero-t','Dia Zero','Zero Day','o primeiro surto em massa'),
 ('area-jogo','Área de Jogo','Game Area','campo digital com itens'),('item-energia','Item de Energia','Energy Item','reforço escondido na Área de Jogo'),('gashacon','Gashacon Weapon','Gashacon Weapon','arma de várias formas'),('level-up','Level Up','Level Up','a subida do Nível 1 ao 2'),('stage-select','Stage Select','Stage Select','muda o lugar da luta'),('critical-strike','Critical Strike','Critical Strike','golpe final'),('kimewaza','Kimewaza Slot Holder','Kimewaza Slot Holder','aparelho dos golpes finais'),('bugster-union','Bugster Union','Bugster Union','forma gigante de um hospedeiro'),
 ('proto-gashat','Proto Gashat','Proto Gashat','cartucho protótipo instável'),('ride-player-t','Ride-Player','Ride-Player','civil que joga o Chronicle'),('gashatrophy','Gashatrophy','Gashatrophy','item colecionável do Chronicle'),('muteki','Muteki Mode','Muteki Mode','invencibilidade com tempo limitado'),('buggle-driver','Buggle Driver','Buggle Driver','cinto baseado em Bugster'),('pause','Pausa e Reinício','Pause and Reset','os poderes de tempo de Cronus')],[S,LC])
regras(L,{'sobrenatural':'não; os Bugsters nascem de um vírus de computador que infecta pessoas','fonte-do-poder':'os Gashats inseridos no Gamer Driver, por médicos imunizados contra o vírus',
 'aquisicao':'a CR dá Gamer Drivers e Gashats a médicos imunizados','custo':'os Proto Gashats ferem quem usa; quem sai do Chronicle arrisca perder dados ou morrer','limites':'é preciso imunidade ao vírus; o Muteki Mode dura 10 segundos; os anticorpos incompletos de Taiga limitam o poder de Cronus',
 'quem-pode':'quem é imune ao Vírus Bugster','heranca':'Parado nasce do vírus dentro de Emu; o vírus de Emu foi criado sem querer pelo pai dele','tecnologia':'Gamer Drivers, Gashats, a Área de Jogo e o jogo Chronicle',
 'morte':'Kuroto morre e volta como Bugster; Saki, Kiriya, Sakurako e Masamune morrem; Poppy e Parado se sacrificam','tempo-e-dimensoes':'há o Mundo do Jogo digital; Cronus pausa e reinicia o tempo','divindades':'a fonte não descreve deuses; Gamedeus é o chefe final do jogo','especies':'humanos e Bugsters'},[S,LC])
L.nomeados(20); L.fechar()
