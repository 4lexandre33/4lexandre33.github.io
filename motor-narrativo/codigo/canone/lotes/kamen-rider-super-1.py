# Lote Kamen Rider Super-1 (1980–1981) (CB-D21). Fonte: Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-super-1'
L=KRL('kamen-rider-super-1','Kamen Rider Super-1',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Super-1','Kamen Rider Super-1 — Wikipedia','showa','1980–1981')
L.plano('nebulosa-b26','Nebulosa Escura B-26','origem do Reino Dogma',S)
L.lei('corpo-espacial','corpo para o espaço','a cirurgia de Kazuya foi feita para ele sobreviver no espaço sem traje',S)
L.esp('ciborgue','ciborgue',None,S)
L.sis('poderes-kamen-rider-super-1','corpo de ciborgue espacial e as Cinco Mãos','poderes de Super Rider',['a cirurgia permite sobreviver no espaço','o mestre Genkai ensina o Punho Shaolin Sekishin'],['um episódio se chama "A troca das Cinco Mãos é impossível"'],[],S)
lugares(L,['Estados Unidos','Japão','vila Yamabiko','Terra Dourada do Dogma','Cemitério dos Monstros','farol','zoológico','Mansão Ninho de Aranha'],S)
for i,n,l in [('dogma','Reino Dogma',['terror-macro']),('jin-dogma','Jin Dogma',['demon']),('guardas-dogma','Guarda-costas Dogma',None),('esquadrao-junior','Esquadrão Rider Júnior',None)]: L.org(i,n,None,l,S)
L.fem=set('yokai witch harumi masako michiru'.split())
L.elenco([('kazuya','Kazuya Oki (Kamen Rider Super-1)','herói',[],'ciborgue'),('terror-macro','Imperador Terror Macro (Kaiser Crow)','vilão',['dogma']),('megirl','General Megirl (Death Buffalo)','vilão',['dogma']),('demon','Marechal Demon (Satan Snake)','vilão',['jin-dogma']),('yokai','Princesa Yokai (Satan Doll)','vilão',['jin-dogma']),('onibi','Comandante Onibi (Onibibinba)','vilão',['jin-dogma']),('ghost','Doutor Ghost (Gold Ghost)','vilão',['jin-dogma']),('witch','Oficial Witch (Majoringa)','vilão',['jin-dogma']),
 ('genkai','Mestre Genkai','aliado',[]),('henry','Professor Henry','aliado',[]),('tani','Genjiro Tani','neutro',[]),('choro','Masao "Choro" Kozuka','aliado',[]),('harumi','Harumi Kusanami','aliado',[]),('ryo','Ryo Kusanami','aliado',[]),('benkei','Benkei','aliado',[]),('masako','Masako Mizunuma','aliado',[]),('michiru','Michiru Ishikawa','aliado',[]),('jiro','Jiro Tanihara','neutro',[])],S)
L.linha('Super-1 contra o Dogma',[
 ('ev-voluntario','Kazuya Oki se oferece para uma cirurgia cibernética num programa espacial americano, para viver no espaço sem traje; recebe o codinome Super-1',['kazuya','henry'],['despertar-de-poder'],'estados-unidos'),
 ('ev-ataque','o Reino Dogma ataca a base antes da partida e mata os cientistas; só Kazuya escapa',['kazuya','terror-macro'],['massacre-da-familia','ataque-surpresa'],'estados-unidos'),
 ('ev-genkai','jurando vingança, Kazuya volta ao Japão e treina o Punho Shaolin Sekishin com o mestre Genkai',['kazuya','genkai'],['juramento-de-vinganca','treino-com-mestre'],'japao'),
 ('ev-super-1','ele se transforma em Kamen Rider Super-1 e enfrenta o Reino Dogma',['kazuya'],['identidade-dupla']),
 ('ev-megirl','o General Megirl perde os subordinados, vira Death Buffalo e é destruído pelo Super Rider Spark Kick',['megirl','kazuya'],['lider-cai'],None,[('megirl','vivo',False)]),
 ('ev-terror-macro','o Imperador Terror Macro vira Kaiser Crow e é destruído pelo Moon Surface Kick; o Reino Dogma cai',['terror-macro','kazuya'],['lider-cai','primeira-vitoria'],None,[('terror-macro','vivo',False)]),
 ('ev-jin-dogma','surge o Jin Dogma, sob o Marechal Demon',['demon','yokai','onibi','ghost','witch'],['inimigo-volta']),
 ('ev-demon','sem servos, o Marechal Demon vira Satan Snake e é destruído pela Espada Relâmpago',['demon','kazuya'],['lider-cai'],None,[('demon','vivo',False)]),
 ('ev-quatro','a Princesa Yokai, o Comandante Onibi, o Doutor Ghost e a Oficial Witch são destruídos um a um',['yokai','onibi','ghost','witch','kazuya'],['primeira-vitoria'],None,[('yokai','vivo',False),('onibi','vivo',False),('ghost','vivo',False),('witch','vivo',False)]),
 ('ev-espaco','no último episódio, Kazuya deixa a Terra rumo ao espaço',['kazuya'],['partida-de-alguem','viagem-obrigatoria'])],S)
g=L.gat
g('astronauta-ciborgue','o astronauta ciborgue',3,'um corpo feito para explorar o espaço vira arma contra uma organização',['despertar-de-poder'],['ev-voluntario','ev-super-1'])
g('base-destruida','a base destruída',3,'o inimigo mata todos os cientistas, e só o herói escapa',['massacre-da-familia','juramento-de-vinganca'],['ev-ataque'])
g('mestre-marcial','o mestre de artes marciais',3,'o herói aprende uma arte marcial para completar o poder',['treino-com-mestre'],['ev-genkai'])
g('formas-finais','as formas finais',3,'cada chefe revela a forma monstruosa final antes de cair',['lider-cai','rival-mais-forte'],['ev-megirl','ev-terror-macro','ev-demon'])
g('reino-sucessor','o reino sucessor',3,'caído o primeiro inimigo, outro surge dos restos',['inimigo-volta'],['ev-jin-dogma'])
L.entrada('discipulo-genkai','ser outro discípulo do mestre Genkai',['insercao','reencarnacao'],'ev-genkai')
L.entrada('esquadrao-junior-e','ser criança do Esquadrão Rider Júnior',['insercao','reencarnacao'],'ev-jin-dogma')
L.entrada('corpo-de-kazuya','ser Kazuya Oki antes da cirurgia',['transmigracao'],'ev-voluntario',corpo='kazuya')
L.termos([('super-1-t','Super-1','Super-1','o codinome de Kazuya'),('dogma-t','Reino Dogma','Dogma Kingdom','organização que quer dominar a Terra com ciborgues'),('jin-dogma-t','Jin Dogma','Jin Dogma','a sucessora do Reino Dogma'),('lutadores-dogma','Lutadores Dogma','Dogma Fighters','soldados do Reino Dogma'),('lutadores-jin','Lutadores Jin','Jin Fighters','soldados do Jin Dogma'),('guardas-t','Guarda-costas Dogma','Dogma Bodyguards','guarda de elite de Terror Macro'),('sekishin','Punho Shaolin Sekishin','Sekishin Shaolin Fist','a arte marcial de Kazuya'),
 ('espada-relampago','Espada Relâmpago','Lightning Sword','destrói Satan Snake e Majoringa'),('cinco-maos','Cinco Mãos','Five Hands','ligadas ao sistema de transformação'),('baika','técnica da flor de ameixa','Baika','técnica mortal do episódio 13'),('moon-kick','Super Rider Moon Surface Kick','Super Rider Moon Surface Kick','o golpe final contra Kaiser Crow'),('spark-kick','Super Rider Spark Kick','Super Rider Spark Kick','o golpe final contra Death Buffalo'),('horizon-kick','Super Rider Horizon Kick','Super Rider Horizon Kick','contra Satan Doll e Onibibinba'),('sky-continual','Sky Continual Kick','Sky Continual Kick','contra Gold Ghost'),
 ('kaiser-crow','Kaiser Crow','Kaiser Crow','forma final de Terror Macro'),('death-buffalo','Death Buffalo','Death Buffalo','forma final de Megirl'),('satan-snake','Satan Snake','Satan Snake','forma final de Demon'),('matagi','Matagi','Matagi','tribo da montanha do filme'),('fortaleza-dragao','Fortaleza do Dragão Voador','Flying Dragon Fortress','fortaleza sagrada roubada no filme'),('esquadrao-t','Esquadrão Rider Júnior','Junior Rider Squad','crianças que ajudam no episódio 24'),('baraga','Baraga','Baraga','o cavalo de Megirl')],S)
regras(L,{'sobrenatural':'em parte: a base é a cirurgia de ciborgue, mas o Jin Dogma tem uma feiticeira, a Oficial Witch','fonte-do-poder':'a cirurgia cibernética feita para o espaço e a transformação de Super Rider, completada pelo treino marcial',
 'aquisicao':'Kazuya se oferece para a cirurgia do programa espacial e depois treina com o mestre Genkai','custo':'os cientistas da base morrem no ataque do Dogma','limites':'a fonte não especifica; um episódio sugere que a troca das Cinco Mãos pode falhar',
 'quem-pode':'quem recebeu a cirurgia espacial; o Dogma também usa ciborgues','heranca':'a fonte não descreve herança de poderes','tecnologia':'cirurgia cibernética para o espaço e as Cinco Mãos ligadas à transformação',
 'morte':'definitiva para os chefes do Dogma e do Jin Dogma','tempo-e-dimensoes':'a fonte não descreve viagem no tempo; o Dogma vem da Nebulosa Escura B-26','divindades':'a fonte não descreve deuses','especies':'humanos e ciborgues'},S)
L.nomeados(18); L.fechar()
