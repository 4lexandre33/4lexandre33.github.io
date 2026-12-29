# Lote Air Gear (CE-D02). Mangá de Oh! Great como continuidade principal; anime, OVA e musical como secundárias.
# Só fatos de enredo, nada sexualizado; protagonistas de ginásio sem descrição física.
# Fontes: Wikipedia (obra e lista de personagens), TV Tropes e a wiki Fandom (página de Ikki).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-air-gear'; PL='wp-air-gear-personagens'; TT='tvtropes-air-gear'; FD='fandom-air-gear-ikki'
L=Lote('air-gear','regalia',FD)
L.src(W,'Air Gear — Wikipedia','https://en.wikipedia.org/wiki/Air_Gear')
L.src(PL,'List of Air Gear characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Air_Gear_characters')
L.src(TT,'Air Gear — TV Tropes','https://www.tvtropes.org/pmwiki/pmwiki.php/Manga/AirGear')
L.src(FD,'Ikki — Air Gear Wiki','https://airgear.fandom.com/wiki/File:017-018.png')
L.era('era-incidente','O Incidente Kilik','antes-da-obra',1,'o Sleeping Forest original se desfaz quando Kilik e Sora brigam pela Regalia do Céu',TT)
L.era('era-at','A febre dos Air Treks','obra',2,'gangues de patins motorizados disputam territórios e sobem rumo à Torre Trophaeum',[W,TT])
L.plano('cidade','Higashi','cidades do Japão de hoje com gangues de Air Treks',W); L.plano('espaco-cerebral','o Espaço Cerebral Elétrico','onde Spitfire, Aeon Clock e o Dr. Minami aconselham Kogarasumaru',TT)
L.lei('lei-estradas','estradas e reis','cada estilo de Air Trek é uma estrada com um rei; a Regalia de cada estrada dá ao corredor habilidades especiais, e o Rei do Céu é o melhor de todos',TT)
for i,n,d in [('humano','humano',None),('gravity-child','Gravity Child','corredor criado em proveta'),('brain-charger','Brain Charger','humano modificado para querer voar')]: L.esp(i,n,d,[TT])
L.sis('regalia','Air Treks e Regalias','tecnologia',['Air Treks são patins motorizados derivados de patins de linha','cada estrada (Vento, Chama, Presa, Tempestade, Trovão, Espinho...) tem uma Regalia','a Regalia do Céu controla toda máquina com tecnologia de A-T'],['a Regalia do Céu exige os códigos das outras Regalias'],['Rei do Céu','Rei da Tempestade','Rei do Vento','Rei da Chama','Rei do Trovão','Rainha dos Espinhos'],[W,TT])
for i,n in [('escola','a escola de Ikki'),('casa-noyamano','a casa das Noyamano'),('trophaeum','a Torre Trophaeum'),('porta-avioes','o porta-aviões da Genesis'),('esgoto','o esgoto da Behemoth'),('higashi','a cidade de Higashi')]: L.lugar(i,n,None,f=[W,TT,FD])
for i,n,lid in [('kogarasumaru','Kogarasumaru',['ikki']),('sleeping-forest','Sleeping Forest',['ringo']),('genesis','Genesis',['nike']),('skull-saders','Skull Saders',['magaki']),('behemoth','Behemoth',['udou']),('sleipnir','Sleipnir',['utgarda']),('tool-toul-to','Tool Toul To',['hako']),('rez-boa','Rez Boa Dogs',['inuyama']),('black-crow','Black Crow',['nue']),('east-side','East-Side Gunz',['ikki'])]: L.org(i,n,None,lid,[TT,FD,W])
L.fem=set('ringo mikan rika simca kururu hako rune'.split())
p=L.p
p('ikki','Itsuki "Ikki" Minami','protagonista',['kogarasumaru','east-side'],['Regalia da Tempestade','Wheel Spin Drop'],[('amiga de infância','ringo')],tracos=['brigão de rua do ginásio, criado pelas irmãs Noyamano','Rei da Tempestade da Estrada do Furacão e, no fim, Rei do Céu'],f=[W,PL,FD])
p('ringo','Ringo Noyamano','aliada',['sleeping-forest'],['Estrada dos Espinhos'],[('irmã','mikan'),('irmã','rika')],tracos=['líder do Sleeping Forest','usa a Regalia da Tempestade no fim e destrói a bomba presa em Rika'],esp='gravity-child',f=[TT,FD])
p('mikan','Mikan Noyamano','família',['sleeping-forest'],[],f=FD); p('rika','Rika Noyamano','neutra',['sleeping-forest'],['Regalia dos Espinhos'],tracos=['sequestrada por Sora e luta ao lado dele no fim'],f=[TT,FD])
p('kazu','Kazu','aliado',['kogarasumaru'],['Regalia da Chama'],tracos=['amigo de Ikki, herdeiro da Estrada da Chama'],f=[PL,FD]); p('onigiri','Onigiri','aliado',['kogarasumaru'],[],f=FD); p('buccha','Buccha','aliado',['kogarasumaru'],[],f=FD)
p('agito','Agito / Akito / Lind','aliado',['kogarasumaru'],['Estrada da Presa'],tracos=['um Brain Charger'],esp='brain-charger',f=[TT,FD])
p('sora','Sora Takeuchi','antagonista',['genesis'],['Estrada da Asa','Regalia do Céu'],[('gêmeo','nike')],tracos=['mentor de Ikki que o trai','finge fraqueza para manipular os outros','vira Rei do Céu e é vencido por Ikki'],esp='gravity-child',f=[TT,FD])
p('nike','Nike Takeuchi','antagonista',['genesis'],[],[('gêmeo','sora')],tracos=['Gravity Child que matou muitos corredores','dono da Genesis'],esp='gravity-child',f=[TT,FD])
p('simca','Simca','neutra',['genesis'],['Regalia da Joia'],tracos=['põe a Genesis sob o comando de Ikki'],f=[TT,FD]); p('kururu','Kururu Sumeragi','aliada',['kogarasumaru'],['afinação'],tracos=['reconstrói a Regalia da Tempestade'],f=[FD])
p('spitfire','Spitfire','aliado',[],['Estrada da Chama'],tracos=['antigo Rei da Chama, morto por Sora e Nike','deixa um vídeo que traz Ikki de volta'],f=[TT,FD])
p('sano','Sano','neutro',[],[],tracos=['morto por Sora e Nike'],f=FD); p('kilik','Kilik','neutro',['sleeping-forest'],[],esp='gravity-child',f=[TT,FD])
p('nue','Nue','neutro',['black-crow'],[],tracos=['Rei do Trovão'],f=[TT,FD]); p('black-burn','Black Burn','neutro',[],['Estrada Ascendente'],[('filho','nue')],tracos=['antigo Rei do Trovão'],f=TT)
p('hako','Hako','neutra',['tool-toul-to'],[],f=FD); p('rune','Rune','neutra',['tool-toul-to'],[],tracos=['segunda em comando da Tool Toul To'],f=FD)
p('inuyama','Inuyama','vilão',['rez-boa'],[],tracos=['líder dos Rez Boa Dogs'],f=FD); p('magaki','Magaki','vilão',['skull-saders'],[],tracos=['líder dos Skull Saders, primeiro adversário de Ikki'],f=FD)
p('udou','Akira Udou','neutro',['behemoth'],[],tracos=['"a Grande Fera", líder da Behemoth'],f=TT); p('koroji','Koroji','neutro',[],[],tracos=['diretor que declara Ikki Rei da Tempestade'],f=TT)
p('dontores','Dontores','neutro',['sleeping-forest'],[],tracos=['antigo Rei do Estrondo'],f=TT); p('yoshitsune','Yoshitsune','neutro',[],[],tracos=['depois Rei do Estrondo'],f=TT)
p('gazelle','Gazelle','neutro',['sleipnir'],[],tracos=['o primeiro Brain Charger'],esp='brain-charger',f=TT); p('utgarda','Utgarda-Loki','vilão',['sleipnir'],[],esp='brain-charger',f=TT); p('freya','Freya','vilã',['sleipnir'],[],esp='brain-charger',f=TT)
p('aeon','Aeon Clock','neutro',[],[],tracos=['morre antes do fim e aparece no Espaço Cerebral Elétrico'],f=TT); p('minami','Dr. Minami','neutro',[],[],tracos=['criador dos Gravity Children e Brain Chargers, citado no Espaço Cerebral Elétrico'],f=TT)
for a,(i,n) in enumerate([('arco-gangues','As gangues'),('arco-reis','Os reis e a traição de Sora'),('arco-torre','A Torre Trophaeum')]): L.arco(i,n,a+1,'manga',[],f=[FD,TT])
ev=L.ev
ev('ev-kilik','Kilik e Sora brigam pela Regalia do Céu, e o Sleeping Forest original se desfaz',1,'era-incidente',None,['kilik','sora'],'trophaeum',gat=['grupo-dividido','traicao-de-amigo'],f=TT)
ev('ev-magaki','Ikki vence a primeira disputa de A-T contra Magaki, dos Skull Saders, com o Wheel Spin Drop; as irmãs Noyamano o apoiavam em segredo',10,'era-at','arco-gangues',['ikki','magaki','ringo','mikan'],'higashi',causas=['ev-kilik'],gat=['primeira-vitoria','despertar-de-poder'],f=FD)
ev('ev-kogarasumaru','Ikki devolve o emblema do Sleeping Forest a Ringo e funda Kogarasumaru com Kazu, Onigiri, Buccha e Agito',11,'era-at','arco-gangues',['ikki','ringo','kazu','onigiri','buccha','agito'],'escola',causas=['ev-magaki'],gat=['grupo-formado','sonho-de-ser-o-maior'],f=[FD,TT])
ev('ev-inuyama','Kogarasumaru enfrenta os Rez Boa Dogs de Inuyama',12,'era-at','arco-gangues',['ikki','inuyama'],'higashi',causas=['ev-kogarasumaru'],gat=['desafio-de-rival'],f=FD)
ev('ev-behemoth','Kogarasumaru enfrenta a Behemoth, gangue de mais de mil membros no esgoto, de Akira Udou',13,'era-at','arco-gangues',['ikki','udou'],'esgoto',causas=['ev-inuyama'],gat=['rival-mais-forte'],f=TT)
ev('ev-sleipnir','Kogarasumaru enfrenta o Sleipnir, time de Brain Chargers',14,'era-at','arco-gangues',['ikki','utgarda','freya'],'higashi',causas=['ev-behemoth'],gat=['rival-mais-forte'],f=TT)
ev('ev-genesis','Simca põe a Genesis sob o comando de Ikki, com mais de 375 corredores e cinco dos oito reis, o que o põe em choque com o Sleeping Forest',20,'era-at','arco-reis',['simca','ikki','ringo'],'higashi',causas=['ev-sleipnir'],gat=['ascensao-ao-poder','lealdade-dividida'],f=FD)
ev('ev-rei-vento','Ikki chega a ter o título de Rei do Vento com a Regalia Bagram',21,'era-at','arco-reis',['ikki'],'higashi',causas=['ev-genesis'],gat=['promocao'],f=FD)
ev('ev-traicao','Sora e Nike matam Sano e Spitfire, e Ikki abandona os A-T',22,'era-at','arco-reis',['sora','nike','sano','spitfire','ikki'],'higashi',causas=['ev-rei-vento'],muda=[('sano','vivo',False),('spitfire','vivo',False)],gat=['traicao-do-mestre','morte-do-mentor'],f=FD)
ev('ev-video','o vídeo deixado por Spitfire, entregue por Kazu, traz Ikki de volta',23,'era-at','arco-reis',['kazu','ikki'],'escola',causas=['ev-traicao'],gat=['carta-ou-mensagem','juramento'],f=[FD,TT])
ev('ev-tempestade','Ikki treina e é declarado Rei da Tempestade da Estrada do Furacão, que combina mais com ele que a Estrada da Asa',24,'era-at','arco-reis',['ikki','koroji'],'escola',causas=['ev-video'],gat=['treino-com-mestre','promocao'],f=[FD,TT])
ev('ev-gravity','Ikki enfrenta os Gravity Children do Sleeping Forest e descobre que eles controlam o mundo dos A-T por acharem as Regalias destrutivas demais',30,'era-at','arco-torre',['ikki','ringo','kilik'],'trophaeum',causas=['ev-tempestade'],gat=['verdade-do-mundo','revelacao'],f=FD)
ev('ev-torre-mina','a Torre Trophaeum se revela um poço de mina geotérmica',31,'era-at','arco-torre',['ikki'],'trophaeum',causas=['ev-gravity'],gat=['verdade-do-mundo'],f=FD)
ev('ev-ceu','Sora, que juntou os códigos de outras Regalias, inclusive de 21 Gravity Children, toma a Regalia do Céu, vira Rei do Céu e sequestra Rika; a torre sobe a 35 mil metros',32,'era-at','arco-torre',['sora','rika'],'trophaeum',causas=['ev-torre-mina'],gat=['vilao-revela-plano','sequestro'],f=TT)
ev('ev-porta-avioes','Kogarasumaru invade o porta-aviões da Genesis, e Kururu e a Tool Toul To reconstroem a Regalia da Tempestade',33,'era-at','arco-torre',['kururu','hako','rune','ikki'],'porta-avioes',causas=['ev-ceu'],gat=['invasao','missao-de-infiltracao'],f=[FD,TT])
ev('ev-final','Ikki e Ringo enfrentam Sora e Rika dentro da torre; Ringo usa a Regalia da Tempestade e destrói a bomba presa em Rika; Ikki quebra a perna de A-T de Sora e é chamado Rei do Céu',34,'era-at','arco-torre',['ikki','ringo','sora','rika'],'trophaeum',causas=['ev-porta-avioes'],gat=['duelo-decisivo','salvar-um-ou-muitos'],f=[FD,TT])
ev('ev-epilogo','um capítulo extra de 2015 se passa seis meses depois',35,'era-at','arco-torre',['ikki'],'higashi',causas=['ev-final'],gat=['era-mudou'],f=TT)
g=L.gat
g('patins-e-gangues','os patins e as gangues',3,'um brigão de rua descobre uma febre de patins motorizados e funda a própria gangue',['grupo-formado','sonho-de-ser-o-maior'],['ev-kogarasumaru'])
g('mentor-traidor','o mentor traidor',3,'o mentor que preparava o herói para o título máximo o trai e mata quem ele admirava',['traicao-do-mestre','morte-do-mentor'],['ev-traicao'])
g('mensagem-do-morto','a mensagem do morto',3,'um vídeo deixado por quem morreu faz o herói voltar a lutar',['carta-ou-mensagem','juramento'],['ev-video'])
g('torre-do-topo','a torre do topo',3,'todos querem chegar ao alto de uma torre, que esconde a arma capaz de controlar as máquinas',['verdade-do-mundo','vilao-revela-plano'],['ev-torre-mina','ev-ceu'])
g('criancas-de-proveta','as crianças de proveta',3,'corredores criados em laboratório controlam em segredo o mundo do esporte',['projeto-secreto','verdade-do-mundo'],['ev-gravity'])
L.entrada('membro-de-gangue','entrar numa gangue de A-T quando Ikki começa',['insercao','reencarnacao'],'ev-magaki')
L.entrada('corpo-de-ikki','ser Ikki no dia da primeira disputa',['transmigracao'],'ev-magaki',corpo='ikki')
L.entrada('membro-de-kogarasumaru','entrar em Kogarasumaru quando ela é fundada',['insercao','transmigracao'],'ev-kogarasumaru',corpo='onigiri')
for i,t,o,d,f in [('at','Air Trek','Air Treck','patins motorizados',W),('storm-rider','Storm Rider','Storm Rider','quem corre de A-T',W),('trophaeum-t','Torre Trophaeum','Trophaeum Tower','o topo que todos querem',W),('regalia-t','Regalia','Regalia','peça que dá as habilidades de uma estrada',TT),('regalia-ceu','Regalia do Céu','Sky Regalia','controla toda máquina com tecnologia de A-T',TT),
 ('estrada','estrada','road','cada estilo de corrida',TT),('rei-ceu','Rei do Céu','Sky King','o melhor corredor do mundo',TT),('rei-tempestade','Rei da Tempestade','Storm King','o título de Ikki',TT),('rei-trovao','Rei do Trovão','Thunder King','o título de Nue',TT),('rei-estrondo','Rei do Estrondo','Rumble King','o título de Dontores',TT),
 ('estrada-furacao','Estrada do Furacão','Hurricane Road','a estrada de Ikki',FD),('estrada-asa','Estrada da Asa','Wing Road','a estrada de Sora',FD),('estrada-chama','Estrada da Chama','Flame Road','a estrada de Spitfire e Kazu',TT),('estrada-presa','Estrada da Presa','Fang Road','a estrada de Agito',TT),('estrada-gaia','Estrada de Gaia','Gaia Road','estrada da vibração',TT),
 ('gravity-t','Gravity Children','Gravity Children','corredores criados em proveta',TT),('brain-t','Brain Chargers','Brain Chargers','humanos modificados para querer voar',TT),('twinkle','Twinkle Eyes','Twinkle Eyes','os olhos dos Gravity Children',TT),('bagram','Bagram','Bagram','a Regalia do Vento',FD),('wheel-spin','Wheel Spin Drop','Wheel Spin Drop','o golpe da primeira vitória de Ikki',FD),
 ('kilik-incidente','Incidente Kilik','Kilik Incident','a briga que desfez o Sleeping Forest',TT),('espaco-t','Espaço Cerebral Elétrico','Electric Brain Space','onde os mortos aconselham Kogarasumaru',TT),('genesis-t','Genesis','Genesis','a organização de Nike',TT),('mina','mina geotérmica','geothermal mine shaft','o que a torre é',FD),('tool-t','Tool Toul To','Tool Toul To','afinadores de A-T',FD),
 ('magazine','Weekly Shōnen Magazine','Weekly Shōnen Magazine','a revista do mangá',W),('toei','Toei Animation','Toei Animation','o estúdio do anime',W),('break-sky','Break on the Sky','Air Gear: Break on the Sky','o OVA',W),('musical','musical','stage musical','as montagens de 2007 a 2010',W),('bacchus','Bacchus','Bacchus','o time rival no musical',PL)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: tudo é tecnologia de Air Trek e engenharia genética, sem magia',[W,TT])
R('fonte-do-poder','os Air Treks, as Regalias de cada estrada e a habilidade do corredor',[W,TT],sistemas=['regalia'])
R('aquisicao','pela prática e pelo título: o rei de uma estrada usa a Regalia dela; os Gravity Children foram criados em laboratório',TT,sistemas=['regalia'])
R('custo','Ikki abandona os A-T depois das mortes de Sano e Spitfire; a Fandom e o TV Tropes não descrevem um custo físico formal',FD)
R('limites','a Regalia do Céu só abre com os códigos das outras Regalias',TT)
R('quem-pode','qualquer corredor de A-T; as Regalias ficam com os reis das estradas',TT)
R('heranca','a Estrada da Chama passa de Spitfire para Kazu',FD)
R('tecnologia','alta: patins motorizados, Regalias e uma Regalia capaz de controlar máquinas',TT)
R('morte','definitiva; Spitfire, Sano e Aeon Clock morrem e só reaparecem no Espaço Cerebral Elétrico',[FD,TT])
R('tempo-e-dimensoes','não há viagem no tempo; o Espaço Cerebral Elétrico é um espaço virtual',TT)
R('divindades','não há deuses',TT)
R('especies','humanos, Gravity Children criados em proveta e Brain Chargers modificados',TT)
L.gravar({"id":"air-gear","formato":1,"nome":"Air Gear","criadores":["Oh! Great"],"generos":["acao","esporte"],"tags":["patins","gangues","tecnologia"],
 "obras":[{"id":"manga","titulo":"Air Gear (mangá, 37 volumes e capítulo extra)","tipo":"manga","anos":"2002–2015","cont":"manga"},{"id":"anime","titulo":"Air Gear (anime da Toei, 25 episódios)","tipo":"anime","anos":"2006","cont":"anime"},
  {"id":"ova","titulo":"Air Gear: Break on the Sky (OVA)","tipo":"anime","anos":"2010–2011","cont":"anime"},{"id":"musical","titulo":"Musical Air Gear","tipo":"peca","anos":"2007–2010","cont":"musical"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e OVA","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"o anime termina antes do fim do mangá"}},{"id":"musical","nome":"musical","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"adaptação livre do mangá"}}],
 "referencias":{"arcos":["As gangues","Os reis e a traição de Sora","A Torre Trophaeum"],"fonte":FD,"personagensNomeados":31,"personagensNomeadosNota":"Fandom, TV Tropes e Wikipedia"}})
