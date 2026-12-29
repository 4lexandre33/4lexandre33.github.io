# Lote Bikini Warriors (CE-D25). Anime curto de 2015 (feel.) como continuidade principal; especial e OVAs como secundárias.
# Paródia de RPG com fanservice: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia, Anime News Network e Anibase.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-bikini-warriors'; ANN='ann-bikini-warriors'; AB='anibase-bikini-warriors'
L=Lote('bikini-warriors','classes-rpg',ANN)
L.src(W,'Bikini Warriors — Wikipedia','https://en.wikipedia.org/wiki/Bikini_Warriors')
L.src(ANN,'Bikini Warriors (TV) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=17084')
L.src(AB,'Bikini Warriors — Anibase','https://anibase.net/en/anime/moQ8P/Bikini-Warriors')
L.era('era-lenda','O guerreiro lendário','antes-da-obra',1,'o pai da Guerreira, um guerreiro lendário, salvou o país no passado',ANN)
L.era('era-aventura','A aventura do grupo','obra',2,'quatro aventureiras aceitam a missão de salvar o mundo do Rei Demônio',[ANN,AB])
L.plano('mundo-rpg','o mundo de RPG','um mundo de espada e magia que imita os RPGs antigos',AB)
L.lei('lei-rpg','as regras de RPG','cada aventureira tem uma classe clássica de RPG e o grupo enfrenta masmorras e monstros',[AB,ANN])
for i,n,d in [('humano','humano',None),('elfa-negra','elfa negra',None),('monstro','monstro',None)]: L.esp(i,n,d,[ANN,AB])
L.sis('classes-rpg','classes de RPG','classe',['Guerreira, Paladina, Maga e Elfa Negra formam o grupo','há outras classes, como Valquíria, Caçadora, Clériga e Kunoichi'],['a paródia segue a lógica dos RPGs'],['Guerreira','Paladina','Maga','Elfa Negra'],[ANN,W])
for i,n in [('loja','a loja de itens'),('masmorra','a masmorra'),('castelo','o castelo do rei'),('covil','o covil do Rei Demônio'),('taverna','a taverna onde procuram membros')]: L.lugar(i,n,None,f=[ANN,W])
for i,n,lid in [('grupo','o grupo das Bikini Warriors',['guerreira']),('forcas-demonio','as forças do Rei Demônio',['rei-demonio'])]: L.org(i,n,None,lid,[ANN,AB])
L.fem=set('guerreira paladina maga elfa valquiria cacadora cleriga kunoichi cavaleira'.split())
p=L.p
p('guerreira','a Guerreira','protagonista',['grupo'],[],tracos=['filha de um guerreiro lendário que salvou o país','corajosa'],f=[ANN,W])
p('paladina','a Paladina','aliada',['grupo'],[],tracos=['distraída'],f=ANN); p('maga','a Maga','aliada',['grupo'],['magia'],tracos=['a mais nova e tímida do grupo'],f=[ANN,W])
p('elfa','a Elfa Negra','aliada',['grupo'],[],tracos=['arrogante quando entra no grupo'],esp='elfa-negra',f=[W,ANN])
p('valquiria','a Valquíria','neutra',[],[],f=AB); p('cacadora','a Caçadora','neutra',[],[],f=AB); p('cleriga','a Clériga','neutra',[],[],f=AB); p('kunoichi','a Kunoichi','neutra',[],[],f=AB)
p('cavaleira','a Cavaleira Negra','neutra',[],[],f=AB); p('rei-demonio','o Rei Demônio','vilão',['forcas-demonio'],[],f=[ANN,AB]); p('lojista','o lojista','neutro',[],[],f=ANN); p('pai-lendario','o guerreiro lendário','família',[],[],[('filha','guerreira')],f=ANN)
L.arco('arco-aventura','A aventura',1,'anime',[],f=[ANN,W])
ev=L.ev
ev('ev-pai','o pai da Guerreira, guerreiro lendário, salva o país',1,'era-lenda',None,['pai-lendario'],'castelo',gat=['pai-lendario-ausente','heranca'],f=ANN)
ev('ev-missao','Guerreira, Paladina, Maga e Elfa Negra aceitam a missão de salvar o mundo',10,'era-aventura','arco-aventura',['guerreira','paladina','maga','elfa'],'castelo',causas=['ev-pai'],gat=['missao-recebida','grupo-formado'],f=ANN)
ev('ev-loja','o grupo visita a loja de itens',11,'era-aventura','arco-aventura',['guerreira','lojista'],'loja',causas=['ev-missao'],gat=['pobreza'],f=ANN)
ev('ev-elfa','procurando novos membros, elas lembram quando a Elfa Negra entrou e sua arrogância deu resultados mistos',12,'era-aventura','arco-aventura',['elfa','guerreira','paladina','maga'],'taverna',causas=['ev-loja'],gat=['recrutar-companheiro','aliado-improvavel'],f=W)
ev('ev-itens','é difícil conseguir os itens que querem',13,'era-aventura','arco-aventura',['guerreira','maga'],'masmorra',causas=['ev-elfa'],gat=['plano-falha'],f=W)
ev('ev-fera','uma fera ameaça a Paladina',14,'era-aventura','arco-aventura',['paladina'],'masmorra',causas=['ev-itens'],gat=['monstro-solto'],f=W)
ev('ev-fim','no último episódio, o grupo chega ao Rei Demônio, e "ninguém sabe o fim"',15,'era-aventura','arco-aventura',['guerreira','paladina','maga','elfa','rei-demonio'],'covil',causas=['ev-fera'],gat=['duelo-decisivo','misterio'],f=[ANN,W])
g=L.gat
g('grupo-de-rpg','o grupo de RPG',3,'quatro aventureiras de classes clássicas partem para derrotar o rei demônio',['missao-recebida','grupo-formado'],['ev-missao'])
g('filha-do-lendario','a filha do lendário',3,'a heroína é filha de um herói que salvou o país',['pai-lendario-ausente','heranca'],['ev-pai'])
g('novata-arrogante','a novata arrogante',3,'a nova integrante chega arrogante e atrapalha o grupo',['recrutar-companheiro','aliado-improvavel'],['ev-elfa'])
g('itens-dificeis','os itens difíceis',3,'o grupo nunca consegue os itens de que precisa',['plano-falha','pobreza'],['ev-itens','ev-loja'])
g('fim-em-aberto','o fim em aberto',3,'a paródia chega ao vilão e deixa o fim em aberto',['duelo-decisivo','misterio'],['ev-fim'])
L.entrada('aventureiro-novo','entrar no grupo como novo membro',['insercao','reencarnacao'],'ev-elfa')
L.entrada('corpo-da-guerreira','ser a Guerreira no início da missão',['transmigracao'],'ev-missao',corpo='guerreira')
L.entrada('lojista-novo','ser o lojista da cidade',['insercao','transmigracao'],'ev-loja',corpo='lojista')
for i,t,o,d,f in [('guerreira-t','Guerreira','Fighter','classe da líder',ANN),('paladina-t','Paladina','Paladin','classe de cavaleira sagrada',ANN),('maga-t','Maga','Mage','classe de magia',ANN),('elfa-t','Elfa Negra','Dark Elf','classe e povo',ANN),('valquiria-t','Valquíria','Valkyrie','outra classe',AB),
 ('cacadora-t','Caçadora','Hunter','outra classe',AB),('cleriga-t','Clériga','Cleric','outra classe',AB),('kunoichi-t','Kunoichi','Kunoichi','ninja mulher',AB),('cavaleira-t','Cavaleira Negra','Black Knight','outra classe',AB),('rei-demonio-t','Rei Demônio','Demon King','o vilão',ANN),
 ('rpg','RPG','RPG','o gênero parodiado',AB),('masmorra-t','masmorra','dungeon','onde o grupo luta',AB),('grupo-t','grupo','party','a equipe de aventureiras',W),('missao-t','missão','quest','salvar o mundo',ANN),('loja-t','loja de itens','item shop','o primeiro episódio',ANN),
 ('itens-t','itens','items','o que é difícil de conseguir',W),('status','atributos','stats','números de RPG',AB),('hobby-japan','Hobby Japan','Hobby Japan','a produtora',W),('megahouse','Megahouse','Megahouse','a fabricante de figuras',W),('feel','feel.','feel.','o estúdio',AB),
 ('figuras','figuras','figures','a origem da franquia',W),('hisasi','Hisasi','Hisasi','desenhista da Guerreira',ANN),('non-oda','Non Oda','Non Oda','desenhista da Elfa Negra',ANN),('saitom','Saitom','Saitom','desenhista da Maga',W),('rei-hiroe','Rei Hiroe','Rei Hiroe','um dos desenhistas',W),
 ('curta','episódio curto','short episode','cerca de quatro minutos',AB),('especial','Genkai Toppa, Okite-Yaburi','Genkai Toppa, Okite-Yaburi','o especial de 2015',AB),('ova-t','OVA','OVA','episódios de 2016',AB),('funimation','Funimation','Funimation','a licenciadora',W),('parodia','paródia','parody','o tom da obra',AB)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: magia, monstros e um Rei Demônio num mundo de RPG',AB)
R('fonte-do-poder','a classe de cada aventureira: espada, fé ou magia',[ANN,AB],sistemas=['classes-rpg'])
R('aquisicao','pela classe escolhida, como num RPG',AB)
R('custo','a fonte não registra custo; itens são difíceis de conseguir',W)
R('limites','cada uma age conforme sua classe',AB)
R('quem-pode','aventureiras de cada classe',ANN)
R('heranca','a Guerreira é filha de um guerreiro lendário',ANN)
R('tecnologia','fantasia medieval de RPG',[W,ANN])
R('morte','não registrada; é uma paródia',W)
R('tempo-e-dimensoes','não há viagem no tempo; a Cavaleira Negra diz ter caído da Terra no mundo de fantasia por um portal',W)
R('divindades','não há deuses registrados',W)
R('especies','humanos, elfas negras e monstros',ANN)
L.gravar({"id":"bikini-warriors","formato":1,"nome":"Bikini Warriors","criadores":["Hobby Japan","Megahouse"],"generos":["comedia","fantasia"],"tags":["parodia","rpg","ecchi"],
 "obras":[{"id":"anime","titulo":"Bikini Warriors (anime curto, 12 episódios)","tipo":"anime","anos":"2015","cont":"anime"},{"id":"especial","titulo":"Genkai Toppa, Okite-Yaburi (especial)","tipo":"especial","anos":"2015","cont":"extras"},{"id":"ova","titulo":"Bikini Warriors OVA","tipo":"ova","anos":"2016","cont":"extras"}],
 "continuidades":[{"id":"anime","nome":"anime","canonicidade":"principal"},{"id":"extras","nome":"especial e OVAs","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":AB,"nota":"esquetes avulsas do mesmo grupo"}}],
 "referencias":{"arcos":["A aventura"],"fonte":ANN,"personagensNomeados":12,"personagensNomeadosNota":"Anime News Network e Anibase"}})
