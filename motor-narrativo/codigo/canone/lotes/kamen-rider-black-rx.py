# Lote Kamen Rider Black RX (1988–1989) (CB-D23). Fonte: Wikipedia (só títulos de episódios para muitos eventos).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-black-rx'
L=KRL('kamen-rider-black-rx','Kamen Rider Black RX',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Black_RX','Kamen Rider Black RX — Wikipedia','showa','1988–1989')
L.plano('mundo-kaima','mundo Kaima','o reino da raça Kaima',S)
L.lei('raios-sol','o poder do sol','os raios do sol dão a Kotaro o poder de Black RX',S)
L.esp('kaima','Kaima','raça de monstros do Império Crise',S); L.esp('mutante','mutante',None,S)
L.sis('poderes-kamen-rider-black-rx','luz do sol','poder de RX',['os raios do sol dão o poder a Kotaro depois de o cinto se quebrar','RX tem as formas Robo Rider e Bio Rider'],['a fonte não descreve limites'],[],S)
lugares(L,['Ponte Seto','Shikoku','Tóquio deserta','Vale Milagroso','Campo dos Ossos Brancos','conjunto residencial fantasma'],S)
for i,n,l in [('imperio-crise','Império Crise',['grande-senhor']),('familia-sahara','família Sahara',None),('tropa-ninja','Tropa Ninja dos Homens-Fera',None)]: L.org(i,n,None,l,S)
L.fem=set('reiko utako kyoko hitomi garonia maribaron'.split())
L.elenco([('kotaro','Kotaro Minami (Kamen Rider Black RX)','herói',[],'mutante'),('reiko','Reiko Shiratori','aliado',[]),('shunkichi','Shunkichi Sahara','aliado',['familia-sahara']),('utako','Utako Sahara','aliado',['familia-sahara']),('joe','Joe da Névoa','aliado',[]),('kyoko','Kyoko Matoba','aliado',[]),('goro','Goro','aliado',[]),('shigeru','Shigeru Sahara','aliado',['familia-sahara']),('hitomi','Hitomi Sahara','aliado',['familia-sahara']),('garonia','Princesa Garonia','aliado',[]),('hayato-hayami','Hayato Hayami','neutro',[]),
 ('jark','General Jark','vilão',['imperio-crise'],'kaima'),('maribaron','Maribaron','vilão',['imperio-crise'],'kaima'),('dasmader','Dasmader','vilão',['imperio-crise'],'kaima'),('grande-senhor','Grande Senhor Crise','vilão',['imperio-crise'],'kaima'),('bosgan','Bosgan','vilão',['imperio-crise'],'kaima'),('gatezone','Gatezone','vilão',['imperio-crise'],'kaima'),('gedorian','Gedorian','vilão',['imperio-crise'],'kaima'),('chakram','Chakram','vilão',['imperio-crise'],'kaima'),('shadow-moon','Shadow Moon','vilão',[],'mutante')],S)
L.linha('RX contra o Império Crise',[
 ('ev-sahara','depois da queda da Gorgom, Kotaro vive em paz com a família Sahara',['kotaro','shunkichi','utako','shigeru','hitomi'],['familia-adotiva','volta-para-casa']),
 ('ev-crise','o Império Crise chega para acabar com a humanidade e dominar a Terra',['grande-senhor','jark'],['invasao']),
 ('ev-recusa','Kotaro se recusa a ajudá-los, e o Império o lança de volta à Terra com o cinto quebrado',['kotaro','jark'],['exilio','perda-de-poder']),
 ('ev-rx','ele acorda e descobre que os raios do sol lhe deram o poder de Kamen Rider Black RX',['kotaro'],['despertar-de-poder']),
 ('ev-formas','pelos títulos dos episódios, surgem Robo Rider (ep. 15) e Bio Rider (ep. 17)',['kotaro'],['despertar-de-poder']),
 ('ev-shadow-moon','Shadow Moon aparece (ep. 22), e as forças do General Jark seguem atacando, como na vingança de Bosgan (ep. 26)',['shadow-moon','jark','bosgan'],['inimigo-volta']),
 ('ev-deserto','uma falta de água transforma Tóquio num deserto (eps. 29–30)',['kotaro'],['fim-do-mundo-iminente'],'toquio-deserta'),
 ('ev-ponte-seto','uma batalha decisiva na Ponte Seto (ep. 33)',['kotaro'],['guerra-declarada'],'ponte-seto'),
 ('ev-investida','os Riders fazem uma investida final (ep. 46)',['kotaro'],['grupo-formado']),
 ('ev-final','o último episódio, "Um Amanhã Brilhante!" (ep. 47); o Império Crise é derrotado',['kotaro','grande-senhor'],['primeira-vitoria'])],S)
g=L.gat
g('heroi-renascido-ao-sol','o herói renascido ao sol',3,'derrotado e sem o cinto, o herói ganha um poder novo da luz do sol',['perda-de-poder','despertar-de-poder'],['ev-recusa','ev-rx'])
g('imperio-invasor','o império invasor',3,'um império de outro mundo quer acabar com a humanidade',['invasao'],['ev-crise'])
g('formas-alternativas','as formas alternativas',3,'o herói ganha outras formas, cada uma com seu jeito de lutar',['despertar-de-poder'],['ev-formas'])
g('rival-que-volta','o rival que volta',3,'o rival da série anterior reaparece',['inimigo-volta'],['ev-shadow-moon'])
g('cidade-em-crise','a cidade em crise',3,'o inimigo tira o essencial da cidade e a deixa à beira do fim',['fim-do-mundo-iminente'],['ev-deserto'])
L.entrada('vizinho-sahara','ser vizinho da família Sahara',['insercao','reencarnacao'],'ev-sahara')
L.entrada('refugiado-kaima','ser um Kaima que foge do Império Crise',['insercao'],'ev-crise')
L.entrada('corpo-de-kotaro-rx','ser Kotaro Minami depois da Gorgom',['transmigracao'],'ev-sahara',corpo='kotaro')
L.termos([('rx-t','Kamen Rider Black RX','Kamen Rider Black RX','a forma de Kotaro'),('crise-t','Império Crise','Crisis Empire','a força alienígena inimiga'),('gorgom-t','Gorgom','Gorgom','o inimigo já derrotado'),('kaima-t','Kaima','Kaima','raça de monstros'),('mundo-kaima-t','mundo Kaima','Kaima world','o reino deles'),('rideron','Rideron','Rideron','o "Carro de Luz"'),('robo-rider','Robo Rider','Robo Rider','uma forma de RX'),('bio-rider','Bio Rider','Bio Rider','uma forma de RX'),
 ('shadow-moon-t','Shadow Moon','Shadow Moon','antagonista com poderes como os de RX'),('king-stones','King Stones','King Stones','fontes de poder que Shadow Moon absorve'),('sol-artificial','Sol Artificial','Artificial Sun','uma arma de terror do episódio 19'),('sahara-t','família Sahara','Sahara family','a família com quem Kotaro vive'),('grande-senhor-t','Grande Senhor Crise','Grand Lord Crisis','o soberano do Império'),('jark-t','General Jark','General Jark','o comandante do Império'),('ponte-t','Ponte Seto','Seto Great Bridge','local da batalha decisiva'),('tokyo-deserto','Tóquio deserta','Tokyo desert','Tóquio depois da falta de água'),
 ('cavaleiro-vento','Cavaleiro do Vento','Knight of the Wind','um rival do episódio 3'),('tropa-ninja-t','Tropa Ninja dos Homens-Fera','Beastman Ninja Troop','unidade de ninjas do episódio 37'),('bruxa-cem-olhos','Bruxa dos Cem Olhos','Hag of 100 Eyes','vilã do episódio 41'),('cinto-quebrado','cinto quebrado','shattered belt','como Kotaro volta à Terra'),('amanha-brilhante','Um Amanhã Brilhante!','A Shining Tomorrow!','o último episódio')],S)
regras(L,{'sobrenatural':'em parte: o poder de RX vem da luz do sol, e os inimigos são uma raça de monstros de outro mundo','fonte-do-poder':'os raios do sol, que transformam Kotaro em Black RX depois de o cinto quebrar',
 'aquisicao':'Kotaro ganha o poder ao ser lançado de volta à Terra e banhado pelo sol','custo':'a fonte não descreve um custo','limites':'a fonte não descreve limites',
 'quem-pode':'Kotaro; Shadow Moon tem poderes parecidos','heranca':'Kotaro vem de Black; Shadow Moon absorve as King Stones','tecnologia':'o Rideron, "Carro de Luz", e o Sol Artificial do inimigo',
 'morte':'a fonte não diz quem morre','tempo-e-dimensoes':'o Império Crise vem do mundo Kaima, outro reino','divindades':'a fonte não descreve deuses','especies':'humanos, Kaima e mutantes'},S)
L.nomeados(20); L.fechar()
