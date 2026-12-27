# Lote Kamen Rider Amazon (1974–1975) (CB-D18). Fonte: Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-amazon'
L=KRL('kamen-rider-amazon','Kamen Rider Amazon',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Amazon','Kamen Rider Amazon — Wikipedia','showa','1974–1975')
L.plano('amazonia-japao','Amazônia e Japão','a história começa na floresta amazônica e segue no Japão',S)
L.lei('ciencia-inca','ciência e magia incas','a fonte da transformação de Amazon',S)
L.esp('homem-fera','Homem-Fera','os monstros da Gedon e da Garanda',S)
L.sis('poderes-kamen-rider-amazon','Bracelete GiGi','poder inca',['o ritual inca do ancião Bago transforma Daisuke usando o Bracelete GiGi','fundido ao Bracelete GaGa, o GiGi deixa Daisuke imune ao poder de Zero'],['a lança de Zero anula os poderes do Bracelete GiGi'],[],S)
lugares(L,['floresta amazônica','Japão','Tóquio','Yurigaoka','Monte Fuji','Escola Primária Jonan','base subterrânea da Garanda'],S)
for i,n,l in [('gedon','Gedon',['gorgos']),('garanda','Império Garanda',['zero']),('akajusha','Akajusha',None),('kurojusha','Kurojusha',None)]: L.org(i,n,None,l,S)
L.fem=set(['ritsuko','kitty'])
L.elenco([('daisuke','Daisuke Yamamoto (Kamen Rider Amazon)','herói',[]),('tobei','Tobei Tachibana','aliado',[]),('masahiko','Masahiko Okamura','aliado',[]),('ritsuko','Ritsuko Okamura','aliado',[]),('bago','Ancião Bago','aliado',[]),('kosaka','Professor Kosaka','aliado',[]),('toupeira','Homem-Fera Toupeira','aliado',['gedon'],'homem-fera'),
 ('gorgos','Demônio de Dez Faces Gorgos','vilão',['gedon'],'homem-fera'),('zero','Imperador Zero','vilão',['garanda'],'homem-fera'),('cogumelo','Homem-Fera Cogumelo','vilão',['garanda'],'homem-fera'),('megaloptera','Homem-Fera Megalóptero','vilão',['gedon'],'homem-fera'),('gengoro','Homem-Fera Gengoro','vilão',[],'homem-fera'),('pre-amazon','Pré-Amazon','neutro',[]),('kitty','Kitty','neutro',[]),('jungler','Jungler','neutro',[])],S)
L.linha('Amazon contra Gedon e Garanda',[
 ('ev-queda','um avião cai na Amazônia e deixa o pequeno Daisuke Yamamoto sozinho',['daisuke'],['crianca-sob-cuidado'],'floresta-amazonica'),
 ('ev-tribo','uma tribo inca o adota como "Amazon", e ele cresce vivendo da terra',['daisuke','bago'],['familia-adotiva']),
 ('ev-massacre','o Demônio de Dez Faces Gorgos massacra a aldeia atrás do Bracelete GiGi',['gorgos'],['massacre-da-familia','reliquia-roubada'],'floresta-amazonica'),
 ('ev-bago','o ancião Bago dá o bracelete a Amazon e o transforma em Kamen Rider com magia inca; depois morre',['bago','daisuke'],['morte-do-mentor','despertar-de-poder'],None,[('bago','vivo',False)]),
 ('ev-kosaka','no Japão, Amazon luta contra a Gedon sem saber por quê; o professor Kosaka, que sabia o segredo, é morto',['daisuke','kosaka','tobei'],['segredo-guardado','morte-do-mentor'],'japao',[('kosaka','vivo',False)]),
 ('ev-sobrinhos','Amazon fica amigo de Masahiko e Ritsuko, sobrinhos de Kosaka, e descobre a natureza do bracelete',['daisuke','masahiko','ritsuko'],['verdade-do-mundo','aliado-improvavel'],'yurigaoka'),
 ('ev-toupeira','o Homem-Fera Toupeira deixa a Gedon, é exilado e morre envenenado pela Garanda; Amazon lhe ergue um memorial',['toupeira','cogumelo','daisuke'],['rival-deserta','morte-de-amigo'],None,[('toupeira','vivo',False)]),
 ('ev-gorgos','Amazon arranca o braço com o Bracelete GaGa; o bracelete é levado e Gorgos explode',['gorgos','daisuke'],['lider-cai','reliquia-roubada'],None,[('gorgos','vivo',False)]),
 ('ev-zero','o Império Garanda do Imperador Zero aterroriza Tóquio; Amazon destrói a base e decapita Zero, que explode',['zero','daisuke'],['invasao','primeira-vitoria'],'base-subterranea-da-garanda',[('zero','vivo',False)])],S)
g=L.gat
g('crianca-da-selva','a criança da selva',3,'um menino perdido é criado por uma tribo e volta à civilização sem entendê-la',['familia-adotiva','estrangeiro-chega'],['ev-queda','ev-tribo','ev-sobrinhos'])
g('bracelete-cobicado','o bracelete cobiçado',3,'o herói carrega o artefato que o vilão quer e por isso é caçado',['reliquia-roubada','artefato-encontrado'],['ev-massacre','ev-gorgos'])
g('monstro-desertor','o monstro desertor',3,'um monstro abandona o inimigo, vira amigo do herói e morre',['rival-deserta','morte-de-amigo'],['ev-toupeira'])
g('aldeia-massacrada','a aldeia massacrada',3,'o vilão destrói a família adotiva do herói',['massacre-da-familia'],['ev-massacre'])
g('segredo-do-professor','o segredo do professor',3,'quem sabia a verdade morre antes de contá-la',['segredo-guardado','morte-do-mentor'],['ev-kosaka'])
L.entrada('amigo-yurigaoka','ser vizinho dos Okamura em Yurigaoka',['insercao','reencarnacao'],'ev-sobrinhos')
L.entrada('membro-tribo','ser membro da tribo inca que adota Amazon',['insercao','reencarnacao'],'ev-tribo')
L.entrada('corpo-de-daisuke','ser Daisuke antes do massacre da aldeia',['transmigracao'],'ev-tribo',corpo='daisuke')
L.termos([('gigi','Bracelete GiGi','GiGi Armlet','o artefato inca que dá poder ao Rider'),('gaga','Bracelete GaGa','GaGa Armlet','o bracelete de Gorgos'),('gedon-t','Gedon','Gedon','a organização amazônica que se alimenta de sangue humano'),('garanda-t','Império Garanda','Garanda Empire','a sucessora focada em Tóquio'),('akajusha-t','Akajusha','Akajusha','soldadas da Gedon'),('kurojusha-t','Kurojusha','Kurojusha','soldados da Garanda'),('homens-fera','Homens-Fera','Beastmen','os monstros das duas organizações'),
 ('daisetsudan','Daisetsudan','Daisetsudan','o golpe que arranca um membro'),('super-daisetsudan','Super Daisetsudan','Super Daisetsudan','a versão que decapita'),('bomba-helio','Bomba de Hélio','Helium Bomb','arma da Garanda'),('op-mofo','Operação Mofo de Tóquio','Tokyo Mold Destruction Operation','plano da Garanda de espalhar mofo'),('op-chamas','Operação Mar de Chamas','Tokyo Sea of Flames Operation','plano de incendiar Tóquio'),('op-frigideira','Operação Frigideira','Tokyo Frying Pan Operation','plano de esquentar Tóquio'),('op-terremoto','Operação Grande Terremoto','Massive Earthquake Operation','plano de causar um terremoto'),
 ('escrita-inca','escrita inca de cordas','Incan rope-pattern writing','a escrita ligada ao mistério'),('chu-chu','chu-chu','Chu-chu chant','o hábito do Homem-Fera Toupeira'),('ciencia-inca-t','ciência e magia incas','Incan science and magic','a fonte da transformação'),('imperador-real','Verdadeiro Grande Imperador Zero','Real Great Emperor Zero','o título de Zero'),('governante','o Governante','Ruler','o nome de Zero antes de se revelar'),('lanca-zero','lança de Zero','Zero\'s lance','anula o Bracelete GiGi'),('sic','prólogo S.I.C.','S.I.C. prologue','história separada com Pré-Amazon, Kitty e Jungler')],S)
regras(L,{'sobrenatural':'sim: a transformação vem da ciência e da magia incas, e os inimigos são Homens-Fera','fonte-do-poder':'o Bracelete GiGi, artefato inca, ativado pelo ritual do ancião Bago',
 'aquisicao':'pelo ritual inca de Bago, que entrega o bracelete a Daisuke','custo':'a aldeia de Amazon é massacrada pelo bracelete, e Bago morre depois do ritual','limites':'a lança de Zero anula os poderes do Bracelete GiGi; fundido ao GaGa, o GiGi deixa Daisuke imune',
 'quem-pode':'quem recebe o Bracelete GiGi pelo ritual','heranca':'o bracelete passa do último chefe inca, Bago, para Amazon','tecnologia':'armas da Garanda como a Bomba de Hélio e planos de destruição de Tóquio',
 'morte':'definitiva: Bago, Kosaka, o Homem-Fera Toupeira, Gorgos e Zero morrem','tempo-e-dimensoes':'a fonte não descreve viagem no tempo nem outras dimensões','divindades':'a fonte não descreve deuses','especies':'humanos e Homens-Fera'},S)
L.nomeados(15); L.fechar()
