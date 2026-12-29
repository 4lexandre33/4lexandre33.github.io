# Lote Kekkon Yubiwa Monogatari (CE-D23). Mangá de Maybe como continuidade principal; anime (2024 e 2025) como secundária.
# Fantasia romântica com fanservice; Satou e Hime são colegiais: só fatos de enredo, sem descrição física.
# Fontes: Wikipedia, TV Tropes e Anibase.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-kekkon-yubiwa'; TT='tvtropes-kekkon-yubiwa'; AB='anibase-kekkon-yubiwa'
L=Lote('kekkon-yubiwa-monogatari','aneis',W)
L.src(W,'Tales of Wedding Rings — Wikipedia','https://en.wikipedia.org/wiki/Tales_of_Wedding_Rings')
L.src(TT,'Tales of Wedding Rings — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Manga/WeddingRingStory')
L.src(AB,'Tales of Wedding Rings — Anibase','https://anibase.net/en/anime/4dXA4/Tales-of-Wedding-Rings')
L.era('era-primeiro-rei','O primeiro Rei dos Anéis','antes-da-obra',1,'gerações atrás, o primeiro Rei dos Anéis forjou cinco anéis para selar o Rei do Abismo; cada esposa recebeu um e fundou um reino',W)
L.era('era-aneis','A busca dos anéis','obra',2,'Satou casa com Hime e precisa dos outros quatro anéis',[W,TT])
L.plano('terra','Japão de hoje','onde Satou e Hime cresceram',W); L.plano('outro-mundo','o outro mundo','os cinco reinos dos anéis',[W,TT])
L.lei('lei-anel','os anéis de casamento','o poder do anel vem do casamento; um casamento só formal quase não dá poder',W)
for i,n,d in [('humano','humano',None),('elfo','elfa',None),('anao','anã',None),('dragao','povo-dragão',None),('abismo','criatura do Abismo',None)]: L.esp(i,n,d,[W,TT])
L.sis('aneis','os anéis e o Rei dos Anéis','magia',['cinco anéis elementais, um por reino','o Rei dos Anéis casa com as herdeiras para reunir o poder','o poder cresce com o laço do casamento'],['com um só anel, Satou tem um quinto do poder'],['Rei dos Anéis','princesa do anel','Rei do Abismo'],[W,TT,AB])
for i,n in [('escola','a escola de Satou e Hime'),('reino-luz','o Reino da Luz'),('reino-floresta','o reino de Nefritis'),('reino-areia','o reino de Granart'),('reino-agua','o reino de Saphir'),('reino-terra','o reino de Amber'),('abismo-l','o Abismo')]: L.lugar(i,n,None,f=[W,TT])
for i,n,lid in [('luz','Reino da Luz',['hime']),('abismo-o','forças do Abismo',['rei-abismo']),('esposas','as princesas dos anéis',['hime'])]: L.org(i,n,None,lid,[W,AB])
L.fem=set('hime nefritis granart saphir amber smaragdi'.split())
p=L.p
p('satou','Satou','protagonista',['luz'],['anel da luz'],[('esposa','hime')],tracos=['colegial apaixonado pela amiga de infância Hime','vira o Rei dos Anéis'],f=[W,TT,AB])
p('hime','Hime','protagonista',['luz','esposas'],[],[('marido','satou')],tracos=['amiga de infância, princesa de outro mundo; o nome verdadeiro dela é Krystal'],f=[W,AB])
p('nefritis','Nefritis','aliada',['esposas'],[],esp='elfo',f=[W,TT]); p('granart','Granart','aliada',['esposas'],[],esp='dragao',f=[W,TT])
p('saphir','Saphir','aliada',['esposas'],[],f=[W,TT]); p('amber','Amber','aliada',['esposas'],[],esp='anao',f=[W,TT])
p('alabaster','Alabaster','mentor',['luz'],['magia'],tracos=['Grande Sábio do Reino da Luz'],f=[W,AB]); p('marse','Marse','aliado',['luz'],[],tracos=['cavaleiro'],f=[W,AB])
p('rei-abismo','o Rei do Abismo','vilão',['abismo-o'],[],esp='abismo',f=[W,AB]); p('smaragdi','Smaragdi','neutra',['abismo-o'],[],tracos=['tia de Nefritis que amaldiçoou o reino, escrava do Rei do Abismo'],f=W)
p('rei-primeiro','o primeiro Rei dos Anéis','neutro',[],[],f=W)
for a,(i,n) in enumerate([('arco-casamento','O casamento com Hime'),('arco-abismo','As princesas e o Rei do Abismo')]): L.arco(i,n,a+1,'manga',[],f=[W,TT])
ev=L.ev
ev('ev-selo','o primeiro Rei dos Anéis forja cinco anéis e sela o Rei do Abismo; cada esposa funda um reino',1,'era-primeiro-rei',None,['rei-primeiro'],'abismo-l',gat=['poder-selado-dentro','heranca'],f=W)
ev('ev-partida','Hime volta ao seu mundo para se casar, e Satou invade o casamento',10,'era-aneis','arco-casamento',['hime','satou'],'reino-luz',causas=['ev-selo'],gat=['casamento-arranjado','portal-para-outro-reino'],f=[AB,W])
ev('ev-beijo','Hime beija Satou em vez do príncipe; o anel dá a ele poder para vencer um monstro',11,'era-aneis','arco-casamento',['hime','satou'],'reino-luz',causas=['ev-partida'],gat=['declaracao','despertar-de-poder'],f=TT)
ev('ev-cavaleiro','um cavaleiro do Rei do Abismo fere Satou; o casamento recente quase não lhe dá poder',12,'era-aneis','arco-casamento',['satou','alabaster'],'reino-luz',causas=['ev-beijo'],gat=['derrota-esmagadora','limite-atingido'],f=W)
ev('ev-fuga','Satou foge com Alabaster, Hime e Marse; Alabaster revela que ele precisa casar com mais quatro princesas',13,'era-aneis','arco-casamento',['satou','alabaster','hime','marse'],'reino-luz',causas=['ev-cavaleiro'],gat=['missao-recebida','fuga-de-casa'],f=W)
ev('ev-ciume','Hime não gosta da ideia das outras esposas',14,'era-aneis','arco-casamento',['hime','satou'],'reino-luz',causas=['ev-fuga'],gat=['ciume','varios-pretendentes'],f=W)
ev('ev-smaragdi','com dois anéis, Satou vence o cavaleiro, que é Smaragdi, tia de Nefritis, escravizada pelo Rei do Abismo',20,'era-aneis','arco-abismo',['satou','smaragdi','nefritis'],'reino-floresta',causas=['ev-ciume'],gat=['mascara-caida','escravidao'],f=W)
ev('ev-cinco','Satou reúne os cinco anéis com Nefritis, Granart, Saphir e Amber',21,'era-aneis','arco-abismo',['satou','nefritis','granart','saphir','amber'],'reino-agua',causas=['ev-smaragdi'],gat=['recrutar-companheiro','grupo-formado'],f=[TT,W])
ev('ev-explosao','no primeiro confronto, Satou usa o poder dos cinco anéis numa explosão contra o Rei do Abismo',22,'era-aneis','arco-abismo',['satou','rei-abismo'],'abismo-l',causas=['ev-cinco'],gat=['duelo-decisivo','limite-atingido'],f=TT)
ev('ev-portal','o Rei do Abismo revive por inteiro; Alabaster e Marse se sacrificam para abrir um portal e mandar todos ao Japão',23,'era-aneis','arco-abismo',['alabaster','marse','satou','rei-abismo'],'abismo-l',causas=['ev-explosao'],muda=[('alabaster','vivo',False),('marse','vivo',False)],gat=['mestre-se-sacrifica','volta-para-casa'],f=AB)
ev('ev-escola','os professores não sabem apresentar as quatro princesas à turma de Satou e Hime',24,'era-aneis','arco-abismo',['nefritis','granart','saphir','amber','hime'],'escola',causas=['ev-portal'],gat=['estrangeiro-chega','mundo-novo'],f=TT)
ev('ev-final-anime','na segunda temporada do anime, depois de reunir os anéis e quase vencer, Satou desaba; a luta final contra o Abismo se resolve',30,'era-aneis','arco-abismo',['satou','rei-abismo','hime'],'abismo-l',causas=['ev-escola'],cont='anime',gat=['grande-guerra-final'],incerto=True,f=AB)
g=L.gat
g('casamento-invadido','o casamento invadido',3,'o rapaz invade o casamento da amiga de infância e acaba casando com ela',['casamento-arranjado','declaracao'],['ev-partida','ev-beijo'])
g('cinco-esposas','as cinco esposas',3,'para ter o poder inteiro, o herói precisa casar com cinco princesas',['missao-recebida','varios-pretendentes'],['ev-fuga','ev-cinco'])
g('cavaleiro-escravo','o cavaleiro escravo',3,'o cavaleiro inimigo é uma parente da aliada, escravizada pelo vilão',['mascara-caida','escravidao'],['ev-smaragdi'])
g('mentores-que-se-sacrificam','os mentores que se sacrificam',3,'o sábio e o cavaleiro morrem para abrir caminho de volta',['mestre-se-sacrifica','volta-para-casa'],['ev-portal'])
g('princesas-na-escola','as princesas na escola',3,'as princesas de outro mundo viram colegas de turma do herói',['estrangeiro-chega','mundo-novo'],['ev-escola'])
L.entrada('colega-de-satou','ser colega de turma de Satou',['insercao','reencarnacao'],'ev-escola')
L.entrada('corpo-de-satou','ser Satou no dia em que Hime parte',['transmigracao'],'ev-partida',corpo='satou')
L.entrada('cavaleiro-da-luz','ser cavaleiro do Reino da Luz',['insercao','transmigracao'],'ev-beijo',corpo='marse')
for i,t,o,d,f in [('rei-aneis','Rei dos Anéis','Ring King','o título de Satou',W),('rei-abismo-t','Rei do Abismo','Abyss King','o vilão selado',W),('anel','anel de casamento','wedding ring','a fonte do poder',W),('cinco-aneis','cinco anéis elementais','five elemental rings','um por reino',TT),('abismo-t','Abismo','Abyss','o reino do vilão',W),
 ('sabio','Grande Sábio','Great Sage','o título de Alabaster',W),('reino-luz-t','Reino da Luz','Light Kingdom','o reino de Hime',W),('cavaleiro-abismo','Cavaleiro do Abismo','Knight of the Abyss','servo do vilão',W),('portal-t','portal','portal','o caminho de volta ao Japão',AB),('casamento-formal','casamento só formal','formality','o que deixa Satou fraco',W),
 ('maybe','Maybe','Maybe','o autor',W),('big-gangan','Monthly Big Gangan','Monthly Big Gangan','a revista',W),('square-enix','Square Enix','Square Enix','a editora',W),('yen','Yen Press','Yen Press','a editora em inglês',W),('staple','Staple Entertainment','Staple Entertainment','o estúdio do anime',W),
 ('crunchyroll','Crunchyroll','Crunchyroll','a distribuidora',W),('segunda-temporada','segunda temporada','second season','o anime de 2025',AB),('elfa','elfa','elf','o povo de Nefritis',TT),('ana','anã','dwarf','o povo de Amber',TT),('povo-dragao','povo-dragão','dragonfolk','o povo de Granart',TT),
 ('herdeira','herdeira','heir','quem guarda cada anel',TT),('um-quinto','um quinto','one-fifth','o poder com um anel',TT),('explosao','explosão','explosion','o golpe dos cinco anéis',TT),('principe','príncipe','prince','o noivo original de Hime',TT),('amiga-infancia','amiga de infância','childhood friend','Hime',W),
 ('maldicao','maldição','curse','o que Smaragdi lançou',W),('escravizada','escravizada','enslaved','Smaragdi sob o vilão',W),('turma','turma','homeroom','onde as princesas entram',TT),('fantasia','fantasia romântica','romantic fantasy','o gênero',W),('casamento-t','casamento','marriage','o tema central',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: magia, anéis lendários e criaturas do Abismo',W)
R('fonte-do-poder','os anéis de casamento, cujo poder vem do laço do casamento',[W,TT],sistemas=['aneis'])
R('aquisicao','casando com a herdeira que guarda cada anel',[W,TT])
R('custo','um casamento só formal dá pouco poder; usar os cinco anéis custa caro a Satou',[W,TT])
R('limites','cada anel é um quinto do poder do Rei dos Anéis',TT)
R('quem-pode','o Rei dos Anéis casado com as herdeiras',W)
R('heranca','os anéis passam pelas herdeiras dos cinco reinos',W)
R('tecnologia','fantasia medieval no outro mundo; Japão de hoje',W)
R('morte','definitiva; Alabaster e Marse se sacrificam',AB)
R('tempo-e-dimensoes','há portais entre o Japão e o outro mundo',[W,AB])
R('divindades','não há deuses registrados',W)
R('especies','humanos, elfos, anões, povo-dragão e criaturas do Abismo',[W,TT])
L.gravar({"id":"kekkon-yubiwa-monogatari","formato":1,"nome":"Kekkon Yubiwa Monogatari","criadores":["Maybe"],"generos":["fantasia","romance"],"tags":["outro-mundo","harem","ecchi"],
 "obras":[{"id":"manga","titulo":"Kekkon Yubiwa Monogatari (mangá)","tipo":"manga","anos":"2014–","cont":"manga"},{"id":"anime","titulo":"Tales of Wedding Rings (anime, duas temporadas)","tipo":"anime","anos":"2024–2025","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-final-anime"],"nota":"a segunda temporada leva a luta final a uma conclusão própria"}],
 "referencias":{"arcos":["O casamento com Hime","As princesas e o Rei do Abismo"],"fonte":W,"personagensNomeados":11,"personagensNomeadosNota":"Wikipedia e TV Tropes"}})
