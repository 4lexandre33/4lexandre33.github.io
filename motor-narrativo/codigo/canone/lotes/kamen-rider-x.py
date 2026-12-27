# Lote Kamen Rider X (1974) (CB-D17). Fonte: Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-x'
L=KRL('kamen-rider-x','Kamen Rider X',S,'https://en.wikipedia.org/wiki/Kamen_Rider_X','Kamen Rider X — Wikipedia','showa','1974')
L.plano('japao-god','Japão sob a filial da G.O.D.','a G.O.D., apoiada por nações estrangeiras, age no Japão',S)
L.lei('kaizorg','Kaizorg','ciborgue feito para exploração marinha, o tipo de X',S)
L.esp('ciborgue','ciborgue',None,S)
L.sis('poderes-kamen-rider-x','corpo Kaizorg','força de ciborgue',['Keisuke vira X por cirurgia com a última tecnologia do pai'],['a Estação Jin se autodestrói para que Keisuke não dependa dela'],[],S)
lugares(L,['Japão','Tóquio','Estação Jin','Universidade Johoku','café de Tobei','base secreta da G.O.D.','mansão assombrada','pântano dos cadáveres'],S)
for i,n,l in [('god','G.O.D. (Governo das Trevas)',['noroi']),('interpol','Interpol',None),('agentes-god','Agentes de Guerra da G.O.D.',None)]: L.org(i,n,None,l,S)
L.fem=set('ryoko kiriko chiko mako sayoko'.split())
L.elenco([('keisuke','Keisuke Jin (Kamen Rider X)','herói',[],'ciborgue'),('keitaro','Keitaro Jin','aliado',[]),('ryoko','Ryoko Mizuki','aliado',['god'],'ciborgue'),('kiriko','Kiriko Mizuki','aliado',['interpol']),('tobei','Tobei Tachibana','aliado',[]),('chiko','Chiko','aliado',[]),('mako','Mako','aliado',[]),('comandante-god','Comandante-Geral da G.O.D.','vilão',['god']),
 ('apollogeist','Apollogeist','vilão',['god'],'ciborgue'),('king-dark','King Dark','vilão',['god'],'ciborgue'),('noroi','Dr. Noroi','vilão',['god']),('atlas','Atlas Braço-Forte','vilão',['god'],'ciborgue'),('hercules','Hércules','vilão',['god'],'ciborgue'),('sayoko','Sayoko','aliado',[]),('kibara','Kibara','neutro',[]),('hayato','Hayato Ichimonji (Kamen Rider 2)','herói',[],'ciborgue'),('shiro','Shiro Kazami (Kamen Rider V3)','herói',[],'ciborgue')],S)
L.linha('X contra a G.O.D.',[
 ('ev-ataque','a G.O.D. ataca o cientista de robótica Keitaro Jin e o filho Keisuke e rouba a tecnologia do pai',['keitaro','keisuke','comandante-god'],['reliquia-roubada','ameaca-a-familia']),
 ('ev-x','Keitaro recusa entrar na G.O.D., é ferido de morte e, com as últimas forças, reconstrói Keisuke como o ciborgue X',['keitaro','keisuke'],['morte-do-mentor','despertar-de-poder'],'estacao-jin',[('keitaro','vivo',False)]),
 ('ev-vinganca','Keisuke jura vingar o pai e começa a lutar contra os monstros da filial japonesa da G.O.D.',['keisuke'],['juramento-de-vinganca']),
 ('ev-kiriko','a agente da Interpol Kiriko Mizuki morre protegendo Keisuke de uma flecha de Atlas Braço-Forte',['kiriko','atlas','keisuke'],['sacrificio-por-ele'],None,[('kiriko','vivo',False)]),
 ('ev-ryoko','Ryoko, gêmea de Kiriko, se infiltra na G.O.D., vira ciborgue e é destruída pelo general depois de salvar uma criança',['ryoko','atlas','comandante-god'],['espiao-no-grupo','morte-do-amor'],'base-secreta-da-g-o-d',[('ryoko','vivo',False)]),
 ('ev-apollogeist','Apollogeist, chefe de segurança da G.O.D., perde para o Finishing Kick de X e se destrói com a Bomba de Braço',['apollogeist','keisuke'],['rival-mais-forte','primeira-vitoria'],None,[('apollogeist','vivo',False)]),
 ('ev-apollogeist-volta','dois doutores da G.O.D. revivem Apollogeist, que é destruído de novo pelo X Kick',['apollogeist','keisuke'],['inimigo-volta'],None,[('apollogeist','vivo',True),('apollogeist','vivo',False)]),
 ('ev-king-dark','King Dark, líder da G.O.D., aparece e zomba de X; é destruído por uma autodestruição acionada pelo Dr. Noroi',['king-dark','noroi','keisuke'],['lider-cai','traicao-da-organizacao'],None,[('king-dark','vivo',False)]),
 ('ev-noroi','o Dr. Noroi, o verdadeiro líder, é atingido pelo Ridol Whip e morre na destruição de King Dark',['noroi','keisuke'],['identidade-do-vilao','primeira-vitoria'],None,[('noroi','vivo',False)]),
 ('ev-cinco-riders','X se une aos outros Riders para deter a G.O.D. e seus monstros revividos',['keisuke','hayato','shiro'],['aliado-improvavel','grupo-formado'],'toquio')],S)
g=L.gat
g('pai-cientista','o pai cientista',3,'o pai inventor morre e transforma o filho no herói com o último trabalho dele',['morte-do-mentor','heranca'],['ev-x'])
g('irmas-gemeas','as irmãs gêmeas',3,'uma gêmea morre pelo herói e a outra se infiltra no inimigo para vingá-la',['espiao-no-grupo','sacrificio-por-ele'],['ev-kiriko','ev-ryoko'])
g('rival-revivido','o rival revivido',3,'o inimigo mais forte é derrotado, revivido e derrotado de novo',['inimigo-volta','rival-mais-forte'],['ev-apollogeist','ev-apollogeist-volta'])
g('lider-falso','o líder falso',3,'o chefe aparente é só fachada para o verdadeiro líder',['identidade-do-vilao'],['ev-king-dark','ev-noroi'])
g('riders-reunidos','os Riders reunidos',3,'heróis de séries anteriores voltam para ajudar o novo',['aliado-improvavel','grupo-formado'],['ev-cinco-riders'])
L.entrada('aluno-johoku','ser estudante da Universidade Johoku e frequentar o café de Tobei',['insercao','reencarnacao'],'ev-vinganca')
L.entrada('agente-interpol','ser agente da Interpol ao lado das irmãs Mizuki',['insercao'],'ev-kiriko')
L.entrada('corpo-de-keisuke','ser Keisuke Jin antes do ataque da G.O.D.',['transmigracao'],'ev-ataque',corpo='keisuke')
L.termos([('god-t','G.O.D.','G.O.D.','a organização do mal'),('governo-trevas','Governo das Trevas','Government of Darkness','o nome completo da G.O.D.'),('kaizorg-t','Kaizorg','Kaizorg','ciborgue de exploração marinha'),('apollo-change','Apollo Change','Apollo Change','o grito de transformação de Apollogeist'),('geist-cutter','Geist Cutter','Geist Cutter','o escudo de Apollogeist'),('apollo-shot','Apollo Shot','Apollo Shot','a arma de Apollogeist'),('bomba-braco','Bomba de Braço','Arm Bomb','o dispositivo de autodestruição de Apollogeist'),
 ('apollo-magnum','Apollo Magnum','Apollo Magnum','a baioneta de Apollogeist revivido'),('x-kick','X Kick','X Kick','o golpe que destrói Apollogeist revivido'),('finishing-kick','Finishing Kick','Finishing Kick','o golpe da primeira vitória sobre Apollogeist'),('ridol','Ridol Whip','Ridol Whip','a arma com que X atinge Noroi'),('agentes-t','Agentes de Guerra','G.O.D. Warfare Agents','soldados de lança, pistola e metralhadora'),('estacao-jin-t','Estação Jin','Jin Station','o laboratório com a mente copiada de Keitaro'),('autodestruicao','autodestruição','self-destruct function','o fim de King Dark'),
 ('fitas','fitas que se autodestroem','taped messages','como o Comandante-Geral dá ordens'),('interpol-t','Interpol','Interpol','a polícia internacional das gêmeas'),('cinco-riders','Cinco Riders','Five Riders','a equipe do crossover'),('aranha-sombria','Operação Aranha Sombria','Dark Spider Operation','plano da G.O.D. no episódio 3'),('menina-esper','menina esper','Esper girl','criança psíquica alvo da G.O.D.'),('serie-kr','série Kamen Rider','Kamen Rider Series','a franquia a que X pertence'),('king-dark-t','King Dark','King Dark','o líder aparente da G.O.D.')],S)
regras(L,{'sobrenatural':'não; os poderes vêm de robótica e cirurgia de ciborgue; há uma menina esper com poderes psíquicos','fonte-do-poder':'a cirurgia de ciborgue com a última tecnologia de robótica de Keitaro Jin',
 'aquisicao':'Keisuke é transformado pelo pai moribundo; Ryoko vira ciborgue ao se infiltrar na G.O.D.','custo':'Keisuke perde o pai, e a Estação Jin se autodestrói para que ele não dependa dela','limites':'a fonte não descreve as habilidades e fraquezas de X em detalhe',
 'quem-pode':'quem passa pela cirurgia de ciborgue, seja Rider ou monstro','heranca':'a mente de Keitaro foi copiada na Estação Jin; X carrega a tecnologia do pai','tecnologia':'ciborgues de exploração marinha, fitas de ordens que se autodestroem e a autodestruição de King Dark',
 'morte':'Apollogeist é revivido por doutores da G.O.D. e morre de novo; as outras mortes são definitivas','tempo-e-dimensoes':'a fonte não descreve viagem no tempo nem outras dimensões','divindades':'não há deuses; o nome G.O.D. é a sigla de Governo das Trevas','especies':'humanos e ciborgues'},S)
L.nomeados(17); L.fechar()
