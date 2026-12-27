# Lote Kamen Rider Agito (2001–2002) (CB-D25). Fonte: Wikipedia (só um esboço geral e títulos de episódios).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-agito'
L=KRL('kamen-rider-agito','Kamen Rider Agito',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Agito','Kamen Rider Agito — Wikipedia','heisei','2001–2002')
L.plano('cidade-agito','a cidade dos assassinatos','a cidade sem nome onde os Desconhecidos matam',S)
L.lei('natureza-agito','a natureza de Agito','a verdadeira natureza de Agito vai decidir o destino da humanidade',S)
L.esp('lord','Lord','monstros que se veem como protetores da humanidade',S)
L.sis('poderes-kamen-rider-agito','Agito, Gills e os trajes G','formas de Agito e trajes da polícia',['Shoichi vira Agito perto dos Desconhecidos sem saber por quê','a polícia dá a Makoto o traje G3, baseado em Kuuga','Ryo vira Gills ao investigar o suicídio do pai'],['a Burning Form pode sair do controle'],['Burning','Shining'],S)
lugares(L,['cidade dos assassinatos','instalação militar','lago do episódio 12','navio Akatsuki-go','esconderijo da velha Shocker'],S)
for i,n,l in [('policia','polícia (unidade G3)',None),('ga','GA',['risa']),('lords-org','raça dos Lords',None)]: L.org(i,n,None,l,S)
L.fem=set('mana kaoru sumiko yukina risa sayaka ruriko rei'.split())
L.elenco([('shoichi','Shoichi Tsugami (Agito)','herói',[]),('makoto','Makoto Hikawa (G3)','herói',['policia']),('ryo','Ryo Ashihara (Gills)','herói',[]),('mana','Mana Kazaya','neutro',[]),('yoshihiko','Yoshihiko Misugi','neutro',[]),('taichi','Taichi Misugi','neutro',[]),('kaoru','Kaoru Kino','neutro',[]),('sumiko','Sumiko Ozawa','aliado',['policia']),('hojo','Toru Hojo','neutro',['policia']),('omuro','Takahiro Omuro','neutro',[]),
 ('nobuyuki','Nobuyuki Kazaya','neutro',[]),('yukina','Yukina Sawaki','neutro',[]),('tetsuya','Tetsuya Sawaki','neutro',[]),('azuma','Azuma Kunieda','aliado',[]),('hiroki','Hiroki Kunieda','neutro',[]),('risa','Risa Fukami','vilão',['ga']),('sayaka','Sayaka Kahara','aliado',[]),('shiro-mizuki','Shiro Mizuki','neutro',[]),('ruriko','Ruriko Aoi','neutro',[]),('rei','Rei Motoki','neutro',[])],S)
L.linha('Agito, G3 e Gills',[
 ('ev-unknown','dois anos depois do caso das Formas de Vida Não Identificadas, começam assassinatos inexplicáveis por seres que a polícia chama de "Desconhecidos"',[],['misterio','assassinato-testemunhado']),
 ('ev-shoichi','Shoichi Tsugami acorda sem memória e vira Agito perto dos Desconhecidos',['shoichi'],['perda-de-memoria','despertar-de-poder']),
 ('ev-lords','os Lords, que se veem como protetores da humanidade, matam certas pessoas numa série de assassinatos',[],['vilao-revela-plano','injustica-social']),
 ('ev-g3','a polícia põe Makoto Hikawa no traje G3, baseado no traje de Kuuga',['makoto','sumiko'],['despertar-de-poder','heranca']),
 ('ev-gills','Shoichi e Makoto desconfiam um do outro e depois se juntam a Ryo Ashihara, que vira Gills ao investigar o suicídio do pai',['shoichi','makoto','ryo'],['aliado-improvavel','segredo-de-familia']),
 ('ev-burning','a psicóloga Azuma Kunieda ajuda Shoichi a controlar a Burning Form, que tinha saído do controle (especial)',['azuma','shoichi'],['treino-com-mestre']),
 ('ev-ryo','os títulos dos episódios falam em "Ryo morre..." (ep. 27) e "A ressurreição de Gills" (ep. 32)',['ryo'],['morte-anunciada','inimigo-volta']),
 ('ev-destino','a série caminha para a revelação de que a natureza de Agito decide o destino da humanidade; o último episódio se chama "AGITΩ"',['shoichi'],['verdade-do-mundo','profecia'])],S)
L.ev('g4-sayaka','no filme Project G4, Shoichi conhece Sayaka Kahara, que prevê o futuro e fugiu de uma instalação militar; o grupo GA quer o poder dela para o sistema G4',30,'era-serie',part=['shoichi','sayaka','risa'],lugar='instalacao-militar',gat=['crianca-sob-cuidado','profecia'],f=S,cont='project-g4')
L.ev('g4-formigas','Agito e Gills lutam contra os Lords Formiga, enquanto G3 e G4 resolvem a rivalidade',31,'era-serie',part=['shoichi','ryo','makoto'],causas=['g4-sayaka'],gat=['rival-mais-forte'],f=S,cont='project-g4')
g=L.gat
g('heroi-sem-memoria','o herói sem memória',3,'o herói acorda sem lembrar quem é e se transforma sem saber por quê',['perda-de-memoria','despertar-de-poder'],['ev-shoichi'])
g('policia-com-armadura','a polícia com armadura',3,'a polícia cria o próprio herói blindado com base num herói anterior',['heranca'],['ev-g3'])
g('monstros-protetores','os monstros que se acham protetores',3,'os assassinos acreditam estar protegendo a humanidade',['injustica-social','vilao-revela-plano'],['ev-lords'])
g('tres-herois','os três heróis desconfiados',3,'heróis de origens diferentes desconfiam uns dos outros antes de se unir',['aliado-improvavel'],['ev-gills'])
g('vidente-cobicada','a vidente cobiçada',3,'uma jovem que vê o futuro é caçada por militares',['crianca-sob-cuidado','profecia'],['g4-sayaka'])
L.entrada('policial-g3','ser da equipe da polícia que cuida do G3',['insercao','reencarnacao'],'ev-g3')
L.entrada('vitima-lords','ser um dos alvos dos Lords',['insercao'],'ev-lords')
L.entrada('corpo-de-shoichi','ser Shoichi Tsugami ao acordar sem memória',['transmigracao'],'ev-shoichi',corpo='shoichi')
L.termos([('unknown-t','Desconhecidos','Unknown','seres que a polícia não consegue identificar'),('lords-t','Lords','Lords','monstros que se veem como defensores da humanidade'),('lords-formiga','Lords Formiga','Ant Lords','Lords do filme'),('lord-besouro','Lord Besouro','Beetle Lord','Lord do especial'),('corvus','Corvus Canosus','Corvus Canosus','um Lord'),('hydrozoa','Lord Hydrozoa','Hydrozoa Lord','Lord da história S.I.C.'),('raca-lord','raça Lord','Lord race','os Lords como um todo'),
 ('g3-t','G3','G3','o traje de Makoto'),('g3x','G3-X','G3-X','o G3 melhorado'),('g3-mild','G3 Mild','G3 Mild','forma mais leve do especial'),('g4-t','G4','G4','traje feito com projetos roubados de Ozawa'),('g4x','G4-X','G4-X','G4 melhorado da história S.I.C.'),('gills-t','Kamen Rider Gills','Kamen Rider Gills','a forma pré-Agito de Ryo'),('agito-t','Agito','Agito','o Rider de Shoichi'),('burning-t','Burning Form','Burning Form','forma que sai do controle'),('shining-t','Shining Form','Shining Form','forma do especial'),
 ('antares','Antares','Antares','arma especial do G3'),('ga-t','GA','GA','o grupo militar que quer Sayaka'),('kingstones','Kingstones','Kingstones','o que o vilão do jogo quer'),('teleppi','Teleppi','Teleppi','o mascote da Televi-Kun'),('caso-ulf','caso das Formas de Vida Não Identificadas','Unidentified Lifeform case','o incidente que terminou dois anos antes')],S)
regras(L,{'sobrenatural':'sim: Agito e Gills são poderes despertados, e os Lords são seres misteriosos','fonte-do-poder':'o poder de Agito, que desperta perto dos Desconhecidos; Gills; e os trajes G3 e G4 da polícia e dos militares',
 'aquisicao':'Shoichi se transforma sem saber por quê; Makoto recebe o G3 da polícia; Ryo vira Gills ao investigar o pai; Sayaka nasceu vidente','custo':'a fonte cita pelos títulos que Ryo morre e volta; a Burning Form pode sair do controle','limites':'a Burning Form fica descontrolada até Shoichi aprender a controlá-la; a fonte não explica os limites completos de Agito',
 'quem-pode':'quem desperta como Agito ou Gills; humanos com os trajes G','heranca':'o G3 é baseado no traje de Kuuga, da série anterior','tecnologia':'os trajes G3, G3-X, G4 e a arma Antares',
 'morte':'a fonte cita pelos títulos "Ryo morre..." e "A ressurreição de Gills", sem detalhes','tempo-e-dimensoes':'a fonte não descreve viagem no tempo','divindades':'a fonte não descreve deuses; os Lords se veem como protetores da humanidade','especies':'humanos e Lords'},S)
L.nomeados(20); L.fechar(cont_extra=[({'id':'project-g4','titulo':'Kamen Rider Agito: Project G4','tipo':'filme','anos':'2001','cont':'project-g4'},{'id':'project-g4','nome':'Project G4 (filme)','canonicidade':'secundaria'})])
