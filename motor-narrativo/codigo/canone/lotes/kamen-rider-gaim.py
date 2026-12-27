# Lote Kamen Rider Gaim (2013–2014) (CB-D38). Fontes: Wikipedia e lista de personagens.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-gaim'; LC='wp-kr-gaim-personagens'
L=KRL('kamen-rider-gaim','Kamen Rider Gaim',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Gaim','Kamen Rider Gaim — Wikipedia','heisei','2013–2014')
L.src(LC,'List of Kamen Rider Gaim characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Kamen_Rider_Gaim_characters')
L.plano('helheim','Floresta de Helheim','realidade alternativa de onde vêm os Inves e as frutas',LC)
L.lei('fruta-proibida','Fruta Proibida','o objeto de poder disputado no final',LC)
L.esp('inves','Inves','monstros de Helheim',LC); L.esp('overlord','Overlord Inves','Inves inteligentes e evoluídos',LC)
L.sis('poderes-kamen-rider-gaim','Sengoku Driver e Lockseeds','Arms',['cada Lockseed libera uma forma Arms','as formas Kiwami e Kachidoki dão poderes maiores'],['comer a fruta de Helheim transforma em Inves','a Jimber Peach sobrecarrega os sentidos com sons agudos','a Yomotsuheguri Arms causa dor terrível'],['Arms','Kachidoki','Kiwami'],LC)
L.lugar('zawame','Zawame',f=LC); L.lugar('helheim-l','Floresta de Helheim',f=LC); L.lugar('torre-yggdrasill','Torre Yggdrasill',f=LC); L.lugar('drupers','Drupers',f=LC); L.lugar('mundo-futebol','Mundo do Futebol',f=LC)
for i,n,l in [('yggdrasill','Corporação Yggdrasill',['takatora']),('time-gaim','Time Gaim',['yuya']),('time-baron','Time Baron',['kaito']),('beat-riders','Beat Riders',None),('overlords','Overlords',['redyue'])]: L.org(i,n,None,l,LC)
L.fem=set('mai akira redyue'.split())
L.elenco([('kota','Kota Kazuraba (Gaim)','herói',['time-gaim','beat-riders']),('kaito','Kaito Kumon (Baron)','neutro',['time-baron','beat-riders']),('mitsuzane','Mitsuzane Kureshima (Ryugen)','neutro',['time-gaim']),('takatora','Takatora Kureshima (Zangetsu)','neutro',['yggdrasill']),('mai','Mai Takatsukasa','aliado',['time-gaim']),('ryoma','Ryoma Sengoku (Duke)','vilão',['yggdrasill']),('sid','Sid (Sigurd)','vilão',['yggdrasill']),('yuya','Yuya Sumii','aliado',['time-gaim'],'inves'),('akira','Akira Kazuraba','aliado',[]),
 ('zack','Zack (Knuckle)','aliado',['time-baron']),('peko','Peko','aliado',['time-baron']),('hase','Ryoji Hase (Kurokage)','neutro',['beat-riders']),('jonouchi','Hideyasu Jonouchi (Gridon)','neutro',['beat-riders']),('oren','Alfonso Oren (Bravo)','neutro',[]),('bando','Kiyojiro Bando','aliado',[]),('sagara','DJ Sagara','neutro',[]),('redyue','Redyue','vilão',['overlords'],'overlord'),('roshuo','Roshuo','vilão',['overlords'],'overlord'),('kogane','Kogane','vilão',[]),('kudo','Kugai Kudo (Saver)','vilão',[]),('amagi','Amagi Kureshima','neutro',['yggdrasill'])],[S,LC])
L.linha('A guerra de Zawame',[
 ('ev-gaim','Kota Kazuraba acha uma Sengoku Driver e uma Lockseed na Floresta de Helheim e vira o Kamen Rider Gaim',['kota'],['artefato-encontrado','despertar-de-poder'],'helheim-l'),
 ('ev-yuya','Kota descobre que o amigo Yuya Sumii, líder desaparecido do Time Gaim, virou Inves ao comer uma fruta de Helheim e que o matou sem saber',['kota','yuya'],['culpa-por-morte','morte-de-amigo'],None,[('yuya','vivo',False)]),
 ('ev-ryugen','Mitsuzane Kureshima vira Kamen Rider Ryugen',['mitsuzane'],['despertar-de-poder']),
 ('ev-baron','Kaito Kumon, líder do Time Baron, vira Baron; quer poder para sobreviver e odeia a Yggdrasill, que comprou a construtora do pai dele',['kaito'],['juramento-de-vinganca','rival-mais-forte']),
 ('ev-yggdrasill','a Yggdrasill culpa os Beat Riders pelos ataques dos Inves e esconde a pesquisa sobre Helheim; Kota continua lutando contra ela',['kota','takatora','ryoma','sid'],['governo-mundial-esconde','injustica-social'],'torre-yggdrasill'),
 ('ev-mitsuzane-loucura','Mitsuzane enlouquece e é manipulado pelos Overlords e por Ryoma',['mitsuzane','ryoma','redyue'],['amigo-feito-inimigo','traicao-da-organizacao']),
 ('ev-overlords','os Overlords de Helheim invadem a Terra; Kaito é infectado e vira Lorde Baron',['redyue','roshuo','kaito'],['invasao','ascensao-ao-poder']),
 ('ev-mai','Mai fica presa numa linha do tempo alternativa; Kota vence Kaito, resgata Mai e fica com a Fruta Proibida',['kota','kaito','mai'],['primeira-vitoria','artefato-encontrado']),
 ('ev-reis','Kota e Mai viram governantes de Helheim depois que a influência dela é levada a outro planeta',['kota','mai'],['ascensao-ao-poder','partida-de-alguem']),
 ('ev-reconstrucao','Mitsuzane e Takatora se reconciliam com Kota, e Takatora ajuda a reconstruir Zawame',['mitsuzane','takatora','kota'],['reconciliacao'],'zawame')],[S,LC])
g=L.gat
g('fruta-proibida-g','a fruta proibida',3,'uma fruta de outro mundo dá poder ou transforma em monstro',['maldicao','artefato-encontrado'],['ev-yuya','ev-mai'])
g('guerra-de-gangues','a guerra das equipes',3,'grupos de jovens que disputavam palcos viram exércitos de Riders',['grupo-dividido','rival-mais-forte'],['ev-baron','ev-yggdrasill'])
g('corporacao-mentirosa','a corporação mentirosa',3,'uma empresa culpa os jovens para esconder o que sabe',['governo-mundial-esconde','injustica-social'],['ev-yggdrasill'])
g('irmao-corrompido','o irmão corrompido',3,'o amigo mais novo enlouquece e é usado pelos inimigos',['amigo-feito-inimigo'],['ev-mitsuzane-loucura'])
g('heroi-vira-deus','o herói que vira deus',3,'o herói vence, ganha o poder supremo e deixa a Terra',['ascensao-ao-poder','partida-de-alguem'],['ev-reis'])
L.entrada('dancarino-beat','ser dançarino de uma equipe dos Beat Riders',['insercao','reencarnacao'],'ev-gaim')
L.entrada('funcionario-yggdrasill','trabalhar na Yggdrasill',['insercao'],'ev-yggdrasill')
L.entrada('corpo-de-kota','ser Kota Kazuraba antes de achar a Driver',['transmigracao'],'ev-gaim',corpo='kota')
L.termos([('sengoku-driver','Sengoku Driver','Sengoku Driver','o cinto de transformação'),('lockseed','Lockseed','Lockseed','item em forma de cadeado que invoca Arms'),('arms','Arms','Arms','as formas de transformação'),('inves-t','Inves','Inves','monstros de Helheim'),('helheim-t','Helheim','Helheim','a floresta alternativa'),('fendas','Fendas','Cracks','portais por onde os Inves entram'),('beat-riders-t','Beat Riders','Beat Riders','equipes de dança'),('armored-riders','Armored Riders','Armored Riders','os Kamen Riders da história'),
 ('jogos-inves','Jogos Inves','Inves Games','disputas entre os Beat Riders'),('fruta-t','Fruta Proibida','Forbidden Fruit','o objeto de poder do final'),('fruta-dourada','Fruta Dourada','Golden Fruit','fonte de poder relacionada'),('overlord-t','Overlord Inves','Overlord Inves','Inves inteligentes'),('homem-comeco','Homem do Começo','Man of the Beginning','o soberano de Helheim'),('mulher-comeco','Mulher do Começo','Woman of the Beginning','o papel de Mai'),('genesis-driver','Genesis Driver','Genesis Driver','cinto para Energy Lockseeds'),('genesis-core','Genesis Core','Genesis Core Unit','acessório para Jimber Arms'),
 ('lock-vehicle','Lock Vehicle','Lock Vehicle','a moto invocada'),('musou-saber','Musou Saber','Musou Saber','a espada de Gaim'),('kiwami','Kiwami Arms','Kiwami Arms','a forma final de Gaim'),('projeto-arca','Projeto Arca','Project Ark','plano da Yggdrasill com os nutrientes de Helheim'),('kurokage-troopers','Kurokage Troopers','Kurokage Troopers','soldados da Yggdrasill')],[S,LC])
regras(L,{'sobrenatural':'sim: Helheim é uma floresta de outra realidade cujas frutas dão poder ou transformam em monstro','fonte-do-poder':'a Sengoku Driver ou a Genesis Driver com Lockseeds, ligadas à energia de Helheim',
 'aquisicao':'encontrando ou recebendo um cinto e Lockseeds; a Fruta Proibida dá o poder supremo','custo':'comer a fruta de Helheim transforma em Inves; algumas formas causam dor ou fúria','limites':'a Jimber Peach sofre com sons agudos; a Yomotsuheguri causa dor; formas como King Durian deixam em fúria',
 'quem-pode':'quem tem um cinto e Lockseeds','heranca':'Kota e Mai herdam o domínio de Helheim','tecnologia':'os cintos da Yggdrasill, as Lockseeds, as Lock Vehicles e os Kurokage Troopers',
 'morte':'definitiva: Yuya morre como Inves; Ryoma causa mortes e traições','tempo-e-dimensoes':'Helheim é outra realidade; Mai fica presa numa linha do tempo alternativa; há o Mundo do Futebol','divindades':'Kota e Mai viram os governantes de Helheim, o Homem e a Mulher do Começo','especies':'humanos, Inves e Overlords'},[S,LC])
L.nomeados(21); L.fechar()
