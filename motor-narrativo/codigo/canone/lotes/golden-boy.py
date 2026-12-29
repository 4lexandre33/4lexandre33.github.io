# Lote Golden Boy (CE-D12). Mangá de Tatsuya Egawa como continuidade principal; OVA de 1995–1996 como secundária.
# Comédia erótica: só fatos de enredo, sem nada sexualizado; Naoko é adolescente: sem descrição física.
# Fontes: Wikipedia, Anime News Network e TV Tropes.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-golden-boy'; ANN='ann-golden-boy'; TT='tvtropes-golden-boy'
L=Lote('golden-boy','estudo',W)
L.src(W,'Golden Boy (manga) — Wikipedia','https://en.wikipedia.org/wiki/Golden_Boy_(manga)')
L.src(ANN,'Golden Boy (OAV) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=373')
L.src(TT,'Golden Boy — TV Tropes','https://www.tvtropes.org/pmwiki/pmwiki.php/Manga/GoldenBoy')
L.era('era-todai','A Universidade de Tóquio','antes-da-obra',1,'Kintaro cumpre todo o curso de Direito da Universidade de Tóquio e sai antes de se formar',[ANN,W])
L.era('era-estrada','O estudante andarilho','obra',2,'aos 25 anos, Kintaro roda o Japão de bicicleta fazendo bicos para aprender',W)
L.plano('japao','Japão dos anos 1990','cidades e empregos por onde Kintaro passa',W)
L.lei('lei-comum','mundo comum','não há nada sobrenatural; Kintaro aprende tudo pela prática',W)
L.esp('humano','humano',None,[W])
L.sis('estudo','o "estudo" de Kintaro','habilidade',['Kintaro anota tudo e aprende cada ofício muito rápido','cada emprego é uma "lição"'],['nenhum poder sobrenatural'],['freeter','estudante andarilho'],[W,ANN])
for i,n in [('empresa','a empresa de software de mulheres'),('campanha','o comitê de campanha do candidato a prefeito'),('restaurante','o restaurante de Noriko'),('piscina','a piscina de Ayuko'),('estrada','as estradas de Reiko'),('estudio','o estúdio de animação')]: L.lugar(i,n,None,f=[W,TT])
for i,n,lid in [('empresa-o','empresa de software',['presidente']),('estudio-o','estúdio de animação',['chie'])]: L.org(i,n,None,lid,[TT,ANN])
L.fem=set('presidente naoko noriko ayuko reiko chie yuka'.split())
p=L.p
p('kintaro','Kintaro Oe','protagonista',[],['aprender rápido'],tracos=['freeter de 25 anos, gênio que largou a faculdade','anda de bicicleta pelo Japão em busca de conhecimento'],f=[W,ANN])
p('presidente','a Presidente','neutra',['empresa-o'],[],tracos=['dona de uma empresa de software só de mulheres'],f=[W,TT])
p('naoko','Naoko Katsuda','neutra',[],[],tracos=['filha adolescente do candidato a prefeito; Kintaro dá aulas de matemática a ela'],f=[W,ANN])
p('noriko','Noriko','neutra',[],[],tracos=['dá refeições à equipe no último episódio'],f=[W,TT])
p('ayuko','Ayuko Hayami','neutra',[],['natação'],tracos=['treinadora de natação, ex-atleta olímpica'],f=[W,TT])
p('reiko','Reiko Terayama','neutra',[],['moto'],f=[ANN,TT]); p('chie','Chie','neutra',['estudio-o'],[],f=ANN); p('yuka','Yuka Kanzaki','neutra',[],[],f=ANN)
for a,(i,n) in enumerate([('arco-licoes','As lições'),('arco-estudio','O estúdio de animação')]): L.arco(i,n,a+1,'manga',[],f=[W,TT])
ev=L.ev
ev('ev-todai','Kintaro cumpre o curso de Direito em Tóquio e some antes da formatura',1,'era-todai',None,['kintaro'],'estrada',gat=['exame-ou-prova','fuga-de-casa'],f=[ANN,W])
ev('ev-software','Kintaro vira faxineiro numa empresa de software de mulheres; um acidente elétrico ameaça a empresa e ele usa o que aprendeu de programação',10,'era-estrada','arco-licoes',['kintaro','presidente'],'empresa',causas=['ev-todai'],gat=['acidente','despertar-na-crise'],f=[ANN,W])
ev('ev-campanha','trabalhando na campanha de um candidato a prefeito, Kintaro dá aulas à filha dele, Naoko',11,'era-estrada','arco-licoes',['kintaro','naoko'],'campanha',causas=['ev-software'],gat=['crianca-sob-cuidado','eleicao-ou-sucessao'],f=W)
ev('ev-noriko','Kintaro passa pelo restaurante de Noriko',12,'era-estrada','arco-licoes',['kintaro','noriko'],'restaurante',causas=['ev-campanha'],gat=['encontro'],f=[W,ANN])
ev('ev-natacao','Kintaro desafia Ayuko para uma corrida a nado antes de saber nadar',13,'era-estrada','arco-licoes',['kintaro','ayuko'],'piscina',causas=['ev-noriko'],gat=['desafio-de-rival','treino-com-mestre'],f=W)
ev('ev-ayuko','depois que Kintaro vai embora, Ayuko percebe que treinar crianças com rigidez não é o melhor jeito',14,'era-estrada','arco-licoes',['ayuko'],'piscina',causas=['ev-natacao'],gat=['amadurecimento'],f=TT)
ev('ev-reiko','Kintaro conhece Reiko, que anda de moto',20,'era-estrada','arco-estudio',['kintaro','reiko'],'estrada',causas=['ev-ayuko'],gat=['encontro'],f=ANN)
ev('ev-estudio','Kintaro trabalha num estúdio de animação em crise de prazo',21,'era-estrada','arco-estudio',['kintaro','chie'],'estudio',causas=['ev-reiko'],gat=['tempo-se-esgotando'],f=[TT,ANN])
ev('ev-reuniao','Naoko e uma amiga cobrem uma dubladora que desistiu; Noriko alimenta a equipe; Ayuko dá filmagens de natação; Reiko leva os rolos de moto',22,'era-estrada','arco-estudio',['naoko','noriko','ayuko','reiko','kintaro'],'estudio',causas=['ev-estudio'],gat=['reencontro','grupo-formado'],f=TT)
ev('ev-entrega','a equipe entrega o trabalho a tempo, e Kintaro parte de novo',23,'era-estrada','arco-estudio',['kintaro','presidente'],'estudio',causas=['ev-reuniao'],gat=['partida-de-alguem','primeira-vitoria'],incerto=True,f=TT)
ev('ev-entretenimento','na sequência Golden Boy II, Kintaro encara o mundo do entretenimento',24,'era-estrada','arco-estudio',['kintaro'],'estudio',causas=['ev-entrega'],cont='sequencia',gat=['mundo-novo'],f=W)
g=L.gat
g('genio-andarilho','o gênio andarilho',3,'um gênio larga a faculdade e roda o país aprendendo cada ofício',['fuga-de-casa','exame-ou-prova'],['ev-todai'])
g('faxineiro-salva','o faxineiro que salva a empresa',3,'o faxineiro usa o que aprendeu escondido para salvar a empresa',['acidente','despertar-na-crise'],['ev-software'])
g('desafio-sem-saber','o desafio sem saber',3,'o herói desafia a campeã antes de aprender o esporte',['desafio-de-rival','treino-com-mestre'],['ev-natacao'])
g('todas-voltam','todas voltam',3,'as pessoas que ele ajudou voltam juntas para ajudá-lo',['reencontro','grupo-formado'],['ev-reuniao'])
g('partir-de-novo','partir de novo',3,'ao fim de cada lição, ele vai embora antes que o prendam',['partida-de-alguem','amadurecimento'],['ev-entrega','ev-ayuko'])
L.entrada('colega-de-bico','ser colega de Kintaro num dos empregos',['insercao','reencarnacao'],'ev-software')
L.entrada('corpo-de-kintaro','ser Kintaro na estrada',['transmigracao'],'ev-software',corpo='kintaro')
L.entrada('animador','ser animador do estúdio em crise',['insercao','transmigracao'],'ev-estudio',corpo='chie')
for i,t,o,d,f in [('freeter','freeter','freeter','quem vive de bicos',W),('andarilho','estudante andarilho','travelling student','como Kintaro se vê',W),('todai','Universidade de Tóquio','Tokyo University','onde Kintaro estudou Direito',ANN),('caderno','caderno','notebook','onde Kintaro anota as lições',W),('bicicleta','bicicleta','bicycle','o transporte de Kintaro',W),
 ('licao','lição','lesson','cada emprego',ANN),('super-jump','Super Jump','Super Jump','a revista do mangá',TT),('business-jump','Business Jump','Business Jump','a revista da sequência',W),('shueisha','Shueisha','Shueisha','a editora',W),('kss','KSS','KSS','a produtora da OVA',W),
 ('egawa','Tatsuya Egawa','Tatsuya Egawa','o autor',W),('ova-t','OVA','OVA','seis episódios de 1995–1996',W),('golden-boy-ii','Golden Boy II','Golden Boy II','a sequência de 2010',W),('discotek','Discotek Media','Discotek Media','a licenciadora atual',W),('ferrari','Ferrari','Ferrari','o carro da Presidente',W),
 ('programacao','programação','programming','a primeira lição',ANN),('matematica','matemática','math','a lição de Naoko',W),('natacao-t','natação','swimming','a lição de Ayuko',W),('animacao','animação','animation','a última lição',TT),('rolo','rolos de filme','film reels','o que Reiko entrega',TT),
 ('prefeito','candidato a prefeito','mayoral candidate','o patrão de Kintaro',W),('olimpica','ex-atleta olímpica','former Olympian','o passado de Ayuko',W),('dubladora','dubladora','voice actress','quem desiste no estúdio',TT),('direito','Direito','law','o curso de Kintaro',ANN),('25-anos','25 anos','25 years old','a idade de Kintaro',W),
 ('sasurai','Sasurai no O-benkyō Yarō','Sasurai no O-benkyō Yarō','o subtítulo japonês',ANN),('media-blasters','Media Blasters','Media Blasters','a licenciadora anterior',W),('ecchi-t','comédia erótica','erotic comedy','o gênero',W),('egawa-traco','traço de Egawa','Egawa style','o desenho do autor',W),('bico','bico','odd job','trabalho temporário',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia sem nada sobrenatural',W)
R('fonte-do-poder','não há poderes; Kintaro aprende tudo muito rápido',[W,ANN],sistemas=['estudo'])
R('aquisicao','pela prática em cada emprego',W)
R('custo','não há poderes, logo não há custo',W)
R('limites','não se aplica',W)
R('quem-pode','ninguém tem poderes',W)
R('heranca','não há herança',W)
R('tecnologia','a do Japão dos anos 1990',W)
R('morte','definitiva, como no mundo real',W)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"golden-boy","formato":1,"nome":"Golden Boy","criadores":["Tatsuya Egawa"],"generos":["comedia"],"tags":["andarilho","empregos","ecchi"],
 "obras":[{"id":"manga","titulo":"Golden Boy (mangá)","tipo":"manga","anos":"1992–1997","cont":"manga"},{"id":"ova","titulo":"Golden Boy (OVA, 6 episódios)","tipo":"ova","anos":"1995–1996","cont":"manga"},{"id":"ii","titulo":"Golden Boy II (mangá)","tipo":"manga","anos":"2010–2011","cont":"sequencia"}],
 "continuidades":[{"id":"manga","nome":"mangá e OVA","canonicidade":"principal"},{"id":"sequencia","nome":"Golden Boy II","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"continua a história no mundo do entretenimento"}}],
 "referencias":{"arcos":["As lições","O estúdio de animação"],"fonte":W,"personagensNomeados":8,"personagensNomeadosNota":"Wikipedia e Anime News Network"}})
