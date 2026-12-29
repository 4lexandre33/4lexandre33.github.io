# Lote Killing Bites (CE-D18). Mangá de Shinya Murata e Kazuasa Sumita como continuidade principal; anime de 2018 como secundária.
# Ação violenta com fanservice: só fatos de enredo, sem descrição física e sem nada sexualizado. Hitomi é colegial.
# Fontes: Wikipedia, TV Tropes e TheTVDB (sinopses dos episódios).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-killing-bites'; TT='tvtropes-killing-bites'; TV='thetvdb-killing-bites'; TVE='thetvdb-killing-bites-ep9'
L=Lote('killing-bites','brutes',W)
L.src(W,'Killing Bites — Wikipedia','https://en.wikipedia.org/wiki/Killing_Bites')
L.src(TT,'Killing Bites — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Manga/KillingBites')
L.src(TVE,'Killing Bites episódio 9 — TheTVDB','https://thetvdb.com/series/killing-bites/episodes/6516627')
L.src(TV,'Killing Bites — TheTVDB','https://thetvdb.com/series/killing-bites')
L.era('era-zaibatsu','Os quatro zaibatsu','antes-da-obra',1,'quatro conglomerados que dominam a economia do Japão disputam o poder por meio de lutadores híbridos',TV)
L.era('era-killing-bites','O torneio','obra',2,'Yuuya entra no mundo das lutas chamadas Killing Bites ao lado de Hitomi',[W,TV])
L.era('era-bye','Killing Bites: Bye','obra',3,'depois que as lutas se tornam públicas, a história salta e passa a seguir Pure Inui',TT)
L.plano('japao','Japão de hoje','onde os zaibatsu promovem lutas secretas',TV)
L.lei('lei-brute','os Brutes','Brutes são híbridos com cérebro humano e presas de bicho; lutam até a morte como representantes dos zaibatsu',[TV,W])
for i,n,d in [('humano','humano',None),('brute','Brute','híbrido de humano e animal')]: L.esp(i,n,d,[W,TV])
L.sis('brutes','Brutes e Killing Bites','biologia',['cada Brute herda o instinto de um animal','os zaibatsu bancam lutadores e torneios','um investidor banca cada Brute'],['luta até a morte'],['Brute','investidor','zaibatsu'],[W,TV,TT])
for i,n in [('ferro-velho','o ferro-velho onde os sem-rumo se juntam'),('arena','a arena do torneio'),('van','a van do sequestro'),('laboratorio','o laboratório de Shido'),('estadio','o estádio do torneio público')]: L.lugar(i,n,None,f=[TV,W])
for i,n,lid in [('ishida','zaibatsu Ishida',['shido']),('mitsukado','zaibatsu Mitsukado',['yoko']),('yabishi','zaibatsu Yabishi',['kaede']),('kakukyo','zaibatsu Kakukyo',['kido'])]: L.org(i,n,None,lid,[TV,TT])
L.fem=set('hitomi nodoka eruza yoko ui kaede pure'.split())
p=L.p
p('hitomi','Hitomi Uzaki','protagonista',['ishida'],['ratel (texugo-do-mel)'],[('investidor','yuuya')],tracos=['colegial híbrida de texugo-do-mel, sem medo de ninguém','"vence quem tem as presas mais afiadas"'],esp='brute',f=[W,TT])
p('yuuya','Yuuya Nomoto','protagonista',['ishida'],[],tracos=['universitário do segundo ano forçado por colegas a dirigir a van; vira investidor de Hitomi'],f=[W,TV])
p('shido','Dr. Shido','neutro',['ishida'],[],tracos=['cientista que manda Hitomi matar Nomoto depois do torneio'],f=W)
p('nodoka','Nodoka Uzaki','neutra',[],['preguiça'],tracos=['híbrida criada pelos experimentos de Shido'],esp='brute',f=W)
p('eruza','Eruza Nakanishi','rival',[],['guepardo'],esp='brute',f=W); p('taiga','Taiga','aliado',[],[],esp='brute',f=[W,TV]); p('ichinosuke','Ichinosuke','aliado',[],[],esp='brute',f=[TT,TV])
p('yoko','Yoko','vilã',['mitsukado'],[],f=[TV,TT]); p('kido','Kido','vilão',['kakukyo'],[],esp='brute',f=TV); p('ui','Ui Inaba','aliada',['ishida'],[],esp='brute',f=TT)
p('kaede','Kaede','rival',['yabishi'],[],tracos=['sabe como vencer um texugo-do-mel'],esp='brute',f=TT); p('den','Den','rival',['yabishi'],[],esp='brute',f=TT)
p('pure','Pure Inui','protagonista',[],['beagle'],tracos=['protagonista da fase Bye'],esp='brute',f=TT); p('haiji','Haiji Gotoh','rival',[],[],esp='brute',f=W)
for a,(i,n) in enumerate([('arco-encontro','O encontro'),('arco-torneio','O torneio Killing Bites')]): L.arco(i,n,a+1,'manga',[],f=[TV,TT])
ev=L.ev
ev('ev-zaibatsu','os quatro zaibatsu passam a lutar pelo domínio por meio de Brutes',1,'era-zaibatsu',None,['shido'],'arena',gat=['projeto-secreto','clas-inimigos'],f=TV)
ev('ev-sequestro','colegas forçam Yuuya a dirigir a van em que sequestram Hitomi; ela mata todos menos ele',10,'era-killing-bites','arco-encontro',['yuuya','hitomi'],'van',causas=['ev-zaibatsu'],gat=['sequestro','monstro-com-forma-humana'],f=[TV,TT])
ev('ev-aposta','no ferro-velho, Hitomi aposta o valor dos órgãos de Yuuya numa luta e vence revelando ser um texugo-do-mel',11,'era-killing-bites','arco-encontro',['hitomi','yuuya'],'ferro-velho',causas=['ev-sequestro'],gat=['jogo-mortal-anunciado','primeira-vitoria'],f=TV)
ev('ev-protecao','Hitomi é designada para proteger Yuuya, que vira investidor dela',12,'era-killing-bites','arco-encontro',['hitomi','yuuya','shido'],'laboratorio',causas=['ev-aposta'],gat=['pacto-de-vinculo','crianca-sob-cuidado'],f=[W,TT])
ev('ev-ataque','outro híbrido ataca Yuuya querendo saber de Hitomi',13,'era-killing-bites','arco-encontro',['yuuya','eruza'],'ferro-velho',causas=['ev-protecao'],gat=['ataque-surpresa'],incerto=True,f=TV)
ev('ev-ui','no anime, Hitomi, Yuuya e Ichinosuke recrutam Ui; no mangá ela já é da equipe Ishida',14,'era-killing-bites','arco-encontro',['ui','hitomi','yuuya','ichinosuke'],'ferro-velho',causas=['ev-ataque'],gat=['recrutar-companheiro'],f=TT)
ev('ev-torneio','começa o torneio Killing Bites entre os zaibatsu',20,'era-killing-bites','arco-torneio',['hitomi','yuuya','taiga'],'arena',causas=['ev-ui'],gat=['torneio','clas-inimigos'],f=[W,TV])
ev('ev-kaede','Kaede mostra que o zaibatsu estudou como vencer um texugo-do-mel',21,'era-killing-bites','arco-torneio',['kaede','den','hitomi'],'arena',causas=['ev-torneio'],gat=['rival-mais-forte','armadilha'],f=TT)
ev('ev-kido','Kido empala Taiga e Ichinosuke, e Yoko declara vitória do Mitsukado',22,'era-killing-bites','arco-torneio',['kido','taiga','ichinosuke','yoko'],'arena',causas=['ev-kaede'],gat=['derrota-esmagadora','vilao-revela-plano'],f=TVE)
ev('ev-despertar','Hitomi desperta e se transforma ainda mais na forma monstruosa',23,'era-killing-bites','arco-torneio',['hitomi','kido'],'arena',causas=['ev-kido'],gat=['power-up-pela-raiva','nova-transformacao'],f=TVE)
ev('ev-ordem','depois do torneio, Shido manda Hitomi matar Nomoto, e ela resiste',24,'era-killing-bites','arco-torneio',['shido','hitomi','yuuya'],'laboratorio',causas=['ev-despertar'],gat=['ordem-imoral','dever-contra-desejo'],f=W)
ev('ev-bye','as lutas se tornam públicas, e a história passa a seguir a híbrida de beagle Pure Inui',30,'era-bye','arco-torneio',['pure','hitomi'],'estadio',causas=['ev-ordem'],gat=['era-mudou','mundo-novo'],f=TT)
g=L.gat
g('vitima-que-e-fera','a vítima que é a fera',3,'os sequestradores descobrem que a vítima é uma fera',['sequestro','monstro-com-forma-humana'],['ev-sequestro'])
g('investidor-forcado','o investidor forçado',3,'o rapaz comum vira o patrocinador de uma lutadora para salvar a pele',['pacto-de-vinculo','jogo-mortal-anunciado'],['ev-aposta','ev-protecao'])
g('torneio-dos-conglomerados','o torneio dos conglomerados',3,'conglomerados decidem o domínio da economia por lutas até a morte',['torneio','clas-inimigos'],['ev-zaibatsu','ev-torneio'])
g('ordem-de-matar','a ordem de matar',3,'a lutadora recebe ordem de matar quem passou a proteger',['ordem-imoral','dever-contra-desejo'],['ev-ordem'])
g('estudo-do-inimigo','o estudo do inimigo',3,'o rival estudou o bicho da heroína para vencê-la',['rival-mais-forte','armadilha'],['ev-kaede'])
L.entrada('investidor-novo','ser um investidor de Brutes',['insercao','reencarnacao'],'ev-torneio')
L.entrada('corpo-de-yuuya','ser Yuuya na noite da van',['transmigracao'],'ev-sequestro',corpo='yuuya')
L.entrada('brute-novo','ser um Brute contratado por um zaibatsu',['insercao','transmigracao'],'ev-torneio',corpo='taiga')
for i,t,o,d,f in [('brute-t','Brute','Brute','híbrido de humano e animal',TV),('killing-bites-t','Killing Bites','Killing Bites','as lutas entre Brutes',TV),('ratel','ratel','Ratel','o texugo-do-mel de Hitomi',TV),('texugo','texugo-do-mel','honey badger','o animal mais destemido',TT),('zaibatsu-t','zaibatsu','zaibatsu','conglomerado',TV),
 ('investidor-t','investidor','investor','quem banca o Brute',TT),('ishida-t','Ishida','Ishida','um dos zaibatsu',TV),('mitsukado-t','Mitsukado','Mitsukado','um dos zaibatsu',TV),('yabishi-t','Yabishi','Yabishi','um dos zaibatsu',TV),('kakukyo-t','Kakukyo','Kakukyo','um dos zaibatsu',TV),
 ('presas','presas','fangs','"vence quem tem as presas mais afiadas"',TT),('bye','Killing Bites: Bye','Killing Bites: Bye','a fase que salta no tempo',TT),('beagle','beagle','beagle','o animal de Pure',TT),('guepardo','guepardo','cheetah','o animal de Eruza',W),('preguica','preguiça','sloth','o animal de Nodoka',W),
 ('destroyal','Destroyal','Destroyal','a primeira rodada de lutas',W),('preliminar','preliminar','preliminary round','a fase do torneio',W),('ferro-velho-t','ferro-velho','junkyard','onde os sem-rumo se juntam',TV),('murata','Shinya Murata','Shinya Murata','o roteirista',W),('sumita','Kazuasa Sumita','Kazuasa Sumita','o desenhista',W),
 ('heros','Monthly Hero\'s','Monthly Hero\'s','a revista',W),('liden','Liden Films','Liden Films','o estúdio do anime',W),('fripside','fripSide','fripSide','a banda da abertura',W),('kedamono','Kedamono Damono','Kedamono Damono','o encerramento',W),('forma-monstro','forma monstruosa','monstrous form','o despertar de Hitomi',TV),
 ('van-t','van','van','onde tudo começa',TV),('aposta-t','aposta','wager','o valor dos órgãos de Yuuya',TV),('dna','DNA animal','animal DNA','o que dá o instinto',W),('instinto','instinto','instinct','o que cada Brute herda',TV),('hibrido','híbrido','hybrid','outro nome dos Brutes',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: os Brutes são híbridos feitos por ciência',[W,TV])
R('fonte-do-poder','o DNA animal de cada Brute, que dá força e instinto',[W,TV],sistemas=['brutes'])
R('aquisicao','por experimentos genéticos como os de Shido',W)
R('custo','as lutas são até a morte',TV)
R('limites','cada Brute tem as forças e fraquezas do seu animal; Kaede sabe como vencer um texugo-do-mel',TT)
R('quem-pode','só híbridos',W)
R('heranca','não há herança registrada',W)
R('tecnologia','a do Japão de hoje, mais engenharia genética secreta',W)
R('morte','definitiva, sem volta registrada',TV)
R('tempo-e-dimensoes','não há viagem no tempo; a fase Bye salta para a frente',TT)
R('divindades','não há deuses',W)
R('especies','humanos e Brutes',W)
L.gravar({"id":"killing-bites","formato":1,"nome":"Killing Bites","criadores":["Shinya Murata","Kazuasa Sumita"],"generos":["acao","ficcao-cientifica"],"tags":["hibridos","torneio","ecchi"],
 "obras":[{"id":"manga","titulo":"Killing Bites (mangá, inclui Bye)","tipo":"manga","anos":"2013–","cont":"manga"},{"id":"anime","titulo":"Killing Bites (anime, 12 episódios)","tipo":"anime","anos":"2018","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"muda detalhes, como o recrutamento de Ui"}}],
 "referencias":{"arcos":["O encontro","O torneio Killing Bites"],"fonte":W,"personagensNomeados":14,"personagensNomeadosNota":"Wikipedia, TV Tropes e TheTVDB"}})
