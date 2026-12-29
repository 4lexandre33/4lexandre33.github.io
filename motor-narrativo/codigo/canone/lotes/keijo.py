# Lote Keijo!!!!!!!! (CE-D13). Mangá de Daichi Sorayomi como continuidade principal; anime de 2016 como secundária.
# Obra ecchi: só fatos de enredo, sem descrição física e sem nada sexualizado; o esporte é descrito só pelas regras.
# Fontes: Wikipedia, TV Tropes, a wiki Fandom e Anime News Network.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-keijo'; TT='tvtropes-keijo'; FD='fandom-keijo'; ANN='ann-keijo'
L=Lote('keijo','keijo',W)
L.src(W,'Keijo (manga) — Wikipedia','https://en.wikipedia.org/wiki/Keijo_(manga)')
L.src(TT,'Keijo — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Anime/Keijo')
L.src(FD,'Keijo Wiki (Mio Kusakai)','https://keijo.fandom.com/wiki/Mio_Kusakai?oldid=8387')
L.src(ANN,'Keijo!!!!!!!! (manga) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=18056')
L.era('era-infancia','A infância pobre de Nozomi','antes-da-obra',1,'Nozomi cresce numa família pobre treinando ginástica',[W,ANN])
L.era('era-escola','A escola de keijo','obra',2,'Nozomi entra na Escola de Keijo de Setouchi depois do colegial',[W,FD])
L.plano('japao','Japão com keijo','um Japão onde o keijo é um esporte de apostas popular',W)
L.lei('lei-keijo','as regras do keijo','as atletas lutam em plataformas flutuantes na água; cai quem sai da plataforma',[W,TT])
L.esp('humano','humano',None,[W])
L.sis('keijo','o keijo','esporte',['partidas em plataformas flutuantes sobre a água','vence quem fica na plataforma','é proibido usar as mãos; as atletas criam golpes especiais'],['dano demais ao traje dá falta por exposição'],['aluna regular','turma de elite','profissional'],[W,TT])
for i,n in [('setouchi','a Escola de Keijo de Setouchi'),('suruga','a Escola de Keijo de Suruga'),('shimizu','o Estádio de Keijo de Shimizu'),('nishinomiya','Nishinomiya'),('hiroshima','Hiroshima'),('vilarejo','o vilarejo de Non')]: L.lugar(i,n,None,f=[W,FD])
for i,n,lid in [('setouchi-o','Escola de Setouchi (Oeste)',['nozomi']),('suruga-o','Escola de Suruga (Leste)',['maya']),('elite','turma de elite de Setouchi',['mio'])]: L.org(i,n,None,lid,[FD,W])
L.fem=set('nozomi sayaka kazane non miku mio hanabi kotone usagi maya sanae yuko ai momo'.split())
p=L.p
p('nozomi','Nozomi Kaminashi','protagonista',['setouchi-o'],['Canhão de Vácuo','ginástica'],[('melhor amiga','sayaka')],tracos=['ginasta de família pobre que quer ficar rica no keijo'],f=[W,ANN])
p('sayaka','Sayaka Miyata','aliada',['setouchi-o'],['judô'],tracos=['ex-campeã de judô, a mais rápida das novatas','o pai aceita a troca de esporte quando ela vence com um golpe de judô'],f=[W,TT])
p('kazane','Kazane Aoba','aliada',['setouchi-o'],['contra-ataque','copiar golpes'],tracos=['tímida de Hiroshima, envergonhada do sotaque'],f=W)
p('non','Non Toyoguchi','aliada',['setouchi-o'],['defesa'],tracos=['do interior; quer fama para salvar o vilarejo, que perde gente'],f=W)
p('miku','Miku Kobayakawa','mentora',['setouchi-o'],['Canhão de Vácuo'],tracos=['professora do Oeste, rival da diretora do Leste'],f=W)
p('mio','Mio Kusakai','rival',['elite'],[],tracos=['primeira da turma de elite'],f=FD)
p('hanabi','Hanabi Kawai','neutra',['setouchi-o'],[],f=[TT,W]); p('kotone','Kotone Fujisaki','neutra',['setouchi-o'],[],f=W)
p('usagi','Usagi Tsukishita','neutra',[],[],f=W); p('maya','Maya','rival',['suruga-o'],[],tracos=['vencida por Nozomi na Guerra Leste-Oeste'],f=TT)
p('sanae','Sanae Hououin','rival',['suruga-o'],[],f=W); p('yuko','Yuko Oshima','neutra',['setouchi-o'],[],f=TT)
p('ai','Ai Shimada','neutra',['setouchi-o'],[],f=FD); p('momo','Momo Horiuchi','neutra',['setouchi-o'],[],f=FD)
for a,(i,n) in enumerate([('arco-escola','A escola de Setouchi'),('arco-guerra','A Guerra Leste-Oeste')]): L.arco(i,n,a+1,'manga',[],f=[W,FD])
ev=L.ev
ev('ev-pobreza','Nozomi cresce pobre e treina ginástica',1,'era-infancia',None,['nozomi'],'setouchi',gat=['pobreza','sonho-de-ser-o-maior'],f=[ANN,W])
ev('ev-entrada','depois do colegial, Nozomi é aceita na escola de Setouchi e reencontra Sayaka, que conheceu nos testes',10,'era-escola','arco-escola',['nozomi','sayaka'],'setouchi',causas=['ev-pobreza'],gat=['exame-ou-prova','reencontro'],f=[W,FD])
ev('ev-amigas','Nozomi faz amizade com Kazane e Non',11,'era-escola','arco-escola',['nozomi','kazane','non'],'setouchi',causas=['ev-entrada'],gat=['grupo-formado'],f=W)
ev('ev-canhao','Nozomi cria o Canhão de Vácuo, golpe perigoso que uma veterana já usou',12,'era-escola','arco-escola',['nozomi'],'setouchi',causas=['ev-amigas'],gat=['despertar-de-poder','tecnica-proibida'],f=W)
ev('ev-exames-mio','Mio passa nos exames e enfrenta alunas regulares, entre elas Kazane, Ai e Momo',13,'era-escola','arco-escola',['mio','kazane','ai','momo'],'setouchi',causas=['ev-canhao'],gat=['exame-de-promocao','desafio-de-rival'],f=FD)
ev('ev-elite','Nozomi entra na turma de elite para a Guerra Leste-Oeste',14,'era-escola','arco-escola',['nozomi','mio'],'setouchi',causas=['ev-exames-mio'],gat=['promocao'],f=W)
ev('ev-guerra','no Estádio de Shimizu, Setouchi e Suruga se enfrentam na Guerra Leste-Oeste; o Leste venceu as dez edições anteriores',20,'era-escola','arco-guerra',['nozomi','sayaka','maya'],'shimizu',causas=['ev-elite'],gat=['torneio','rival-mais-forte'],f=[FD,W])
ev('ev-sayaka-pai','Sayaka vence com um golpe de judô, e o pai aceita a troca de esporte',21,'era-escola','arco-guerra',['sayaka'],'shimizu',causas=['ev-guerra'],gat=['reconciliacao','primeira-vitoria'],f=W)
ev('ev-segunda','na segunda corrida, Kazane copia os golpes de quem toca, mas o Leste vence com Sanae quase caindo na água',22,'era-escola','arco-guerra',['kazane','sanae'],'shimizu',causas=['ev-sayaka-pai'],gat=['derrota-esmagadora'],f=W)
ev('ev-final','Nozomi vence Maya na partida final da Guerra Leste-Oeste',23,'era-escola','arco-guerra',['nozomi','maya','yuko'],'shimizu',causas=['ev-segunda'],gat=['duelo-decisivo','primeira-vitoria'],f=TT)
ev('ev-pro','na primeira corrida como profissional, Nozomi cai nos primeiros segundos',24,'era-escola','arco-guerra',['nozomi'],'nishinomiya',causas=['ev-final'],gat=['humilhacao-publica','era-mudou'],f=TT)
g=L.gat
g('atleta-pobre','a atleta pobre',3,'uma garota pobre entra num esporte de apostas para sustentar a família',['pobreza','sonho-de-ser-o-maior'],['ev-pobreza'])
g('golpe-perigoso','o golpe perigoso',3,'a novata cria um golpe que a mestra já usou e sabe o perigo',['tecnica-proibida','despertar-de-poder'],['ev-canhao'])
g('escola-azarada','a escola azarada',3,'a escola do Oeste nunca venceu o Leste no grande torneio',['torneio','rival-mais-forte'],['ev-guerra'])
g('pai-que-aceita','o pai que aceita',3,'o pai contra a troca de esporte aceita ao ver a filha vencer',['reconciliacao','primeira-vitoria'],['ev-sayaka-pai'])
g('prodigio-que-cai','a prodígio que cai',3,'a campeã da escola perde na estreia profissional',['humilhacao-publica','derrota-esmagadora'],['ev-pro','ev-segunda'])
L.entrada('aluna-de-setouchi','ser aluna novata de Setouchi',['insercao','reencarnacao'],'ev-entrada')
L.entrada('corpo-de-nozomi','ser Nozomi no dia em que entra na escola',['transmigracao'],'ev-entrada',corpo='nozomi')
L.entrada('aluna-de-elite','ser aluna da turma de elite',['insercao','transmigracao'],'ev-elite',corpo='mio')
for i,t,o,d,f in [('keijo-t','keijo','keijo','o esporte da história',W),('plataforma','plataforma flutuante','Land','onde se luta',W),('guerra-lo','Guerra Leste-Oeste','East-West War','o torneio anual entre as escolas',FD),('setouchi-t','Setouchi','Setouchi','a escola do Oeste',W),('suruga-t','Suruga','Suruga','a escola do Leste',FD),
 ('elite-t','turma de elite','Elite Class','as melhores alunas',FD),('regular','turma regular','regular class','as outras alunas',FD),('canhao','Canhão de Vácuo','Vacuum Butt Cannon','o golpe de Nozomi',TT),('utm','UTM','UTM','trajes avançados de Miku',W),('exposicao','falta por exposição','over exposure','punição por dano ao traje',TT),
 ('voo','Terra de Voo','Flight-Type Land','plataforma de dois aviões',W),('castelo','castelo da partida final','Castle of the Final Match','o palco da final do anime',W),('shimizu-t','Estádio de Shimizu','Shimizu Keijo Stadium','onde acontece a guerra',FD),('aposta','aposta','gambling','o keijo movimenta apostas',W),('judo','judô','judo','o esporte anterior de Sayaka',W),
 ('ginastica','ginástica','gymnastics','o passado de Nozomi',ANN),('sotaque','sotaque de Hiroshima','Hiroshima dialect','o que envergonha Kazane',W),('vilarejo-t','vilarejo','village','a terra de Non',W),('profissional','profissional','pro','a carreira depois da escola',TT),('sorayomi','Daichi Sorayomi','Daichi Sorayomi','o autor',W),
 ('sunday','Weekly Shōnen Sunday','Weekly Shōnen Sunday','a revista',W),('xebec','Xebec','Xebec','o estúdio do anime',W),('momi','Momi-Baraishi','Momi-Baraishi','outro mangá do autor',TT),('oeste','Oeste','West','o lado de Setouchi',W),('leste','Leste','East','o lado de Suruga',W),
 ('acampamento','acampamento de treino','training camp','antes da guerra',FD),('estreia','estreia','debut','a primeira corrida profissional',TT),('dez-vitorias','dez vitórias','ten wins','o histórico do Leste',FD),('contra','Contra','Counter','o estilo de Kazane',W),('exame','exame de admissão','entrance exam','a prova de entrada',FD)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é um esporte fictício num Japão realista, com golpes exagerados',W)
R('fonte-do-poder','o treino de cada atleta e os golpes que ela cria',[W,TT],sistemas=['keijo'])
R('aquisicao','pelo treino nas escolas de keijo',W)
R('custo','golpes como o Canhão de Vácuo são perigosos; Nagisa, que já o usou, conhece o risco',W)
R('limites','é proibido usar as mãos; dano demais ao traje dá falta',[W,TT])
R('quem-pode','atletas formadas nas escolas de keijo',W)
R('heranca','não há herança',W)
R('tecnologia','a do Japão de hoje, com trajes avançados',W)
R('morte','definitiva, como no mundo real',W)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"keijo","formato":1,"nome":"Keijo!!!!!!!!","criadores":["Daichi Sorayomi"],"generos":["comedia","esporte"],"tags":["esporte-ficticio","torneio","ecchi"],
 "obras":[{"id":"manga","titulo":"Keijo!!!!!!!! (mangá)","tipo":"manga","anos":"2013–2019","cont":"manga"},{"id":"anime","titulo":"Keijo!!!!!!!! (anime, 12 episódios)","tipo":"anime","anos":"2016","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"termina na final da Guerra Leste-Oeste"}}],
 "referencias":{"arcos":["A escola de Setouchi","A Guerra Leste-Oeste"],"fonte":W,"personagensNomeados":14,"personagensNomeadosNota":"Wikipedia, TV Tropes e Fandom"}})
