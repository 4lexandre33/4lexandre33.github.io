# Lote Monster Musume (CE-D07). Mangá de Okayado como continuidade principal; anime de 2015, OADs e romance como secundárias.
# Obra ecchi: só fatos de enredo, nada sexualizado; nenhuma descrição física das personagens.
# Fontes: Wikipedia (obra e lista de personagens), a wiki Fandom e TV Tropes.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-monster-musume'; PL='wp-monster-musume-personagens'; FD='fandom-monster-musume'; TT='tvtropes-monster-musume'; OU='otaku-usa-monster-musume'
L=Lote('monster-musume','lei-intercambio',PL)
L.src(W,'Monster Musume — Wikipedia','https://en.wikipedia.org/wiki/Monster_Musume')
L.src(PL,'List of Monster Musume characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Monster_Musume_characters')
L.src(FD,'Daily Life With A Monster Girl Wiki','https://dailylifewithamonstergirl.fandom.com/wiki/Species_1:_Everyday_Life_with_a_Lamia')
L.src(OU,'Monster Musume episodes — Otaku USA Magazine','https://otakuusamagazine.com/?p=213976')
L.src(TT,'Monster Musume — TV Tropes (YMMV, Trivia)','https://www.tvtropes.org/pmwiki/pmwiki.php/YMMV/MonsterMusume')
L.era('era-revelacao','A revelação dos liminais','antes-da-obra',1,'três anos antes da história, o governo revela que criaturas míticas existem e aprova a Lei de Intercâmbio Cultural entre Espécies',W)
L.era('era-intercambio','O intercâmbio','obra',2,'Kimihito vira família anfitriã de várias liminais em Asaka, Saitama',[W,PL])
L.plano('terra','Japão de hoje','Asaka, Saitama, onde as liminais vivem como intercambistas',W)
L.lei('lei-intercambio','a Lei de Intercâmbio','liminais e humanos não podem ferir uns aos outros nem ter filhos; a única brecha é uma cláusula experimental de casamento',W)
for i,n,d in [('humano','humano',None),('lamia','lâmia',None),('harpia','harpia',None),('centauro','centauro',None),('slime','slime',None),('sereia','sereia',None),('aracne','aracne',None),('dullahan','dullahan',None),('ogra','ogra',None),('ciclope','ciclope',None),('zumbi','zumbi',None),('doppelganger','doppelgänger','muda de forma'),('driade','dríade',None),('kobold','kobold',None)]: L.esp(i,n,d,[W,PL,FD])
L.sis('lei-intercambio','a Lei de Intercâmbio Cultural','lei',['liminais vivem como intercambistas em casas de famílias anfitriãs','coordenadoras como Smith escolhem as famílias','a equipe MON resolve casos que envolvem liminais'],['é proibido ferir ou ter filhos entre espécies'],['coordenadora','família anfitriã','agente da MON'],[W,PL])
for i,n in [('casa-kurusu','a casa de Kimihito'),('asaka','Asaka, Saitama'),('fontes-termais','as fontes termais'),('floresta','a floresta da dríade'),('clube-kobold','o clube esportivo Kobold'),('love-hotel','o hotel onde o grupo se esconde')]: L.lugar(i,n,None,f=[W,FD])
for i,n,lid in [('mon','MON (Monster Ops: Neutralization)',['smith']),('agencia','Agência de Intercâmbio entre Espécies',['smith']),('kobold-ind','Kobold Industries',['polt'])]: L.org(i,n,None,lid,[PL,FD])
L.fem=set('miia papi centorea suu mero rachnera lala smith zombina tionishia manako doppel kii polt draco lilith'.split())
p=L.p
p('kimihito','Kimihito Kurusu','protagonista',[],[],tracos=['estudante comum que vira anfitrião por engano','paciente e aceita as imposições de Smith'],f=[W,PL])
p('miia','Miia','protagonista',[],[],tracos=['a primeira intercambista da casa, ciumenta'],esp='lamia',f=[W,PL]); p('papi','Papi','aliada',[],[],esp='harpia',f=[W,PL])
p('centorea','Centorea Shianus','aliada',[],['espada'],tracos=['cavaleira leal'],esp='centauro',f=[W,PL]); p('suu','Suu','aliada',[],[],esp='slime',f=[W,PL])
p('mero','Meroune Lorelei','aliada',[],[],esp='sereia',f=[W,PL]); p('rachnera','Rachnera Arachnera','aliada',[],['teia'],tracos=['transferida para a casa de Kimihito depois de um caso com a MON'],esp='aracne',f=[W,PL,FD])
p('lala','Lala','aliada',[],[],tracos=['dullahan obcecada pela morte e pelo oculto'],esp='dullahan',f=[W,TT])
p('smith','Kuroko Smith','neutra',['agencia','mon'],[],tracos=['coordenadora incompetente que deixa Miia na porta errada'],f=[W,PL])
p('zombina','Zombina','neutra',['mon'],[],esp='zumbi',f=[W,PL]); p('tionishia','Tionishia','neutra',['mon'],['força'],tracos=['escolta e guarda da MON'],esp='ogra',f=[W,PL])
p('manako','Manako','neutra',['mon'],['tiro'],tracos=['atiradora da MON'],esp='ciclope',f=[W,PL]); p('doppel','Doppel','neutra',['mon'],['mudar de forma'],esp='doppelganger',f=[W,PL,TT])
p('kii','Kii','neutra',[],[],tracos=['dríade de uma floresta poluída'],esp='driade',f=[FD,TT]); p('polt','Polt','neutra',['kobold-ind'],[],tracos=['dirige a Kobold Industries'],esp='kobold',f=[TT])
p('draco','Draco','neutra',[],[],f=TT); p('lilith','Lilith','vilã',[],[],f=TT)
for a,(i,n) in enumerate([('arco-chegadas','As novas moradoras'),('arco-mon','A MON e os casos')]): L.arco(i,n,a+1,'manga',[],f=[W,FD])
ev=L.ev
ev('ev-lei','o governo revela a existência dos liminais e aprova a Lei de Intercâmbio Cultural entre Espécies',1,'era-revelacao',None,['smith'],'asaka',gat=['verdade-do-mundo','lei-injusta'],f=W)
ev('ev-miia','Smith deixa Miia na casa de Kimihito por engano, e ele vira anfitrião',10,'era-intercambio','arco-chegadas',['smith','miia','kimihito'],'casa-kurusu',causas=['ev-lei'],gat=['estrangeiro-chega','primeiro-encontro-com-amor'],f=[W,TT])
ev('ev-papi-cerea','a harpia Papi e a centaura Centorea vão morar na casa',11,'era-intercambio','arco-chegadas',['papi','centorea','kimihito'],'casa-kurusu',causas=['ev-miia'],gat=['casa-mudada'],f=FD)
ev('ev-casamento','Smith anuncia que Kimihito terá de se casar com uma das intercambistas, por uma cláusula experimental da lei',12,'era-intercambio','arco-chegadas',['smith','kimihito','miia'],'casa-kurusu',causas=['ev-papi-cerea'],gat=['casamento-arranjado','competicao-de-amor'],f=[TT,FD])
ev('ev-suu','a slime Suu aparece e fica na casa',13,'era-intercambio','arco-chegadas',['suu','kimihito'],'casa-kurusu',causas=['ev-casamento'],gat=['estrangeiro-chega'],f=FD)
ev('ev-mero','agentes da Agência chegam por causa de Suu, mas o motivo é outro: a sereia Mero vai morar ali',14,'era-intercambio','arco-chegadas',['mero','smith'],'casa-kurusu',causas=['ev-suu'],gat=['participante-revela-se'],f=FD)
ev('ev-rachnera','depois de um caso com a MON, Smith transfere Rachnera para a casa de Kimihito',20,'era-intercambio','arco-mon',['rachnera','smith','zombina','tionishia','manako'],'casa-kurusu',causas=['ev-mero'],gat=['aliado-improvavel'],f=OU)
ev('ev-d','bilhetes assinados por "D" deixam todos em dúvida; Doppel escreveu o primeiro e Lala os seguintes',21,'era-intercambio','arco-mon',['doppel','lala'],'casa-kurusu',causas=['ev-rachnera'],gat=['carta-ou-mensagem','misterio'],f=TT)
ev('ev-casa','a casa de Kimihito é destruída e Smith leva todos às fontes termais',22,'era-intercambio','arco-mon',['smith','kimihito','miia'],'fontes-termais',causas=['ev-d'],gat=['destruicao-do-lar','viagem-obrigatoria'],f=W)
ev('ev-kii','uma dríade descontrolada pela poluição da floresta ameaça o grupo',23,'era-intercambio','arco-mon',['kii','kimihito','papi'],'floresta',causas=['ev-casa'],gat=['desastre-natural'],f=[TT,FD])
ev('ev-polt','o grupo conhece Polt e o clube esportivo Kobold',24,'era-intercambio','arco-mon',['polt','kimihito'],'clube-kobold',causas=['ev-kii'],gat=['aliado-improvavel'],f=TT)
g=L.gat
g('anfitriao-por-engano','o anfitrião por engano',3,'um estudante comum vira anfitrião de criaturas míticas por um erro da burocracia',['primeiro-encontro-com-amor','estrangeiro-chega'],['ev-miia'])
g('casa-que-enche','a casa que enche',3,'a cada mês chega mais uma moradora, e a casa vira um caos',['casa-mudada','estrangeiro-chega'],['ev-papi-cerea','ev-suu'])
g('lei-do-casamento','a lei do casamento',3,'uma lei proíbe a relação entre espécies, e a única saída é casar com uma delas',['casamento-arranjado','lei-injusta'],['ev-casamento'])
g('bilhete-de-d','o bilhete de D',3,'bilhetes misteriosos semeiam suspeitas na casa',['carta-ou-mensagem','misterio'],['ev-d'])
g('agentes-liminais','as agentes liminais',3,'uma equipe de agentes de espécies diferentes resolve casos que a polícia comum não resolve',['aliado-improvavel','grupo-formado'],['ev-rachnera'])
L.entrada('vizinho-de-kimihito','morar no bairro de Kimihito em Asaka',['insercao','reencarnacao'],'ev-miia')
L.entrada('corpo-de-kimihito','ser Kimihito no dia em que Miia chega',['transmigracao'],'ev-miia',corpo='kimihito')
L.entrada('agente-da-mon','entrar na MON como agente',['insercao','transmigracao'],'ev-rachnera',corpo='manako')
for i,t,o,d,f in [('liminal','liminal','liminal','criatura mítica real',PL),('lei-t','Lei de Intercâmbio Cultural','Interspecies Cultural Exchange Act','a lei dos intercambistas',W),('anfitriao','família anfitriã','host family','quem recebe os liminais',PL),('coordenadora','coordenadora','coordinator','quem escolhe as famílias',W),('mon-t','MON','Monster Ops: Neutralization','a equipe de agentes',FD),
 ('lamia-t','lâmia','lamia','a espécie de Miia',W),('harpia-t','harpia','harpy','a espécie de Papi',W),('centauro-t','centaura','centaur','a espécie de Centorea',W),('slime-t','slime','slime','a espécie de Suu',W),('sereia-t','sereia','mermaid','a espécie de Mero',W),
 ('aracne-t','aracne','arachne','a espécie de Rachnera',W),('dullahan-t','dullahan','dullahan','a espécie de Lala',W),('ogra-t','ogra','ogre','a espécie de Tionishia',FD),('ciclope-t','ciclope','cyclops','a espécie de Manako',PL),('doppel-t','doppelgänger','doppelganger','a espécie de Doppel',FD),
 ('driade-t','dríade','dryad','a espécie de Kii',FD),('kobold-t','kobold','kobold','a espécie de Polt',FD),('darling','Darling','Darling','como Miia chama Kimihito',W),('d-t','"D"','D','a assinatura dos bilhetes',TT),('asaka-t','Asaka','Asaka','a cidade da história',W),
 ('ryu','Monthly Comic Ryū','Monthly Comic Ryū','a revista do mangá',W),('tokuma','Tokuma Shoten','Tokuma Shoten','a editora',W),('lerche','Lerche','Lerche','o estúdio do anime',FD),('oad','OAD','OAD','episódios em disco',FD),('4koma','I ♥ Monster Girls','Monster Musume: I Heart Monster Girls','a antologia de quatro quadros',W),
 ('on-the-job','Monster Girls on the Job','Monster Girls on the Job','o romance de 2020',PL),('hobo','Hobo Mainichi','Almost Daily ○○!','os curtas do anime',W),('okayado','Okayado','Okayado','o autor',W),('sentai','Sentai Filmworks','Sentai Filmworks','a licenciadora do anime',W),('seven-seas','Seven Seas','Seven Seas Entertainment','a editora em inglês',PL)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: criaturas míticas existem e vivem entre humanos',W)
R('fonte-do-poder','as capacidades naturais de cada espécie; não há sistema mágico',[W,PL],sistemas=['lei-intercambio'])
R('aquisicao','pela espécie de nascimento; os humanos não ganham poderes',W)
R('custo','não há custo de poder; a Lei pune quem fere ou tenta ter filhos entre espécies',W)
R('limites','a Lei proíbe ferir e ter filhos entre espécies, salvo a cláusula experimental de casamento',W,sistemas=['lei-intercambio'])
R('quem-pode','só liminais têm capacidades de espécie',PL)
R('heranca','as capacidades vêm da espécie',PL)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva para os vivos; Zombina é uma morta que virou zumbi, e Lala, como dullahan, leva as almas dos mortos',PL)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões registradas',W)
R('divindades','não há deuses na trama',W)
R('especies','humanos e muitas espécies liminais: lâmias, harpias, centauros, slimes, sereias, aracnes, dullahans, ogras e outras',[W,PL])
L.gravar({"id":"monster-musume","formato":1,"nome":"Monster Musume no Iru Nichijou","criadores":["Okayado"],"generos":["comedia","romance","fantasia"],"tags":["harem","criaturas-miticas","ecchi"],
 "obras":[{"id":"manga","titulo":"Monster Musume (mangá)","tipo":"manga","anos":"2012–","cont":"manga"},{"id":"anime","titulo":"Monster Musume: Everyday Life with Monster Girls (anime, 12 episódios)","tipo":"anime","anos":"2015","cont":"anime"},
  {"id":"oad","titulo":"OADs","tipo":"ova","anos":"2015–2017","cont":"anime"},{"id":"antologia","titulo":"I ♥ Monster Girls (antologia)","tipo":"manga","anos":"2015–2016","cont":"manga"},{"id":"romance","titulo":"Monster Girls on the Job (romance)","tipo":"light-novel","anos":"2020","cont":"manga"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e OADs","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"o anime corta capítulos, como o de Polt"}}],
 "referencias":{"arcos":["As novas moradoras","A MON e os casos"],"fonte":PL,"personagensNomeados":17,"personagensNomeadosNota":"elenco principal e a MON na Wikipedia"}})
