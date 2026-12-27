# Lote Kamen Rider Zero-One (2019–2020) (CB-D44). Fontes: Wikipedia e lista de personagens.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-zero-one'; LC='wp-kr-zero-one-personagens'
L=KRL('kamen-rider-zero-one','Kamen Rider Zero-One',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Zero-One','Kamen Rider Zero-One — Wikipedia','reiwa','2019–2020')
L.src(LC,'List of Kamen Rider Zero-One characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Kamen_Rider_Zero-One_characters')
L.plano('japao-humagears','Japão com Humagears','androides com IA trabalham ao lado dos humanos',LC)
L.lei('magia','Magia','Humagears corrompidos viram monstros',LC)
L.esp('humagear','Humagear','androide com IA parecido com humano',LC); L.esp('ia','IA','como a Ark',LC)
L.sis('poderes-kamen-rider-zero-one','Progrise Keys','formas por chave',['combinar uma Progrise ou Zetsumerise Key com um cinto compatível dá a forma'],['a Hellrising Hopper causa dor intensa e fúria','quem usa o Shot Riser precisa de chip de IA e fica vulnerável a controle mental','o Force Riser pode matar humanos'],['Rising Hopper','Shining','Metal Cluster','Zero-Two','Ark-One'],LC)
L.lugar('daybreak','Daybreak Town',f=LC); L.lugar('hiden','Hiden Intelligence',f=LC); L.lugar('zaia','ZAIA Enterprise',f=LC); L.lugar('satelite-there','Satélite There',f=LC); L.lugar('satelite-ark','Satélite Ark',f=LC)
for i,n,l in [('hiden-org','Hiden Intelligence',['aruto']),('zaia-org','ZAIA',['gai']),('aims','A.I.M.S.',['fuwa']),('metsubou','MetsubouJinrai.net',['horobi'])]: L.org(i,n,None,l,LC)
L.fem=set('is yua shesta naki'.split())
L.elenco([('aruto','Aruto Hiden (Zero-One)','herói',['hiden-org']),('is','Is','aliado',['hiden-org'],'humagear'),('gai','Gai Amatsu (Thouser)','neutro',['zaia-org']),('fuwa','Isamu Fuwa (Vulcan)','herói',['aims']),('yua','Yua Yaiba (Valkyrie)','neutro',['aims','zaia-org']),('horobi','Horobi','vilão',['metsubou'],'humagear'),('jin','Jin','vilão',['metsubou'],'humagear'),('korenosuke','Korenosuke Hiden','aliado',['hiden-org']),('soreo','Hiden Soreo','aliado',[],'humagear'),
 ('fukuzoe','Jun Fukuzoe','neutro',['hiden-org']),('yamashita','Sanzo Yamashita','neutro',['hiden-org']),('shesta','Shesta','neutro',[],'humagear'),('yotagaki','Williamson Yotagaki','neutro',['zaia-org']),('ark','Ark','vilão',[],'ia'),('as','As','vilão',[],'ia'),('ikazuchi','Ikazuchi','vilão',['metsubou'],'humagear'),('naki','Naki','vilão',['metsubou'],'humagear'),('lyon','Lyon Arkland','vilão',['zaia-org']),('isshiki','Rihito Isshiki (S)','vilão',[]),('koda','Kazuhiko Koda','neutro',[])],[S,LC])
L.linha('Humanos e Humagears',[
 ('ev-ceo','Aruto Hiden vira presidente da Hiden Intelligence depois da morte do avô, Korenosuke, e ganha o poder de Kamen Rider Zero-One',['aruto','korenosuke','is'],['heranca','despertar-de-poder'],'hiden'),
 ('ev-fuwa','Isamu Fuwa, capitão da A.I.M.S., luta contra Humagears rebeldes; Gai troca o chip de IA dele',['fuwa','gai'],['segredo-guardado','traicao-da-organizacao']),
 ('ev-zaia','a ZAIA compra a Hiden Intelligence; Yua Yaiba trabalha em segredo para Gai',['gai','yua','aruto'],['golpe-de-estado','espiao-no-grupo'],'zaia'),
 ('ev-fabrica','depois de perder uma disputa para o rival Gai Amatsu, Aruto salva em segredo os dados de personalidade dos Humagears e funda a Hiden Manufacturing',['aruto','gai'],['desafio-de-rival','segredo-guardado']),
 ('ev-ark','surge a IA maligna Ark; Aruto e Gai acabam se unindo contra ela',['ark','aruto','gai'],['aliado-improvavel','vilao-revela-plano'],'satelite-ark'),
 ('ev-is','Horobi destrói Is, a secretária de Aruto; As faz de Aruto o primeiro hospedeiro humano da Ark, e Soreo o ajuda a se libertar',['horobi','is','as','aruto','soreo'],['morte-do-amor','maldicao']),
 ('ev-horobi','Horobi, manipulado pela Ark, se reconcilia com Aruto',['horobi','aruto'],['reconciliacao']),
 ('ev-jin','Jin é reconstruído num corpo novo por Williamson Yotagaki',['jin','yotagaki'],['inimigo-volta']),
 ('ev-gai','Gai se redime depois da ascensão da Ark, é rebaixado e devolve a empresa a Aruto',['gai','aruto'],['reconciliacao','queda-em-desgraca'],'hiden')],[S,LC])
g=L.gat
g('herdeiro-presidente','o herdeiro presidente',3,'um jovem herda a empresa e o poder do avô',['heranca'],['ev-ceo'])
g('ia-maligna','a IA maligna',3,'uma inteligência artificial decide que a humanidade deve acabar',['vilao-revela-plano'],['ev-ark','ev-is'])
g('rival-empresario','o rival empresário',3,'o dono da empresa rival compra a do herói e depois se redime',['golpe-de-estado','reconciliacao'],['ev-zaia','ev-gai'])
g('maquinas-com-alma','as máquinas com alma',3,'androides ganham personalidade e a luta é para salvá-los',['injustica-social'],['ev-fabrica','ev-horobi'])
g('chip-na-cabeca','o chip na cabeça',3,'o herói descobre que tem um chip que permite controlá-lo',['segredo-guardado','traicao-da-organizacao'],['ev-fuwa'])
L.entrada('funcionario-hiden','ser funcionário da Hiden Intelligence',['insercao','reencarnacao'],'ev-ceo')
L.entrada('agente-aims','ser agente da A.I.M.S.',['insercao'],'ev-fuwa')
L.entrada('corpo-de-aruto','ser Aruto Hiden como comediante, antes da herança',['transmigracao'],'ev-ceo',corpo='aruto')
L.termos([('humagear-t','Humagear','Humagear','androides com IA'),('magia-t','Magia','Magia','Humagears corrompidos'),('progrise','Progrise Key','Progrise Key','cartão que permite transformar'),('zetsumerise','Zetsumerise Key','Zetsumerise Key','chave de transformação dos vilões'),('shot-riser','Shot Riser','Shot Riser','o cinto da A.I.M.S.'),('zero-one-driver','Zero-One Driver','Zero-One Driver','o cinto de Aruto'),('attache','Attache Calibur','Attache Calibur','arma maleta-espada'),('rise-hopper','Rise Hopper','Rise Hopper','a moto de Aruto'),
 ('risephone','Hiden Risephone','Hiden Risephone','aparelho que chama a moto'),('raid-riser','Raid Riser','Raid Riser','cinto que cria Raiders'),('raider','Raider','Raider','monstro ciborgue feito de humanos'),('solds','Solds','Solds','soldados Humagear em série'),('mass-brain','Mass Brain','Mass Brain','sistema de mente coletiva'),('zaia-spec','ZAIA Spec','ZAIA Spec','óculos que reforçam e deixam vulnerável a controle'),('force-riser','Force Riser','Force Riser','cinto que pode matar humanos'),
 ('kizuna','Kizuna Pocket','Kizuna Pocket','canaliza as habilidades de um Humagear'),('cluster-cell','Cluster Cell','Cluster Cell','nanorrobôs da armadura Metal Cluster Hopper'),('ark-driver','Ark Driver','Ark Driver','o cinto dos hospedeiros da Ark'),('zero-two','Zero-Two Driver','Zero-Two Driver','o Zero-One Driver melhorado'),('modulo','Módulo Humagear','Humagear Module','aparelho como fone que marca os Humagears'),('incidente-daybreak','Incidente Daybreak','Daybreak Incident','o desastre de Daybreak Town')],[S,LC])
regras(L,{'sobrenatural':'não; tudo é tecnologia de IA, androides e satélites','fonte-do-poder':'as Progrise e Zetsumerise Keys, usadas em cintos compatíveis',
 'aquisicao':'Aruto herda o Zero-One Driver com a presidência; a A.I.M.S. usa o Shot Riser','custo':'a Hellrising Hopper causa dor e fúria; o Force Riser pode matar humanos','limites':'o Shot Riser exige chip de IA e expõe ao controle mental; na forma Ark-One, Aruto tem controle só parcial',
 'quem-pode':'quem tem uma chave e um cinto compatível','heranca':'Aruto herda a empresa e o poder do avô; Soreo foi modelado no pai de Aruto','tecnologia':'Humagears, os satélites There, Ark e We\'re, e os Cluster Cells',
 'morte':'Is é destruída e depois reconstruída; Jin ganha um corpo novo; os Humagears podem ser refeitos a partir dos dados','tempo-e-dimensoes':'a fonte não descreve viagem no tempo; há a rede virtual ThinkNet de S','divindades':'a fonte não descreve deuses; a Ark é uma IA','especies':'humanos, Humagears e IAs'},[S,LC])
L.nomeados(20); L.fechar()
