# Lote AIKa (CE-D27). Inclui AIKa (1997–1999), AIKa R-16: Virgin Mission (2007) e AIKa ZERO (2009), tratados como uma só franquia.
# A OVA original como continuidade principal; R-16 (prelúdio, Aika aos 16) e ZERO como secundárias.
# Obra famosa pelo fanservice: só fatos de enredo, sem descrição física e sem nada sexualizado; em R-16 as protagonistas são menores.
# Fontes: Wikipedia (Agent Aika e R-16), Anime News Network e a wiki Fandom de mangá.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-agent-aika'; WR='wp-aika-r16'; ANN='ann-aika-r16'; FD='fandom-agent-aika'
L=Lote('aika','salvagem',W)
L.src(W,'Agent Aika — Wikipedia','https://en.wikipedia.org/wiki/Agent_Aika')
L.src(WR,'Aika R-16: Virgin Mission — Wikipedia','https://en.wikipedia.org/wiki/Aika_R-16:_Virgin_Mission')
L.src(ANN,'AIKa R-16: Virgin Mission (OAV) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=7170')
L.src(FD,'Agent Aika — Manga Wiki (Fandom)','https://manga.fandom.com/wiki/Agent_Aika')
L.era('era-terremotos','Os grandes terremotos','antes-da-obra',1,'terremotos pelo mundo afundam as cidades da Terra; salvadores caçam tesouros nas ruínas submersas',[WR,W])
L.era('era-salvagem','A era dos salvadores','obra',2,'Aika trabalha como salvadora de aluguel e se vê no meio de um plano de dominação do mundo',[W,FD])
L.plano('terra','Terra afundada','cidades submersas como Tóquio',[WR,W])
L.lei('lei-salvagem','os salvadores','salvadores têm licença por classe e buscam tesouros nas ruínas submersas',[WR,ANN])
L.esp('humano','humano',None,[W])
L.sis('salvagem','salvagem e Lagu','tecnologia',['salvadores operam navios e mergulham nas ruínas','a Lagu é uma fonte de energia misteriosa','Rudolf quer usar a Lagu para refazer o mundo'],['licença C é a mais baixa'],['salvador classe C','Delmo','agente'],[W,WR,FD])
for i,n in [('toquio-submersa','a Tóquio submersa'),('navio-eri','o navio de salvagem de Eri'),('escola','a escola de Aika em R-16'),('base-hagen','a base dos Hagen'),('ruinas','as ruínas do destino')]: L.lugar(i,n,None,f=[W,WR])
for i,n,lid in [('aida','Aida Salvage',['gozo']),('hagen','os Hagen e as Delmo',['rudolf']),('trio','Aika, Eri e Karen',['aika'])]: L.org(i,n,None,lid,[W,FD,WR])
L.fem=set('aika rion neena bianca eri karen risako bandora'.split())
p=L.p
p('aika','Aika Sumeragi','protagonista',['aida','trio'],['artes marciais','pilotagem'],tracos=['salvadora de aluguel','em R-16, aos 16 anos, acaba de tirar a licença C'],f=[W,WR,ANN])
p('rion','Rion Aida','aliada',['aida'],[],tracos=['assistente de Aika'],f=[W,FD]); p('gozo','Gozo Aida','aliado',['aida'],[],f=[FD,ANN])
p('rudolf','Rudolf Hagen','vilão',['hagen'],[],tracos=['quer usar a Lagu para refazer o mundo e trocar a população por um exército dele'],f=[W,FD])
p('neena','Neena Hagen','vilã',['hagen'],[],tracos=['irmã de Rudolf, com ciúme de Aika'],f=[W,FD])
p('gust','Gust Turbulence','neutro',[],[],tracos=['outro salvador atrás da Lagu'],f=[FD,ANN]); p('bandora','B.A. Bandora','neutra',[],[],tracos=['parceira veterana de Gust'],f=FD)
p('bianca','Bianca','neutra',[],[],f=FD); p('eri','Eri Shinkai','aliada',['trio'],[],tracos=['presidente de classe que contrata Aika em R-16'],f=[WR,ANN])
p('karen','Karen Minamino','aliada',['trio'],[],tracos=['age como se lembrasse do destino da viagem'],f=WR); p('risako','Risako Nagisa','neutra',[],[],f=ANN)
for a,(i,n) in enumerate([('arco-lagu','A Lagu e os Hagen'),('arco-r16','R-16: a primeira missão')]): L.arco(i,n,a+1,'ova',[],f=[W,WR])
ev=L.ev
ev('ev-terremotos','terremotos afundam as cidades, e nasce a profissão de salvador',1,'era-terremotos',None,['gozo'],'toquio-submersa',gat=['desastre-natural','mundo-novo'],f=[WR,W])
ev('ev-missao','Aika e Rion recebem a missão de recuperar a fonte de energia Lagu',10,'era-salvagem','arco-lagu',['aika','rion'],'toquio-submersa',causas=['ev-terremotos'],gat=['missao-recebida','tesouro'],f=W)
ev('ev-hagen','os irmãos Rudolf e Neena Hagen, que também querem a Lagu, atrapalham a missão',11,'era-salvagem','arco-lagu',['rudolf','neena','aika'],'base-hagen',causas=['ev-missao'],gat=['rival-mais-forte','vilao-revela-plano'],f=W)
ev('ev-captura','Aika e Rion são capturadas por Rudolf, que revela o plano de refazer o mundo com a Lagu',12,'era-salvagem','arco-lagu',['rudolf','aika','rion'],'base-hagen',causas=['ev-hagen'],gat=['membro-capturado','fim-do-mundo-iminente'],f=W)
ev('ev-gust','Gust, salvador que também quer a Lagu, entra na disputa',13,'era-salvagem','arco-lagu',['gust','bandora','aika'],'base-hagen',causas=['ev-captura'],gat=['alianca-instavel'],f=FD)
ev('ev-delmo','a Operação Delmo arma uma armadilha para estudar os golpes de Aika',14,'era-salvagem','arco-lagu',['aika','neena'],'base-hagen',causas=['ev-gust'],gat=['armadilha','projeto-secreto'],f=W)
ev('ev-licenca','em R-16, Aika, aos 16 anos, tira a licença C e anuncia os serviços com cartazes na escola',20,'era-salvagem','arco-r16',['aika'],'escola',causas=['ev-terremotos'],cont='r16',gat=['exame-ou-prova','sonho-de-ser-o-maior'],f=[ANN,WR])
ev('ev-eri','a presidente de classe Eri contrata Aika para pilotar o navio de salvagem dela',21,'era-salvagem','arco-r16',['eri','aika'],'navio-eri',causas=['ev-licenca'],cont='r16',gat=['primeiro-parceiro','missao-recebida'],f=W)
ev('ev-trio','Aika, Eri e Karen formam um trio de amigas',22,'era-salvagem','arco-r16',['aika','eri','karen'],'navio-eri',causas=['ev-eri'],cont='r16',gat=['grupo-formado'],f=WR)
ev('ev-karen','perto do destino, Karen age como se lembrasse do lugar',23,'era-salvagem','arco-r16',['karen','aika'],'ruinas',causas=['ev-trio'],cont='r16',gat=['verdadeira-origem','misterio'],f=WR)
ev('ev-zero','em AIKa ZERO, Aika tem 19 anos',24,'era-salvagem','arco-r16',['aika'],'ruinas',causas=['ev-karen'],cont='r16',gat=['era-mudou'],f=W)
g=L.gat
g('cidades-afundadas','as cidades afundadas',3,'terremotos afundam as cidades e criam caçadores de tesouros nas ruínas',['desastre-natural','tesouro'],['ev-terremotos','ev-missao'])
g('irmaos-hagen','os irmãos Hagen',3,'um casal de irmãos quer a mesma fonte de energia para refazer o mundo',['vilao-revela-plano','fim-do-mundo-iminente'],['ev-hagen','ev-captura'])
g('rival-salvador','o salvador rival',3,'um salvador rival disputa o tesouro e às vezes ajuda',['alianca-instavel','rival-mais-forte'],['ev-gust'])
g('licenca-c','a licença C',3,'a adolescente tira a licença mais baixa e consegue o primeiro trabalho',['exame-ou-prova','primeiro-parceiro'],['ev-licenca','ev-eri'])
g('amiga-que-lembra','a amiga que lembra',3,'perto do destino, uma amiga parece lembrar de um lugar onde nunca esteve',['verdadeira-origem','misterio'],['ev-karen'])
L.entrada('salvador-novo','ser um salvador de aluguel',['insercao','reencarnacao'],'ev-missao')
L.entrada('corpo-de-aika','ser Aika no início da missão da Lagu',['transmigracao'],'ev-missao',corpo='aika')
L.entrada('tripulante','ser tripulante do navio de Eri',['insercao','transmigracao'],'ev-eri',corpo='gozo')
for i,t,o,d,f in [('salvador','salvador','salvager','caçador de tesouros nas ruínas',WR),('licenca-c-t','licença C','C-class license','a licença de Aika em R-16',WR),('lagu','Lagu','Lagu','a fonte de energia misteriosa',W),('delmo','Delmo','Delmo','as servas de Rudolf',W),('terremoto','terremoto','earthquake','o que afundou as cidades',WR),
 ('ruinas-t','ruínas submersas','submerged ruins','onde se busca tesouro',WR),('navio','navio de salvagem','salvaging vessel','o barco de Eri',W),('agente','agente','agent','o título em inglês',W),('fantasia','Studio Fantasia','Studio Fantasia','o estúdio',W),('nishijima','Katsuhiko Nishijima','Katsuhiko Nishijima','o diretor',W),
 ('r16','R-16','AIKa R-16: Virgin Mission','o prelúdio de 2007',WR),('zero','AIKa ZERO','AIKa ZERO','a OVA de 2009',W),('zero-cute','Aika Zero Cute','Aika Zero Cute','o mangá extra',WR),('bandai','Bandai Entertainment','Bandai Entertainment','a licenciadora',WR),('dez-anos','décimo aniversário','tenth anniversary','quando R-16 saiu',WR),
 ('terraformar','refazer o mundo','terraforming','o plano de Rudolf',W),('cartazes','cartazes','posters','como Aika anuncia em R-16',ANN),('presidente-classe','presidente de classe','class president','Eri',W),('trio-t','trio','trio','Aika, Eri e Karen',WR),('aida-t','Aida Salvage','Aida Salvage','a empresa de Gozo e Rion',FD),
 ('turbulence','Turbulence','Turbulence','o sobrenome de Gust',FD),('proveta','bebê de proveta','test tube baby','a origem dos Hagen',FD),('operacao','Operação Delmo','Delmo Operation','a armadilha para Aika',W),('tóquio','Tóquio submersa','submerged Tokyo','o cenário',W),('ova-t','OVA','OVA','o formato da franquia',W),
 ('sete-episodios','sete episódios','7 episodes','a OVA original',W),('tres-episodios','três episódios','three episodes','R-16',WR),('universidade','universitária','university student','Aika em Zero Cute',WR),('dominacao','dominação mundial','world domination','o plano dos Hagen',W),('energia','fonte de energia','energy source','a Lagu',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é ficção científica de aventura; a Lagu é uma fonte de energia',W)
R('fonte-do-poder','as habilidades de Aika em luta e pilotagem; a Lagu é o tesouro disputado',[W,FD],sistemas=['salvagem'])
R('aquisicao','por treino e licença de salvador',[WR,ANN])
R('custo','a fonte não registra custo formal',W)
R('limites','a licença C limita os trabalhos de Aika em R-16',WR)
R('quem-pode','salvadores licenciados',WR)
R('heranca','não há herança registrada',W)
R('tecnologia','alta: navios e aviões num mundo de cidades afundadas',W)
R('morte','a fonte não trata da morte em geral; os Hagen são lançados ao espaço',W)
R('tempo-e-dimensoes','não há viagem no tempo; R-16 é um prelúdio e ZERO uma continuação',[W,WR])
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"aika","formato":1,"nome":"AIKa","criadores":["Katsuhiko Nishijima"],"generos":["acao","aventura"],"tags":["salvagem","cidades-afundadas","ecchi"],
 "obras":[{"id":"ova","titulo":"AIKa (OVA, 7 episódios)","tipo":"ova","anos":"1997–1999","cont":"ova"},{"id":"r16","titulo":"AIKa R-16: Virgin Mission (OVA, 3 episódios)","tipo":"ova","anos":"2007","cont":"r16"},{"id":"zero","titulo":"AIKa ZERO (OVA)","tipo":"ova","anos":"2009","cont":"r16"}],
 "continuidades":[{"id":"ova","nome":"OVA original","canonicidade":"principal"},{"id":"r16","nome":"R-16 e ZERO","canonicidade":"secundaria","nota":"prelúdio e continuação com Aika aos 16 e aos 19 anos","fonteNota":WR}],
 "referencias":{"arcos":["A Lagu e os Hagen","R-16: a primeira missão"],"fonte":W,"personagensNomeados":11,"personagensNomeadosNota":"Wikipedia, ANN e Fandom"}})
