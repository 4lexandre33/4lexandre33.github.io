# Lote Kamen Rider MY-TH (2026–) (CB-D51). Série em exibição (estreia em 6/9/2026). Fontes: Wikipedia, TMDB, MyDramaList, Plex, FanBolt.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-my-th'; TM='tmdb-my-th-16'; MD='mydramalist-my-th-1'; PX='plex-my-th'; FB='fanbolt-my-th'; BB='bingebase-my-th'
L=KRL('kamen-rider-my-th','Kamen Rider MY-TH',S,'https://en.wikipedia.org/wiki/Kamen_Rider_MY-TH','Kamen Rider MY-TH — Wikipedia','reiwa','2026–')
for i,t,u in [(TM,'Kamen Rider MY-TH S1E16 — TMDB','https://www.themoviedb.org/tv/318445/season/1/episode/16'),(MD,'Kamen Rider MY-TH Episode 1 — MyDramaList','https://mydramalist.com/808284-kamen-rider-my-th/episode/1'),(PX,'Kamen Rider MY-TH Season 1 — Plex','https://watch.plex.tv/show/kamen-rider-my-th/season/1'),(FB,'Kamen Rider MY-TH Cast — FanBolt','https://www.fanbolt.com/title/tv/318445/kamen-rider-my-th/'),(BB,'Kamen Rider MY-TH Season 1 — Bingebase','https://bingebase.com/tv/kamen-rider-my-th-2026/season/1')]: L.src(i,t,u)
L.era('era-alianca','A aliança dos Doze Signos','antes-da-obra',-1,'há muito tempo, os Doze Signos formam a Zyunishi Doumei e entram num sono de cem anos',[TM,PX])
L.plano('japao-my-th','Japão','onde os Fukashigi atacam pessoas',S)
L.lei('sono-cem-anos','o sono de cem anos','os membros da Zyunishi Doumei dormiram cem anos esperando a batalha contra os Fukashigi',TM)
L.esp('fukashigi','Fukashigi','raça misteriosa de monstros',S)
L.sis('poderes-kamen-rider-my-th','My-Th Driver','poderes de signo',['Sora luta com poderes de rato','My-Th muda para a Wolf Frame'],['a fonte não explica como os poderes são obtidos nem seus limites'],['Wolf Frame'],[S,TM,PX])
L.lugar('mansao-mizuki','mansão Mizuki',f=PX); L.lugar('japao','Japão',f=S); L.lugar('esconderijo-fukashigi','esconderijo dos Fukashigi',f=TM); L.lugar('escola-yuna','escola de Yuna',f=MD); L.lugar('sede-zyunishi','sede da Zyunishi Doumei',f=MD)
for i,n,l in [('zyunishi','Zyunishi Doumei',['kamuri']),('mizuki','família Mizuki',['yuna'])]: L.org(i,n,None,l,[S,MD])
L.fem=set('yuna datt mutn shiori'.split())
L.elenco([('sora','Sora Otosumi (My-Th)','herói',['mizuki']),('yuna','Yuna Mizuki','aliado',['mizuki']),('tatsuomi','Tatsuomi Asao (Rid)','neutro',['zyunishi']),('kamuri','Kamuri Minetaka (Maou)','vilão',['zyunishi']),('akira','Akira Amakata (Valtz)','aliado',[]),('my-th-anterior','o My-Th anterior','neutro',[]),('ryuz','Ryuz','neutro',['zyunishi']),('tigre','Tigre','neutro',['zyunishi']),('datt','Datt','neutro',['zyunishi']),('jyao','Jyao','vilão',['zyunishi']),
 ('mutn','Mutn','neutro',['zyunishi']),('ende','Ende','neutro',[]),('kei','Kei','neutro',['zyunishi']),('vanken','Vanken','neutro',['zyunishi']),('shiori','Shiori','aliado',[]),('pai-shiori','pai de Shiori','neutro',[])],[S,FB,BB])
L.ev('ev-alianca','há muito tempo, os Doze Signos formam a Zyunishi Doumei para proteger a humanidade dos Fukashigi e entram num sono de cem anos',1,'era-alianca',part=[],gat=['guardiao-escolhido','profecia'],f=[TM,PX])
L.linha('O Meister e a jovem senhora',[
 ('ev-meister','Sora Otosumi, o cínico Meister da família Mizuki, mora numa mansão com a jovem Yuna e luta contra os Fukashigi como Kamen Rider My-Th para protegê-la',['sora','yuna'],['identidade-dupla','juramento-de-vinganca'],'mansao-mizuki'),
 ('ev-despertar','a Zyunishi Doumei, liderada por Kamuri Minetaka, acorda do sono de cem anos e volta à ativa',['kamuri'],['aposentado-volta-a-ativa','inimigo-volta'],'sede-zyunishi'),
 ('ev-tatsuomi','Tatsuomi Asao se envolve num incidente com um Fukashigi, e Sora se transforma diante dele',['tatsuomi','sora'],['mascara-caida']),
 ('ev-rid','Tatsuomi, que vigiava Sora para a aliança, se transforma em Kamen Rider Rid',['tatsuomi'],['espiao-no-grupo','despertar-de-poder']),
 ('ev-datt','Datt aparece e transforma a luta contra um Fukashigi numa batalha a três',['datt','sora'],['rival-mais-forte']),
 ('ev-shiori','Sora e Yuna lutam para trazer de volta o pai de Shiori, e Sora pede ajuda a Tatsuomi',['sora','yuna','shiori','pai-shiori','tatsuomi'],['aliado-improvavel']),
 ('ev-jyao','Jyao, que quer o aparelho de transformação de My-Th, interfere numa luta',['jyao','sora'],['reliquia-roubada']),
 ('ev-poderoso','surge um Fukashigi nunca visto que bloqueia até o golpe final de My-Th',['sora'],['rival-mais-forte']),
 ('ev-capturados','Sora e Tatsuomi seguem os rastros dos Fukashigi e acham os desaparecidos; surge um Fukashigi com novos poderes, enquanto Ryuz começa a agir',['sora','tatsuomi','ryuz'],['misterio'],'esconderijo-fukashigi')],[S,TM,PX,BB])
g=L.gat
g('mordomo-heroi','o mordomo herói',3,'o criado cínico de uma família rica protege a jovem senhora como herói',['identidade-dupla'],['ev-meister'])
g('alianca-desperta','a aliança desperta',3,'guerreiros antigos acordam de um longo sono e veem o herói como ameaça',['aposentado-volta-a-ativa','alianca-instavel'],['ev-alianca','ev-despertar'])
g('vigia-infiltrado','o vigia infiltrado',3,'o tutor da jovem é um espião da aliança',['espiao-no-grupo'],['ev-rid'])
g('rivais-do-zodiaco','os rivais do zodíaco',3,'Riders de cada signo disputam os monstros e o poder do herói',['rival-mais-forte','reliquia-roubada'],['ev-datt','ev-jyao'])
g('jovem-guardia','a jovem com o ovo',3,'a jovem protegida carrega um ovo de poder lendário',['segredo-de-familia'],['ev-meister'])
L.entrada('colega-yuna','ser colega de escola de Yuna Mizuki',['insercao','reencarnacao'],'ev-meister')
L.entrada('membro-zyunishi','ser membro da Zyunishi Doumei que acorda do sono',['insercao'],'ev-despertar')
L.entrada('corpo-de-sora','ser Sora Otosumi como Meister',['transmigracao'],'ev-meister',corpo='sora')
L.termos([('fukashigi-t','Fukashigi','Fukashigi','a raça misteriosa de monstros'),('zyunishi-t','Zyunishi Doumei','Zyunishi Doumei','a aliança dos Riders dos doze signos'),('meister-t','Meister','Meister','o título de Sora como criado da família Mizuki'),('ovo-fenix','Phoenix Ride Egg','Phoenix Ride Egg','o ovo cujo hospedeiro é Yuna'),('rid-t','Rid','Kamen Rider Rid','o Rider de Tatsuomi'),('maou-t','Maou','Kamen Rider Maou','o Rider de Kamuri'),('valtz-t','Valtz','Kamen Rider Valtz','o Rider de Akira, ex-membro da aliança'),
 ('doze-signos','Doze Signos','Twelve Animal Signs','quem formou a aliança'),('sono-t','sono de cem anos','100-year slumber','o sono da aliança'),('wolf-frame','Wolf Frame','Wolf Frame','uma forma de My-Th'),('my-th-driver','My-Th Driver','My-Th Driver','o aparelho de transformação de Sora'),('buckle-tigre','fivela de Tigre','Buckle left by Tigre','a fivela que Tatsuomi usa para virar Rid'),('poder-rato','poderes de rato','mouse powers','como My-Th derrota os monstros'),('tigre-t','Tigre','Kamen Rider Tigre','Rider da aliança'),('datt-t','Datt','Kamen Rider Datt','Rider da aliança com grande salto'),
 ('jyao-t','Jyao','Kamen Rider Jyao','Rider que quer o aparelho de My-Th'),('vanken-t','Vanken','Kamen Rider Vanken','Rider da aliança'),('mutn-t','Mutn','Kamen Rider Mutn','Rider da aliança'),('kei-t','Kei','Kamen Rider Kei','Rider da aliança'),('mizuki-t','família Mizuki','Mizuki family','a família a quem Sora serve'),('oitavo-reiwa','oitava série Reiwa','8th Reiwa entry','a posição de MY-TH na franquia')],[S,TM,PX,FB])
regras(L,{'sobrenatural':'sim: os Fukashigi são uma raça misteriosa, e a aliança dos Doze Signos dormiu cem anos','fonte-do-poder':'o My-Th Driver; Sora luta com poderes de rato e tem a Wolf Frame; os Riders da aliança têm poderes de signo',
 'aquisicao':'a fonte não explica como Sora ganhou o poder; Tatsuomi vira Rid com a fivela deixada por Tigre e o My-Th Driver','custo':'a fonte não descreve custos','limites':'a fonte não descreve limites; um Fukashigi chega a bloquear o golpe final de My-Th',
 'quem-pode':'os Riders da Zyunishi Doumei e Sora, o Meister','heranca':'houve um My-Th anterior; Yuna é a hospedeira do Phoenix Ride Egg','tecnologia':'o My-Th Driver e as fivelas da aliança',
 'morte':'a fonte não registra mortes até agora','tempo-e-dimensoes':'a aliança dormiu cem anos; a fonte não descreve viagem no tempo','divindades':'a fonte não descreve deuses','especies':'humanos e Fukashigi'},[S,TM,PX])
L.nomeados(16); L.fechar(nota='série em exibição; personagens das páginas da série até o episódio 16')
