# Lote Maken-Ki! (CE-D15). Mangá de Hiromitsu Takeda como continuidade principal; anime (2011 e 2014) como secundária.
# Obra ecchi com colegiais: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia, TV Tropes (personagens e análise) e Anibase.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-maken-ki'; TT='tvtropes-maken-ki'; AB='anibase-maken-ki'
L=Lote('maken-ki','maken-element',W)
L.src(W,'Maken-ki! — Wikipedia','https://en.wikipedia.org/wiki/Maken-ki!')
L.src(TT,'Maken-Ki — TV Tropes (personagens, agentes, análise)','https://tvtropes.org/pmwiki/pmwiki.php/Characters/MakenKiOthers')
L.src(AB,'Takeru Ooyama — Anibase','https://anibase.net/en/history/1q87v/character')
L.era('era-yamato','Yamato Takeru e o selo','antes-da-obra',1,'2.000 anos antes, Yabiko mata Yamato Takeru com a maldição Blood Pointer e sela Himegami atrás de uma barreira',TT)
L.era('era-tenbi','A Academia Tenbi','obra',2,'Takeru entra na Academia Tenbi, que passou a aceitar rapazes',W)
L.plano('japao','Japão com Maken','um Japão onde armas mágicas chamadas Maken existem',W)
L.lei('lei-element','Maken e Element','cada lutador usa um Maken, arma que canaliza o Element, a energia própria',[W,AB])
for i,n,d in [('humano','humano',None),('divindade','divindade','ser lendário como Yamata no Orochi')]: L.esp(i,n,d,[W,TT])
L.sis('maken-element','Maken e Element','arma',['o Maken canaliza o Element de quem o usa','há os Oito Maken Lendários, e Murakumo pode ser um deles','Takeru tem o Blood Pointer, poder herdado'],['Takeru não tem compatibilidade comum com Maken'],['Maken-ki (clube)','Venus','Kamigari'],[W,AB,TT])
for i,n in [('tenbi','a Academia Tenbi'),('dormitorio','o dormitório de Takeru'),('amonhara','Amonhara'),('dojo','o dojô Ooyama'),('campo-verao','o treino de verão'),('venus-l','a Academia Venus')]: L.lugar(i,n,None,f=[W,TT])
for i,n,lid in [('maken-ki-o','Maken-ki (clube)',['haruko']),('venus','Unidade Venus',['akaya']),('kamigari','Kamigari',['yamato']),('conselho','conselho estudantil',['minori'])]: L.org(i,n,None,lid,[W,TT])
L.fem=set('haruko inaho kodama minori azuki aki himegami'.split())
p=L.p
p('takeru','Takeru Ooyama','protagonista',['maken-ki-o'],['Blood Pointer'],[('amiga de infância','haruko')],tracos=['vem de uma escola só de rapazes; descendente de Yabiko'],f=[W,AB,TT])
p('haruko','Haruko Amaya','aliada',['maken-ki-o','conselho'],['Murakumo'],tracos=['vice-presidente do conselho e chefe de dormitório','chamada por Kodama de a mais forte de Tenbi'],f=[W,AB])
p('inaho','Inaho Kushiya','aliada',['maken-ki-o'],[],tracos=['diz ser noiva de Takeru'],f=[W,AB])
p('kodama','Kodama Himegami','aliada',['maken-ki-o'],[],tracos=['quer duelar com Takeru no primeiro dia'],f=[W,AB])
p('kengo','Kengo Usui','aliado',['maken-ki-o'],[],tracos=['amigo de Takeru'],f=[W,AB]); p('minori','Minori Rokujou','neutra',['conselho'],[],tracos=['diretora que enfraquece o selo de Himegami'],f=[W,TT])
p('azuki','Azuki Shinatsu','aliada',['maken-ki-o'],[],f=[TT,W]); p('aki','Aki Nijou','neutra',['conselho'],[],f=W); p('akaya','Akaya Kodai','antagonista',['venus'],[],tracos=['líder da Unidade Venus'],f=[TT,W])
p('himegami','Himegami','neutra',[],['Element'],tracos=['selada há 2.000 anos; percebe que Takeru descende do irmão dela'],esp='divindade',f=[W,TT])
p('yabiko','Yabiko','neutro',[],['Blood Pointer'],[('irmã','himegami')],tracos=['matou Yamato Takeru 2.000 anos antes'],f=TT)
p('yamato','Takeru Yamato','vilão',['kamigari'],['Element negro'],tracos=['volta e ataca a Academia Tenbi com os Shishigami'],f=TT)
p('takeshi','Takeshi Ooyama','família',[],[],tracos=['do dojô Ooyama'],f=TT); p('orochi','Yamata no Orochi','vilão',[],[],tracos=['alguém tenta revivê-lo'],esp='divindade',f=W)
for a,(i,n) in enumerate([('arco-tenbi','A chegada a Tenbi'),('arco-venus','Venus e Yamato')]): L.arco(i,n,a+1,'manga',[],f=[W,TT])
ev=L.ev
ev('ev-selo','2.000 anos antes, Yabiko mata Yamato Takeru com o Blood Pointer e cria uma barreira em Amonhara que protege Himegami',1,'era-yamato',None,['yabiko','yamato','himegami'],'amonhara',gat=['maldicao','poder-selado-dentro'],f=TT)
ev('ev-entrada','Takeru entra em Tenbi e reencontra Haruko depois de três anos',10,'era-tenbi','arco-tenbi',['takeru','haruko'],'tenbi',causas=['ev-selo'],gat=['convite-para-escola','reencontro'],f=[W,AB])
ev('ev-duelo','Takeru é escolhido para duelar com Kodama, mas Inaho interrompe dizendo ser noiva dele',11,'era-tenbi','arco-tenbi',['takeru','kodama','inaho'],'tenbi',causas=['ev-entrada'],gat=['desafio-de-rival','casamento-arranjado'],f=W)
ev('ev-dormitorio','a diretora Minori manda Inaho, Kodama e Haruko morarem no quarto de Takeru',12,'era-tenbi','arco-tenbi',['minori','inaho','kodama','haruko','takeru'],'dormitorio',causas=['ev-duelo'],gat=['casa-mudada'],f=W)
ev('ev-encontro','Kodama leva Takeru a um encontro, seguida por Haruko, Inaho e Kengo',13,'era-tenbi','arco-tenbi',['kodama','takeru','haruko','inaho','kengo'],'tenbi',causas=['ev-dormitorio'],gat=['ciume','competicao-de-amor'],f=W)
ev('ev-blood','Takeru aprende a controlar o Blood Pointer com treino',14,'era-tenbi','arco-tenbi',['takeru'],'dojo',causas=['ev-encontro'],gat=['treino-com-mestre','despertar-de-poder'],incerto=True,f=AB)
ev('ev-venus','a Unidade Venus entra em Tenbi para achar quem quer reviver Yamata no Orochi',20,'era-tenbi','arco-venus',['akaya','takeru'],'tenbi',causas=['ev-blood'],gat=['estrangeiro-chega','missao-de-infiltracao'],f=W)
ev('ev-refem','Akaya captura Himegami e a usa para forçar Haruko, Inaho, Azuki e Takeru a lutar contra a Venus',21,'era-tenbi','arco-venus',['akaya','himegami','haruko','inaho','azuki','takeru'],'venus-l',causas=['ev-venus'],gat=['sequestro','chantagem'],f=TT)
ev('ev-verao','depois que a Venus sai de Tenbi, os Kamigari possuem pessoas e criam monstros para atacar o clube no treino de verão',22,'era-tenbi','arco-venus',['takeru','haruko'],'campo-verao',causas=['ev-refem'],gat=['monstro-solto','ataque-surpresa'],f=W)
ev('ev-himegami','com o selo enfraquecido por Minori, Himegami se manifesta e percebe que Takeru descende do irmão dela',23,'era-tenbi','arco-venus',['himegami','minori','takeru'],'amonhara',causas=['ev-verao'],gat=['verdadeira-origem','heranca'],f=W)
ev('ev-ataque','na Himekagura, quatro Pilares seguram o clube enquanto Takeru Yamato e os Shishigami atacam Tenbi de surpresa',24,'era-tenbi','arco-venus',['yamato','takeru','haruko'],'tenbi',causas=['ev-himegami'],gat=['ataque-a-escola','inimigo-volta'],f=TT)
g=L.gat
g('escola-que-virou-mista','a escola que virou mista',3,'o rapaz entra numa escola feminina recém-aberta a rapazes e vira centro de disputa',['convite-para-escola','competicao-de-amor'],['ev-entrada','ev-encontro'])
g('noiva-surpresa','a noiva surpresa',3,'uma desconhecida interrompe o duelo dizendo ser noiva do herói',['casamento-arranjado','desafio-de-rival'],['ev-duelo'])
g('maldicao-do-sangue','a maldição do sangue',3,'o herói herdou de um ancestral a maldição que matou um deus',['maldicao','heranca'],['ev-selo','ev-himegami'])
g('unidade-infiltrada','a unidade infiltrada',3,'mercenários entram na escola para investigar quem quer reviver um monstro antigo',['missao-de-infiltracao','sequestro'],['ev-venus','ev-refem'])
g('ataque-durante-festival','o ataque durante o festival',3,'o inimigo segura os heróis num torneio enquanto ataca a escola',['ataque-a-escola','armadilha'],['ev-ataque'])
L.entrada('aluno-de-tenbi','ser um dos primeiros rapazes de Tenbi',['insercao','reencarnacao'],'ev-entrada')
L.entrada('corpo-de-takeru','ser Takeru no primeiro dia',['transmigracao'],'ev-entrada',corpo='takeru')
L.entrada('membro-do-clube','entrar no clube Maken-ki',['insercao','transmigracao'],'ev-blood',corpo='kengo')
for i,t,o,d,f in [('maken-t','Maken','Maken','arma que canaliza o Element',W),('element-t','Element','Element','a energia de cada lutador',W),('blood-pointer','Blood Pointer','Blood Pointer','o poder herdado de Takeru',AB),('murakumo','Murakumo','Murakumo','o Maken de Haruko',W),('oito-maken','Oito Maken Lendários','Eight Legendary Maken','as armas originais',W),
 ('tenbi-t','Academia Tenbi','Tenbi Academy','a escola',W),('venus-t','Venus','Venus','a unidade mercenária',W),('kamigari-t','Kamigari','Kamigari','o grupo de Yamato',TT),('shishigami','Shishigami','Shishigami','aliados de Yamato',TT),('pilares','Pilares','Pillars','os quatro que seguram o clube',TT),
 ('himekagura','Himekagura','Himekagura','o torneio',TT),('orochi-t','Yamata no Orochi','Yamata no Orochi','o monstro que querem reviver',W),('amonhara-t','Amonhara','Amonhara','o lugar da barreira',TT),('aman-iwata','selo Aman no Iwata','Aman no Iwata','o selo de Himegami',TT),('element-negro','Element negro','black Element','o de Yamato',TT),
 ('noiva','noiva','fiancée','como Inaho se apresenta',W),('dojo-t','dojô Ooyama','Ooyama Dojo','a família de Takeru',TT),('takeda','Hiromitsu Takeda','Hiromitsu Takeda','o autor',W),('fujimi','Fujimi Shobo','Fujimi Shobo','a editora',W),('dragon-age','Monthly Dragon Age','Monthly Dragon Age','a revista',W),
 ('xebec','Xebec','Xebec','o estúdio do anime',W),('maken-ki-two','Maken-Ki! Two','Maken-Ki! Two','a segunda temporada de 2014',W),('battling-venus','Battling Venus','Maken-Ki! Battling Venus','o título em inglês',AB),('24-volumes','24 volumes','24 volumes','o tamanho do mangá',W),('2000-anos','2.000 anos','2,000 years','quando Yamato morreu',TT),
 ('clube-t','clube Maken-ki','Maken-ki','o clube que dá nome à obra',W),('vice-t','vice-presidente','vice-president','o cargo de Haruko',W),('chefe-dorm','chefe de dormitório','dorm head','outro cargo de Haruko',W),('treino-verao','treino de verão','summer training','onde a Venus ataca',W),('takeko','Takeko','Takeko','a forma feminina de Takeru',AB)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: há armas mágicas, energia Element e divindades antigas',W)
R('fonte-do-poder','o Element de cada pessoa, canalizado por um Maken; Takeru tem o Blood Pointer',[W,AB],sistemas=['maken-element'])
R('aquisicao','por compatibilidade com um Maken e treino; o Blood Pointer vem da linhagem de Yabiko',[AB,TT])
R('custo','o Blood Pointer é uma maldição herdada pela linhagem de Yabiko',TT)
R('limites','Takeru não tem compatibilidade comum com Maken',AB)
R('quem-pode','quem é compatível com um Maken',W)
R('heranca','o Blood Pointer passa pela linhagem de Yabiko até Takeru',TT)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva; Yamato Takeru volta depois de 2.000 anos, segundo o TV Tropes',TT)
R('tempo-e-dimensoes','não há viagem no tempo registrada',W)
R('divindades','há figuras lendárias como Yamata no Orochi e Himegami',[W,TT])
R('especies','humanos e divindades lendárias',W)
L.gravar({"id":"maken-ki","formato":1,"nome":"Maken-Ki!","criadores":["Hiromitsu Takeda"],"generos":["acao","comedia"],"tags":["harem","escola","ecchi"],
 "obras":[{"id":"manga","titulo":"Maken-ki! (mangá, 24 volumes)","tipo":"manga","anos":"2007–2020","cont":"manga"},{"id":"anime","titulo":"Maken-ki! Battling Venus (anime)","tipo":"anime","anos":"2011","cont":"anime"},{"id":"two","titulo":"Maken-ki! Two (anime)","tipo":"anime","anos":"2014","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"adapta o começo do mangá"}}],
 "referencias":{"arcos":["A chegada a Tenbi","Venus e Yamato"],"fonte":W,"personagensNomeados":14,"personagensNomeadosNota":"Wikipedia e TV Tropes"}})
