# Lote Darkstalkers (CC-D03). Fontes: Wikipedia (série), StrategyWiki (história do Makai), Hardcore Gaming 101 (personagens e Vampire Savior),
# TV Tropes (outros personagens), Wikiwand (Darkstalkers 3).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-darkstalkers'; SW='sw-darkstalkers-historia'; HG='hg101-darkstalkers'; HV='hg101-vampire-savior'; TO='tvt-darkstalkers-outros'; D3='ww-darkstalkers-3'
L=Lote('darkstalkers','makai',HG)
L.src(W,'Darkstalkers — Wikipedia','https://en.wikipedia.org/wiki/Darkstalkers')
L.src(SW,'Darkstalkers/Plot — StrategyWiki','https://strategywiki.org/wiki/Darkstalkers/Plot')
L.src(HG,'Darkstalkers (Introduction / Characters) — Hardcore Gaming 101','https://www.hardcoregaming101.net/darkstalkers-introduction-characters/')
L.src(HV,'Vampire Savior — Hardcore Gaming 101','https://www.hardcoregaming101.net/vampire-savior/')
L.src(TO,'Darkstalkers Other Characters — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Characters/DarkstalkersOtherCharacters')
L.src(D3,'Darkstalkers 3 — Wikiwand (Wikipedia)','https://wikiwand.com/en/Darkstalkers_3')
L.era('era-makai','A história do Makai','antes-da-obra',1,'o Makai é o corpo de um deus; o reinado dos nobres começa há cerca de dois milhões de anos, com Zeruru Aensland como primeiro imperador',SW)
L.era('era-banimento','O banimento de Demitri','antes-da-obra',2,'Demitri desafia Belial, perde e é banido para o mundo dos humanos, onde passa um século se recuperando',[SW,HG])
L.era('era-night-warriors','Darkstalkers e Night Warriors','obra',3,'jogos de 1994 e 1995: a Terra se funde com o Makai, Demitri faz o torneio e Pyron volta à Terra',W)
L.era('era-savior','Vampire Savior','obra',4,'jogo de 1997, anos depois: Belial morreu, o Makai está em caos, e Jedah cria o Majigen',[W,HV])
L.era('era-depois','Depois de Vampire Savior','depois-da-obra',5,'Dee, um Donovan anos mais velho que abraçou o lado sombrio',HG)
L.plano('makai','Makai','o mundo dos demônios, que se funde com a Terra e traz os Darkstalkers para o mundo humano',[W,SW])
L.plano('terra','Terra','o mundo humano, onde está o Maryoku, a fonte da vida',SW)
L.plano('majigen','Majigen','dimensão de bolso criada por Jedah para reunir almas',D3)
L.lei('lei-classes','classes de poder','S para os três altos nobres (Belial, S+), A para as famílias nobres, B+ para os guerreiros chamados Darkstalkers, B para a maioria dos habitantes, C para os escravos e D para as feras',SW)
L.lei('lei-maryoku','o Maryoku','os nobres descobriram que o mundo humano guarda o Maryoku, a fonte da vida, e disputaram o portão para ele',SW)
for i,n,d in [('humano','humano',None),('vampiro','vampiro',None),('sucubo','súcubo',None),('lobisomem','lobisomem',None),('zumbi','zumbi',None),('mumia','múmia',None),('jiangshi','jiangshi','morto-vivo que pula'),('homem-gato','mulher-gato',None),('tritao','tritão','último de uma raça aquática'),('yeti','yeti',None),('criatura-artificial','criatura artificial',None),('dampiro','dampiro','meio humano, meio vampiro'),('robo','guardião robótico',None),('alienigena','ser de fogo cósmico',None),('demonio-nobre','demônio nobre',None),('abelha-das-almas','abelha das almas','inseto do Makai de raça quase extinta')]: L.esp(i,n,d,[W,HG])
L.sis('makai','poder dos Darkstalkers','energia demoníaca e almas',['os Darkstalkers são criaturas lendárias trazidas ao mundo humano pela fusão com o Makai','os mais fortes disputam quem governa a noite'],['o poder do nobre é medido por classes, e Belial lacra dois dos quatro braços para conter o próprio poder'],['S+','S','A','B+','B','C','D'],[W,SW])
for i,n,d,f in [('gilala-gila','vulcão Gilala Gila','makai-c',SW),('makai-c','continente central do Makai',None,SW),('montanhas-do-diabo','Montanhas do Diabo','makai-c',SW),('daimakai','mar ardente Daimakai',None,SW),('daimasou','mar gelado Daimasou',None,SW),('castelo-demitri','castelo de Demitri',None,SW),('majigen-l','Majigen',None,D3),('terra-l','a Terra humana',None,W)]: L.lugar(i,n,d,f=f)
for i,n,lid,f in [('aensland','família Aensland',['belial'],SW),('dohma','família Dohma',['jedah'],SW),('voshtal','família Voshtal',['galnan'],SW),('maximoff','família Maximoff',['demitri'],SW),('lepe','família Lepe',['persimmon'],SW),('hartland','família Hartland',['gregorio'],SW),('kreutz','família Kreutz',['xell'],SW),('drey','família Drey',['taurus'],SW),('gilman','família Gilman',['sierra'],SW),('funechika','família Funechika',['ed-funechika'],SW),('soul-bees','colmeia das Soul Bees',['q-bee'],HG)]: L.org(i,n,None,lid,f)
L.fem=set('morrigan lilith felicia hsien-ko lin-lin q-bee bb-hood anita emily sierra mejina le-malta'.split())
p=L.p
p('demitri','Demitri Maximoff','protagonista',['maximoff'],[],tracos=['vampiro banido depois de perder para Belial','organiza o primeiro torneio'],esp='vampiro',f=[HG,W,SW])
p('morrigan','Morrigan Aensland','rival',['aensland'],[],[('pai adotivo','belial')],tracos=['súcubo de classe S que prefere a diversão ao dever'],esp='sucubo',f=[W,SW])
p('lilith','Lilith Aensland','neutra',['aensland'],[],tracos=['parte do poder de Morrigan separada por Belial'],esp='sucubo',f=[W,HG])
p('belial','Belial Aensland','neutro',['aensland'],['Scalephoton'],tracos=['rei demônio de quatro braços, o mais forte do Makai'],esp='demonio-nobre',f=[SW,TO])
p('jedah','Jedah Dohma','antagonista',['dohma'],[],tracos=['quer fundir todas as almas num só ser','cria o Majigen'],esp='demonio-nobre',f=[W,HG,D3])
p('galnan','Galnan Voshtal','neutro',['voshtal'],[],tracos=['o "Cérebro do Makai", morto aos cerca de 32 mil anos'],esp='demonio-nobre',f=SW)
p('ozom','Ozom','vilão',[],[],tracos=['autoproclamado imperador do Makai, de classe A+'],esp='demonio-nobre',f=[SW,TO])
p('persimmon','Persimmon de Lepe','neutro',['lepe'],[],esp='demonio-nobre',f=SW); p('gregorio','Gregorio Hartland','neutro',['hartland'],[],esp='demonio-nobre',f=SW); p('mejina','Mejina','neutra',['hartland'],[],f=SW)
p('xell','Xell Kreutz','neutro',['kreutz'],[],tracos=['dragão alado'],esp='demonio-nobre',f=SW); p('taurus','Taurus Drey','neutro',['drey'],[],tracos=['colecionador que teve Hannya e Kien'],esp='demonio-nobre',f=SW)
p('sierra','Sierra do Gilman','neutra',['gilman'],[],tracos=['filósofa que fala 78 línguas'],esp='demonio-nobre',f=SW); p('ed-funechika','Ed Funechika','neutro',['funechika'],[],esp='demonio-nobre',f=SW); p('zeruru','Zeruru Aensland','neutro',['aensland'],[],tracos=['primeiro imperador do Makai'],esp='demonio-nobre',f=SW)
p('talbain','Jon Talbain (Gallon)','neutro',[],['caratê'],tracos=['procura a cura da maldição'],esp='lobisomem',f=[HG,W])
p('anakaris','Anakaris','neutro',[],[],tracos=['faraó revivido depois de 5 mil anos'],esp='mumia',f=[HG,W])
p('felicia','Felicia','neutra',[],[],esp='homem-gato',f=[W,HG]); p('victor','Victor von Gerdenheim','neutro',[],[],[('irmã','emily'),('criador','schloss')],esp='criatura-artificial',f=HG)
p('emily','Emily','neutra',[],[],[('irmão','victor')],esp='criatura-artificial',f=HG); p('schloss','Schloss von Gerdenheim','neutro',[],[],tracos=['criador de Victor'],f=HG)
p('bishamon','Bishamon','neutro',[],[],tracos=['samurai amaldiçoado pela armadura Hannya'],f=[HG,W]); p('hannya','Hannya','vilão',[],[],tracos=['a armadura amaldiçoada que ganha corpo fantasma'],esp='demonio-nobre',f=HG)
p('lord-raptor','Lord Raptor (Zabel Zarock)','vilão',[],[],tracos=['zumbi reanimado por Ozom','músico de rock australiano'],esp='zumbi',f=[HG,W]); p('le-malta','Le Malta','neutra',[],[],tracos=['companheira de Raptor e espiã de Ozom'],f=HG)
p('rikuo','Rikuo (Aulbath)','neutro',[],[],tracos=['procura uma companheira para continuar a espécie'],esp='tritao',f=[HG,W]); p('sasquatch','Sasquatch','neutro',[],['gelo'],esp='yeti',f=[HG,W])
p('huitzil','Huitzil (Phobos)','neutro',[],[],tracos=['drone maia reativado'],esp='robo',f=[HG,W]); p('cecil','Cecil','neutro',[],[],tracos=['menino preso no Majigen'],f=HG)
p('pyron','Pyron','antagonista',[],[],tracos=['entidade cósmica que coleciona mundos'],esp='alienigena',f=[HG,W])
p('donovan','Donovan Baine','aliado',[],['espada viva Dhylec'],tracos=['caçador de demônios e monge budista'],esp='dampiro',f=[HG,W]); p('anita','Anita','aliada',[],['poderes psíquicos'],tracos=['órfã que viaja com Donovan; Jedah a teme'],f=[HG,TO])
p('dee','Dee','neutro',[],[],tracos=['Donovan anos depois, entregue ao lado sombrio'],esp='dampiro',f=[HG,W])
p('hsien-ko','Hsien-Ko (Lei-Lei)','aliada',[],[],[('irmã','lin-lin')],tracos=['morta-viva chinesa do século XVIII'],esp='jiangshi',f=[HG,W]); p('lin-lin','Lin-Lin','aliada',[],[],[('irmã','hsien-ko')],tracos=['virou um talismã de papel'],f=HG)
p('q-bee','Q-Bee','neutra',['soul-bees'],[],tracos=['rainha das Soul Bees'],esp='abelha-das-almas',f=[HG,W]); p('bb-hood','B.B. Hood (Bulleta)','neutra',[],[],tracos=['caça demônios por dinheiro'],f=[HG,W])
for a,(i,n) in enumerate([('arco-makai','O Makai e os nobres'),('arco-noite','A guerra pela noite'),('arco-majigen','O Majigen de Jedah')]): L.arco(i,n,a+1,'jogos',[],f=HG)
ev=L.ev
ev('ev-zeruru','o reinado dos nobres começa com Zeruru Aensland como primeiro imperador do Makai; os registros anteriores se perderam',1,'era-makai','arco-makai',['zeruru'],'makai-c',gat=['ascensao-ao-poder','segredo-guardado'],f=SW)
ev('ev-portao','há cerca de dois mil anos, abre-se um portão para o mundo humano no vulcão Gilala Gila, e o senhor do clã Lepe é engolido ao investigar',2,'era-makai','arco-makai',[],'gilala-gila',causas=['ev-zeruru'],gat=['portal-para-outro-reino','desaparecimento'],f=SW)
ev('ev-maryoku','os nobres selam o portão, mas descobrem que o mundo humano guarda o Maryoku, a fonte da vida, e a disputa vira uma guerra fria',3,'era-makai','arco-makai',['belial','galnan','jedah'],'makai-c',causas=['ev-portao'],gat=['verdade-do-mundo','clas-inimigos'],f=SW)
ev('ev-galnan','o alto nobre Galnan morre, e a guerra fria pelo portão explode',4,'era-makai','arco-makai',['galnan'],'makai-c',causas=['ev-maryoku'],gat=['lider-cai','guerra-declarada'],muda=[('galnan','vivo',False)],f=SW)
ev('ev-jedah-cai','Ozom engana Jedah, que se destrói num portal dimensional',5,'era-makai','arco-makai',['ozom','jedah'],None,causas=['ev-maryoku'],gat=['traicao-de-amigo','armadilha'],muda=[('jedah','vivo',False)],f=TO)
ev('ev-lilith','Belial separa parte do poder de Morrigan e a lacra, com medo de que ela perca o controle; esse fragmento vira Lilith',6,'era-makai','arco-makai',['belial','morrigan','lilith'],None,causas=['ev-zeruru'],gat=['poder-selado-dentro','segredo-de-familia'],f=[W,HG])
ev('ev-demitri-banido','Demitri desafia Belial pelo trono e perde; Belial destrói o castelo dele e o portão, e Demitri é banido ao mundo humano, voltando a si depois de cem anos',7,'era-banimento','arco-noite',['demitri','belial'],'castelo-demitri',causas=['ev-galnan'],gat=['golpe-de-estado','exilio','derrota-esmagadora'],f=[SW,HG])
ev('ev-fusao','a Terra começa a se fundir com o Makai, e as criaturas lendárias chegam ao mundo humano',10,'era-night-warriors','arco-noite',[],'terra-l',causas=['ev-demitri-banido'],gat=['portal-para-outro-reino','invasao'],f=W)
ev('ev-torneio','Demitri organiza o primeiro torneio entre os Darkstalkers para decidir quem governa a noite',11,'era-night-warriors','arco-noite',['demitri','morrigan','talbain','felicia','victor','bishamon','lord-raptor','rikuo','sasquatch','anakaris'],'terra-l',causas=['ev-fusao'],gat=['torneio','sonho-de-ser-o-maior'],f=[HG,W])
ev('ev-pyron','Pyron, senhor alienígena que coleciona mundos, volta à Terra com exércitos de robôs para conquistá-la',12,'era-night-warriors','arco-noite',['pyron','huitzil'],'terra-l',causas=['ev-fusao'],gat=['invasao','vilao-revela-plano'],f=[W,HG])
ev('ev-huitzil','Huitzil, drone de uma civilização maia, é reativado para avaliar as Américas e expurgar quem não é nativo',13,'era-night-warriors','arco-noite',['huitzil'],'terra-l',causas=['ev-pyron'],gat=['monstro-solto'],f=HG)
ev('ev-donovan','Donovan, meio vampiro e monge, caça demônios com a espada viva Dhylec, acompanhado da órfã psíquica Anita',14,'era-night-warriors','arco-noite',['donovan','anita'],'terra-l',causas=['ev-fusao'],gat=['cacada-de-demonios','crianca-sob-cuidado'],f=HG)
ev('ev-hsien-ko','Hsien-Ko luta contra o mal para melhorar a vida após a morte da mãe; a irmã gêmea Lin-Lin virou um talismã de papel',15,'era-night-warriors','arco-noite',['hsien-ko','lin-lin'],None,causas=['ev-fusao'],gat=['dever-contra-desejo','transformacao'],f=HG)
ev('ev-raptor','Lord Raptor, músico zumbi reanimado por Ozom, o serve só até poder tomar o lugar dele; Le Malta espiona para Ozom',16,'era-night-warriors','arco-noite',['lord-raptor','ozom','le-malta'],None,causas=['ev-fusao'],gat=['pacto','espiao-no-grupo'],f=HG)
ev('ev-belial-morre','entre o segundo e o terceiro jogo, Belial Aensland morre, e o vazio de poder abala o Makai',20,'era-savior','arco-majigen',['belial','morrigan'],'makai-c',causas=['ev-demitri-banido'],gat=['lider-cai','colapso-da-ordem'],muda=[('belial','vivo',False)],f=[TO,HV])
ev('ev-ozom','com Jedah destruído e Belial morto, Ozom vira mais ou menos o chefe do Makai, mas não por muito tempo',21,'era-savior','arco-majigen',['ozom'],'makai-c',causas=['ev-belial-morre','ev-jedah-cai'],gat=['ascensao-ao-poder','golpe-de-estado'],f=TO)
ev('ev-jedah-volta','Jedah Dohma, alto nobre morto antes da hora, volta e decide que a única forma de salvar o Makai é recriá-lo pela força',22,'era-savior','arco-majigen',['jedah'],'makai-c',causas=['ev-ozom'],gat=['inimigo-volta','vilao-revela-plano'],muda=[('jedah','vivo',True)],f=[D3,W])
ev('ev-majigen','Jedah cria o Majigen e puxa para ele as almas dos Darkstalkers, para nutrir o mundo novo e fundir todas num só ser',23,'era-savior','arco-majigen',['jedah','demitri','morrigan','felicia','talbain'],'majigen-l',causas=['ev-jedah-volta'],gat=['portal-para-outro-reino','alma-ceifada'],f=[D3,W])
ev('ev-lilith-solta','Lilith ganha consciência e é libertada por Jedah em troca de servi-lo',24,'era-savior','arco-majigen',['lilith','jedah'],'majigen-l',causas=['ev-majigen','ev-lilith'],gat=['pacto','despertar-de-poder'],f=HG)
ev('ev-qbee','a colmeia de Q-Bee ajuda Jedah a recolher almas em troca de se alimentar à vontade',25,'era-savior','arco-majigen',['q-bee','jedah'],'majigen-l',causas=['ev-majigen'],gat=['pacto','fome'],f=HG)
ev('ev-victor','Victor entra no reino de Jedah em busca de um jeito de reviver a irmã Emily, que parou de funcionar',26,'era-savior','arco-majigen',['victor','emily'],'majigen-l',causas=['ev-majigen'],gat=['cura-encontrada','pedido-de-ajuda'],f=HG)
ev('ev-hannya','Bishamon já se separou da armadura Hannya, mas ela ganha um corpo fantasma e volta a atacar no Majigen',27,'era-savior','arco-majigen',['bishamon','hannya'],'majigen-l',causas=['ev-majigen'],gat=['objeto-amaldicoado','monstro-solto'],f=HG)
ev('ev-cecil','um defeito de programação faz Huitzil proteger Cecil, menino preso no Majigen, mas ele sai matando com o menino junto',28,'era-savior','arco-majigen',['huitzil','cecil'],'majigen-l',causas=['ev-majigen'],gat=['crianca-sob-cuidado','androide-com-sentimentos'],f=HG)
ev('ev-morrigan-lilith','no final de Morrigan em Vampire Savior, ela se funde com Lilith e ganha o poder',29,'era-savior','arco-majigen',['morrigan','lilith'],'majigen-l',causas=['ev-lilith-solta'],gat=['nova-transformacao','reconciliacao'],incerto=True,f=HG)
ev('ev-dee','anos depois, Donovan abraçou o lado sombrio, Anita o deixou, e ele aparece como Dee, sem memória',40,'era-depois',None,['dee','donovan','anita'],None,causas=['ev-donovan'],gat=['virar-monstro','perda-de-memoria'],cont='colecao',f=[HG,W])
g=L.gat
g('noite-em-disputa','a noite em disputa',3,'quando o mundo dos demônios encosta no nosso, os monstros mais fortes lutam para decidir quem governa a noite',['torneio','portal-para-outro-reino'],['ev-fusao','ev-torneio'])
g('nobre-banido','o nobre banido',3,'um nobre derrotado pelo rei passa um século no mundo humano juntando forças para voltar',['exilio','juramento-de-vinganca'],['ev-demitri-banido'])
g('vazio-do-trono','o vazio do trono',3,'a morte do rei mais forte deixa o mundo demoníaco sem dono, e cada nobre tenta ocupar o lugar',['lider-cai','eleicao-ou-sucessao'],['ev-belial-morre','ev-ozom'])
g('mundo-de-almas','o mundo feito de almas',3,'um salvador sombrio quer refazer o mundo fundindo as almas de todos num só ser',['alma-ceifada','vilao-revela-plano'],['ev-majigen'])
g('cacador-meio-monstro','o caçador meio monstro',3,'quem caça demônios tem o sangue deles e luta para não virar o que persegue',['identidade-dupla','virar-monstro'],['ev-donovan','ev-dee'])
g('metade-separada','a metade separada',3,'um pedaço do poder de alguém, cortado na infância, ganha vontade própria e quer voltar a ser inteiro',['poder-selado-dentro','segredo-de-familia'],['ev-lilith','ev-lilith-solta'])
L.entrada('darkstalker-novo','chegar à Terra como uma das criaturas na fusão com o Makai',['insercao','reencarnacao'],'ev-fusao')
L.entrada('corpo-de-demitri','ser Demitri ao organizar o primeiro torneio',['transmigracao'],'ev-torneio',corpo='demitri')
L.entrada('alma-no-majigen','acordar como uma alma puxada para o Majigen',['insercao','transmigracao'],'ev-majigen',corpo='felicia')
for i,t,o,d,f in [('makai-t','Makai','Makai','o mundo dos demônios',W),('darkstalker-t','Darkstalker','Darkstalker','criatura lendária; na hierarquia, o guerreiro de classe B+',[W,SW]),('majigen-t','Majigen','Majigen','dimensão de bolso de Jedah',D3),('maryoku-t','Maryoku','Maryoku','a fonte da vida no mundo humano',SW),
 ('alto-nobre','alto nobre','high noble','os três nobres de classe S do Makai',SW),('familias-nobres','famílias nobres','noble families','as famílias de classe A',SW),('classe-s','classe S','Class S','poder capaz de governar o Makai',SW),('scalephoton','Scalephoton','Scalephoton','o ataque de Belial',SW),
 ('gilala','Gilala Gila','Gilala Gila','o vulcão do portão para o mundo humano',SW),('daimakai-t','Daimakai','Daimakai','o mar ardente do leste do Makai',SW),('daimasou-t','Daimasou','Daimasou','o mar gelado do oeste',SW),('heaven-to-hell','Heaven to Hell','Heaven to Hell','a cachoeira nas Montanhas do Diabo',SW),
 ('inkai','Inkai','Inkai','o mundo das feras que Galnan controlava',SW),('dhylec','Dhylec','Dhylec','a espada viva de Donovan',HG),('hannya-t','Hannya','Hannya','a armadura amaldiçoada de Bishamon',HG),('kien','Kien','Kien','arma que Taurus Drey já teve',SW),
 ('soul-bee','Soul Bee','Soul Bee','os insetos do Makai de Q-Bee',HG),('jiangshi-t','jiangshi','jiangshi','morto-vivo que pula',W),('dampiro-t','dampiro','dhampir','meio humano, meio vampiro',W),('sucubo-t','súcubo','succubus','a espécie de Morrigan',W),
 ('makenpo','Makenpo','Makenpo','a arte marcial de Ed Funechika',SW),('night-warriors','Night Warriors','Night Warriors','o segundo jogo, com a mesma história do primeiro',W),('vampire-savior','Vampire Savior','Vampire Savior','o terceiro jogo, também chamado Darkstalkers 3',W),('vampire-hunter','Vampire Hunter','Vampire Hunter','o nome japonês do segundo jogo',W),
 ('shadow-t','Shadow','Shadow','modo que possui o adversário vencido',HG),('marionette-t','Marionette','Marionette','modo que força lutas de espelho',HG),('talisma','talismã','talisman','o papel em que Lin-Lin se transformou',HG),('psychic','poderes psíquicos','psychic powers','os poderes de Anita',HG),
 ('pyron-t','Hellstorm','Hellstorm','a origem cósmica de Pyron',HG),('cl-a','classe A+','Class A+','o nível de Ozom',SW),('robo-maia','drone maia','Mayan drone','Huitzil',HG)]: L.termo(i,t,o,d,f)
R=L.regra
R('sobrenatural','sim: o Makai, mundo dos demônios, se funde com a Terra e traz vampiros, súcubos, lobisomens, zumbis e outras criaturas lendárias',W)
R('fonte-do-poder','a natureza demoníaca e as almas: a força de cada criatura vem da espécie e é medida por classes, dos altos nobres às feras',[SW,W],sistemas=['makai'])
R('aquisicao','pelo nascimento na espécie ou por maldição, como a de Talbain e a armadura de Bishamon; humanos como Anita têm poderes psíquicos',HG,sistemas=['makai'])
R('custo','o sangue demoníaco corrói a mente: Donovan luta contra a própria natureza e, anos depois, a abraça como Dee',HG)
R('limites','Belial lacra dois dos quatro braços para conter o próprio poder, e o dano ao espaço na luta com Demitri o enfraquece',SW)
R('quem-pode','as criaturas do Makai e alguns humanos com dom, como Anita e B.B. Hood, que tem alma de Darkstalker',HG)
R('heranca','o poder vem da linhagem nobre: os Aensland descendem de Zeruru, e Morrigan nasceu com poder de classe S',SW)
R('tecnologia','há criaturas artificiais, como Victor, e robôs guardiões maias, como Huitzil',HG)
R('morte','os mortos podem voltar: zumbis como Lord Raptor são reanimados, e Jedah, morto antes da hora, retorna',[HG,D3])
R('tempo-e-dimensoes','o Makai e a Terra se fundem; Jedah cria a dimensão de bolso Majigen; o portão de Gilala Gila liga os mundos',[W,D3,SW])
R('divindades','o Makai é descrito como o corpo de um deus, e a primeira forma de vida surgiu do vazio e o criou',SW)
R('especies','vampiros, súcubos, lobisomens, zumbis, múmias, jiangshi, mulher-gato, tritão, yeti, criaturas artificiais, robôs, abelhas das almas e um ser de fogo cósmico',[W,HG])
L.gravar({"id":"darkstalkers","formato":1,"nome":"Darkstalkers","criadores":["Capcom"],"generos":["luta","terror","fantasia"],"tags":["jogo-de-luta","monstros","demonios"],
 "obras":[{"id":"jogos","titulo":"Darkstalkers (Vampire), Night Warriors e Vampire Savior","tipo":"jogo","anos":"1994–1997","cont":"jogos"},{"id":"colecao","titulo":"Vampire: Darkstalkers Collection (com Dee)","tipo":"jogo","anos":"2005","cont":"colecao"},
  {"id":"ova","titulo":"Night Warriors: Darkstalkers' Revenge (OVA)","tipo":"anime","anos":"1997–1998","cont":"ova"},{"id":"serie-eua","titulo":"Darkstalkers (série animada dos EUA)","tipo":"animacao","anos":"1995","cont":"serie-eua"},
  {"id":"manga","titulo":"Darkstalkers (mangá de Run Ishida)","tipo":"manga","anos":"1996","cont":"manga"},{"id":"udon","titulo":"Darkstalkers (quadrinhos da UDON)","tipo":"quadrinho","cont":"udon"}],
 "continuidades":[{"id":"jogos","nome":"jogos","canonicidade":"principal"},{"id":"colecao","nome":"Darkstalkers Collection (Dee)","canonicidade":"secundaria"},
  {"id":"ova","nome":"OVA","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte diz que o OVA é fiel aos dois primeiros jogos"}},
  {"id":"serie-eua","nome":"série dos EUA (enredo próprio)","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte diz que a série largou a história dos jogos por um enredo simples de bem contra o mal, sem eventos detalhados"}},
  {"id":"manga","nome":"mangá","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só registra a publicação"}},{"id":"udon","nome":"quadrinhos da UDON","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só registra a publicação"}}],
 "referencias":{"arcos":["O Makai e os nobres","A guerra pela noite","O Majigen de Jedah"],"fonte":HG,"personagensNomeados":37,"personagensNomeadosNota":"o elenco dos jogos e os nobres do Makai citados nas fontes"}})
