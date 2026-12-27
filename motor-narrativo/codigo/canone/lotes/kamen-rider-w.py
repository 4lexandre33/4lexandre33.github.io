# Lote Kamen Rider W (2009–2010) (CB-D34). Fontes: Wikipedia e lista de personagens.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-w'; LC='wp-kr-w-personagens'
L=KRL('kamen-rider-w','Kamen Rider W',S,'https://en.wikipedia.org/wiki/Kamen_Rider_W','Kamen Rider W — Wikipedia','heisei','2009–2010')
L.src(LC,'List of Kamen Rider W characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Kamen_Rider_W_characters')
L.plano('fuuto','Fuuto','a "Cidade do Vento", movida a energia eólica',S)
L.plano('consciencia-terra','consciência da Terra','onde Raito cai e de onde volta como humano de dados',LC)
L.lei('loucura-memoria','o risco das Gaia Memories','o uso sem limite enlouquece e pode matar quem usa',S)
L.esp('dopant','Dopant','criminoso com poder de uma Gaia Memory',S); L.esp('humano-dados','humano de dados','como Philip depois de renascer',LC)
L.sis('poderes-kamen-rider-w','Gaia Memories','poderes da Memory',['a Memory inserida num cinto transforma em Dopant ou Kamen Rider','Shotaro e Philip usam o Double Driver e se combinam em W'],['o uso sem limite enlouquece e pode matar'],['CycloneJoker','HeatMetal','LunaTrigger','FangJoker','Xtreme'],S)
lugares(L,['Osaka','Fukuoka'],S); L.lugar('agencia-narumi','Agência de Detetives Narumi',f=LC); L.lugar('mansao-sonozaki','mansão Sonozaki',f=LC); L.lugar('fuuto-l','Fuuto',f=S)
for i,n,l in [('sonozaki','família Sonozaki',['ryubee']),('museu','Museu',['ryubee']),('fundacao-x','Fundação X',['kazu']),('street','Street',['bando'])]: L.org(i,n,None,l,[S,LC])
L.fem=set('akiko saeko wakana shroud marina chizuru mai makiko aya himeka tokime bando'.split())
L.elenco([('shotaro','Shotaro Hidari (W)','herói',[]),('philip','Philip (Raito Sonozaki)','herói',['sonozaki'],'humano-dados'),('akiko','Akiko Narumi','aliado',[]),('terui','Ryu Terui (Accel)','herói',[]),('sokichi','Sokichi Narumi (Skull)','herói',[]),('ryubee','Ryubee Sonozaki','vilão',['sonozaki','museu'],'dopant'),('saeko','Saeko Sonozaki','vilão',['sonozaki','museu'],'dopant'),('wakana','Wakana Sonozaki','neutro',['sonozaki'],'dopant'),('kirihiko','Kirihiko Sudo','vilão',['sonozaki'],'dopant'),
 ('jinno','Mikio Jinno','aliado',[]),('makura','Shun Makura','aliado',[]),('kazu','Jun Kazu','vilão',['fundacao-x']),('isaka','Shinkuro Isaka','vilão',[],'dopant'),('shroud','Shroud','neutro',[]),('marina','Marina Tsumura','neutro',[]),('kaga','Taizo Kaga','neutro',[]),('chizuru','Chizuru Hoshino','neutro',[]),('mai','Mai Asakawa','neutro',[]),('daido','Katsumi Daido (Eternal)','vilão',[]),('tokime','Tokime','aliado',[],'dopant'),('bando','Yukiji Bando','vilão',['street']),('mick','Mick','vilão',['sonozaki'],'dopant')],S)
L.linha('Os detetives de Fuuto',[
 ('ev-raito','Raito Sonozaki, filho dos Sonozaki, morre ao cair na consciência da Terra e volta como humano de dados; Ryubee apaga sua memória e o usa para fabricar Gaia Memories para o Museu',['philip','ryubee'],['segredo-de-familia','perda-de-memoria'],None),
 ('ev-sokichi','Sokichi Narumi resgata Philip, dá a ele o nome de Philip Marlowe e morre depois de entregar o chapéu a Shotaro, seu sucessor',['sokichi','philip','shotaro'],['morte-do-mentor','heranca'],None,[('sokichi','vivo',False)]),
 ('ev-w','Shotaro e Philip se transformam e se combinam em Kamen Rider W com o Double Driver, contra os Dopants que a família Sonozaki cria vendendo Gaia Memories',['shotaro','philip','akiko'],['grupo-formado','despertar-de-poder'],'fuuto-l'),
 ('ev-accel','Isaka, com a Weather Memory dada por Shroud, mata várias pessoas, entre elas a família de Ryu Terui, que vira Kamen Rider Accel para se vingar',['isaka','shroud','terui'],['massacre-da-familia','juramento-de-vinganca']),
 ('ev-kirihiko','Saeko mata Kirihiko para proteger seus planos e fica com a Nasca Memory',['saeko','kirihiko'],['traicao-da-organizacao'],None,[('kirihiko','vivo',False)]),
 ('ev-ryubee','Ryubee morre nas ruínas em chamas da mansão depois de vencido por W e Accel, contente por achar que o Gaia Impact deu certo',['ryubee','shotaro','philip','terui'],['lider-cai'],'mansao-sonozaki',[('ryubee','vivo',False)]),
 ('ev-saeko','Saeko, nomeada chefe do Museu por Kazu, se sacrifica lutando contra Kazu para salvar Wakana',['saeko','kazu','wakana'],['sacrificio-por-ele'],None,[('saeko','vivo',False)]),
 ('ev-philip-some','Philip entra na True Gaia Memory para salvar Wakana e deixa a Lost Driver a Shotaro',['philip','wakana','shotaro'],['sacrificio-por-ele','partida-de-alguem']),
 ('ev-wakana','Wakana sacrifica a própria existência para usar a Xtreme Memory e refazer o corpo de Philip',['wakana','philip'],['sacrificio-por-ele'],None,[('wakana','vivo',False)]),
 ('ev-volta','Philip reaparece um ano depois e volta a proteger Fuuto com Shotaro',['philip','shotaro'],['volta-para-casa','reconciliacao'],'fuuto-l')],[S,LC])
g=L.gat
g('dois-num-so','dois num só',3,'dois heróis se juntam num só corpo para lutar',['grupo-formado'],['ev-w'])
g('familia-traficante','a família traficante',3,'uma família rica vende poderes a criminosos',['vilao-revela-plano','segredo-de-familia'],['ev-raito','ev-w'])
g('detetive-herdeiro','o detetive herdeiro',3,'o aprendiz herda o chapéu e a agência do mentor morto',['morte-do-mentor','heranca'],['ev-sokichi'])
g('irma-sacrificada','a irmã que se sacrifica',3,'uma irmã dá a vida ou a existência para salvar o irmão',['sacrificio-por-ele'],['ev-saeko','ev-wakana'])
g('parceiro-que-volta','o parceiro que volta',3,'o parceiro some e volta depois de um ano',['partida-de-alguem','volta-para-casa'],['ev-philip-some','ev-volta'])
L.entrada('cliente-agencia','ser cliente da Agência de Detetives Narumi',['insercao','reencarnacao'],'ev-w')
L.entrada('morador-fuuto','morar em Fuuto quando os Dopants aparecem',['insercao'],'ev-w')
L.entrada('corpo-de-shotaro','ser Shotaro Hidari antes da morte de Sokichi',['transmigracao'],'ev-raito',corpo='shotaro')
L.termos([('gaia-memory','Gaia Memory','Gaia Memory','aparelho em forma de pen drive que dá poderes'),('dopant-t','Dopant','Dopant','criminoso com poder de uma Gaia Memory'),('double-driver','Double Driver','Double Driver','o cinto para virar W'),('w-t','Kamen Rider W','Kamen Rider W','Shotaro e Philip combinados'),('accel-t','Kamen Rider Accel','Kamen Rider Accel','a forma de Ryu Terui'),('skull-t','Kamen Rider Skull','Kamen Rider Skull','a antiga forma de Sokichi'),('eternal-t','Kamen Rider Eternal','Kamen Rider Eternal','a forma de Katsumi Daido'),
 ('cyclone-t','Kamen Rider Cyclone','Kamen Rider Cyclone','a forma de Philip no romance'),('fangjoker','FangJoker','W FangJoker','uma forma de W'),('cyclonejoker','CycloneJoker','CycloneJoker','uma forma de W'),('heatmetal','HeatMetal','HeatMetal','uma forma de W'),('lunatrigger','LunaTrigger','LunaTrigger','uma forma de W'),('museu-t','Museu','Museum','a organização por trás das Memories'),('sonozaki-t','família Sonozaki','Sonozaki Family','os vendedores de Memories'),('fundacao-x-t','Fundação X','Foundation X','grupo antagonista'),
 ('wind-wave','Wind Wave','Wind Wave','rádio fictícia da série'),('fuuto-pi','Fuuto PI','Fuuto PI','a continuação em mangá'),('lost-driver','Lost Driver','Lost Driver','o cinto que Philip deixa a Shotaro'),('xtreme','Xtreme Memory','Xtreme Memory','a Memory que refaz o corpo de Philip'),('weather','Weather Memory','Weather Memory','a Memory de Isaka'),('nasca','Nasca Memory','Nasca Memory','a Memory que Saeko toma')],[S,LC])
regras(L,{'sobrenatural':'em parte: as Gaia Memories guardam o poder da consciência da Terra; Philip renasce como humano de dados','fonte-do-poder':'as Gaia Memories inseridas num cinto, como o Double Driver',
 'aquisicao':'comprando ou recebendo uma Gaia Memory; os Riders usam Memories purificadas e cintos próprios','custo':'o uso sem limite enlouquece e pode matar quem usa','limites':'a fonte não diz como a purificação afeta as Memories de Philip; o perigo vem do uso sem limite',
 'quem-pode':'qualquer um que tenha uma Memory e um cinto, até o gato Mick','heranca':'Shotaro herda a agência e o chapéu de Sokichi; Philip é o filho dos Sonozaki','tecnologia':'Gaia Memories, Double Driver, Lost Driver e a fabricação em série de Memories artificiais',
 'morte':'Raito morre e volta como humano de dados; Wakana deixa de existir para refazer Philip; Sokichi, Ryubee, Kirihiko e Saeko morrem','tempo-e-dimensoes':'a fonte não descreve viagem no tempo; existe a consciência da Terra','divindades':'a fonte não descreve deuses; o Museu busca o Gaia Impact','especies':'humanos, Dopants e humanos de dados'},[S,LC])
L.nomeados(22); L.fechar()
