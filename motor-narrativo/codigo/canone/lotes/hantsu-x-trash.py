# Lote Hantsu × Trash (CE-D30). Mangá de Hiyoko Kobayashi como continuidade principal; OADs de 2015–2016 como secundária.
# Comédia esportiva ecchi entre colegiais: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia, Anime News Network e MangaUpdates.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-hantsu-x-trash'; ANN='ann-hantsu-x-trash'; MU='mangaupdates-hantsu-x-trash'
L=Lote('hantsu-x-trash','polo-aquatico',W)
L.src(W,'Hantsu × Trash — Wikipedia','https://en.wikipedia.org/wiki/Hantsu_%C3%97_Trash')
L.src(ANN,'Hantsu x Trash (manga) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=17578')
L.src(MU,'Hantsu x Torasshu — MangaUpdates','https://www.mangaupdates.com/series/ifqbtsv')
L.era('era-ginasio','Antes do colegial','antes-da-obra',1,'Hamaji é visto como "lixo" por não agradar às garotas e nunca se fixar em nada',[W,MU])
L.era('era-polo','O clube de polo aquático','obra',2,'Hamaji entra no clube de polo aquático do colegial',[W,ANN])
L.plano('japao','Japão de hoje','um colegial com times masculino e feminino de polo aquático',W)
L.lei('lei-comum','mundo comum','não há nada sobrenatural; é uma comédia esportiva',W)
L.esp('humano','humano',None,[W])
L.sis('polo-aquatico','polo aquático','esporte',['times masculino e feminino treinam juntos','o polo aquático é visto como um dos esportes mais duros'],['nenhum poder'],['estrela do time','novato'],[W,MU])
for i,n in [('escola','o colegial de Hamaji'),('piscina','a piscina do clube'),('enfermaria','a enfermaria'),('jogo','o jogo do clube'),('vestiario','a entrada do clube')]: L.lugar(i,n,None,f=[W,ANN])
for i,n,lid in [('time-masc','time masculino de polo aquático',['hamaji']),('time-fem','time feminino de polo aquático',['chisato'])]: L.org(i,n,None,lid,[W,ANN])
L.fem=set('chisato maki'.split())
p=L.p
p('hamaji','Yōhei Hamaji','protagonista',['time-masc'],['polo aquático'],tracos=['calouro sem rumo que entra no clube por um convite enganoso','se apaixona por Chisato e passa a levar o esporte a sério'],f=[W,ANN,MU])
p('chisato','Chisato Hagiwara','aliada',['time-fem'],['polo aquático'],tracos=['aluna do segundo ano, estrela do time feminino; leva o esporte a sério e se importa com Hamaji'],f=W)
p('maki','Maki Hayami','neutra',['time-fem'],[],tracos=['entra no time por causa de Hamaji e se desanima ao saber que ele gosta de Chisato'],f=W)
p('shioda','Shioda','aliado',['time-masc'],[],tracos=['um dos rapazes do time'],f=W)
L.arco('arco-clube','O clube de polo aquático',1,'manga',[],f=[W,ANN])
ev=L.ev
ev('ev-lixo','Hamaji é tido como "lixo" por não agradar às garotas',1,'era-ginasio',None,['hamaji'],'escola',gat=['humilhacao-publica','pobreza'],f=W)
ev('ev-convite','um aluno do segundo ano convence Hamaji a entrar num clube com uma promessa enganosa, e ele vai parar no polo aquático',10,'era-polo','arco-clube',['hamaji'],'vestiario',causas=['ev-lixo'],gat=['convite-para-escola','mentira-descoberta'],f=[ANN,MU])
ev('ev-chisato','Chisato repreende Hamaji, e ele se apaixona por ela por ser uma das poucas que se importam com ele',11,'era-polo','arco-clube',['chisato','hamaji'],'piscina',causas=['ev-convite'],gat=['primeiro-encontro-com-amor','amor-nao-correspondido'],f=W)
ev('ev-serio','para conquistar Chisato, Hamaji passa a levar o polo aquático a sério',12,'era-polo','arco-clube',['hamaji','chisato'],'piscina',causas=['ev-chisato'],gat=['amadurecimento','treino-com-mestre'],f=W)
ev('ev-lesao','Hamaji se machuca num jogo e se recupera na enfermaria',13,'era-polo','arco-clube',['hamaji'],'enfermaria',causas=['ev-serio'],gat=['acidente'],f=ANN)
ev('ev-maki','Maki entra no time por Hamaji, mas desanima ao saber que ele gosta de Chisato',14,'era-polo','arco-clube',['maki','hamaji','chisato'],'piscina',causas=['ev-lesao'],gat=['triangulo-amoroso','amor-nao-correspondido'],f=W)
ev('ev-shioda','Shioda se interessa por uma colega de Chisato, que o acha chato',15,'era-polo','arco-clube',['shioda'],'piscina',causas=['ev-maki'],gat=['amor-nao-correspondido'],f=W)
g=L.gat
g('convite-enganoso','o convite enganoso',3,'o rapaz entra num clube por uma promessa enganosa e acaba no esporte',['convite-para-escola','mentira-descoberta'],['ev-convite'])
g('esporte-por-amor','o esporte por amor',3,'o rapaz sem rumo leva o esporte a sério para conquistar a estrela do time',['amadurecimento','primeiro-encontro-com-amor'],['ev-serio','ev-chisato'])
g('lixo-que-melhora','o lixo que melhora',3,'o rapaz chamado de "lixo" tenta ser alguém',['humilhacao-publica','amadurecimento'],['ev-lixo'])
g('caloura-apaixonada','a caloura apaixonada',3,'a garota entra no clube pelo rapaz e descobre que ele gosta de outra',['triangulo-amoroso','amor-nao-correspondido'],['ev-maki'])
g('lesao-no-jogo','a lesão no jogo',3,'o novato se machuca e precisa se recuperar',['acidente','limite-atingido'],['ev-lesao'])
L.entrada('calouro','ser calouro no colegial de Hamaji',['insercao','reencarnacao'],'ev-convite')
L.entrada('corpo-de-hamaji','ser Hamaji no dia do convite',['transmigracao'],'ev-convite',corpo='hamaji')
L.entrada('membro-do-time','entrar no time de polo aquático',['insercao','transmigracao'],'ev-serio',corpo='shioda')
for i,t,o,d,f in [('polo','polo aquático','water polo','o esporte',W),('time-masc-t','time masculino','boys team','o time de Hamaji',W),('time-fem-t','time feminino','girls team','o time de Chisato',W),('treino-misto','treino misto','co-ed practice','a promessa que atrai Hamaji',W),('lixo','"lixo"','trash','o apelido de Hamaji',W),
 ('estrela','estrela do time','star player','Chisato',W),('calouro-t','calouro','first-year','Hamaji',W),('segundo-ano','segundo ano','second-year','Chisato',W),('kobayashi','Hiyoko Kobayashi','Hiyoko Kobayashi','o autor',W),('young-magazine','Weekly Young Magazine','Weekly Young Magazine','a revista',W),
 ('kodansha','Kodansha','Kodansha','a editora',W),('hoods','Hoods Entertainment','Hoods Entertainment','o estúdio das OADs',W),('oad','OAD','OAD','episódios vendidos com o mangá',ANN),('iris','i☆Ris','i☆Ris','o grupo da abertura',ANN),('hachamecha','Hachamecha x Strike','Hachamecha x Strike','a abertura',ANN),
 ('peridot','Peridot','Peridot','outro mangá do autor',W),('oku-sama','Oku-sama wa Joshi Kōsei','Oku-sama wa Joshi Kōsei','outro mangá do autor',W),('18-volumes','18 volumes','18 volumes','o tamanho do mangá',MU),('esporte-duro','esporte mais duro','toughest sport','a fama do polo',MU),('piscina-t','piscina','pool','onde treinam',W),
 ('enfermaria-t','enfermaria','infirmary','onde Hamaji se recupera',ANN),('oculos','óculos escuros','sunglasses','marca de um dos rapazes',W),('comedia','comédia esportiva','sports comedy','o gênero',W),('clube','clube','club','o clube de polo',ANN),('convite','convite','invitation','como Hamaji entra',ANN),
 ('2012','2012','2012','o início do mangá',ANN),('2020','2020','2020','o fim do mangá',MU),('extras','histórias extras','short stories','as edições limitadas',MU),('rejeitado','rejeitado','rejected','o passado de Hamaji',MU),('seinen','seinen','seinen','a demografia',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia esportiva escolar',W)
R('fonte-do-poder','não há poderes; só o treino no polo aquático',W,sistemas=['polo-aquatico'])
R('aquisicao','pelo treino no clube',W)
R('custo','não há poderes, logo não há custo',W)
R('limites','não se aplica',W)
R('quem-pode','ninguém tem poderes',W)
R('heranca','não há herança',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva, como no mundo real',W)
R('tempo-e-dimensoes','não há viagem no tempo',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"hantsu-x-trash","formato":1,"nome":"Hantsu × Trash","criadores":["Hiyoko Kobayashi"],"generos":["comedia","esporte"],"tags":["polo-aquatico","escolar","ecchi"],
 "obras":[{"id":"manga","titulo":"Hantsu × Trash (mangá, 18 volumes)","tipo":"manga","anos":"2012–2020","cont":"manga"},{"id":"oad","titulo":"Hantsu × Trash (OADs, 3 episódios)","tipo":"ova","anos":"2015–2016","cont":"oad"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"oad","nome":"OADs","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":ANN,"nota":"episódios avulsos vendidos com o mangá"}}],
 "referencias":{"arcos":["O clube de polo aquático"],"fonte":W,"personagensNomeados":4,"personagensNomeadosNota":"personagens com nome na Wikipedia"}})
