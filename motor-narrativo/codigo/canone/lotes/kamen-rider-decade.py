# Lote Kamen Rider Decade (2009) (CB-D33). Fonte: Wikipedia. Série-ponte: visita os mundos de outras séries.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-decade'
L=KRL('kamen-rider-decade','Kamen Rider Decade',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Decade','Kamen Rider Decade — Wikipedia','heisei','2009')
L.plano('mundos-ar','mundos A.R.','nove mundos de realidade alternativa, um para cada série Heisei anterior',S)
L.plano('mundo-negativo','Mundo Negativo','a versão sombria de espelho',S)
L.lei('destruidor-de-mundos','o Destruidor de Mundos','Narutaki profetiza que Tsukasa vai destruir os mundos',S)
L.esp('worm','Worm',None,S); L.esp('imagin','Imagin',None,S); L.esp('fangire','Fangire',None,S)
L.sis('poderes-kamen-rider-decade','DecaDriver e cartas','transformação por cartas',['Tsukasa, Daiki e Natsumi se transformam com cintos e cartas (DecaDriver, DienDriver e K-Touch)'],['a fonte não descreve limites; na Guerra dos Riders, Decade e a Ultimate Form de Kuuga se destroem'],[],S)
for n in ['Mundo de Natsumi','Mundo de Kuuga','Mundo de Kiva','Mundo de Ryuki','Mundo de Blade','Mundo de Faiz','Mundo de Agito','Mundo de Den-O','Mundo de Kabuto','Mundo de Hibiki','Mundo de Amazon','Mundo de Diend']: lugares(L,[n],S)
for i,n,l in [('dai-shocker','Dai-Shocker',None),('shade','Shade',['oda'])]: L.org(i,n,None,l,S)
L.fem=set(['natsumi','kibara'])
L.elenco([('tsukasa','Tsukasa Kadoya (Decade)','herói',[]),('natsumi','Natsumi Hikari (Kiva-la)','aliado',[]),('eijiro','Eijiro Hikari','aliado',[]),('yusuke','Yusuke Onodera (Kuuga)','herói',[]),('daiki','Daiki Kaito (Diend)','neutro',[]),('narutaki','Narutaki','vilão',['dai-shocker']),('kibara','Kiva-la (Kibara)','aliado',[],'fangire'),('kotaro','Kotaro Minami','herói',[]),('wataru','Wataru Kurenai','herói',[]),
 ('ryotaro','Ryotaro Nogami','herói',[]),('momotaros','Momotaros','aliado',[],'imagin'),('kenzaki','Kazuma Kenzaki','herói',[]),('takeru','Takeru Shiba (Shinkenger)','herói',[]),('goro','Goro (Kamen Rider G)','herói',['shade']),('oda','Daido Oda (Worm Phylloxera)','vilão',['shade'],'worm'),('magaki','Shin Magaki','neutro',['dai-shocker']),('otoya','Otoya Kurenai','neutro',[]),('asumu','Asumu','neutro',[])],S)
L.linha('A jornada pelos mundos',[
 ('ev-decade','Tsukasa Kadoya, fotógrafo sem memória no mundo de Natsumi, vira Kamen Rider Decade quando monstros de séries Heisei anteriores atacam',['tsukasa','natsumi'],['perda-de-memoria','despertar-de-poder'],'mundo-de-natsumi'),
 ('ev-missao','ele descobre que precisa salvar o mundo de Natsumi viajando por nove mundos alternativos',['tsukasa'],['viajante-entre-mundos','viagem-obrigatoria']),
 ('ev-partida','ele parte com Natsumi e o avô dela, Eijiro',['tsukasa','natsumi','eijiro'],['grupo-formado']),
 ('ev-aliados','Yusuke Onodera (o Kuuga de seu mundo), Kiva-la e Daiki Kaito (Diend) se juntam a ele',['yusuke','kibara','daiki'],['aliado-improvavel','grupo-formado'],'mundo-de-kuuga'),
 ('ev-narutaki','Narutaki avisa que Tsukasa é o destruidor de mundos profetizado',['narutaki','tsukasa'],['profecia']),
 ('ev-dai-shocker','a Dai-Shocker, aliança de vilões de muitos mundos, cruza o caminho deles nas viagens',['narutaki','magaki'],['vilao-revela-plano','alianca-instavel']),
 ('ev-mundos','eles visitam os mundos de Kuuga, Kiva, Ryuki, Blade, Faiz, Agito, Den-O, Kabuto e Hibiki',['tsukasa','wataru','ryotaro','momotaros','kenzaki','asumu'],['viajante-entre-mundos']),
 ('ev-sonho','um sonho de Natsumi antecipa a Guerra dos Riders, em que Decade enfrenta um Exército de Riders e a Ultimate Form de Kuuga',['natsumi','tsukasa','yusuke'],['profecia','fim-do-mundo-iminente']),
 ('ev-destruidor','a série termina sem resolução em "O Destruidor de Mundos" (2009): fica aberto se Tsukasa salva ou destrói os mundos',['tsukasa'],['tempo-se-esgotando','misterio'])],S)
g=L.gat
g('viajante-de-mundos','o viajante de mundos',3,'o herói precisa passar por vários mundos para salvar o seu',['viajante-entre-mundos','viagem-obrigatoria'],['ev-missao','ev-mundos'])
g('heroi-profetizado-destruidor','o herói profetizado como destruidor',3,'uma profecia diz que o próprio herói vai destruir os mundos',['profecia'],['ev-narutaki','ev-sonho'])
g('alianca-de-viloes','a aliança de vilões',3,'vilões de vários mundos se unem contra o herói',['alianca-instavel','vilao-revela-plano'],['ev-dai-shocker'])
g('versoes-dos-herois','as versões dos heróis',3,'cada mundo tem sua própria versão de um herói conhecido',['memorias-de-outra-vida'],['ev-aliados','ev-mundos'])
g('fim-em-aberto','o fim em aberto',3,'a história para sem dizer se o herói salva ou destrói tudo',['misterio','tempo-se-esgotando'],['ev-destruidor'])
L.entrada('morador-mundo-ar','ser morador de um dos mundos A.R.',['insercao','reencarnacao'],'ev-mundos')
L.entrada('estudio-hikari','trabalhar no estúdio fotográfico dos Hikari',['insercao'],'ev-partida')
L.entrada('corpo-de-tsukasa','ser Tsukasa Kadoya sem memória',['transmigracao'],'ev-decade',corpo='tsukasa')
L.termos([('decade-t','Decade','Decade','a forma de Tsukasa'),('diend-t','Diend','Diend','a forma de Daiki'),('kiva-la-t','Kiva-la','Kiva-la','a forma de Natsumi'),('guerra-riders','Guerra dos Riders','Rider War','batalha predestinada em que Decade destrói os mundos'),('exercito-riders','Exército de Riders','Rider Army','força de Riders vencida na Guerra'),('dai-shocker-t','Dai-Shocker','Dai-Shocker','aliança de vilões entre mundos'),('shade-t','Shade','Shade','célula terrorista de Kamen Rider G'),('phylloxera','Worm Phylloxera','Phylloxera Worm','vilão de Kamen Rider G'),
 ('mundos-ar-t','mundos A.R.','AR worlds','mundos de realidade alternativa'),('destruidor-t','Destruidor de Mundos','Destroyer of Worlds','a profecia sobre Tsukasa'),('decadriver','DecaDriver','DecaDriver','o cinto de Decade'),('diendriver','DienDriver','DienDriver','o cinto de Diend'),('k-touch','K-Touch','K-Touch','aparelho de transformação'),('ultimate-form','Ultimate Form','Ultimate Form','a forma final de Kuuga'),('cho-den-o-trilogia','Trilogia Cho-Den-O','Cho-Den-O Trilogy','filmes com Diend'),('super-hero-time','Super Hero Time','Super Hero Time','o horário da TV'),
 ('w-t','Kamen Rider W','Kamen Rider W','a série seguinte, apresentada no filme'),('movie-war','Movie War 2010','Movie War 2010','filme triplo'),('decade-bazooka','Decade Bazooka','Decade Bazooka','arma de um especial em DVD'),('bae-kun','Televi Bae-Kun','Televi Bae-Kun','monstro da Dai-Shocker no DVD'),('last-story','Decade: A Última História','Decade: The Last Story','o filme que segue a série')],S)
regras(L,{'sobrenatural':'cada mundo segue suas regras; Decade atravessa mundos e enfrenta monstros de todas as séries Heisei','fonte-do-poder':'cintos e cartas: DecaDriver, DienDriver e K-Touch',
 'aquisicao':'Tsukasa vira Decade quando os monstros atacam o mundo de Natsumi; Daiki usa cartas como a de Diend','custo':'a fonte não descreve custo; a profecia diz que Decade vai destruir os mundos','limites':'a fonte não descreve limites; na Guerra dos Riders, Decade e a Ultimate Form de Kuuga se destroem',
 'quem-pode':'quem tem os cintos e as cartas','heranca':'as cartas reproduzem os Riders das outras séries','tecnologia':'o DecaDriver, o DienDriver, o K-Touch e as cartas',
 'morte':'a fonte não descreve mortes na série; o fim fica em aberto','tempo-e-dimensoes':'há nove mundos A.R. paralelos, um para cada série, e o Mundo Negativo; Decade viaja entre eles','divindades':'a fonte não descreve deuses','especies':'humanos e as espécies dos mundos visitados (Fangires, Imagin, Worms e outras)'},S)
L.nomeados(18); L.fechar()
