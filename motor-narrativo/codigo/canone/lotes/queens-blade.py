# Lote Queen's Blade (CE-D24). O anime de 2009 (que costura a trama) como continuidade principal; os livros-jogo da Hobby Japan,
# as OVAs e Rebellion como secundárias. Obra de fanservice pesado: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia (obra, personagens, episódios, Rebellion) e TV Tropes.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-queens-blade'; PL='wp-queens-blade-personagens'; WE='wp-queens-blade-episodios'; WR='wp-queens-blade-rebellion'; TT='tvtropes-queens-blade'
L=Lote('queens-blade','torneio-rainha',PL)
L.src(W,"Queen's Blade — Wikipedia",'https://en.wikipedia.org/wiki/Queen%27s_Blade')
L.src(PL,"List of Queen's Blade characters — Wikipedia",'https://en.wikipedia.org/wiki/List_of_Queen%27s_Blade_characters')
L.src(WE,"List of Queen's Blade episodes — Wikipedia",'https://en.wikipedia.org/wiki/List_of_Queen%27s_Blade_episodes')
L.src(WR,"Queen's Blade Rebellion — Wikipedia",'https://en.wikipedia.org/wiki/Queen%27s_Blade_Rebellion')
L.src(TT,"Queen's Blade — TV Tropes (obra, YMMV, personagens)",'https://tvtropes.org/pmwiki/pmwiki.php/Anime/Queensblade')
L.era('era-aldra','O reinado de Aldra','antes-da-obra',1,'a rainha Aldra venceu dois torneios seguidos e governa o Continente',TT)
L.era('era-torneio','O torneio Queen\'s Blade','obra',2,'Leina viaja a Gainos para lutar no torneio que escolhe a rainha a cada quatro anos',[WE,PL])
L.era('era-rebellion','Rebellion','obra',3,'um ano depois, Claudette, a Rainha da Nuvem de Trovão, governa como tirana',[WR,TT])
L.plano('continente','o Continente','reinos de fantasia com Gainos como capital',PL); L.plano('ceu','o céu','de onde vêm os anjos como Nanael',TT); L.plano('pantano','o Pântano','o domínio da Bruxa do Pântano',TT)
L.lei('lei-torneio','o Queen\'s Blade','a cada quatro anos um torneio de força e beleza decide a rainha do Continente',[W,WE])
for i,n,d in [('humano','humano',None),('elfo','elfa',None),('anjo','anjo',None),('morto-vivo','morto-vivo',None),('demonio','demônio',None)]: L.esp(i,n,d,[PL,TT])
L.sis('torneio-rainha','o torneio e as armas','torneio',['lutadoras de todo o Continente disputam o título de rainha','Aldra muda as regras para permitir lutas em dupla no anime','a Bruxa do Pântano manda servas sabotar o torneio'],['as regras mudam conforme a vontade da rainha'],['rainha','lutadora','anjo enviado'],[W,TT,WE])
for i,n in [('castelo-vance','o Castelo Vance'),('gainos','Gainos, a capital da rainha'),('vila-elfos','a cidade dos elfos'),('piramide','a pirâmide'),('pantano-l','o Pântano da Bruxa'),('hinomoto','Hinomoto'),('masmorra','a masmorra do castelo')]: L.lugar(i,n,None,f=[WE,PL])
for i,n,lid in [('vance','família Vance',['conde-vance']),('bruxa-o','servas da Bruxa do Pântano',['bruxa']),('conselho-elfo','Conselho Élfico',['alleyne']),('sacerdotisas','sacerdotisas guerreiras de Hinomoto',['tomoe'])]: L.org(i,n,None,lid,[PL,TT])
L.fem=set('leina claudette elina risty echidna irma melona airi menace nowa alleyne tomoe shizuka nanael aldra bruxa cattleya ymir nyx melpha'.split())
p=L.p
p('leina','Leina Vance','protagonista',['vance'],['espada'],[('irmã','claudette'),('irmã','elina')],tracos=['herdeira dos Vance que viaja para lutar no torneio','vence e renuncia ao título; em Rebellion vira Maria, a Guerreira Fantasma'],f=[PL,TT])
p('claudette','Claudette','rival',['vance'],['raio'],tracos=['irmã de Leina, quer restaurar a glória dos Vance','em Rebellion é a Rainha da Nuvem de Trovão'],f=[PL,WR])
p('elina','Elina','rival',['vance'],[],tracos=['irmã de Leina'],f=[PL,TT]); p('conde-vance','o Conde Vance','família',['vance'],[],f=WE)
p('risty','Risty','aliada',[],[],tracos=['ladra que quer vencer para ajudar órfãos; rouba as armas da família de Leina para ela'],f=[PL,WE])
p('echidna','Echidna','neutra',[],['cobra Kelta'],tracos=['mercenária mandada para devolver Leina a Claudette'],f=[WE,PL]); p('irma','Irma','neutra',[],[],tracos=['discípula de Echidna'],f=[PL,TT])
p('melona','Melona','vilã',['bruxa-o'],[],f=[TT,WE]); p('airi','Airi','vilã',['bruxa-o'],['roubar energia vital'],f=[TT,WE]); p('menace','Menace','neutra',[],[],esp='morto-vivo',f=PL)
p('nowa','Nowa','aliada',['conselho-elfo'],['bastão de ferro'],tracos=['exilada pelo Conselho Élfico por um incidente com uma serva da Bruxa'],esp='elfo',f=PL)
p('alleyne','Alleyne','neutra',['conselho-elfo'],[],esp='elfo',f=TT)
p('tomoe','Tomoe','aliada',['sacerdotisas'],['katana Kuchinawa'],tracos=['sacerdotisa guerreira de Hinomoto; as colegas foram mortas pelos ninjas Kouma'],f=PL)
p('shizuka','Shizuka','aliada',['sacerdotisas'],[],tracos=['se sacrifica para vencer Aldra e Delmore no anime'],f=[PL,TT])
p('nanael','Nanael','neutra',[],[],tracos=['anja mandada pelo Arcanjo para participar'],esp='anjo',f=[TT,WE])
p('aldra','Aldra','vilã',[],[],tracos=['a rainha bicampeã'],f=TT); p('delmore','Delmore','vilão',[],[],f=TT)
p('bruxa','a Bruxa do Pântano','vilã',['bruxa-o'],['maldições'],tracos=['quer sabotar o torneio e arrasar o Continente e o céu'],f=TT)
p('cattleya','Cattleya','neutra',[],[],f=W); p('ymir','Ymir','neutra',[],[],f=W); p('nyx','Nyx','neutra',[],[],f=W); p('melpha','Melpha','neutra',[],[],f=W); p('setora','Setora','neutro',[],[],f=W)
for a,(i,n) in enumerate([('arco-viagem','A viagem de Leina'),('arco-torneio','O torneio e Aldra'),('arco-rebellion','Rebellion')]): L.arco(i,n,a+1,'anime',[],f=[WE,TT,WR])
ev=L.ev
ev('ev-aldra','Aldra vence dois torneios seguidos e governa o Continente',1,'era-aldra',None,['aldra'],'gainos',gat=['ascensao-ao-poder','lei-injusta'],f=TT)
ev('ev-partida','Melona ataca Leina, e Risty a salva',10,'era-torneio','arco-viagem',['leina','melona','risty'],'castelo-vance',causas=['ev-aldra'],gat=['fuga-de-casa','alvo-com-recompensa'],f=WE)
ev('ev-masmorra','Claudette prende Risty como ladra; ela foge e rouba a armadura de família dos Vance para Leina',11,'era-torneio','arco-viagem',['claudette','risty','leina'],'masmorra',causas=['ev-partida'],gat=['prisao','roubo'],f=[WE,PL])
ev('ev-echidna','Echidna paralisa Leina e Risty, rouba o ouro de Risty e envenena Leina, mas lhe dá o antídoto',12,'era-torneio','arco-viagem',['echidna','leina','risty'],'gainos',causas=['ev-masmorra'],gat=['encontro-com-mentor','armadilha'],f=WE)
ev('ev-piramide','Nanael transforma um encontro numa luta; Tomoe e Nanael ficam presas numa pirâmide cheia de armadilhas',13,'era-torneio','arco-viagem',['nanael','tomoe'],'piramide',causas=['ev-echidna'],gat=['masmorra-ou-labirinto','armadilha'],f=TT)
ev('ev-nowa','Airi rouba a energia de Nowa; o Conselho Élfico a obriga a deixar a vila e lutar no torneio',14,'era-torneio','arco-viagem',['airi','nowa','alleyne'],'vila-elfos',causas=['ev-piramide'],gat=['exilio','missao-recebida'],f=PL)
ev('ev-tomoe','os ninjas Kouma matam as sacerdotisas de Hinomoto, e Tomoe entra no torneio com Shizuka',15,'era-torneio','arco-viagem',['tomoe','shizuka'],'hinomoto',causas=['ev-nowa'],gat=['massacre-da-familia','juramento'],f=PL)
ev('ev-torneio','começa o Queen\'s Blade; Aldra permite lutas em dupla, como Echidna e Irma contra Alleyne e Nowa',20,'era-torneio','arco-torneio',['aldra','echidna','irma','alleyne','nowa'],'gainos',causas=['ev-tomoe'],gat=['torneio','lei-injusta'],f=TT)
ev('ev-bruxa','a Bruxa do Pântano domina Werbellia e manda as servas sabotar o torneio',21,'era-torneio','arco-torneio',['bruxa','melona','airi'],'pantano-l',causas=['ev-torneio'],gat=['vilao-revela-plano','fim-do-mundo-iminente'],f=TT)
ev('ev-vance-exercito','o exército de Vance sai para derrubar Aldra pela força enquanto Claudette e Risty lutam no pátio',22,'era-torneio','arco-torneio',['conde-vance','claudette','risty'],'castelo-vance',causas=['ev-bruxa'],gat=['golpe-de-estado','duelo-decisivo'],f=WE)
ev('ev-final','Leina vence o torneio; Shizuka se sacrifica para ajudar todas a vencer Aldra e Delmore',23,'era-torneio','arco-torneio',['leina','shizuka','aldra','delmore'],'gainos',causas=['ev-vance-exercito'],muda=[('shizuka','vivo',False)],gat=['sacrificio-por-ele','grande-guerra-final'],f=TT)
ev('ev-irma','Irma fica ferida por uma Risty controlada, e Echidna passa a cuidar dela',24,'era-torneio','arco-torneio',['irma','risty','echidna'],'gainos',causas=['ev-final'],gat=['amigo-feito-inimigo'],f=TT)
ev('ev-renuncia','Leina renuncia, e Claudette fica como governante de fato de Gainos; nobres vizinhos atacam o Castelo Vance',30,'era-rebellion','arco-rebellion',['leina','claudette'],'castelo-vance',causas=['ev-irma'],gat=['eleicao-ou-sucessao','invasao'],f=[WR,WE])
ev('ev-tirania','Claudette, a Rainha da Nuvem de Trovão, governa o Continente como tirana',31,'era-rebellion','arco-rebellion',['claudette'],'gainos',causas=['ev-renuncia'],gat=['queda-em-desgraca','lei-injusta'],f=[WR,TT])
ev('ev-maria','Leina vira Maria, a Guerreira Fantasma, e viaja pelo mundo',32,'era-rebellion','arco-rebellion',['leina'],'gainos',causas=['ev-tirania'],gat=['identidade-dupla','viagem-obrigatoria'],f=PL)
ev('ev-maldicoes','depois que Nanael destrói o pântano, a Bruxa ainda lança maldições sobre antigas lutadoras',33,'era-rebellion','arco-rebellion',['bruxa','nanael','leina'],'pantano-l',causas=['ev-maria'],gat=['maldicao','inimigo-volta'],f=TT)
ev('ev-menace','a Bruxa dá a Airi e Melona três dias para trazer Menace',34,'era-rebellion','arco-rebellion',['bruxa','airi','melona','menace'],'pantano-l',causas=['ev-maldicoes'],gat=['missao-recebida','tempo-se-esgotando'],f=WE)
g=L.gat
g('herdeira-foge','a herdeira que foge',3,'a herdeira deixa a casa nobre para lutar por conta própria',['fuga-de-casa','torneio'],['ev-partida'])
g('ladra-generosa','a ladra generosa',3,'uma ladra rouba as armas da família da heroína e as entrega a ela',['roubo','aliado-improvavel'],['ev-masmorra'])
g('torneio-da-coroa','o torneio da coroa',3,'um torneio a cada quatro anos decide quem governa',['torneio','eleicao-ou-sucessao'],['ev-torneio','ev-final'])
g('bruxa-sabotadora','a bruxa sabotadora',3,'uma bruxa manda servas sabotar o torneio para arrasar o mundo',['vilao-revela-plano','fim-do-mundo-iminente'],['ev-bruxa'])
g('irma-tirana','a irmã tirana',3,'a vencedora renuncia e a irmã vira uma rainha tirana',['eleicao-ou-sucessao','lei-injusta'],['ev-renuncia','ev-tirania'])
L.entrada('lutadora-do-torneio','ser uma lutadora a caminho de Gainos',['insercao','reencarnacao'],'ev-partida')
L.entrada('corpo-de-leina','ser Leina no dia em que deixa a família',['transmigracao'],'ev-partida',corpo='leina')
L.entrada('serva-da-bruxa','ser serva da Bruxa do Pântano',['insercao','transmigracao'],'ev-bruxa',corpo='airi')
for i,t,o,d,f in [('qb','Queen\'s Blade','Queen\'s Blade','o torneio que escolhe a rainha',W),('gainos-t','Gainos','Gainos','a capital da rainha',PL),('continente-t','Continente','Continent','o mundo da história',WR),('bruxa-t','Bruxa do Pântano','Swamp Witch','a vilã',TT),('nuvem-trovao','Rainha da Nuvem de Trovão','Thundercloud Queen','Claudette em Rebellion',WR),
 ('maria','Maria','Maria','o nome de Leina em Rebellion',PL),('guerreira-fantasma','Guerreira Fantasma','Phantom Warrior','o título de Maria',PL),('kuchinawa','Kuchinawa','Kuchinawa','a katana de Tomoe',PL),('kouma','ninjas Kouma','Kouma Ninja','os assassinos das sacerdotisas',PL),('hinomoto-t','Hinomoto','Hinomoto','a terra de Tomoe',PL),
 ('kelta','Kelta','Kelta','a cobra de Echidna',WE),('conselho-t','Conselho Élfico','Elf Council','quem exila Nowa',PL),('arcanjo','Arcanjo','Archangel','quem manda Nanael',TT),('werbellia','Werbellia','Werbellia','dominada pela Bruxa',TT),('dupla','luta em dupla','team battle','a mudança de regra de Aldra',TT),
 ('quatro-anos','quatro anos','every four years','o intervalo do torneio',W),('livro-jogo','livro-jogo','gamebook','o formato original',W),('hobby-japan','Hobby Japan','Hobby Japan','a editora',W),('lost-worlds','Lost Worlds','Lost Worlds','o sistema de livros-jogo',W),('arms','Arms','Arms','o estúdio do anime',W),
 ('rebellion-t','Rebellion','Queen\'s Blade Rebellion','a continuação',WR),('beautiful','Beautiful Warriors','Queen\'s Blade: Beautiful Warriors','as OVAs',TT),('vance-t','Vance','House Vance','a família de Leina',PL),('armadura','armadura de família','heirloom breastplate','o que Risty rouba',WE),('orfaos','órfãos','orphans','quem Risty quer ajudar',PL),
 ('maldicao-sono','Maldição do Sono','Sleep Curse','a maldição de Maria',WR),('piramide-t','pirâmide','pyramid','a armadilha de Tomoe e Nanael',TT),('pantano-t','pântano','swamp','o domínio da Bruxa',TT),('antidoto','antídoto','anti-venom','o que Echidna dá a Leina',WE),('condessa','condessa','countess','o título que Leina herdaria',PL)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: magia, anjos, elfos, mortos-vivos e maldições',[PL,TT])
R('fonte-do-poder','o treino com armas e, para algumas, magia, bênçãos do céu ou artes de bruxa',[PL,TT],sistemas=['torneio-rainha'])
R('aquisicao','pelo treino e pela espécie; Menace deve o poder à Bruxa do Pântano',[PL,TT])
R('custo','as maldições da Bruxa, como a Maldição do Sono de Maria; Shizuka morre para vencer Aldra',[WR,TT])
R('limites','as regras do torneio mudam conforme a rainha; Aldra permite duplas',TT)
R('quem-pode','qualquer lutadora que entre no torneio',W)
R('heranca','o título de condessa passa nos Vance; Leina herdaria',PL)
R('tecnologia','fantasia medieval',W)
R('morte','definitiva; Shizuka se sacrifica',TT)
R('tempo-e-dimensoes','não há viagem no tempo; há o céu e o Pântano',TT)
R('divindades','há anjos e um Arcanjo no céu',TT)
R('especies','humanos, elfos, anjos, mortos-vivos e demônios',[PL,TT])
L.gravar({"id":"queens-blade","formato":1,"nome":"Queen's Blade","criadores":["Hobby Japan"],"generos":["fantasia","acao"],"tags":["torneio","rainha","ecchi"],
 "obras":[{"id":"livros","titulo":"Queen's Blade (livros-jogo)","tipo":"livro","anos":"2005–","cont":"livros"},{"id":"anime","titulo":"Queen's Blade (anime, duas temporadas)","tipo":"anime","anos":"2009","cont":"anime"},{"id":"ovas","titulo":"Queen's Blade: Beautiful Warriors e OVAs","tipo":"ova","anos":"2010–2011","cont":"anime"},{"id":"rebellion","titulo":"Queen's Blade Rebellion (anime)","tipo":"anime","anos":"2012","cont":"anime"}],
 "continuidades":[{"id":"anime","nome":"anime, OVAs e Rebellion","canonicidade":"principal"},{"id":"livros","nome":"livros-jogo","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"os livros-jogo apresentam cada lutadora; a trama contínua vem do anime"}}],
 "referencias":{"arcos":["A viagem de Leina","O torneio e Aldra","Rebellion"],"fonte":PL,"personagensNomeados":24,"personagensNomeadosNota":"Wikipedia e TV Tropes"}})
