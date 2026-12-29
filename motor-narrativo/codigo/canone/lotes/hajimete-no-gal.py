# Lote Hajimete no Gal (CE-D09). Mangá de Meguru Ueno como continuidade principal; anime de 2017 e OVA como secundárias.
# Comédia romântica ecchi com estudantes do colegial: só fatos de enredo, sem descrição física e sem situação sexual.
# Fontes: Wikipedia, MyAnimeList, Anime News Network e MangaUpdates.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-hajimete-no-gal'; MAL='mal-hajimete-no-gal'; ANN='ann-hajimete-no-gal'; MU='mangaupdates-hajimete-no-gal'
L=Lote('hajimete-no-gal','vida-escolar',W)
L.src(W,'My First Girlfriend Is a Gal — Wikipedia','https://en.wikipedia.org/wiki/My_First_Girlfriend_Is_a_Gal')
L.src(MAL,'Hajimete no Gal — MyAnimeList','https://myanimelist.net/anime/34403')
L.src(ANN,'Hajimete no Gal (manga) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=19016')
L.src(MU,'Hajimete no Gal — MangaUpdates','https://mangaupdates.com/series/a5l2amy/hajimete-no-gal')
L.era('era-infancia','A infância de Junichi e Nene','antes-da-obra',1,'Nene é amiga de infância e vizinha de Junichi',W)
L.era('era-colegio','O segundo ano do colegial','obra',2,'Junichi namora Yukana e atrai outras garotas',W)
L.era('era-faculdade','A faculdade','obra',3,'desde 2021 o mangá segue como "JD-hen", com os protagonistas na universidade',[MU,ANN])
L.plano('japao','Japão de hoje','uma escola comum',W)
L.lei('lei-comum','mundo comum','não há nada sobrenatural; é uma comédia romântica escolar',W)
L.esp('humano','humano',None,[W])
L.sis('vida-escolar','vida escolar','social',['a hierarquia da escola separa os populares dos "sem graça"','as gals têm estilo e grupo próprios'],['nenhum poder'],['gal','madonna da escola','amigo de infância'],[W,MAL])
for i,n in [('escola','a escola de Junichi'),('casa-junichi','a casa de Junichi'),('casa-nene','a casa de Nene, vizinha'),('karaoke','o karaokê'),('festival','o festival cultural'),('universidade','a universidade')]: L.lugar(i,n,None,f=[W,MAL])
for i,n,lid in [('amigos-junichi','os amigos de Junichi',['junichi']),('grupo-gal','o grupo das gals',['ranko'])]: L.org(i,n,None,lid,[W,MAL])
L.fem=set('yukana nene ranko yui'.split())
p=L.p
p('junichi','Junichi Hashiba','protagonista',['amigos-junichi'],[],[('namorada','yukana')],tracos=['aluno do segundo ano que quer uma namorada'],f=[W,MAL,ANN])
p('yukana','Yukana Yame','protagonista',['grupo-gal'],[],[('namorado','junichi')],tracos=['a gal da turma que aceita namorar Junichi'],f=[W,MAL])
p('nene','Nene Fujinoki','neutra',[],[],[('amigo de infância','junichi')],tracos=['amiga de infância e vizinha de Junichi, gosta dele há tempos'],f=W)
p('ranko','Ranko Honjō','neutra',['grupo-gal'],[],tracos=['amiga gal de Yukana, possessiva com ela; Junichi tem medo dela'],f=W)
p('yui','Yui Kashii','neutra',[],[],tracos=['a madonna da escola'],f=W)
p('minoru','Minoru Kobayakawa','aliado',['amigos-junichi'],[],tracos=['um dos amigos de Junichi'],f=MAL)
for a,(i,n) in enumerate([('arco-namoro','O primeiro namoro'),('arco-rivais','As rivais')]): L.arco(i,n,a+1,'manga',[],f=[W,MAL])
ev=L.ev
ev('ev-vizinhos','Nene cresce como vizinha e amiga de Junichi',1,'era-infancia',None,['nene','junichi'],'casa-nene',gat=['rival-de-infancia','amor-nao-correspondido'],f=W)
ev('ev-castigo','num castigo combinado pelos amigos, Junichi se declara de joelhos a Yukana',10,'era-colegio','arco-namoro',['junichi','yukana','minoru'],'escola',causas=['ev-vizinhos'],gat=['declaracao','desafio-de-rival'],f=[MU,MAL])
ev('ev-aceita','para surpresa dele, Yukana aceita namorar Junichi',11,'era-colegio','arco-namoro',['yukana','junichi'],'escola',causas=['ev-castigo'],gat=['primeiro-encontro-com-amor'],f=MAL)
ev('ev-karaoke','os dois vão ao karaokê, e Ranko os vê de longe',12,'era-colegio','arco-namoro',['junichi','yukana','ranko'],'karaoke',causas=['ev-aceita'],gat=['ciume'],f=W)
ev('ev-ranko','Ranko conta a Junichi que ama Yukana e não gosta da proximidade dele',13,'era-colegio','arco-namoro',['ranko','junichi'],'escola',causas=['ev-karaoke'],gat=['competicao-de-amor','ameaca'],f=W)
ev('ev-festival','no festival cultural, a turma de Junichi e Yukana monta um café',14,'era-colegio','arco-namoro',['junichi','yukana'],'festival',causas=['ev-ranko'],gat=['festa-ou-celebracao'],f=[W,MAL])
ev('ev-nene','Nene, que gosta de Junichi há anos, entra na disputa',20,'era-colegio','arco-rivais',['nene','junichi','yukana'],'casa-nene',causas=['ev-festival'],gat=['triangulo-amoroso','rival-de-infancia'],f=W)
ev('ev-yui','Yui, a madonna da escola, também se aproxima de Junichi',21,'era-colegio','arco-rivais',['yui','junichi'],'escola',causas=['ev-nene'],gat=['varios-pretendentes'],f=W)
ev('ev-varias','Junichi vira alvo de várias garotas que conhecem a ele ou a Yukana',22,'era-colegio','arco-rivais',['junichi','nene','ranko','yui'],'escola',causas=['ev-yui'],gat=['varios-pretendentes','ciume'],f=W)
ev('ev-confissao','o anime termina com uma nova declaração',23,'era-colegio','arco-rivais',['junichi','yukana'],'escola',causas=['ev-varias'],cont='anime',gat=['declaracao'],f=MAL)
ev('ev-jd','os protagonistas entram na universidade, e o mangá passa a se chamar JD-hen',24,'era-faculdade','arco-rivais',['junichi','yukana'],'universidade',causas=['ev-varias'],gat=['era-mudou'],f=MU)
g=L.gat
g('declaracao-por-castigo','a declaração por castigo',3,'o rapaz sem graça se declara por aposta e a garota popular aceita',['declaracao','primeiro-encontro-com-amor'],['ev-castigo','ev-aceita'])
g('amiga-possessiva','a amiga possessiva',3,'a melhor amiga da namorada não aceita o rapaz',['competicao-de-amor','ciume'],['ev-ranko'])
g('amiga-de-infancia','a amiga de infância',3,'a vizinha que sempre gostou dele entra na disputa tarde demais',['rival-de-infancia','triangulo-amoroso'],['ev-nene'])
g('harem-acidental','o harém acidental',3,'o rapaz que só queria uma namorada passa a atrair várias',['varios-pretendentes','ciume'],['ev-varias'])
g('festival-escolar','o festival escolar',3,'a turma monta um café no festival cultural',['festa-ou-celebracao','grupo-formado'],['ev-festival'])
L.entrada('colega-de-turma','ser colega de turma de Junichi',['insercao','reencarnacao'],'ev-castigo')
L.entrada('corpo-de-junichi','ser Junichi no dia da declaração',['transmigracao'],'ev-castigo',corpo='junichi')
L.entrada('amigo-de-junichi','ser um dos amigos de Junichi',['insercao','transmigracao'],'ev-castigo',corpo='minoru')
for i,t,o,d,f in [('gal','gal','gyaru','garota de estilo chamativo',W),('madonna','madonna da escola','school madonna','a garota mais admirada',W),('castigo','jogo de castigo','punishment game','a aposta que leva à declaração',MU),('jd','JD-hen','JD Arc','a fase universitária do mangá',MU),('shonen-ace','Monthly Shōnen Ace','Monthly Shōnen Ace','a revista do mangá',W),
 ('kadokawa','Kadokawa Shoten','Kadokawa Shoten','a editora',W),('naz','NAZ','NAZ','o estúdio do anime',W),('ueno','Meguru Ueno','Meguru Ueno','o autor',W),('ova-t','OVA do festival','My First Cultural Festival','episódio extra de 2017',MAL),('funimation','Funimation','Funimation','a licenciadora',MAL),
 ('karaoke-t','karaokê','karaoke','o primeiro encontro',W),('festival-t','festival cultural','bunkasai','evento da escola',MAL),('vizinha','vizinha','neighbor','Nene mora ao lado',W),('segundo-ano','segundo ano','second year','a série de Junichi',W),('hajimete','hajimete','hajimete','"primeira vez" nos títulos',W),
 ('season','Hajimete no Season','Hajimete no SEASON','a abertura do anime',MAL),('galtic','Galtic Love','GAL-teki LOVE','o encerramento',W),('kuro-gal','kuro gal','kuro gyaru','gal bronzeada, tema do episódio 3',W),('seiso','seiso','seiso','estilo recatado, tema do episódio 4',W),('afilia','Junjō no Afilia','Junjō no Afilia','o grupo da abertura',MAL),
 ('19-volumes','dezenove volumes','nineteen volumes','o tamanho do mangá até 2021',W),('600-mil','600 mil cópias','600,000 copies','a tiragem em 2018',ANN),('dez-episodios','dez episódios','ten episodes','o tamanho do anime',W),('peep','PEEP','PEEP','outro mangá do autor',ANN),('gal-sen','Gal-Sen','Gal-Sen','outro mangá do autor',ANN),
 ('kokuhaku','kokuhaku','kokuhaku','declaração de amor',MAL),('hashiba','Hashiba','Hashiba','sobrenome do protagonista',W),('yame','Yame','Yame','sobrenome da protagonista',W),('honjo','Honjō','Honjō','sobrenome de Ranko',W),('fujinoki','Fujinoki','Fujinoki','sobrenome de Nene',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia romântica escolar sem nada sobrenatural',W)
R('fonte-do-poder','não há poderes; só a hierarquia social da escola',W,sistemas=['vida-escolar'])
R('aquisicao','não há poderes a adquirir',W)
R('custo','não há poderes, logo não há custo',W)
R('limites','não se aplica: não há poderes',W)
R('quem-pode','ninguém tem poderes',W)
R('heranca','não há herança de poderes',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva, como no mundo real',W)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses na trama',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"hajimete-no-gal","formato":1,"nome":"Hajimete no Gal","criadores":["Meguru Ueno"],"generos":["comedia","romance"],"tags":["escolar","gal","ecchi"],
 "obras":[{"id":"manga","titulo":"Hajimete no Gal (mangá, inclui JD-hen)","tipo":"manga","anos":"2015–","cont":"manga"},{"id":"anime","titulo":"My First Girlfriend Is a Gal (anime, 10 episódios)","tipo":"anime","anos":"2017","cont":"anime"},{"id":"ova","titulo":"Hajimete no Bunkasai (OVA)","tipo":"ova","anos":"2017","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e OVA","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-confissao"],"nota":"o anime tem final próprio, mais leve que o mangá"}],
 "referencias":{"arcos":["O primeiro namoro","As rivais"],"fonte":W,"personagensNomeados":6,"personagensNomeadosNota":"Wikipedia e MyAnimeList"}})
