# Lote Ichigo 100% (CE-D01). Mangá de Mizuki Kawashita como continuidade principal; anime, OVAs e jogo como secundárias.
# Comédia romântica escolar: só fatos de enredo, nada sexualizado; personagens menores de idade sem descrição física.
# Fontes: Wikipedia (obra e lista de capítulos), MyAnimeList (fichas de personagens) e IMDb (elenco de vozes).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-ichigo-100'; CH='wp-ichigo-100-capitulos'; MAL='mal-ichigo-100-personagens'; IM='imdb-ichigo-100-elenco'
L=Lote('ichigo-100','cinema',W)
L.src(W,'Strawberry 100% — Wikipedia','https://en.wikipedia.org/wiki/Ichigo_100%25')
L.src(CH,'List of Strawberry 100% chapters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Strawberry_100%25_chapters')
L.src(MAL,'Hiroshi Sotomura e Yui Minamito — MyAnimeList','https://myanimelist.net/character/27446')
L.src(IM,'Strawberry 100% (elenco) — IMDb','https://pro.imdb.com/title/tt1165082')
L.era('era-infancia','A infância','antes-da-obra',0,'Yui cresce como vizinha de Junpei, quase uma irmã, até se mudar para o interior',[W,MAL])
L.era('era-ginasio','O último ano do ginásio','obra',1,'Junpei procura a garota misteriosa do terraço e conhece Aya e Tsukasa',[W,CH])
L.era('era-colegial','O colegial em Izumizaka','obra',2,'três anos do clube de cinema de Izumizaka, um filme por festival',[W,CH])
L.era('era-depois','Quatro anos depois','obra',3,'o reencontro do grupo depois da formatura',W)
L.plano('japao','Japão','escolas e cidades de hoje, sem nada sobrenatural',W)
L.lei('lei-indecisao','a indecisão de Junpei','Junpei passa três anos dividido entre as garotas e adia a escolha',W)
L.esp('humano','humano',None,[W])
L.sis('cinema','cinema e ofícios','talento',['Junpei quer ser diretor de cinema','Aya escreve romances e roteiros','Tsukasa quer estudar confeitaria em Paris','Satsuki acaba dona de um restaurante'],['não há poderes, só talento e esforço'],['diretor','roteirista','confeiteira','cozinheira'],[W])
for i,n in [('terraco','o terraço da escola'),('izumizaka','Colégio Izumizaka'),('oumi','Academia Oumi'),('confeitaria','a confeitaria onde Tsukasa trabalha'),('hamburgueria','a hamburgueria onde Junpei e Satsuki trabalham'),('restaurante','o restaurante de Satsuki'),('kyoto','Kyoto'),('paris','Paris')]: L.lugar(i,n,None,f=[W,CH])
for i,n,lid in [('clube','clube de cinema de Izumizaka',['junpei']),('cursinho','o curso depois da escola',[])]: L.org(i,n,None,lid,[W,CH])
L.fem=set('aya tsukasa satsuki yui misuzu chinami kozue mai shiori'.split())
p=L.p
p('junpei','Junpei Manaka','protagonista',['clube'],['direção de cinema'],[('namorada','tsukasa'),('amiga','aya'),('amiga','satsuki')],tracos=['estudante que quer ser diretor de cinema','indeciso por três anos','ganha um prêmio e emprego num estúdio'],f=[W,CH])
p('aya','Aya Toujou','aliada',['clube'],['escrita'],tracos=['escritora tímida, a garota misteriosa do terraço','largou a Academia Oumi para estudar em Izumizaka','vira romancista premiada com o Naoki'],f=[W,CH])
p('tsukasa','Tsukasa Nishino','aliada',[],['confeitaria'],tracos=['a garota mais popular do ginásio, primeira namorada de Junpei','estuda na Academia Oumi e vai estudar confeitaria em Paris'],f=[W,CH])
p('satsuki','Satsuki Kitaoji','aliada',['clube'],['cozinha'],tracos=['a primeira a se declarar a Junpei','trabalha com ele numa hamburgueria','depois fica com o restaurante de um parente'],f=[W,CH])
p('yui','Yui Minamito','família',[],[],tracos=['vizinha de infância, um ano mais nova, quase uma irmã','tem um pai rígido'],f=[W,CH])
p('sotomura','Hiroshi Sotomura','aliado',['clube'],[],[('irmã','misuzu')],tracos=['o melhor aluno da escola, conselheiro de Junpei'],f=[CH,MAL])
p('komiyama','Rikiya Komiyama','aliado',['clube'],[],[('namorada','chinami')],tracos=['amigo de Junpei, protagonista do primeiro filme do clube'],f=[CH,IM])
p('okusa','Okusa','neutro',[],[],tracos=['colega da Academia Oumi em quem Tsukasa confia'],f=[CH,IM])
p('amachi','Amachi','rival',[],[],tracos=['aluno transferido que se declara a Aya'],f=CH)
p('misuzu','Misuzu Sotomura','aliada',['clube'],[],[('irmão','sotomura')],tracos=['entra no clube e escala Tsukasa para um filme'],f=[CH,IM])
p('chinami','Chinami Hashimoto','neutra',[],[],[('namorado','komiyama')],tracos=['causa confusão no festival'],f=CH)
p('kozue','Kozue','neutra',['cursinho'],[],tracos=['colega do curso depois da escola'],f=CH); p('mai','Mai','neutra',['cursinho'],[],tracos=['amiga de Kozue'],f=CH)
p('higure','Higure','neutro',[],[],tracos=['o falso noivo de Tsukasa'],f=CH); p('shiori','Shiori Kurokawa','neutra',[],[],f=IM); p('shiratori','Shiratori','neutro',[],[],f=IM)
for a,(i,n) in enumerate([('arco-terraco','A garota do terraço'),('arco-clube','O clube de cinema'),('arco-escolha','A escolha')]): L.arco(i,n,a+1,'manga',[],f=CH)
ev=L.ev
ev('ev-yui-muda','Yui, vizinha de infância de Junpei e um ano mais nova, se muda para o interior',0,'era-infancia',None,['yui','junpei'],'izumizaka',gat=['partida-de-alguem'],f=MAL)
ev('ev-terraco','Junpei procura a garota misteriosa que viu no terraço da escola e fica amigo de Aya, que escreve um romance em segredo',1,'era-ginasio','arco-terraco',['junpei','aya'],'terraco',gat=['primeiro-encontro-com-amor','misterio'],f=[W,CH])
ev('ev-tsukasa','achando que Tsukasa é a garota do terraço, Junpei a pede em namoro e ela aceita',2,'era-ginasio','arco-terraco',['junpei','tsukasa'],'terraco',causas=['ev-terraco'],gat=['declaracao','primeiro-encontro-com-amor'],f=[W,CH])
ev('ev-aya-revelada','Junpei descobre que a garota do terraço era Aya, mas continua com Tsukasa',3,'era-ginasio','arco-terraco',['junpei','aya','tsukasa'],'terraco',causas=['ev-tsukasa'],gat=['revelacao','dilema'],f=[W,CH])
ev('ev-exame','Junpei se prepara para o exame de Izumizaka; Tsukasa vai para outra escola',4,'era-ginasio','arco-terraco',['junpei','tsukasa'],'izumizaka',causas=['ev-aya-revelada'],gat=['exame-ou-prova','separacao'],f=CH)
ev('ev-aya-oumi','Aya desiste da Academia Oumi para estudar em Izumizaka com Junpei',5,'era-ginasio','arco-terraco',['aya','junpei'],'oumi',causas=['ev-exame'],gat=['sacrificio-por-ele'],f=W)
ev('ev-satsuki','em Izumizaka, Junpei conhece Satsuki depois que a câmera dele quebra',10,'era-colegial','arco-clube',['junpei','satsuki'],'izumizaka',causas=['ev-exame'],gat=['primeiro-encontro-com-amor'],f=CH)
ev('ev-clube','o clube de cinema tinha sido fechado; Junpei o reabre com Aya, Satsuki e os amigos',11,'era-colegial','arco-clube',['junpei','aya','satsuki','sotomura','komiyama'],'izumizaka',causas=['ev-satsuki'],gat=['grupo-formado','sonho-de-ser-o-maior'],f=[W,CH])
ev('ev-filme-1','o primeiro filme do festival faz sucesso',12,'era-colegial','arco-clube',['junpei','aya','satsuki','komiyama'],'izumizaka',causas=['ev-clube'],gat=['primeira-vitoria','festa-ou-celebracao'],f=CH)
ev('ev-yui','Yui chega como amiga de infância, e Tsukasa termina com Junpei',13,'era-colegial','arco-clube',['yui','tsukasa','junpei'],'izumizaka',causas=['ev-filme-1'],gat=['separacao','estrangeiro-chega'],f=[W,CH])
ev('ev-misuzu','Yui vem morar perto para o colegial, e Misuzu, irmã de Sotomura, entra no clube',14,'era-colegial','arco-clube',['yui','misuzu','sotomura'],'izumizaka',causas=['ev-yui'],gat=['recrutar-companheiro'],f=CH)
ev('ev-fuga-yui','Yui foge de casa com Junpei depois de brigar com o pai',15,'era-colegial','arco-clube',['yui','junpei'],'izumizaka',causas=['ev-misuzu'],gat=['fuga-de-casa','segredo-de-familia'],f=CH)
ev('ev-kyoto','Aya se perde em Kyoto numa viagem da escola',16,'era-colegial','arco-clube',['aya','junpei'],'kyoto',causas=['ev-misuzu'],gat=['viagem-obrigatoria','desaparecimento'],f=CH)
ev('ev-paris-plano','Satsuki pode sair da escola e Tsukasa planeja estudar em Paris',20,'era-colegial','arco-escolha',['satsuki','tsukasa'],'confeitaria',causas=['ev-yui'],gat=['partida-de-alguem','sonho-de-ser-o-maior'],f=CH)
ev('ev-noivado','Tsukasa enfrenta um falso noivado com Higure, depois revelado inventado',21,'era-colegial','arco-escolha',['tsukasa','higure'],'confeitaria',causas=['ev-paris-plano'],gat=['casamento-arranjado','mentira-descoberta'],f=CH)
ev('ev-confissoes','Tsukasa se declara a Junpei de novo; Aya confessa que o ama desde o ginásio',22,'era-colegial','arco-escolha',['tsukasa','aya','junpei'],'izumizaka',causas=['ev-noivado'],gat=['declaracao','competicao-de-amor'],f=CH)
ev('ev-escolha','Junpei agradece a Aya e escolhe Tsukasa; os dois voltam a namorar',23,'era-colegial','arco-escolha',['junpei','tsukasa','aya'],'izumizaka',causas=['ev-confissoes'],gat=['reconciliacao'],f=[W,CH])
ev('ev-fim-namoro','Junpei termina o namoro para crescer como cineasta; Tsukasa vai para Paris e cada um segue seu caminho',24,'era-colegial','arco-escolha',['junpei','tsukasa'],'paris',causas=['ev-escolha'],gat=['separacao','amadurecimento'],f=[W,CH])
ev('ev-reencontro','quatro anos depois, o grupo se reencontra no restaurante de Satsuki; Aya é escritora de sucesso e Junpei tem um prêmio',30,'era-depois','arco-escolha',['junpei','aya','satsuki'],'restaurante',causas=['ev-fim-namoro'],gat=['reencontro','era-mudou'],f=W)
ev('ev-tsukasa-volta','Junpei e Tsukasa se reencontram depois dos anos dela em Paris e recomeçam o namoro',31,'era-depois','arco-escolha',['junpei','tsukasa'],'restaurante',causas=['ev-reencontro'],gat=['reencontro','declaracao'],f=W)
g=L.gat
g('garota-do-terraco','a garota do terraço',3,'o herói procura uma desconhecida vista uma vez e namora a pessoa errada',['misterio','declaracao'],['ev-terraco','ev-tsukasa'])
g('clube-reaberto','o clube reaberto',3,'um grupo de amigos reabre um clube fechado para fazer filmes juntos',['grupo-formado','sonho-de-ser-o-maior'],['ev-clube'])
g('tres-anos-indeciso','os três anos de indecisão',3,'o herói adia por anos a escolha entre quem gosta dele',['dilema','competicao-de-amor'],['ev-confissoes','ev-escolha'])
g('sonho-acima-do-amor','o sonho acima do amor',3,'o casal se separa para que cada um corra atrás da própria carreira',['amadurecimento','separacao'],['ev-fim-namoro'])
g('reencontro-anos-depois','o reencontro anos depois',3,'os amigos se reencontram já adultos e o romance recomeça',['reencontro','era-mudou'],['ev-reencontro','ev-tsukasa-volta'])
L.entrada('aluno-de-izumizaka','entrar em Izumizaka junto com Junpei',['insercao','reencarnacao'],'ev-satsuki')
L.entrada('corpo-de-junpei','ser Junpei no dia do terraço',['transmigracao'],'ev-terraco',corpo='junpei')
L.entrada('membro-do-clube','entrar no clube de cinema quando ele reabre',['insercao','transmigracao'],'ev-clube',corpo='sotomura')
for i,t,o,d,f in [('clube-t','clube de cinema','film club','o clube de Junpei',CH),('festival','festival escolar','school festival','onde o clube exibe um filme por ano',W),('terraco-t','terraço','rooftop','onde Junpei vê a garota misteriosa',W),('izumizaka-t','Izumizaka','Izumizaka High','o colégio de Junpei',W),('oumi-t','Oumi','Oumi Academy','a escola de Tsukasa',W),
 ('naoki','Prêmio Naoki','Naoki Prize','o prêmio que Aya ganha',W),('confeitaria-t','confeitaria','pastry-making','o que Tsukasa vai estudar',W),('paris-t','Paris','Paris','onde Tsukasa estuda',W),('roteiro','roteiro','script','o que Aya escreve para o clube',W),('camera','câmera','camcorder','a câmera que quebra quando Junpei conhece Satsuki',CH),
 ('exame-t','exame de admissão','entrance exam','a prova para Izumizaka',CH),('cursinho-t','curso depois da escola','after-school program','onde Junpei conhece Kozue',CH),('noivado-t','noivado falso','false engagement','a história inventada sobre Tsukasa',CH),('valentine','chocolate de Valentine','Valentine\'s chocolate','a confusão que reaproxima Junpei e Satsuki',CH),('papai-noel','campanha de Papai Noel','Santa fundraiser','a arrecadação do clube',CH),
 ('kyoto-t','viagem a Kyoto','school trip','onde Aya se perde',CH),('jump','Weekly Shōnen Jump','Weekly Shōnen Jump','a revista do mangá',W),('madhouse','Madhouse','Madhouse','o estúdio do anime',W),('ova','OVA','OVA','episódios lançados em vídeo',W),('diary','Strawberry Diary','Strawberry 100%: Strawberry Diary','o jogo de PlayStation 2',W),
 ('viz','Viz Media','Viz Media','a editora americana',W),('strawberry','Strawberry 100%','Strawberry 100%','o título em inglês',W),('diretor','diretor de cinema','film director','o sonho de Junpei',W),('romancista','romancista','novelist','a profissão de Aya',W),('restaurante-t','restaurante','restaurant','o negócio de Satsuki',W),
 ('estudio','estúdio','studio job','onde Junpei trabalha no fim',W),('premio','prêmio','award','o que Junpei ganha',W),('tempestade','tempestade','storm','quando Junpei e Aya ficam presos num depósito',CH),('sotomura-t','conselheiro','sounding board','o papel de Sotomura',MAL),('elenco','elenco de vozes','voice cast','os dubladores do anime',IM)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia romântica escolar sem nada sobrenatural',W)
R('fonte-do-poder','não há poderes; o que move a história são talentos como dirigir, escrever e cozinhar',W,sistemas=['cinema'])
R('aquisicao','por estudo e prática: Aya vira romancista premiada e Junpei ganha um prêmio de cinema',W,sistemas=['cinema'])
R('custo','as carreiras custam separações: Tsukasa vai a Paris e o grupo se espalha',W)
R('limites','corpos e vidas comuns; nada fora do normal',W)
R('quem-pode','qualquer pessoa com talento e esforço',W)
R('heranca','não há poder herdado; Satsuki herda o restaurante de um parente',W)
R('tecnologia','a de hoje: câmeras de vídeo e cinema amador',[W,CH])
R('morte','a fonte não descreve mortes',W)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses',W)
R('especies','só humanos; a fonte não registra outras espécies',W)
L.gravar({"id":"ichigo-100","formato":1,"nome":"Ichigo 100%","criadores":["Mizuki Kawashita"],"generos":["comedia","romance"],"tags":["escola","cinema","comedia-romantica"],
 "obras":[{"id":"manga","titulo":"Ichigo 100% (mangá, 167 capítulos em 19 volumes)","tipo":"manga","anos":"2002–2005","cont":"manga"},{"id":"anime","titulo":"Ichigo 100% (anime da Madhouse, 13 episódios)","tipo":"anime","anos":"2005","cont":"anime"},
  {"id":"ovas","titulo":"OVAs de 2004 e 2005","tipo":"anime","anos":"2004–2005","cont":"anime"},{"id":"jogo","titulo":"Strawberry 100%: Strawberry Diary (PlayStation 2)","tipo":"jogo","anos":"2005","cont":"jogo"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e OVAs","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só lista episódios e datas"}},{"id":"jogo","nome":"jogo","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só registra o lançamento"}}],
 "referencias":{"arcos":["A garota do terraço","O clube de cinema","A escolha"],"fonte":CH,"personagensNomeados":16,"personagensNomeadosNota":"nomes da lista de capítulos, da Wikipedia, do MyAnimeList e do elenco do IMDb"}})
