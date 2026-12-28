# Lote KonoSuba (CD-D06). Light novels de Natsume Akatsuki como continuidade principal; anime e filme como secundárias.
# Fontes: Wikipedia (obra e lista de personagens).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-konosuba'; PL='wp-konosuba-personagens'
L=Lote('konosuba','classes',PL)
L.src(W,'KonoSuba — Wikipedia','https://en.wikipedia.org/wiki/KonoSuba')
EP='wp-konosuba-episodios'; L.src(EP,'List of KonoSuba episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_KonoSuba_episodes')
L.src(PL,'List of KonoSuba characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_KonoSuba_characters')
L.era('era-rei-demonio','A guerra do Rei Demônio','antes-da-obra',1,'o Rei Demônio e seus oito generais ameaçam o mundo de fantasia, e deuses mandam pessoas mortas da Terra para lutar',[W,PL])
L.era('era-axel','As aventuras em Axel','obra',2,'Kazuma e Aqua vivem em Axel, cidade de aventureiros iniciantes',W)
L.plano('terra','Terra','o Japão de onde Kazuma veio',PL); L.plano('mundo','o mundo de fantasia','um mundo de RPG com classes, guildas e monstros',W); L.plano('ceu','o reino dos deuses','onde Aqua e Eris recebem os mortos',PL)
L.lei('lei-transferencia','a transferência','quem morre jovem na Terra pode renascer no mundo de fantasia com um item ou poder especial',W)
for i,n,d in [('humano','humano',None),('deusa','deusa',None),('demonio-carmesim','Demônio Carmesim','povo de magos de olhos vermelhos'),('lich','lich',None),('demonio','demônio',None),('dullahan','dullahan',None),('slime','slime',None),('quimera','quimera',None)]: L.esp(i,n,d,[PL])
L.sis('classes','classes e habilidades','sistema de jogo',['cada aventureiro tem uma classe, atributos e pontos de habilidade','Kazuma pode aprender habilidades básicas de muitas classes','Megumin só conhece o feitiço Explosão'],['a magia gasta mana; Megumin desmaia depois de cada Explosão, conforme a obra'],['aventureiro','arquimaga','cruzada','ladra','sacerdotisa'],[W,PL])
for i,n in [('axel','Axel, a cidade dos iniciantes'),('guilda','a guilda de aventureiros de Axel'),('loja-wiz','a loja de Wiz'),('alcanretia','Alcanretia, a cidade das termas'),('vila-carmesim','a vila dos Demônios Carmesim'),('capital','a capital de Belzerg'),('castelo','o castelo do Rei Demônio')]: L.lugar(i,n,None,f=[W,PL])
for i,n,lid in [('grupo','o grupo de Kazuma',['kazuma']),('axis','Igreja de Axis',['zesta']),('exercito','exército do Rei Demônio',['rei-demonio']),('carmesim','Demônios Carmesim',[]),('belzerg','reino de Belzerg',['iris']),('grupo-dust','o grupo de Dust',['dust'])]: L.org(i,n,None,lid,PL)
L.fem=set('aqua megumin darkness wiz sylvia wolbach yunyun komekko arue funifura dodonko sena iris cecily luna chris eris rin'.split())
p=L.p
p('kazuma','Kazuma Satou','protagonista',['grupo'],['muitas habilidades básicas','sorte alta'],tracos=['morreu tentando salvar uma colega e renasceu no mundo de fantasia','atributos medianos, sorte e inteligência altas'],f=[W,PL])
p('aqua','Aqua','protagonista',['grupo','axis'],['magia de purificação','ressurreição'],tracos=['deusa da água arrastada por Kazuma como seu "item"'],esp='deusa',f=[W,PL])
p('megumin','Megumin','protagonista',['grupo','carmesim'],['Explosão'],[('irmã','komekko'),('rival','yunyun')],tracos=['arquimaga Demônio Carmesim que só usa Explosão'],esp='demonio-carmesim',f=[W,PL])
p('darkness','Darkness (Lalatina Ford Dustiness)','protagonista',['grupo','belzerg'],['defesa'],[('pai','ignis')],tracos=['cruzada nobre de ataque forte e mira ruim'],f=[W,PL])
p('rei-demonio','o Rei Demônio (Kyoichi Yasaka)','antagonista',['exercito'],[],tracos=['tem oito generais','o último volume revela o nome real'],esp='demonio',f=PL)
p('verdia','Verdia','vilão',['exercito'],[],tracos=['dullahan, ex-cavaleiro, fraco contra água'],esp='dullahan',f=PL); p('vanir','Vanir','neutro',['exercito'],['previsão'],tracos=['demônio da previsão, ex-general, depois gerente da loja de Wiz'],esp='demonio',f=PL)
p('wolbach','Wolbach','vilã',['exercito'],[],tracos=['deusa maligna da violência e da preguiça, dividida em duas'],esp='deusa',f=PL); p('wiz','Wiz','neutra',['exercito'],['magia de lich'],tracos=['lich, ex-general neutra, dona de loja em Axel'],esp='lich',f=PL)
p('hans','Hans','vilão',['exercito'],['veneno'],tracos=['slime venenoso'],esp='slime',f=PL); p('sylvia','Sylvia','vilã',['exercito'],[],tracos=['quimera que ataca os Demônios Carmesim'],esp='quimera',f=PL)
p('yunyun','Yunyun','aliada',['carmesim'],['magia'],tracos=['arquimaga, filha do chefe, rival e amiga de Megumin'],esp='demonio-carmesim',f=PL); p('komekko','Komekko','família',['carmesim'],[],esp='demonio-carmesim',f=PL)
p('arue','Arue','neutra',['carmesim'],[],tracos=['quer ser escritora'],esp='demonio-carmesim',f=PL); p('funifura','Funifura','neutra',['carmesim'],[],esp='demonio-carmesim',f=PL); p('dodonko','Dodonko','neutra',['carmesim'],[],esp='demonio-carmesim',f=PL)
p('nerimaki','Nerimaki','neutro',['carmesim'],[],esp='demonio-carmesim',f=PL); p('chomusuke','Chomusuke','neutro',['carmesim'],[],tracos=['gato preto alado de Megumin, uma das metades de Wolbach'],f=PL); p('pucchin','Pucchin','neutro',['carmesim'],[],tracos=['professor'],esp='demonio-carmesim',f=PL)
p('mitsurugi','Kyouya Mitsurugi','rival',[],['espada mágica'],tracos=['autointitulado herói, também enviado por Aqua'],f=PL); p('sena','Sena','neutra',['belzerg'],[],tracos=['promotora especial'],f=PL)
p('alderp','Alderp Alexei Barnes','vilão',['belzerg'],[],tracos=['senhor de Axel que some'],f=PL); p('walther','Walther Alexei Barnes','neutro',['belzerg'],[],tracos=['filho de Alderp, recusa casar com Darkness'],f=PL)
p('ignis','Ignis Dustiness Ford','neutro',['belzerg'],[],tracos=['pai de Darkness, depois senhor de Axel'],f=PL); p('iris','Iris Belzerg Stylish Sword','neutra',['belzerg'],['espada divina'],tracos=['princesa de 12 anos'],f=PL)
p('cecily','Cecily','neutra',['axis'],[],f=PL); p('zesta','Zesta','neutro',['axis'],[],tracos=['sumo sacerdote que contamina a água com slime roxo'],f=PL); p('luna','Luna','neutra',[],[],tracos=['recepcionista da guilda'],f=PL); p('ruffian','Ruffian','neutro',[],[],tracos=['tecelão de Axel, só do anime'],f=PL)
p('chris','Chris','aliada',[],['furto'],tracos=['ladra amiga de Darkness, a Ladra Cavalheiresca, forma humana de Eris'],f=PL); p('eris','Eris','neutra',[],[],tracos=['a deusa bondosa do mundo de fantasia'],esp='deusa',f=PL)
p('dust','Dust','aliado',['grupo-dust'],[],tracos=['ex-cavaleiro de dragão, amigo de Kazuma'],f=PL); p('taylor','Taylor','neutro',['grupo-dust'],['espada'],f=PL); p('rin','Rin','neutra',['grupo-dust'],['magia'],f=PL); p('keith','Keith','neutro',['grupo-dust'],['arco'],f=PL)
for a,(i,n) in enumerate([('arco-axel','Os generais em Axel'),('arco-viagens','As viagens'),('arco-final','O Rei Demônio')]): L.arco(i,n,a+1,'ln',[],f=W)
ev=L.ev
ev('ev-guerra','o Rei Demônio e seus oito generais ameaçam o mundo, e os deuses mandam mortos da Terra para lutar',1,'era-rei-demonio',None,['rei-demonio'],'castelo',gat=['guerra-declarada','invocado-para-outro-mundo'],f=[W,PL])
ev('ev-morte-kazuma','Kazuma morre tentando salvar uma colega; diante de Aqua, escolhe levar a própria deusa como seu item',10,'era-axel','arco-axel',['kazuma','aqua'],'axel',causas=['ev-guerra'],gat=['morte-e-isekai','deus-oferece-poder'],f=[W,PL])
ev('ev-grupo','em Axel, Megumin e Darkness entram no grupo de Kazuma e Aqua',11,'era-axel','arco-axel',['megumin','darkness','kazuma','aqua'],'guilda',causas=['ev-morte-kazuma'],gat=['grupo-formado','recrutar-companheiro'],f=W)
ev('ev-verdia','o general Verdia, um dullahan, ataca Axel e é derrotado pela magia de purificação de Aqua',12,'era-axel','arco-axel',['verdia','aqua'],'axel',causas=['ev-grupo'],muda=[('verdia','vivo',False)],gat=['invasao','primeira-vitoria'],f=PL)
ev('ev-mitsurugi','Kazuma enfrenta Kyouya Mitsurugi, outro enviado de Aqua',13,'era-axel','arco-axel',['kazuma','mitsurugi'],'axel',causas=['ev-grupo'],gat=['desafio-de-rival','primeiro-encontro-com-rival'],f=PL)
ev('ev-vanir','o general Vanir é derrotado pela Explosão de Megumin e acaba gerente da loja de Wiz',14,'era-axel','arco-axel',['vanir','megumin','wiz'],'loja-wiz',causas=['ev-verdia'],gat=['derrota-esmagadora','aliado-improvavel'],f=PL)
ev('ev-wiz','Wiz, lich e ex-general neutra, mantém uma loja de magia em Axel',15,'era-axel','arco-axel',['wiz','kazuma'],'loja-wiz',causas=['ev-grupo'],gat=['monstro-com-forma-humana','segredo-guardado'],f=PL)
ev('ev-alderp','a mansão de Alderp é destruída e ele some; Ignis vira senhor de Axel',20,'era-axel','arco-viagens',['alderp','ignis','darkness'],'axel',causas=['ev-grupo'],gat=['queda-em-desgraca','eleicao-ou-sucessao'],f=PL)
ev('ev-walther','Walther, filho de Alderp, recusa o casamento com Darkness',21,'era-axel','arco-viagens',['walther','darkness'],'axel',causas=['ev-alderp'],gat=['casamento-arranjado'],f=PL)
ev('ev-hans','em Alcanretia, o slime Hans tenta envenenar as termas e falha',22,'era-axel','arco-viagens',['hans','aqua','kazuma'],'alcanretia',causas=['ev-grupo'],gat=['ameaca','plano-falha'],f=PL)
ev('ev-sylvia','a quimera Sylvia ataca a vila dos Demônios Carmesim',23,'era-axel','arco-viagens',['sylvia','megumin','yunyun'],'vila-carmesim',causas=['ev-grupo'],gat=['vila-atacada-pelo-vilao','volta-para-casa'],f=PL)
ev('ev-iris','Kazuma conhece a princesa Iris na capital',24,'era-axel','arco-viagens',['iris','kazuma'],'capital',causas=['ev-alderp'],gat=['encontro'],f=PL)
ev('ev-chris','revela-se que a ladra Chris é a forma humana da deusa Eris',25,'era-axel','arco-viagens',['chris','eris','darkness'],'capital',causas=['ev-iris'],gat=['identidade-dupla','mascara-caida'],f=PL)
ev('ev-wolbach','a deusa maligna Wolbach, dividida em duas, tem Chomusuke como uma das metades',30,'era-axel','arco-final',['wolbach','chomusuke','megumin'],'vila-carmesim',causas=['ev-sylvia'],gat=['verdadeira-origem','deus-ou-ser-superior-intervem'],f=PL)
ev('ev-mitsurugi-guarda','Mitsurugi é chamado à capital para servir de guarda',31,'era-axel','arco-final',['mitsurugi'],'capital',causas=['ev-iris'],gat=['missao-recebida'],f=PL)
ev('ev-zesta','Zesta, sumo sacerdote da Igreja de Axis, contamina a água com slime roxo',32,'era-axel','arco-final',['zesta','cecily'],'axel',causas=['ev-hans'],gat=['crime-cometido'],f=PL)
ev('ev-castelo','o grupo vai ao castelo do Rei Demônio',33,'era-axel','arco-final',['kazuma','aqua','megumin','darkness'],'castelo',causas=['ev-wolbach'],gat=['grande-guerra-final'],f=W)
ev('ev-nome','o último volume revela que o nome verdadeiro do Rei Demônio é Kyoichi Yasaka',34,'era-axel','arco-final',['rei-demonio','kazuma'],'castelo',causas=['ev-castelo'],gat=['identidade-do-vilao'],f=PL)
g=L.gat
g('deusa-como-item','a deusa como item',3,'o morto escolhe levar a própria deusa que o recebeu como o seu prêmio, e ela vira um peso para o grupo',['morte-e-isekai','deus-oferece-poder'],['ev-morte-kazuma'])
g('grupo-disfuncional','o grupo disfuncional',3,'os companheiros têm poderes enormes e defeitos que tornam cada missão um desastre',['grupo-formado','plano-falha'],['ev-grupo'])
g('general-que-vira-lojista','o general que vira lojista',3,'um general do vilão derrotado acaba trabalhando numa loja da cidade dos heróis',['aliado-improvavel','derrota-esmagadora'],['ev-vanir','ev-wiz'])
g('um-so-feitico','o feitiço único',3,'a maga recusa aprender qualquer coisa que não seja um único feitiço destrutivo',['limite-atingido','primeira-vitoria'],['ev-vanir'])
g('deusa-disfarcada','a deusa disfarçada',3,'uma ladra comum é a forma humana da deusa do mundo',['identidade-dupla','mascara-caida'],['ev-chris'])
g('heroi-de-outro-isekai','o outro herói',3,'outro enviado da Terra, com um item muito mais forte, se acha o verdadeiro herói',['primeiro-encontro-com-rival'],['ev-mitsurugi'])
L.entrada('enviado-por-aqua','morrer e ser enviado por Aqua a Axel antes de Kazuma',['reencarnacao','insercao'],'ev-guerra')
L.entrada('corpo-de-kazuma','ser Kazuma no dia em que morre',['transmigracao'],'ev-morte-kazuma',corpo='kazuma')
L.entrada('aventureiro-de-axel','ser um aventureiro de Axel quando o grupo se forma',['insercao','transmigracao'],'ev-grupo',corpo='dust')
for i,t,o,d in [('axel-t','Axel','Axel','a cidade dos iniciantes'),('belzerg-t','Belzerg','Belzerg','o reino'),('axis-t','Igreja de Axis','Axis Church','a igreja de Aqua'),('eris-t','Igreja de Eris','Eris Church','a igreja de Eris'),('carmesim-t','Demônio Carmesim','Crimson Demon','povo de magos'),
 ('explosao','Explosão','Explosion','o feitiço de Megumin'),('arquimago','arquimago','Archwizard','classe de Megumin'),('cruzado','cruzado','Crusader','classe de Darkness'),('aventureiro-t','aventureiro','Adventurer','classe de Kazuma'),('ladrao','ladrão','Thief','classe de Chris'),
 ('chomusuke-t','Chomusuke','Chomusuke','o gato alado de Megumin'),('purificacao','purificação','purification','magia de Aqua'),('ressurreicao','ressurreição','resurrection','magia de Aqua'),('lich-t','lich','lich','a raça de Wiz'),('dullahan-t','dullahan','dullahan','a raça de Verdia'),
 ('general','general do Rei Demônio','Demon King general','os oito generais'),('guilda-t','guilda','guild','onde se pegam missões'),('alcanretia-t','Alcanretia','Alcanretia','a cidade das termas'),('ladra-cav','Ladra Cavalheiresca','Chivalrous Thief','o apelido de Chris'),('cartao','cartão de aventureiro','adventurer card','mostra atributos'),
 ('pontos','pontos de habilidade','skill points','usados para aprender habilidades'),('sorte','sorte','luck','o atributo alto de Kazuma'),('mana','mana','mana','a energia da magia'),('slime-t','slime','slime','a raça de Hans'),('chimera','quimera','chimera','a raça de Sylvia'),
 ('sneaker','Kadokawa Sneaker Bunko','Kadokawa Sneaker Bunko','a coleção das light novels'),('studio-deen','Studio Deen','Studio Deen','o estúdio das duas primeiras temporadas'),('drive-t','Drive','Drive','o estúdio de Explosion e da terceira temporada'),('legend-crimson','Legend of Crimson','Legend of Crimson','o filme de 2019'),('explosion-t','Explosion!','KonoSuba: An Explosion on This Wonderful World!','o spin-off de Megumin')]: L.termo(i,t,o,d,[W] if i in ('sneaker','studio-deen','drive-t','legend-crimson','explosion-t') else [PL])
R=L.regra
R('sobrenatural','sim: deuses, magia e demônios fazem parte do mundo de fantasia',W)
R('fonte-do-poder','as classes e habilidades de aventureiro, a magia e as bênçãos dos deuses',[W,PL],sistemas=['classes'])
R('aquisicao','pontos de habilidade aprendem técnicas da classe; quem vem da Terra ganha um item ou poder especial',[W,PL],sistemas=['classes'])
R('custo','a magia gasta mana; Megumin fica sem forças depois de cada Explosão',W)
R('limites','cada classe limita as habilidades; Kazuma só aprende as básicas de cada uma',PL)
R('quem-pode','aventureiros registrados na guilda, deuses e criaturas mágicas',PL)
R('heranca','os Demônios Carmesim nascem com dom para a magia',PL)
R('tecnologia','medieval de fantasia, com itens mágicos',W)
R('morte','pode ser desfeita: Aqua ressuscita os mortos, e quem morre na Terra pode renascer lá',PL)
R('tempo-e-dimensoes','há passagem entre a Terra e o mundo de fantasia pelo reino dos deuses',W)
R('divindades','sim: Aqua, Eris e a deusa maligna Wolbach',PL)
R('especies','humanos, deusas, Demônios Carmesim, lich, demônios, dullahan, slimes e quimeras',PL)
L.gravar({"id":"konosuba","formato":1,"nome":"KonoSuba","criadores":["Natsume Akatsuki","Kurone Mishima"],"generos":["comedia","fantasia"],"tags":["isekai","parodia","aventureiros"],
 "obras":[{"id":"ln","titulo":"KonoSuba (light novels, 17 volumes)","tipo":"livro","anos":"2013–2020","cont":"ln"},{"id":"anime-1","titulo":"KonoSuba (anime, temporadas 1 e 2)","tipo":"anime","anos":"2016–2017","cont":"anime"},
  {"id":"filme","titulo":"KonoSuba: Legend of Crimson (filme)","tipo":"filme","anos":"2019","cont":"anime"},{"id":"explosion","titulo":"An Explosion on This Wonderful World! (anime)","tipo":"anime","anos":"2023","cont":"anime"},{"id":"anime-3","titulo":"KonoSuba (anime, temporada 3)","tipo":"anime","anos":"2024","cont":"anime"}],
 "continuidades":[{"id":"ln","nome":"light novels","canonicidade":"principal"},{"id":"anime","nome":"anime e filme","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":EP,"nota":"as temporadas 1 e 2 adaptam os volumes 1 a 4, o filme Legend of Crimson o volume 5, a temporada 3 os volumes 6 e 7, e Explosion a trilogia derivada; uma quarta temporada foi anunciada em 2026"}}],
 "referencias":{"arcos":["Os generais em Axel","As viagens","O Rei Demônio"],"fonte":W,"personagensNomeados":35,"personagensNomeadosNota":"o elenco da lista de personagens da Wikipedia"}})
