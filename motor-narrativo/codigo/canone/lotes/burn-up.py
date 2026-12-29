# Lote Burn Up! (CE-D34). A OVA de 1991 abre a franquia; Burn-Up W e Burn-Up Excess formam o arco principal; Scramble é um reboot.
# Ação policial com fanservice: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia (Burn Up!, Burn-Up W, Burn-Up Excess, Burn-Up Scramble) e Anime News Network.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-burn-up'; WW='wp-burn-up-w'; WE='wp-burn-up-excess'; WS='wp-burn-up-scramble'; ANN='ann-burn-up'
L=Lote('burn-up','team-warrior',WE)
L.src(W,'Burn Up! — Wikipedia','https://en.wikipedia.org/wiki/Burn_Up!')
L.src(WW,'Burn-Up W — Wikipedia','https://en.wikipedia.org/wiki/Burn-Up_W')
L.src(WE,'Burn-Up Excess — Wikipedia','https://en.wikipedia.org/wiki/Burn-Up_Excess')
L.src(WS,'Burn-Up Scramble — Wikipedia','https://en.wikipedia.org/wiki/Burn-Up_Scramble')
L.src(ANN,'Burn Up W e Burn Up Excess — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=532')
L.era('era-1991','A primeira Team Warrior','antes-da-obra',1,'na OVA de 1991, as policiais Maki, Reimi e Yuka, presas no trânsito, querem tarefas mais emocionantes',W)
L.era('era-neo-tokyo','Neo-Tóquio','obra',2,'com crime e terrorismo fora de controle em Tóquio, a polícia solta a Team Warrior',[ANN,WW])
L.plano('neo-tokyo','Neo-Tóquio','a cidade da polícia de Policetown',[ANN,WE])
L.lei('lei-warrior','a Team Warrior','uma unidade especial antiterror da polícia, temerária e cara para os cofres da cidade',[ANN,WW])
L.esp('humano','humano',None,[W])
L.sis('team-warrior','a Team Warrior','unidade',['Rio é a ponta de lança, Maya a atiradora, Lilica a hacker, Nanvel a inventora, Yuji o piloto','Maki comanda a equipe'],['nenhum poder sobrenatural'],['ponta de lança','hacker','inventora','piloto'],[WE,ANN])
for i,n in [('policetown','Policetown, a sede da polícia'),('ruas','as ruas de Neo-Tóquio'),('oficina','a oficina de Nanvel'),('virtual','o mundo da ídolo virtual'),('mar','o mergulho no mar')]: L.lugar(i,n,None,f=[ANN,WW])
for i,n,lid in [('warrior','Team Warrior',['maki']),('policia','polícia de Neo-Tóquio',['maki'])]: L.org(i,n,None,lid,[WE,ANN])
L.fem=set('rio maya lilica nanvel maki reimi yuka ruby'.split())
p=L.p
p('rio','Rio Kinezono','protagonista',['warrior'],['artes marciais'],tracos=['vive sem dinheiro e gasta o salário além da conta; artista marcial de primeira'],f=[WE,WW])
p('maya','Maya Jingu','aliada',['warrior'],['armas de fogo'],f=[WE,ANN]); p('lilica','Lilica Ebett','aliada',['warrior'],['hacking'],tracos=['filha de um empresário rico'],f=[WE,WW])
p('nanvel','Nanvel Candlestick','aliada',['warrior'],['invenções'],tracos=['inventora dos aparelhos da equipe, sempre em rosa ou roxo'],f=[WE,WW])
p('yuji','Yuji Naruo','aliado',['warrior'],['pilotagem'],tracos=['piloto e motorista; em Scramble vira chefe'],f=[WE,WS])
p('maki','Maki','mentora',['warrior','policia'],[],tracos=['líder enigmática, como uma mãe para a equipe; pode ser a Maki da OVA de 1991'],f=[WW,ANN])
p('reimi','Reimi','neutra',['policia'],[],f=W); p('yuka','Yuka','neutra',['policia'],[],f=W); p('ruby','Ruby','vilã',[],[],tracos=['muda muito entre W e Excess'],f=WE)
p('comandante','a Comandante','neutra',['policia'],[],tracos=['cria a Warriors em Scramble'],f=WS)
for a,(i,n) in enumerate([('arco-w','Burn-Up W'),('arco-excess','Burn-Up Excess')]): L.arco(i,n,a+1,'w',[],f=[ANN,WE])
ev=L.ev
ev('ev-1991','na OVA de 1991, Maki, Reimi e Yuka, entediadas no trânsito, entram numa perseguição por conta própria',1,'era-1991',None,['maki','reimi','yuka'],'ruas',gat=['missao-recebida','grupo-formado'],f=W)
ev('ev-warrior','com crime e terrorismo fora de controle, a polícia solta a Team Warrior',10,'era-neo-tokyo','arco-w',['rio','maya','lilica','maki'],'policetown',causas=['ev-1991'],gat=['grupo-formado','missao-recebida'],f=[ANN,WW])
ev('ev-mergulho','"Skin Dive": a equipe encara uma missão no mar',11,'era-neo-tokyo','arco-w',['rio','maya'],'mar',causas=['ev-warrior'],gat=['missao-de-infiltracao'],incerto=True,f=ANN)
ev('ev-idolo','a equipe busca uma ídolo virtual',12,'era-neo-tokyo','arco-w',['lilica','rio'],'virtual',causas=['ev-mergulho'],gat=['desaparecimento'],incerto=True,f=ANN)
ev('ev-assalto','Policetown é atacada em dois atos',13,'era-neo-tokyo','arco-w',['rio','maki','maya'],'policetown',causas=['ev-idolo'],gat=['ataque-surpresa','invasao'],f=ANN)
ev('ev-verba','pelos contatos de Maki, o departamento de Nanvel ganha mais verba',14,'era-neo-tokyo','arco-w',['maki','nanvel'],'oficina',causas=['ev-assalto'],gat=['promocao'],f=WW)
ev('ev-excess','em Excess, a Team Warrior segue nas missões: proteção, investigações e terroristas',20,'era-neo-tokyo','arco-excess',['rio','maya','lilica','nanvel','yuji','maki'],'ruas',causas=['ev-verba'],gat=['missao-recebida','grupo-formado'],f=[ANN,WE])
ev('ev-dinheiro','Rio gasta o salário e vive sem dinheiro',21,'era-neo-tokyo','arco-excess',['rio'],'policetown',causas=['ev-excess'],gat=['pobreza'],f=WE)
ev('ev-ruby','Ruby reaparece em Excess como outra pessoa',22,'era-neo-tokyo','arco-excess',['ruby','rio'],'ruas',causas=['ev-dinheiro'],gat=['inimigo-volta'],f=WE)
ev('ev-yuji','Rio parece gostar do parceiro Yuji, mas a OVA curta não desenvolve isso',23,'era-neo-tokyo','arco-excess',['rio','yuji'],'policetown',causas=['ev-ruby'],gat=['amor-nao-correspondido'],f=WW)
ev('ev-custo','a equipe cumpre as missões, custe o que custar à polícia e à cidade',24,'era-neo-tokyo','arco-excess',['rio','maya','lilica'],'ruas',causas=['ev-yuji'],gat=['primeira-vitoria'],f=WW)
ev('ev-scramble','em Scramble, uma Comandante sem nome cria a Warriors com Rio, Maya e Lilica; Yuji é chefe',30,'era-neo-tokyo','arco-excess',['comandante','rio','maya','lilica','yuji'],'policetown',causas=['ev-excess'],cont='scramble',gat=['o-enredo-diverge'],f=WS)
g=L.gat
g('policiais-temerarias','as policiais temerárias',3,'uma unidade de policiais imprudentes é solta quando o crime sai do controle',['grupo-formado','missao-recebida'],['ev-warrior'])
g('sede-atacada','a sede atacada',3,'a própria sede da polícia é atacada',['ataque-surpresa','invasao'],['ev-assalto'])
g('heroina-sem-dinheiro','a heroína sem dinheiro',3,'a melhor lutadora da equipe vive sem dinheiro',['pobreza','primeira-vitoria'],['ev-dinheiro'])
g('vila-que-muda','a vilã que muda',3,'a mesma vilã aparece diferente em cada versão',['inimigo-volta','o-enredo-diverge'],['ev-ruby'])
g('passagem-de-bastao','a passagem de bastão',3,'a veterana guia a novata como alguém que já fez o mesmo',['encontro-com-mentor','papel-herdado'],['ev-verba'])
L.entrada('policial-novo','ser um policial novo em Policetown',['insercao','reencarnacao'],'ev-warrior')
L.entrada('corpo-de-rio','ser Rio quando a Team Warrior é solta',['transmigracao'],'ev-warrior',corpo='rio')
L.entrada('tecnico','ser técnico do departamento de Nanvel',['insercao','transmigracao'],'ev-verba',corpo='yuji')
for i,t,o,d,f in [('warrior-t','Team Warrior','Team Warrior','a unidade especial',ANN),('policetown-t','Policetown','Policetown','a sede da polícia',WW),('neo-tokyo-t','Neo-Tóquio','Neo-Tokyo','a cidade',ANN),('pointman','ponta de lança','pointman','o papel de Rio',WW),('hacker','hacker','ace hacker','Lilica',WW),
 ('inventora','inventora','engineering wizard','Nanvel',WE),('piloto','piloto','drop-operation pilot','Yuji',WE),('antiterror','antiterror','anti-terror','a missão da equipe',ANN),('transito','patrulha de trânsito','traffic patrol','o tédio da OVA de 1991',W),('verba','verba','funding','o que Maki consegue',WW),
 ('aic','AIC','AIC','o estúdio',WE),('negishi','Hiroshi Negishi','Hiroshi Negishi','diretor de W',WW),('kimura','Shinichiro Kimura','Shinichiro Kimura','diretor de Excess',WE),('animeigo','AnimEigo','AnimEigo','licenciadora da OVA',W),('sentai','Sentai Filmworks','Sentai Filmworks','relançou a OVA',W),
 ('w','Burn-Up W','Burn-Up W','a OVA de 1996',WW),('excess','Burn-Up Excess','Burn-Up Excess','a série de 1997',WE),('scramble','Burn-Up Scramble','Burn-Up Scramble','o reboot de 2004',WS),('skin-dive','Skin Dive','Skin Dive','o primeiro episódio de W',ANN),('idolo-virtual','ídolo virtual','Virtual Idol','o segundo episódio de W',ANN),
 ('policetown-assault','Ataque a Policetown','Policetown Assault','os episódios finais de W',ANN),('rosa','rosa e roxo','pink and purple','as cores das invenções',WE),('salario','salário','paycheck','o que Rio gasta',WE),('warriors','Warriors','Warriors','o nome em Scramble',WS),('conselho','Conselho Central da Polícia','Central Police Council','a quem a Comandante responde',WS),
 ('1991','1991','1991','o ano da primeira OVA',W),('13-episodios','13 episódios','13 parts','Excess',W),('4-episodios','4 episódios','4 parts','W',W),('continuidade','continuidade','continuity','W e Excess nem sempre batem',WE),('fanservice','fanservice','fan service','marca da franquia',WW)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é ação policial de ficção científica',WW)
R('fonte-do-poder','treino policial, armas e aparelhos de Nanvel',[WE,ANN],sistemas=['team-warrior'])
R('aquisicao','pelo treino e pela tecnologia da polícia',WE)
R('custo','as missões custam caro à polícia e à cidade',WW)
R('limites','não há poderes; a equipe depende de verba',WW)
R('quem-pode','policiais da Team Warrior',ANN)
R('heranca','não há herança',WE)
R('tecnologia','alta: aparelhos e armas de Neo-Tóquio',WE)
R('morte','definitiva, sem volta registrada',WE)
R('tempo-e-dimensoes','não há viagem no tempo; há uma ídolo virtual',ANN)
R('divindades','não há deuses',WE)
R('especies','só humanos, sem outras espécies',WE)
L.gravar({"id":"burn-up","formato":1,"nome":"Burn Up!","criadores":["Yasunori Ide","Jun Kanzaki"],"generos":["acao","comedia","ficcao-cientifica"],"tags":["policia","equipe","ecchi"],
 "obras":[{"id":"ova-1991","titulo":"Burn Up! (OVA)","tipo":"ova","anos":"1991","cont":"w"},{"id":"w","titulo":"Burn-Up W (OVA, 4 episódios)","tipo":"ova","anos":"1996","cont":"w"},{"id":"excess","titulo":"Burn-Up Excess (anime, 13 episódios)","tipo":"anime","anos":"1997–1998","cont":"w"},{"id":"scramble","titulo":"Burn-Up Scramble (anime)","tipo":"anime","anos":"2004","cont":"scramble"}],
 "continuidades":[{"id":"w","nome":"OVA de 1991, W e Excess","canonicidade":"principal"},{"id":"scramble","nome":"Scramble","canonicidade":"divergente","divergeDe":"w","eventos":["ev-scramble"],"nota":"reboot com nomes iguais e personagens diferentes"}],
 "referencias":{"arcos":["Burn-Up W","Burn-Up Excess"],"fonte":WE,"personagensNomeados":10,"personagensNomeadosNota":"Wikipedia e ANN"}})
