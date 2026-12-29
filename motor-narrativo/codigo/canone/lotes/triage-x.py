# Lote Triage X (CE-D29). Mangá de Shōji Satō como continuidade principal; anime de 2015 como secundária.
# Ação com fanservice; Oriha tem 14 anos e várias personagens são colegiais: só fatos de enredo, sem descrição física.
# Fontes: Wikipedia, TV Tropes, a wiki Fandom e Anime News Network.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-triage-x'; TT='tvtropes-triage-x'; FD='fandom-triage-x'; ANN='ann-triage-x'; HA='hachette-triage-x'
L=Lote('triage-x','black-label',W)
L.src(W,'Triage X — Wikipedia','https://en.wikipedia.org/wiki/Triage_X')
L.src(TT,'Triage X — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Manga/TriageX')
L.src(FD,'Triage X Wiki (Volume 1)','https://triagex.fandom.com/wiki/Triage_X_Volume_1?oldid=4519')
L.src(HA,'Triage X (volumes 20 a 29) — Hachette','https://www.hachette.co.uk/contributor/shouji-sato/')
L.src(ANN,'Triage X (manga) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=14240')
L.era('era-transplante','O transplante de Arashi','antes-da-obra',1,'menino, Arashi se sacrificou para salvar o melhor amigo, Ryuu Mochizuki, e recebeu um transplante de órgãos',[TT,W])
L.era('era-black-label','A Black Label','obra',2,'por trás do Hospital Geral Mochizuki age a organização justiceira Black Label',[W,ANN])
L.plano('tobioka','Tobioka','a cidade da história',W)
L.lei('lei-triagem','a triagem','a Black Label elimina criminosos que a justiça não alcança, tratando-os como o "câncer" da sociedade',[ANN,W])
L.esp('humano','humano',None,[W])
L.sis('black-label','a Black Label','organizacao',['a organização se esconde no hospital','as missões são chamadas de operações','cada membro tem uma especialidade de combate'],['agem fora da lei'],['Ampola Um','executor','informante'],[W,ANN])
for i,n in [('hospital','o Hospital Geral Mochizuki'),('esconderijo','o esconderijo da Black Label'),('tuneis','os túneis sob a cidade'),('escola','a escola de Arashi e Mikoto'),('eua','os Estados Unidos')]: L.lugar(i,n,None,f=[W,TT,FD])
for i,n,lid in [('black-label-o','Black Label',['masamune']),('ampola-um','Equipe Ampola Um',['arashi']),('syringe','Syringe',['reika'])]: L.org(i,n,None,lid,[W,FD])
L.fem=set('mikoto oriha sayo yuuko miki fiona hinako reika konomi'.split())
p=L.p
p('arashi','Arashi Mikami','protagonista',['black-label-o','ampola-um'],['moto','armas'],[('amigo','ryuu')],tracos=['adolescente justiceiro que recebeu um transplante','o mais novo da Ampola Um'],f=[W,TT])
p('mikoto','Mikoto Kiba','aliada',['black-label-o'],['katana'],tracos=['salva pelo hospital, entra na Black Label e gosta de Arashi'],f=[W,FD])
p('oriha','Oriha Nashida','aliada',['black-label-o','ampola-um'],['explosivos'],tracos=['ídolo e especialista em demolição'],f=W)
p('sayo','Sayo Hitsugi','aliada',['black-label-o'],['metralhadoras'],tracos=['enfermeira-chefe, especialista em combate de perto'],f=[W,FD])
p('yuuko','Yuuko Sagiri','aliada',['black-label-o'],[],f=[W,FD]); p('miki','Miki Tsurugi','aliada',['black-label-o'],[],tracos=['anestesista, mentora de Mikoto'],f=W)
p('masamune','Masamune Mochizuki','mentor',['black-label-o'],[],tracos=['presidente do hospital e fundador da Black Label, preso ao leito'],f=W)
p('fiona','Fiona Ran Winchester','aliada',['black-label-o'],['informação'],tracos=['diretora do hospital, junta informações para as missões'],f=[W,FD])
p('ryuu','Ryuu Mochizuki','neutro',[],[],f=FD); p('hideo','Hideo Aranami','vilão',[],[],tracos=['empresário corrupto, primeiro alvo'],f=FD); p('taisei','Taisei Aranami','vilão',[],[],f=FD)
p('hinako','Hinako Kominato','neutra',[],[],f=FD); p('reika','Reika Togo','vilã',['syringe'],[],tracos=['a chefona final'],f=HA); p('d','D','rival',[],[],tracos=['tem uma rixa pessoal com Arashi'],f=W)
p('tatara','Isoruko Tatara','neutra',[],[],f=FD); p('konomi','Konomi Suzue','neutra',[],[],f=FD)
for a,(i,n) in enumerate([('arco-operacoes','As primeiras operações'),('arco-syringe','Contra a Syringe')]): L.arco(i,n,a+1,'manga',[],f=[W,FD])
ev=L.ev
ev('ev-transplante','menino, Arashi se sacrifica para salvar Ryuu e recebe um transplante',1,'era-transplante',None,['arashi','ryuu'],'hospital',gat=['sacrificio-por-ele','mudanca-de-corpo'],f=[TT,W])
ev('ev-aranami','a Black Label é mandada matar o empresário corrupto Hideo Aranami, com Arashi como executor',10,'era-black-label','arco-operacoes',['arashi','hideo','mikoto'],'esconderijo',causas=['ev-transplante'],gat=['missao-recebida','alvo-com-recompensa'],f=W)
ev('ev-cicatrizes','Mikoto questiona as ações de Arashi e descobre as cicatrizes dele',11,'era-black-label','arco-operacoes',['mikoto','arashi'],'esconderijo',causas=['ev-aranami'],gat=['verdadeira-origem','revelacao'],f=W)
ev('ev-dragao','na segunda operação aparecem Ryuu, Hinako e Miki',12,'era-black-label','arco-operacoes',['ryuu','arashi','hinako','miki'],'hospital',causas=['ev-cicatrizes'],gat=['reencontro'],f=FD)
ev('ev-chumbo','a terceira operação envolve Taisei Aranami e Jin Misaka',13,'era-black-label','arco-operacoes',['taisei','arashi','mikoto'],'escola',causas=['ev-dragao'],gat=['juramento-de-vinganca'],f=FD)
ev('ev-sagiri','Sagiri se prepara para deter uma companheira a qualquer custo',14,'era-black-label','arco-operacoes',['yuuko','arashi'],'hospital',causas=['ev-chumbo'],gat=['lealdade-dividida','amigo-feito-inimigo'],f=W)
ev('ev-tuneis','pressionada, a Black Label leva sobreviventes por túneis até o Hospital Mochizuki',20,'era-black-label','arco-syringe',['arashi','mikoto','sayo'],'tuneis',causas=['ev-sagiri'],gat=['refugio-cai','quarentena-ou-cerco'],f=HA)
ev('ev-d','D sai da linha para enfrentar Arashi enquanto a Black Label e a Syringe estão em impasse',21,'era-black-label','arco-syringe',['d','arashi'],'tuneis',causas=['ev-tuneis'],gat=['duelo-decisivo','juramento-de-vinganca'],f=HA)
ev('ev-reika','Reika, a chefona final, aparece; Oriha cai numa armadilha da Syringe',22,'era-black-label','arco-syringe',['reika','oriha'],'hospital',causas=['ev-d'],gat=['identidade-do-vilao','armadilha'],f=HA)
ev('ev-fiona','Reika liga o destino dela ao de Fiona com um aparelho médico e põe Arashi e Mikoto diante de uma escolha impossível',23,'era-black-label','arco-syringe',['reika','fiona','arashi','mikoto'],'hospital',causas=['ev-reika'],gat=['salvar-um-ou-muitos','dilema'],f=HA)
ev('ev-eua','Arashi deixa Tobioka como isca, e a Black Label o procura até os Estados Unidos',24,'era-black-label','arco-syringe',['arashi','mikoto'],'eua',causas=['ev-fiona'],gat=['partida-de-alguem','viagem-obrigatoria'],f=HA)
g=L.gat
g('hospital-de-dia','o hospital de dia',3,'por trás de um hospital, a equipe médica caça criminosos à noite',['identidade-dupla','missao-recebida'],['ev-aranami'])
g('transplante-salvador','o transplante salvador',3,'o garoto que se sacrificou pelo amigo vive graças a um transplante',['sacrificio-por-ele','mudanca-de-corpo'],['ev-transplante'])
g('cicatrizes-reveladas','as cicatrizes reveladas',3,'a colega descobre as cicatrizes do novato e o passado dele',['verdadeira-origem','revelacao'],['ev-cicatrizes'])
g('vilã-que-liga-destinos','a vilã que liga destinos',3,'a vilã liga a própria vida à de uma aliada e força uma escolha impossível',['salvar-um-ou-muitos','dilema'],['ev-fiona'])
g('heroi-isca','o herói isca',3,'o herói sai da cidade como isca e os companheiros vão atrás',['partida-de-alguem','viagem-obrigatoria'],['ev-eua'])
L.entrada('enfermeiro-novo','ser um funcionário novo do Hospital Mochizuki',['insercao','reencarnacao'],'ev-aranami')
L.entrada('corpo-de-arashi','ser Arashi na primeira operação',['transmigracao'],'ev-aranami',corpo='arashi')
L.entrada('membro-da-black-label','entrar na Black Label',['insercao','transmigracao'],'ev-dragao',corpo='ryuu')
for i,t,o,d,f in [('black-label-t','Black Label','Black Label','a organização justiceira',W),('triagem-t','triagem','triage','separar quem tratar',W),('operacao','operação','operation','cada missão',W),('cancer','câncer da sociedade','cancer of society','os criminosos alvos',ANN),('ampola','Ampola Um','Team Ampoule One','a equipe de Arashi',W),
 ('mochizuki-t','Hospital Geral Mochizuki','Mochizuki General Hospital','o esconderijo',W),('syringe-t','Syringe','Syringe','a organização inimiga',W),('tobioka-t','Tobioka','Tobioka','a cidade',W),('transplante-t','transplante','organ transplant','a cirurgia de Arashi',TT),('executor','executor','executioner','o papel de Arashi',W),
 ('receita','Receita do Inferno','Prescription from Hell','os primeiros capítulos',FD),('ataque-cirurgico','Ataque Cirúrgico','Surgical Strike','outros capítulos',FD),('cruz-vermelha','cruz vermelha','red cross','o símbolo da Black Label',W),('isca','isca','decoy','o papel de Arashi no fim',W),('tuneis-t','túneis','underground tunnels','a rota de fuga',W),
 ('sato','Shōji Satō','Shōji Satō','o autor',W),('dragon-age','Monthly Dragon Age','Monthly Dragon Age','a revista',W),('fujimi','Fujimi Shobo','Fujimi Shobo','a editora',W),('xebec','Xebec','Xebec','o estúdio do anime',W),('yen','Yen Press','Yen Press','a editora em inglês',W),
 ('sentai','Sentai Filmworks','Sentai Filmworks','a licenciadora',W),('hotd','Highschool of the Dead','Highschool of the Dead','outra obra do desenhista',TT),('ori-ori','Ori-Ori','Ori-Ori','o apelido de ídolo de Oriha',W),('anestesista','anestesista','anesthesiologist','Miki',W),('presidente','presidente do hospital','chairman','Masamune',W),
 ('justiceiro','justiceiro','vigilante','o que a Black Label é',W),('moto','motocicleta','motorcycle','o transporte de Arashi',TT),('katana-t','katana','katana','a arma de Mikoto',W),('explosivos','explosivos','demolitions','a especialidade de Oriha',W),('chefona','chefona final','last boss','Reika',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não há magia; o vírus D99 dá cura e regeneração sobre-humanas',W)
R('fonte-do-poder','treino de combate, armas e a estrutura do hospital',[W,TT],sistemas=['black-label'])
R('aquisicao','as habilidades vêm de transplantes de órgãos e do vírus D99; Arashi foi treinado por Inunaki',W)
R('custo','Arashi carrega cicatrizes e vive por um transplante',[W,TT])
R('limites','a organização age em segredo e fora da lei',W)
R('quem-pode','membros treinados da Black Label',W)
R('heranca','não há herança registrada',W)
R('tecnologia','a de hoje, com aparelhos médicos avançados',W)
R('morte','definitiva, sem volta registrada',W)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"triage-x","formato":1,"nome":"Triage X","criadores":["Shōji Satō"],"generos":["acao"],"tags":["justiceiros","hospital","ecchi"],
 "obras":[{"id":"manga","titulo":"Triage X (mangá)","tipo":"manga","anos":"2009–","cont":"manga"},{"id":"anime","titulo":"Triage X (anime, 10 episódios)","tipo":"anime","anos":"2015","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"adapta o começo do mangá"}}],
 "referencias":{"arcos":["As primeiras operações","Contra a Syringe"],"fonte":W,"personagensNomeados":16,"personagensNomeadosNota":"Wikipedia e Fandom"}})
