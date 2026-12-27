# Lote Kamen Rider Hibiki (2005–2006) (CB-D29). Fonte: Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-hibiki'
L=KRL('kamen-rider-hibiki','Kamen Rider Hibiki',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Hibiki','Kamen Rider Hibiki — Wikipedia','heisei','2005–2006')
L.plano('japao-oni','Japão dos Oni','os escritórios da Takeshi se espalham pelo país',S)
L.lei('som-puro','o som puro','os Makamou se desestabilizam e explodem expostos ao som puro; os do tipo verão só param se o original for destruído',S)
L.esp('makamou','Makamou','feras devoradoras de gente',S); L.esp('clone','clone','como os Douji e as Hime',S); L.esp('oni','Oni','protetores que lutam com som',S)
L.sis('poderes-kamen-rider-hibiki','poder Oni pelo som','pirocinese, aerocinese, eletrocinese e sonocinese',['os Oni se transformam com diapasões, apitos ou braceletes','a forma Kurenai de Hibiki vem do treino de verão'],['a Armed Saber tira a transformação do Oni por um mês','o poder Oni consumiu Shuki','o feitiço proibido de Zanki o mantém vivo a um grande custo'],['Kurenai','Armed'],S)
lugares(L,['Yoshino','Japão','região de Kanto','Floresta de Kodama','Casa de Estilo Ocidental'],S)
for i,n,l in [('takeshi','Takeshi',['ichiro']),('filial-kanto','filial de Kanto',['ichiro'])]: L.org(i,n,None,l,S)
L.fem=set('akira kasumi hinaka midori hitomi ikuko shuki mulher-casa super-hime'.split())
L.elenco([('hibiki','Hibiki (Hitoshi Hidaka)','herói',['takeshi'],'oni'),('asumu','Asumu Adachi','aliado',[]),('ibuki','Ibuki (Iori Izumi)','herói',['takeshi'],'oni'),('akira','Akira Amami','aliado',['takeshi']),('todoroki','Todoroki (Tomizo Todayama)','herói',['takeshi'],'oni'),('zanki','Zanki (Zaoumaru Zaitsuhara)','herói',['takeshi'],'oni'),('ichiro','Ichiro Tachibana','aliado',['takeshi','filial-kanto']),('kasumi','Kasumi Tachibana','aliado',['takeshi']),('hinaka','Hinaka Tachibana','aliado',['takeshi']),
 ('midori','Midori Takizawa','aliado',['takeshi']),('kogure','Konosuke Kogure','aliado',['takeshi']),('hitomi','Hitomi Mochida','aliado',[]),('kiriya','Kyosuke Kiriya','aliado',[]),('ikuko','Ikuko Adachi','família',[]),('shuki','Shuki (Shiori Shinagawa)','neutro',[],'oni'),('notsugo','Notsugo','vilão',[],'makamou'),('homem-casa','Homem da Casa de Estilo Ocidental','vilão',[],'clone'),('mulher-casa','Mulher da Casa de Estilo Ocidental','vilão',[],'clone'),('super-douji','Super Douji','vilão',[],'clone'),('super-hime','Super Hime','vilão',[],'clone'),('kodama','Kodama','vilão',[],'makamou')],S)
L.linha('Os Oni contra os Makamou',[
 ('ev-aprendiz','o veterano Hibiki toma o colegial Asumu Adachi como aprendiz enquanto lutam contra os Makamou',['hibiki','asumu'],['treino-com-mestre']),
 ('ev-aumento','o número de Makamou cresce muito, sinal de uma ameaça maior',['hibiki'],['fim-do-mundo-iminente','misterio']),
 ('ev-shuki','Shuki, ex-Oni que caça o Makamou Notsugo por ter matado sua família, fere o aprendiz Zanki e perde o título; depois volta de armadura, pega o bracelete de Todoroki e treina Akira',['shuki','zanki','todoroki','akira','notsugo'],['juramento-de-vinganca','queda-em-desgraca']),
 ('ev-kiriya','Asumu desiste de ser Oni para viver normalmente, e Kyosuke Kiriya vira aprendiz de Hibiki',['asumu','kiriya','hibiki'],['partida-de-alguem','rival-de-infancia']),
 ('ev-orochi','começa o Fenômeno Orochi: a Floresta de Kodama aparece e os Makamou se espalham; Kodama prende Kasumi e Ibuki, e os Oni a destroem',['kodama','kasumi','ibuki'],['fim-do-mundo-iminente'],'floresta-de-kodama',[('kodama','vivo',False)]),
 ('ev-clones','os clones Douji e Hime se rebelam contra os criadores e morrem quando o suprimento que prolonga a vida é cortado',['super-douji','super-hime','homem-casa','mulher-casa'],['traicao-da-organizacao'],None,[('super-douji','vivo',False),('super-hime','vivo',False)]),
 ('ev-shuki-morre','Shuki se sacrifica para que Zanki mate Notsugo',['shuki','zanki','notsugo'],['sacrificio-por-ele','juramento-de-vinganca'],None,[('shuki','vivo',False),('notsugo','vivo',False)]),
 ('ev-zanki','forçado a se transformar de novo, Zanki usa um feitiço proibido para continuar vivo até Todoroki se virar sozinho',['zanki','todoroki'],['mestre-se-sacrifica','maldicao']),
 ('ev-selo','Hibiki para o Orochi com um ritual de selo, e os Makamou voltam ao normal',['hibiki'],['primeira-vitoria']),
 ('ev-casa','o Homem e a Mulher da Casa de Estilo Ocidental se revelam clones de um par misterioso que continua o trabalho deles',['homem-casa','mulher-casa'],['identidade-do-vilao','inimigo-volta'],'casa-de-estilo-ocidental')],S)
g=L.gat
g('mestre-e-aprendiz','o mestre e o aprendiz',3,'um veterano ensina um jovem, e o jovem escolhe se seguirá o caminho',['treino-com-mestre','partida-de-alguem'],['ev-aprendiz','ev-kiriya'])
g('cacadora-vingativa','a caçadora vingativa',3,'a vingança consome a heroína, que se redime com a própria vida',['juramento-de-vinganca','sacrificio-por-ele'],['ev-shuki','ev-shuki-morre'])
g('enxame-final','o enxame final',3,'todos os monstros aparecem ao mesmo tempo na crise final',['fim-do-mundo-iminente'],['ev-aumento','ev-orochi'])
g('clones-rebeldes','os clones rebeldes',3,'as criaturas criadas se voltam contra os criadores e pagam caro',['traicao-da-organizacao'],['ev-clones'])
g('feitico-proibido','o feitiço proibido',3,'o mestre paga um preço alto para continuar ao lado do aprendiz',['mestre-se-sacrifica','maldicao'],['ev-zanki'])
L.entrada('aprendiz-oni','ser aprendiz de Oni na filial de Kanto',['insercao','reencarnacao'],'ev-aprendiz')
L.entrada('colega-asumu','ser colega de escola de Asumu e Hitomi',['insercao'],'ev-aprendiz')
L.entrada('corpo-de-asumu','ser Asumu Adachi ao conhecer Hibiki',['transmigracao'],'ev-aprendiz',corpo='asumu')
L.termos([('oni-t','Oni','Oni','protetores que lutam contra Makamou com som'),('takeshi-t','Takeshi','Takeshi','a organização secreta dos Oni'),('makamou-t','Makamou','Makamou','feras devoradoras de gente'),('ongeki','Ongeki','Ongeki','golpes finais de som'),('ongekikou','Ongekikou','Ongekikou','fivela das armas de tambor'),('ongekimei','Ongekimei','Ongekimei','fivela das armas de sopro'),('ongekishin','Ongekishin','Ongekishin','fivela das armas de corda'),('onkaku','Onkaku','Onkaku','o diapasão de Hibiki'),
 ('onteki','Onteki','Onteki','o apito de Ibuki'),('onjou','Onjou','Onjou','o bracelete de Todoroki'),('onka','Onka','Onka','o bracelete de Zanki'),('armed-saber','Armed Saber','Armed Saber','lâmina poderosa com modos'),('kengeki','Kengeki Mode','Kengeki Mode','modo espada'),('ongeki-mode','Ongeki Mode','Ongeki Mode','modo de som'),('orochi-t','Fenômeno Orochi','Orochi Phenomenon','quando todos os Makamou aparecem juntos'),('douji','Douji','Douji','clones servos do Homem'),
 ('hime','Hime','Hime','clones servas da Mulher'),('disk-animals','Disk Animals','Disk Animals','companheiros falantes que trazem equipamento'),('kugutsu','Kugutsu','Kugutsu','clones que criam Makamou Pais'),('oni-yoroi','Oni no Yoroi','Oni no Yoroi','a armadura de Shuki'),('sobi-tai','Sōbi Tai','Sōbi Tai','o cinto de equipamentos')],S)
regras(L,{'sobrenatural':'sim: os Oni usam poder espiritual pelo som, e os Makamou são feras sobrenaturais; há feitiços','fonte-do-poder':'o poder Oni, despertado por instrumentos de afinação ou braceletes e ampliado pelo treino',
 'aquisicao':'pelo treino como aprendiz e pela transformação com o instrumento; Hibiki ganha a forma Kurenai no treino de verão','custo':'o poder Oni consumiu Shuki; a Armed Saber tira a transformação por um mês; o feitiço de Zanki tem alto custo','limites':'os Makamou do tipo verão só param se o original for destruído',
 'quem-pode':'quem treina para ser Oni','heranca':'os Oni passam o título e o instrumento aos aprendizes','tecnologia':'as armas de som, as fivelas Ongeki e os Disk Animals',
 'morte':'definitiva para Shuki e os clones; Zanki se mantém vivo por um feitiço proibido','tempo-e-dimensoes':'a fonte não descreve viagem no tempo','divindades':'a fonte não descreve deuses; o Homem e a Mulher são clones de um par misterioso','especies':'humanos, Oni, Makamou e clones'},S)
L.nomeados(21); L.fechar()
