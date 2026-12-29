# Lote Sora no Otoshimono (CE-D10). Mangá de Suu Minazuki como continuidade principal; anime e filmes como secundárias.
# Obra ecchi com colegiais: só fatos de enredo, sem descrição física e sem situação sexual.
# Fontes: Wikipedia (obra, episódios e os dois filmes), TV Tropes e a wiki Fandom.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-sora-no-otoshimono'; WE='wp-sora-episodios'; WF='wp-sora-filmes'; TT='tvtropes-sora-no-otoshimono'; FD='fandom-sora-no-otoshimono'
L=Lote('sora-no-otoshimono','angeloides',W)
L.src(W,"Heaven's Lost Property — Wikipedia",'https://en.wikipedia.org/wiki/Heaven%27s_Lost_Property')
L.src(WE,"List of Heaven's Lost Property episodes — Wikipedia",'https://en.wikipedia.org/wiki/List_of_Heaven%27s_Lost_Property_episodes')
L.src(WF,"Heaven's Lost Property (filmes de 2011 e 2014) — Wikipedia",'https://en.wikipedia.org/wiki/Heaven%27s_Lost_Property_Final_%E2%80%93_The_Movie:_Eternally_My_Master')
L.src(TT,'Sora no Otoshimono — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Manga/SoraNoOtoshimono')
L.src(FD,'Sora No Otoshimono Wiki (Chaos, Minos)','https://soranootoshimono.fandom.com/wiki/Chaos')
L.era('era-babel','A Torre de Babel','antes-da-obra',1,'numa visita anterior à Terra, Ikaros, como Rainha de Urano, destruiu a Torre de Babel',W)
L.era('era-sorami','Os anjos caídos em Sorami','obra',2,'angeloides de Synapse caem na cidade de Tomoki',[W,TT])
L.plano('terra','Sorami','a cidade de Tomoki',W); L.plano('synapse','Synapse','o continente flutuante dos anjos',[W,WF])
L.lei('lei-mestre','o mestre','angeloides obedecem ao mestre e não desobedecem às ordens dele',FD)
for i,n,d in [('humano','humano',None),('angeloide','angeloide','androide alado criado em Synapse'),('anjo','anjo','morador de Synapse')]: L.esp(i,n,d,[W,FD])
L.sis('angeloides','angeloides e Synapse','tecnologia',['angeloides são feitos em Synapse e servem a um mestre','Ikaros tem o modo Rainha de Urano, que controla o Sistema Urano','existem gerações e tipos de angeloide'],['angeloides não desobedecem ao mestre, segundo o Mestre de Synapse'],['tipo α (Ikaros)','tipo β (Nymph)','tipo δ (Astraea)','tipo ε (Chaos)'],[W,FD])
for i,n in [('casa-tomoki','a casa de Tomoki'),('escola','a escola de Sorami'),('acampamento','o acampamento de Sugata'),('praia','a praia'),('synapse-l','Synapse'),('fundo-mar','o fundo do mar, onde fica o Sistema Urano')]: L.lugar(i,n,None,f=[W,TT,FD])
for i,n,lid in [('clube','Clube de Descoberta do Novo Mundo',['sugata']),('synapse-o','Synapse',['minos']),('harpias','as Harpias',['minos'])]: L.org(i,n,None,lid,[W,WF,TT])
L.fem=set('ikaros nymph astraea chaos sohara mikako hiyori daedalus harpias'.split())
p=L.p
p('tomoki','Tomoki Sakurai','protagonista',['clube'],[],[('serva','ikaros')],tracos=['garoto que só quer paz','gentil e sincero'],f=[W,TT])
p('ikaros','Ikaros','protagonista',['clube'],['Rainha de Urano','Sistema Urano'],[('mestre','tomoki')],tracos=['angeloide caída do céu que vira serva de Tomoki'],esp='angeloide',f=[W,FD])
p('nymph','Nymph','aliada',['clube'],['invasão eletrônica'],tracos=['enviada para levar Ikaros de volta; falha e fica com Tomoki'],esp='angeloide',f=[W,FD])
p('astraea','Astraea','aliada',['clube'],['espada'],tracos=['enviada para matar Tomoki, acaba do lado dele'],esp='angeloide',f=[TT,FD])
p('chaos','Chaos','antagonista',[],[],tracos=['angeloide de segunda geração que quer saber o que é o amor','depois muda de lado'],esp='angeloide',f=[FD,WF])
p('sohara','Sohara Mitsuki','aliada',['clube'],[],[('amigo de infância','tomoki')],tracos=['amiga de infância e colega de Tomoki'],f=[W,TT])
p('sugata','Eishiro Sugata','aliado',['clube'],[],tracos=['presidente do Clube de Descoberta do Novo Mundo, mora num acampamento'],f=[W,WE])
p('mikako','Mikako Satsukitane','aliada',['clube'],[],f=[W,WF]); p('hiyori','Hiyori Kazane','neutra',[],[],tracos=['aluna do segundo ano que é angeloide em segredo'],esp='angeloide',f=[WF,TT])
p('daedalus','Daedalus','neutra',['synapse-o'],[],tracos=['a criadora dos angeloides'],esp='anjo',f=[WF,TT]); p('minos','Minos, o Mestre de Synapse','vilão',['synapse-o','harpias'],[],tracos=['o Homem de Synapse, criador e mestre de angeloides como Chaos'],esp='anjo',f=FD)
p('harpias','as Harpias','vilã',['harpias'],[],esp='angeloide',f=TT); p('yoshitsune','Yoshitsune','neutro',[],[],tracos=['salva Sugata quando a arma que destrói o mundo é ativada'],f=TT)
for a,(i,n) in enumerate([('arco-ikaros','Ikaros e Nymph'),('arco-astraea','De Astraea a Chaos')]): L.arco(i,n,a+1,'manga',[],f=[W,WE])
ev=L.ev
ev('ev-babel','como Rainha de Urano, Ikaros destruiu a Torre de Babel numa visita anterior à Terra',1,'era-babel',None,['ikaros'],'synapse-l',gat=['verdadeira-origem','poder-selado-dentro'],f=W)
ev('ev-queda','uma garota alada, Ikaros, cai do céu e vira serva de Tomoki',10,'era-sorami','arco-ikaros',['ikaros','tomoki'],'casa-tomoki',causas=['ev-babel'],gat=['criatura-encontrada','pacto-de-vinculo'],f=[W,TT])
ev('ev-clube','Tomoki e Sohara procuram Sugata, que vive num acampamento',11,'era-sorami','arco-ikaros',['tomoki','sohara','sugata','mikako'],'acampamento',causas=['ev-queda'],gat=['grupo-formado'],f=WE)
ev('ev-nymph','Nymph chega com a missão de levar Ikaros de volta a Synapse',12,'era-sorami','arco-ikaros',['nymph','ikaros'],'praia',causas=['ev-clube'],gat=['estrangeiro-chega','missao-recebida'],f=[W,FD])
ev('ev-urano','ao invadir o sistema errado de Ikaros, Nymph desperta o modo Rainha de Urano e fracassa na missão',13,'era-sorami','arco-ikaros',['nymph','ikaros'],'casa-tomoki',causas=['ev-nymph'],gat=['despertar-de-poder','plano-falha'],f=[W,FD])
ev('ev-harpias','Tomoki, Ikaros, Sugata e Sohara salvam Nymph das Harpias',14,'era-sorami','arco-ikaros',['tomoki','ikaros','sugata','sohara','nymph','harpias'],'casa-tomoki',causas=['ev-urano'],gat=['aliado-improvavel','traicao-da-organizacao'],f=TT)
ev('ev-astraea','Astraea é mandada para matar Tomoki e falha',20,'era-sorami','arco-astraea',['astraea','tomoki'],'escola',causas=['ev-harpias'],gat=['alvo-com-recompensa','plano-falha'],f=[WE,FD])
ev('ev-minos-astraea','Minos põe Nymph e Astraea uma contra a outra, e Tomoki salva Nymph',21,'era-sorami','arco-astraea',['minos','nymph','astraea','tomoki'],'escola',causas=['ev-astraea'],gat=['ordem-imoral','lealdade-dividida'],f=TT)
ev('ev-chaos','Chaos aparece semanas depois querendo saber o que é o amor',22,'era-sorami','arco-astraea',['chaos','tomoki','nymph'],'fundo-mar',causas=['ev-minos-astraea'],gat=['rival-mais-forte','amadurecimento'],f=FD)
ev('ev-daedalus','Tomoki encontra Daedalus pessoalmente',23,'era-sorami','arco-astraea',['tomoki','daedalus','sugata'],'synapse-l',causas=['ev-chaos'],gat=['encontro-com-mentor'],f=[WF,TT])
ev('ev-astraea-chaos','Astraea quebra as próprias correntes e enfrenta Chaos',24,'era-sorami','arco-astraea',['astraea','chaos'],'synapse-l',causas=['ev-daedalus'],gat=['duelo-decisivo','power-up-pela-raiva'],f=TT)
ev('ev-hiyori','no filme de 2011, Hiyori, que se revela angeloide, morre no fim; no mangá isso não acontece',30,'era-sorami','arco-astraea',['hiyori','tomoki'],'escola',causas=['ev-astraea-chaos'],cont='filmes',muda=[('hiyori','vivo',False)],gat=['o-enredo-diverge','morte-do-amor'],f=[TT,WF])
ev('ev-final','no filme final, Tomoki e Ikaros voam até Synapse depois da destruição de Zeus',31,'era-sorami','arco-astraea',['tomoki','ikaros','nymph'],'synapse-l',causas=['ev-hiyori'],cont='filmes',gat=['grande-guerra-final'],f=WF)
g=L.gat
g('anjo-que-cai','o anjo que cai',3,'uma garota alada cai do céu e vira serva de um garoto comum',['criatura-encontrada','pacto-de-vinculo'],['ev-queda'])
g('enviada-para-buscar','a enviada para buscar',3,'a segunda angeloide vem levar a primeira de volta, falha e fica',['missao-recebida','plano-falha'],['ev-nymph','ev-urano'])
g('assassina-que-muda','a assassina que muda de lado',3,'a angeloide mandada para matar o herói acaba do lado dele',['alvo-com-recompensa','aliado-improvavel'],['ev-astraea'])
g('mestre-cruel','o mestre cruel',3,'o mestre de Synapse joga as próprias servas umas contra as outras',['ordem-imoral','traicao-da-organizacao'],['ev-minos-astraea','ev-harpias'])
g('rainha-adormecida','a rainha adormecida',3,'a serva doce guarda dentro de si uma arma capaz de destruir torres',['poder-selado-dentro','despertar-de-poder'],['ev-urano'])
L.entrada('colega-de-tomoki','ser colega de Tomoki em Sorami',['insercao','reencarnacao'],'ev-queda')
L.entrada('corpo-de-tomoki','ser Tomoki na noite em que Ikaros cai',['transmigracao'],'ev-queda',corpo='tomoki')
L.entrada('membro-do-clube','entrar no Clube de Descoberta do Novo Mundo',['insercao','transmigracao'],'ev-clube',corpo='sugata')
for i,t,o,d,f in [('angeloide-t','angeloide','Angeloid','androide alado de Synapse',W),('synapse-t','Synapse','Synapse','o continente dos anjos',W),('urano','Rainha de Urano','Uranus Queen','o modo de combate de Ikaros',W),('sistema-urano','Sistema Urano','Uranus System','a plataforma de armas',W),('hefesto','Sistema Hefesto','Hephaestus System','o nome na dublagem',W),
 ('babel','Torre de Babel','Tower of Babel','destruída por Ikaros',W),('mestre-t','mestre','master','quem a angeloide serve',FD),('clube-t','Clube de Descoberta do Novo Mundo','New World Discovery Club','o clube de Sugata',WF),('sorami','Sorami','Sorami City','a cidade',WF),('zeus','Zeus','Zeus','destruído no filme final',WF),
 ('alfa','tipo α','Type α','Ikaros',FD),('epsilon','tipo ε','Type ε','Chaos',FD),('segunda-geracao','segunda geração','second generation','Chaos é dessa geração',FD),('harpias-t','Harpias','Harpies','angeloides de Minos',TT),('tomoko','Tomoko','Tomoko','a forma feminina de Tomoki por um aparelho',W),
 ('forte','Forte','Sora no Otoshimono: Forte','a segunda temporada',WE),('clockwork','The Angeloid of Clockwork','The Angeloid of Clockwork','o filme de 2011',WF),('eternally','Eternally My Master','Eternally My Master','o filme de 2014',WF),('pico','Sora no Otoshimono Pico','Pico','o mangá de quatro quadros',W),('aic','AIC','A.I.C.','o estúdio do anime',WE),
 ('shonen-ace','Monthly Shōnen Ace','Monthly Shōnen Ace','a revista',W),('kadokawa','Kadokawa Shoten','Kadokawa Shoten','a editora',W),('minazuki','Suu Minazuki','Suu Minazuki','o autor',W),('melancia','melancias','watermelons','o que Ikaros cultiva',WF),('dreamy','Dreamy Season','Forte: Dreamy Season','o jogo',W),
 ('funimation','Funimation','Funimation','a licenciadora',WE),('chaves-mestre','Mestre de Synapse','Master of Synapse','o título de Minos',FD),('correntes','correntes','chains','as correntes que prendem Astraea',TT),('anjo-t','anjo','Angel','os moradores de Synapse',FD),('ova-t','OVA','OVA','episódio extra',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','em parte: os anjos de Synapse e seus angeloides usam tecnologia avançada',W)
R('fonte-do-poder','a tecnologia de Synapse que constrói os angeloides; Ikaros tem o modo Rainha de Urano',[W,FD],sistemas=['angeloides'])
R('aquisicao','angeloides são construídos em Synapse; humanos não ganham poderes',[W,FD])
R('custo','a fonte não registra custo formal; Nymph fica mais fraca que Ikaros',W)
R('limites','angeloides não desobedecem ao mestre, segundo o Mestre de Synapse',FD)
R('quem-pode','só angeloides e anjos',W)
R('heranca','não se aplica',W)
R('tecnologia','muito alta em Synapse, comum em Sorami',W)
R('morte','definitiva; no filme de 2011 Hiyori morre e reaparece no filme de 2014',TT)
R('tempo-e-dimensoes','Synapse é um continente no céu; a fonte não registra viagem no tempo',W)
R('divindades','a fonte não fala de deuses; Minos, o Homem de Synapse, cria e comanda angeloides',FD)
R('especies','humanos, anjos de Synapse e angeloides',[W,FD])
L.gravar({"id":"sora-no-otoshimono","formato":1,"nome":"Sora no Otoshimono","criadores":["Suu Minazuki"],"generos":["comedia","fantasia","romance"],"tags":["harem","angeloides","ecchi"],
 "obras":[{"id":"manga","titulo":"Sora no Otoshimono (mangá, 20 volumes)","tipo":"manga","anos":"2007–2014","cont":"manga"},{"id":"anime","titulo":"Heaven's Lost Property (13 episódios) e OVA","tipo":"anime","anos":"2009–2010","cont":"anime"},{"id":"forte","titulo":"Heaven's Lost Property: Forte","tipo":"anime","anos":"2010","cont":"anime"},
  {"id":"filme-1","titulo":"The Angeloid of Clockwork","tipo":"filme","anos":"2011","cont":"filmes"},{"id":"filme-2","titulo":"Final – Eternally My Master","tipo":"filme","anos":"2014","cont":"filmes"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WE,"nota":"cobre até o arco de Chaos"}},
  {"id":"filmes","nome":"filmes","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-hiyori","ev-final"],"nota":"no filme de 2011 Hiyori morre, ao contrário do mangá"}],
 "referencias":{"arcos":["Ikaros e Nymph","De Astraea a Chaos"],"fonte":W,"personagensNomeados":13,"personagensNomeadosNota":"Wikipedia, TV Tropes e Fandom"}})
