# Lote Ikkitousen (CE-D21). Mangá de Yuji Shiozaki como continuidade principal; as primeiras temporadas do anime como secundária
# e Great Guardians / Xtreme Xecutor como divergentes. Ação violenta com fanservice entre colegiais:
# só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia (obra, personagens, capítulos), TV Tropes e a wiki Fandom.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-ikkitousen'; PL='wp-ikkitousen-personagens'; WC='wp-ikkitousen-capitulos'; TT='tvtropes-ikkitousen'; FD='fandom-ikkitousen'
L=Lote('ikkitousen','magatama',PL)
L.src(W,'Ikki Tousen — Wikipedia','https://en.wikipedia.org/wiki/Ikki_Tousen')
L.src(PL,'List of Ikki Tousen characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Ikki_Tousen_characters')
L.src(WC,'List of Ikki Tousen chapters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Ikki_Tousen_chapters')
L.src(TT,'Ikkitousen — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Anime/Ikkitousen')
L.src(FD,'Ikkitousen Wiki (Hakufu Sonsaku, Sonken)','https://ikkitousen.fandom.com/wiki/Hakufu_Sonsaku')
L.era('era-reinos','Os Três Reinos','antes-da-obra',1,'1.800 anos antes, os guerreiros dos Três Reinos lutaram; seus espíritos vivem nas magatamas',[W,WC])
L.era('era-kanto','A guerra das escolas de Kanto','obra',2,'sete colégios de Kanto lutam pela supremacia, e os lutadores repetem o destino dos guerreiros antigos',[W,WC])
L.era('era-shin','Shin Ikkitousen','obra',3,'a continuação segue Sonken, irmã de Hakufu, em Nanyo',FD)
L.plano('kanto','Kanto','a região das sete escolas',W)
L.lei('lei-magatama','as magatamas','cada lutador tem uma magatama que guarda o espírito de um guerreiro antigo e o destino dele',[W,TT])
L.esp('humano','humano',None,[W])
L.sis('magatama','magatamas e dragões','espirito',['as magatamas ligam cada lutador a um guerreiro dos Três Reinos','alguns têm um dragão dentro de si, como Hakufu, Ryuubi e Sousou','o Selo Imperial passa de mão em mão'],['o destino da magatama pode levar à morte, como o de Sun Ce'],['lutador','os Quatro Grandes','dragão'],[W,PL,TT])
for i,n in [('kanto-l','a região de Kanto'),('nanyo','a Academia Nanyo'),('kyosho','a Academia Kyosho'),('seito','a Academia Seito'),('rakuyo','o Colégio Rakuyo'),('chibi','o campo da Batalha de Chibi'),('kansai','Kansai'),('telhado','o telhado da escola')]: L.lugar(i,n,None,f=[W,TT,FD])
for i,n,lid in [('nanyo-o','Academia Nanyo',['hakufu']),('kyosho-o','Academia Kyosho',['sousou']),('seito-o','Academia Seito',['ryuubi']),('rakuyo-o','Colégio Rakuyo',['totaku']),('quatro','os Quatro Grandes de Nanyo',['ryomou'])]: L.org(i,n,None,lid,[W,PL])
L.fem=set('hakufu ryomou kanu ryuubi chouun ryofu chinkyu shokyo sonken goei bachou kannei'.split())
p=L.p
p('hakufu','Hakufu Sonsaku','protagonista',['nanyo-o'],['dragão de Sun Ce'],[('primo','koukin'),('irmã','sonken')],tracos=['lutadora alegre e distraída, descendente de Sun Ce','transferida para Nanyo a pedido da mãe'],f=[W,PL,FD])
p('koukin','Koukin Shuuyu','aliado',['nanyo-o','quatro'],[],tracos=['primo de Hakufu; entra nos Quatro Grandes no lugar de Kannei'],f=[PL,W])
p('ryomou','Shimei Ryomou','aliada',['nanyo-o','quatro'],[],tracos=['uma dos Quatro Grandes; quebra o braço de Kan\'u'],f=[PL,FD])
p('gakushuu','Gakushuu','neutro',['nanyo-o','quatro'],[],f=PL); p('kannei','Kouha Kannei','neutra',['nanyo-o','quatro'],[],f=PL)
p('saji','Genpou Saji','antagonista',['nanyo-o','quatro'],['genjutsu'],tracos=['um dos Quatro Grandes; morto no volume 13'],f=[PL,FD])
p('ryuubi','Ryuubi Gentoku','aliada',['seito-o'],['dragão'],tracos=['líder da Seito'],f=[W,TT])
p('kanu','Unchou Kan\'u','aliada',['seito-o'],[],tracos=['lutadora da Seito'],f=[TT,FD]); p('chouun','Chou\'un Shiryuu','aliada',['seito-o'],[],f=TT); p('chouhi','Chouhi Ekitoku','aliado',['seito-o'],[],f=PL)
p('koumei','Koumei Shokatsuryou','aliado',['seito-o'],[],f=PL)
p('sousou','Sousou Moutoku','antagonista',['kyosho-o'],['dragão'],tracos=['líder da Kyosho, o inimigo mais perigoso de Hakufu'],f=[W,PL])
p('kakouton','Genjou Kakouton','rival',['kyosho-o'],[],f=PL); p('kakuka','Houkou Kakuka','rival',['kyosho-o'],[],f=PL)
p('gakushin','Gakushin','rival',['kyosho-o'],[],f=TT); p('chuukou','Chuukou (Kyocho)','rival',['kyosho-o'],[],f=TT)
p('ryofu','Ryofu Housen','rival',['rakuyo-o'],[],f=[TT,W]); p('chinkyu','Koudai Chinkyu','neutra',['rakuyo-o'],[],f=PL)
p('totaku','Totaku','vilão',['rakuyo-o'],[],tracos=['líder do Rakuyo; chega a possuir Hakufu no anime'],f=[W,TT])
p('teni','Ten\'i','rival',[],[],f=TT); p('enjutsu','Enjutsu','neutro',['nanyo-o'],[],tracos=['líder sumido de Nanyo'],f=PL)
p('shokyo','Shokyo','família',[],[],tracos=['irmã de Hakufu criada em Great Guardians'],f=W)
p('sonken','Sonken Chuubou','protagonista',['nanyo-o'],[],[('irmã','hakufu')],tracos=['protagonista de Shin Ikkitousen'],f=FD)
p('roshuku','Roshuku Shikei','aliado',['nanyo-o'],[],f=FD); p('goei','Goei','família',[],[],tracos=['mãe de Hakufu'],f=FD)
p('bachou','Bachou Mouki','rival',[],[],f=W)
for a,(i,n) in enumerate([('arco-nanyo','Hakufu em Nanyo'),('arco-chibi','Rumo a Chibi'),('arco-kansai','Kansai e Shin Ikkitousen')]): L.arco(i,n,a+1,'manga',[],f=[WC,PL,FD])
ev=L.ev
ev('ev-reinos','os guerreiros dos Três Reinos lutam, e seus espíritos passam às magatamas',1,'era-reinos',None,['goei'],'kanto-l',gat=['profecia','espirito-antigo-no-artefato'],f=[W,WC])
ev('ev-chegada','Hakufu chega a Nanyo e vence uns vinte e sete alunos no portão para causar boa impressão',10,'era-kanto','arco-nanyo',['hakufu','koukin','goei'],'nanyo',causas=['ev-reinos'],gat=['convite-para-escola','primeira-vitoria'],f=FD)
ev('ev-rakuyo','lutadores do Rakuyo de Totaku rondam Nanyo, e outras escolas se unem contra ele',11,'era-kanto','arco-nanyo',['totaku','hakufu'],'nanyo',causas=['ev-chegada'],gat=['invasao','proposta-de-alianca'],f=W)
ev('ev-saji','para tomar Nanyo, Saji manda Kannei matar Enjutsu; Hakufu enfrenta Ryomou',12,'era-kanto','arco-nanyo',['saji','hakufu','kannei','ryomou','koukin'],'nanyo',causas=['ev-rakuyo'],gat=['traicao-da-organizacao','duelo-decisivo'],f=PL)
ev('ev-kanu','Ryomou enfrenta Kan\'u nos telhados e quebra o braço dela',13,'era-kanto','arco-nanyo',['ryomou','kanu','hakufu'],'telhado',causas=['ev-saji'],gat=['primeiro-encontro-com-rival','desafio-de-rival'],f=FD)
ev('ev-dragao','Hakufu desperta o dragão de Sun Ce',14,'era-kanto','arco-nanyo',['hakufu'],'nanyo',causas=['ev-kanu'],gat=['despertar-de-poder','virar-monstro'],f=[FD,PL])
ev('ev-selo','o Selo Imperial roubado da Seito passa de Ryofu a Ryomou, a Saji e volta à Seito',20,'era-kanto','arco-chibi',['ryofu','ryomou','saji','ryuubi'],'seito',causas=['ev-dragao'],gat=['reliquia-roubada','artefato-encontrado'],f=W)
ev('ev-heroica','o destino de Sun Ce, uma morte heroica, ameaça Hakufu',21,'era-kanto','arco-chibi',['hakufu'],'nanyo',causas=['ev-selo'],gat=['morte-anunciada','profecia'],f=[W,TT])
ev('ev-saji-morte','Saji morre no volume 13',22,'era-kanto','arco-chibi',['saji'],'nanyo',causas=['ev-heroica'],muda=[('saji','vivo',False)],gat=['morte-de-amigo'],f=FD)
ev('ev-furia','Sousou e Ryuubi liberam o lado mais violento ao ver os amigos feridos',23,'era-kanto','arco-chibi',['sousou','ryuubi'],'kyosho',causas=['ev-saji-morte'],gat=['power-up-pela-raiva'],f=TT)
ev('ev-chibi','Hakufu, curada e senhora do dragão, une-se a Ryuubi na Batalha de Chibi e vence Sousou',24,'era-kanto','arco-chibi',['hakufu','ryuubi','sousou','kanu','chouun'],'chibi',causas=['ev-furia'],gat=['proposta-de-alianca','grande-guerra-final'],f=[PL,TT])
ev('ev-bachou','depois de Chibi, Bachou Mouki desafia Sousou pela rádio da escola',30,'era-kanto','arco-kansai',['bachou','sousou'],'kyosho',causas=['ev-chibi'],gat=['juramento-de-vinganca','desafio-de-rival'],f=W)
ev('ev-kansai','Goei viaja com o grupo a Kansai para recuperar as magatamas roubadas dos lutadores de Kanto',31,'era-kanto','arco-kansai',['goei','hakufu','sousou'],'kansai',causas=['ev-bachou'],gat=['reliquia-roubada','viagem-obrigatoria'],f=FD)
ev('ev-sonken','em Shin Ikkitousen, Sonken entra em Nanyo, é alvo de valentões e fica sob a proteção de Roshuku',32,'era-shin','arco-kansai',['sonken','roshuku'],'nanyo',causas=['ev-kansai'],gat=['convite-para-escola','crianca-sob-cuidado'],f=FD)
ev('ev-guardians','em Great Guardians, o anime cria Shokyo e "outro" Saji como vilão',33,'era-kanto','arco-kansai',['shokyo','hakufu'],'nanyo',causas=['ev-chibi'],cont='anime-original',gat=['o-enredo-diverge'],f=W)
ev('ev-totaku-posse','no anime, Totaku chega a possuir Hakufu e a magatama dela fica vermelha, segundo uma versão antiga da Wikipedia; a atual só cita um arco de Toutaku',34,'era-kanto','arco-kansai',['totaku','hakufu'],'rakuyo',causas=['ev-guardians'],cont='anime-original',gat=['mudanca-de-corpo'],incerto=True,f=W)
g=L.gat
g('destino-da-magatama','o destino da magatama',3,'cada lutador carrega o destino de um guerreiro antigo, inclusive a morte dele',['profecia','morte-anunciada'],['ev-reinos','ev-heroica'])
g('guerra-das-escolas','a guerra das escolas',3,'sete colégios lutam pela supremacia de uma região',['clas-inimigos','torneio'],['ev-rakuyo'])
g('dragao-interior','o dragão interior',3,'a heroína carrega um dragão que a torna fortíssima e descontrolada',['despertar-de-poder','virar-monstro'],['ev-dragao'])
g('alianca-em-chibi','a aliança em Chibi',3,'duas escolas se unem contra a terceira numa batalha decisiva',['proposta-de-alianca','grande-guerra-final'],['ev-chibi'])
g('selo-que-passa','o selo que passa de mão em mão',3,'um selo imperial roubado passa por várias mãos até voltar',['reliquia-roubada','artefato-encontrado'],['ev-selo','ev-kansai'])
L.entrada('aluno-de-nanyo','ser aluno de Nanyo quando Hakufu chega',['insercao','reencarnacao'],'ev-chegada')
L.entrada('corpo-de-hakufu','ser Hakufu no primeiro dia',['transmigracao'],'ev-chegada',corpo='hakufu')
L.entrada('lutador-da-seito','ser lutador da Seito',['insercao','transmigracao'],'ev-kanu',corpo='chouhi')
for i,t,o,d,f in [('magatama-t','magatama','magatama','joia que guarda o espírito de um guerreiro',W),('lutador-t','lutador','tōshi','quem tem magatama',W),('ikkitousen-t','ikkitousen','ikkitōsen','"um vale mil", o título da obra',W),('tres-reinos','Romance dos Três Reinos','Romance of the Three Kingdoms','o romance chinês de base',WC),('selo-t','Selo Imperial','Gyokuji','o selo roubado',W),
 ('dragao-t','dragão','dragon','o poder interior de alguns',PL),('quatro-t','Quatro Grandes','Big Four','os melhores de Nanyo',PL),('chibi-t','Batalha de Chibi','Battle of Chibi','a grande batalha',PL),('nanyo-t','Nanyo','Nanyo Academy','a escola baseada em Wu',PL),('kyosho-t','Kyosho','Kyosho Academy','a escola de Sousou',W),
 ('seito-t','Seito','Seito Academy','a escola de Ryuubi',W),('rakuyo-t','Rakuyo','Rakuyo High School','a escola de Totaku',W),('gogun','Gogun','Gogun High School','uma das sete',W),('yoshu','Yoshu','Yoshu Academy','uma das sete',W),('sun-ce','Sun Ce','Sun Ce','o antepassado de Hakufu',W),
 ('genjutsu','genjutsu','genjutsu','a ilusão de Saji',PL),('wu','Wu','Wu','o reino de base de Nanyo',PL),('pequeno-conquistador','Pequeno Conquistador','Little Conqueror','o título de Hakufu',FD),('shiozaki','Yuji Shiozaki','Yuji Shiozaki','o autor',W),('comic-gum','Comic Gum','Comic Gum','a revista',W),
 ('dragon-destiny','Dragon Destiny','Ikki Tousen: Dragon Destiny','a segunda temporada',TT),('great-guardians','Great Guardians','Ikki Tousen: Great Guardians','a terceira temporada',W),('xtreme','Xtreme Xecutor','Ikki Tousen: Xtreme Xecutor','a quarta temporada',W),('western-wolves','Western Wolves','Ikki Tousen: Western Wolves','as OVAs',FD),('shin-t','Shin Ikkitousen','Shin Ikkitousen','a continuação',FD),
 ('senran','Senran Kagura','Senran Kagura','o jogo com personagens convidadas',TT),('kansai-t','Kansai','Kansai','para onde levaram as magatamas',FD),('valentoes','valentões','bullies','quem ataca Sonken',FD),('genpou-real','o Saji "real"','real Saji','vilão de Great Guardians',PL),('1800','1.800 anos','1,800 years','a distância dos Três Reinos',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: as magatamas guardam espíritos e alguns lutadores têm dragões interiores',[W,TT])
R('fonte-do-poder','a magatama de cada lutador e o treino; alguns têm um dragão',[W,PL],sistemas=['magatama'])
R('aquisicao','herdando a magatama ligada a um guerreiro dos Três Reinos',W)
R('custo','o destino do guerreiro pode levar à morte; o dragão de Hakufu é difícil de controlar',[W,PL])
R('limites','as magatamas guardam a essência e o destino dos guerreiros antigos; a fonte não fixa outros limites',W)
R('quem-pode','lutadores com magatama',W)
R('heranca','Hakufu descende de Sun Ce; a fonte não diz como as magatamas passam de mão',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva; Saji morre no volume 13',FD)
R('tempo-e-dimensoes','não há viagem no tempo; o passado volta pelas magatamas',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"ikkitousen","formato":1,"nome":"Ikkitousen","criadores":["Yuji Shiozaki"],"generos":["acao","artes-marciais"],"tags":["tres-reinos","escolas","ecchi"],
 "obras":[{"id":"manga","titulo":"Ikkitousen (mangá, 24 volumes)","tipo":"manga","anos":"2000–2014","cont":"manga"},{"id":"shin","titulo":"Shin Ikkitousen (mangá)","tipo":"manga","anos":"2015–","cont":"manga"},{"id":"anime","titulo":"Ikki Tousen e Dragon Destiny (anime)","tipo":"anime","anos":"2003–2007","cont":"anime"},
  {"id":"guardians","titulo":"Great Guardians e Xtreme Xecutor (anime)","tipo":"anime","anos":"2008–2010","cont":"anime-original"},{"id":"wolves","titulo":"Western Wolves (OVA)","tipo":"ova","anos":"2019","cont":"anime-original"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime das duas primeiras temporadas","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"o mangá é mais lento e sério que o anime"}},
  {"id":"anime-original","nome":"Great Guardians em diante","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-guardians","ev-totaku-posse"],"nota":"enredo próprio com personagens novas"}],
 "referencias":{"arcos":["Hakufu em Nanyo","Rumo a Chibi","Kansai e Shin Ikkitousen"],"fonte":PL,"personagensNomeados":27,"personagensNomeadosNota":"Wikipedia, TV Tropes e Fandom"}})
