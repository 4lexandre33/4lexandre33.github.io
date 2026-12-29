# Lote Mouse (CE-D31). Mangá de Satoru Akahori e Hiroshi Itaba como continuidade principal; anime de 2003, romance e prelúdio como secundárias.
# Comédia de ladrão com fanservice pesado: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia, TV Tropes e Anime News Network.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-mouse'; TT='tvtropes-mouse'; ANN='ann-mouse'
L=Lote('mouse','ladrao-fantasma',W)
L.src(W,'Mouse (manga) — Wikipedia','https://en.wikipedia.org/wiki/Mouse_(manga)')
L.src(TT,'Mouse — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Anime/Mouse')
L.src(ANN,'Mouse (manga) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=6881')
L.era('era-linhagem','Quatrocentos anos de ladrões','antes-da-obra',1,'por 400 anos uma família de ladrões rouba dinheiro e bens valiosos, sobretudo os que foram roubados antes',W)
L.era('era-sorata','O novo Mouse','obra',2,'o professor de arte Sorata Muon assume o nome de Mouse',[ANN,W])
L.plano('japao','Japão de hoje','a Escola Yamanoue e os museus da cidade',W)
L.lei('lei-aviso','o ladrão que escapa','a polícia não consegue deter Mouse',W)
L.esp('humano','humano',None,[W])
L.sis('ladrao-fantasma','o ladrão fantasma Mouse','habilidade',['o título de Mouse passa pela família Muon','três assistentes ligadas à casa Muon ajudam nos roubos','cada uma tem uma especialidade'],['nenhum poder sobrenatural'],['Mouse','assistente','especialista'],[W,TT])
for i,n in [('escola','a Escola Yamanoue'),('museu','o museu'),('casa-muon','a casa Muon'),('delegacia','a polícia'),('cofre','o cofre do alvo')]: L.lugar(i,n,None,f=[W,TT])
for i,n,lid in [('muon','casa Muon',['sorata']),('policia','polícia',['onizuka'])]: L.org(i,n,None,lid,[W,TT])
L.fem=set('mei yayoi hazuki machiko'.split())
p=L.p
p('sorata','Sorata Muon','protagonista',['muon'],['roubo','disfarce'],tracos=['professor de arte tímido que é o ladrão Mouse','herdeiro de uma linhagem de ladrões de quatro séculos'],f=[W,ANN,TT])
p('mei','Mei Momozono','aliada',['muon'],['computação e física'],tracos=['colega de Sorata na escola e assistente nos roubos'],f=[W,TT])
p('yayoi','Yayoi Kuribayashi','aliada',['muon'],['biologia'],f=[W,TT]); p('hazuki','Hazuki Kakio','aliada',['muon'],['luta e esportes'],f=[W,TT])
p('fuyuharu','Fuyuharu Momozono','neutro',[],[],f=W); p('machiko','Machiko Tsukioka','neutra',[],[],f=W); p('onizuka','Heitaro Onizuka','rival',['policia'],[],f=W)
L.arco('arco-roubos','Os roubos de Mouse',1,'manga',[],f=[W,TT])
ev=L.ev
ev('ev-linhagem','a família Muon passa 400 anos roubando bens valiosos, sobretudo os roubados antes',1,'era-linhagem',None,['sorata'],'casa-muon',gat=['papel-herdado','heranca'],f=W)
ev('ev-assume','Sorata, jovem professor de arte, assume o nome de Mouse',10,'era-sorata','arco-roubos',['sorata'],'escola',causas=['ev-linhagem'],gat=['identidade-dupla','papel-herdado'],f=ANN)
ev('ev-museu','no episódio piloto, Mouse rouba não só um crânio de ouro mas o museu inteiro',11,'era-sorata','arco-roubos',['sorata','mei','yayoi','hazuki'],'museu',causas=['ev-assume'],gat=['roubo','primeira-vitoria'],f=W)
ev('ev-assistentes','Mei, Yayoi e Hazuki são apresentadas como assistentes ligadas à casa Muon',12,'era-sorata','arco-roubos',['mei','yayoi','hazuki','sorata'],'casa-muon',causas=['ev-museu'],gat=['grupo-formado','divida'],f=[W,TT])
ev('ev-aviso','a polícia tenta deter Mouse e falha',13,'era-sorata','arco-roubos',['sorata','onizuka'],'delegacia',causas=['ev-assistentes'],gat=['desafio-de-rival','carta-ou-mensagem'],f=W)
ev('ev-companheiro','"Mouse não abandona um companheiro": ele arrisca tudo para salvar uma assistente',14,'era-sorata','arco-roubos',['sorata','mei'],'cofre',causas=['ev-aviso'],gat=['membro-capturado','juramento'],incerto=True,f=W)
ev('ev-imortal','um caso envolve um "homem imortal"',15,'era-sorata','arco-roubos',['sorata'],'cofre',causas=['ev-companheiro'],gat=['misterio'],f=W)
g=L.gat
g('ladrao-herdeiro','o ladrão herdeiro',3,'um professor tímido herda o título de ladrão lendário da família',['identidade-dupla','papel-herdado'],['ev-assume'])
g('roubo-impossivel','o roubo impossível',3,'o ladrão rouba não só a joia mas o prédio inteiro',['roubo','primeira-vitoria'],['ev-museu'])
g('aviso-antes-do-roubo','o aviso antes do roubo',3,'a polícia persegue o ladrão e sempre falha',['desafio-de-rival','carta-ou-mensagem'],['ev-aviso'])
g('equipe-de-especialistas','a equipe de especialistas',3,'cada assistente traz uma especialidade ao roubo',['grupo-formado','divida'],['ev-assistentes'])
g('nao-abandona','não abandonar ninguém',3,'o líder arrisca tudo para não deixar uma companheira para trás',['membro-capturado','juramento'],['ev-companheiro'])
L.entrada('professor-novo','ser professor novo na Escola Yamanoue',['insercao','reencarnacao'],'ev-assume')
L.entrada('corpo-de-sorata','ser Sorata quando assume o nome de Mouse',['transmigracao'],'ev-assume',corpo='sorata')
L.entrada('detetive','ser policial atrás de Mouse',['insercao','transmigracao'],'ev-aviso',corpo='onizuka')
for i,t,o,d,f in [('mouse-t','Mouse','Mouse','o título do ladrão',W),('kaito','ladrão fantasma','phantom thief','o tipo de ladrão',TT),('400-anos','400 anos','400 years','a idade da linhagem',W),('cranio','crânio de ouro','Golden Skull','o alvo do piloto',W),('museu-t','museu','museum','o que Mouse rouba inteiro',W),
 ('yamanoue','Escola Yamanoue','Yamanoue School','onde Sorata ensina',W),('arte','professor de arte','art teacher','a fachada de Sorata',W),('assistentes-t','assistentes','assistants','Mei, Yayoi e Hazuki',TT),('casa-muon-t','casa Muon','house Muon','a família de Sorata',W),('fuga-t','fuga','escape','Mouse sempre escapa',W),
 ('akahori','Satoru Akahori','Satoru Akahori','o roteirista',W),('itaba','Hiroshi Itaba','Hiroshi Itaba','o desenhista',W),('young-animal','Young Animal','Young Animal','a revista',W),('hakusensha','Hakusensha','Hakusensha','a editora',W),('deen','Studio Deen','Studio Deen','o estúdio do anime',W),
 ('media-blasters','Media Blasters','Media Blasters','a licenciadora',W),('bakumatsu','Mouse Bakumatsu-den','Mouse Bakumatsu-den','o prelúdio de 2005',W),('romance','romance de Gō Zappa','novel','o livro de 2003',W),('14-volumes','14 volumes','14 volumes','o tamanho do mangá',TT),('steal','Steal','Steal','o nome dos episódios',W),
 ('biologia-t','biologia','biology','a especialidade de Yayoi',W),('fisica','computação e física','computer and physics','a especialidade de Mei',W),('luta','luta e esportes','combat and sports','a especialidade de Hazuki',W),('besouro','besouro-veado','stag beetle','o medo de Sorata',W),('imortal','homem imortal','Undying Man','tema de um episódio',W),
 ('companheiro','companheiro','comrade','"Mouse não abandona um companheiro"',W),('policia-t','polícia','authorities','quem persegue Mouse',W),('cavalheiro','ladrão cavalheiro','gentleman thief','o estilo de Mouse',TT),('seinen','seinen','seinen','a demografia',W),('15-minutos','15 minutos','15-minute','a duração dos episódios',TT)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia de ladrão sem nada sobrenatural',W)
R('fonte-do-poder','a habilidade de Sorata e as especialidades das assistentes',[W,TT],sistemas=['ladrao-fantasma'])
R('aquisicao','herdando o título da família e treinando',W)
R('custo','a fonte não registra custo formal',W)
R('limites','a fonte não registra limites; Mouse sempre escapa da polícia',W)
R('quem-pode','quem segue a tradição de 400 anos da família Muon',W)
R('heranca','o título de Mouse passa na família há 400 anos',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva, como no mundo real',W)
R('tempo-e-dimensoes','não há viagem no tempo',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"mouse","formato":1,"nome":"Mouse","criadores":["Satoru Akahori","Hiroshi Itaba"],"generos":["acao","comedia"],"tags":["ladrao","dupla-identidade","ecchi"],
 "obras":[{"id":"manga","titulo":"Mouse (mangá, 14 volumes)","tipo":"manga","anos":"1999–2004","cont":"manga"},{"id":"anime","titulo":"Mouse (anime, 12 episódios)","tipo":"anime","anos":"2003","cont":"anime"},{"id":"romance","titulo":"Mouse (romance)","tipo":"livro","anos":"2003","cont":"manga"},{"id":"bakumatsu","titulo":"Mouse Bakumatsu-den (prelúdio)","tipo":"manga","anos":"2005","cont":"manga"}],
 "continuidades":[{"id":"manga","nome":"mangá, romance e prelúdio","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"muda as cores dos uniformes das assistentes"}}],
 "referencias":{"arcos":["Os roubos de Mouse"],"fonte":W,"personagensNomeados":7,"personagensNomeadosNota":"Wikipedia"}})
