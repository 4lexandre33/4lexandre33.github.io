# Lote Princess Lover! (CE-D32). O anime de TV de 2009 como continuidade principal; o jogo original (adulto) e a OVA adulta
# entram só como obras listadas, sem nenhum evento tirado deles. Colegiais: só fatos de enredo, sem descrição física.
# Fontes: Wikipedia, TV Tropes e TVmaze (títulos e sinopses de episódios).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-princess-lover'; TT='tvtropes-princess-lover'; TM='tvmaze-princess-lover'
L=Lote('princess-lover','alta-sociedade',W)
L.src(W,'Princess Lover! — Wikipedia','https://en.wikipedia.org/wiki/Princess_Lover!')
L.src(TT,'Princess Lover! — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Anime/PrincessLover')
L.src(TM,'Princess Lover! — TVmaze','https://www.tvmaze.com/shows/17631')
L.era('era-acidente','O acidente','antes-da-obra',1,'os pais de Teppei morrem num acidente de carro',[W,TM])
L.era('era-shuuhou','A Academia Shuuhou','obra',2,'o avô Isshin adota Teppei e o põe como herdeiro do Grupo Arima; ele entra numa escola só de ricos',[W,TT])
L.plano('japao','Japão de hoje','a alta sociedade e o Grupo Arima',W); L.plano('hazelrink','Hazelrink','um principado europeu fictício',[W,TT])
L.lei('lei-sociedade','a alta sociedade','o herdeiro do Grupo Arima precisa se provar entre nobres e empresários',W)
L.esp('humano','humano',None,[W])
L.sis('alta-sociedade','alta sociedade e esgrima','social',['o Clube Social da academia só aceita poucos','Sylvia é mestra de esgrima e capitã dos Cavaleiros','o Grupo Arima é o maior conglomerado do Japão'],['nenhum poder'],['herdeiro','princesa','cavaleira','criada'],[W,TT])
for i,n in [('shuuhou','a Academia Shuuhou'),('arima-hills','Arima Hills'),('mansao','a mansão Arima'),('baile','o baile do Clube Social'),('trem','o trem')]: L.lugar(i,n,None,f=[W,TM])
for i,n,lid in [('arima','Grupo Arima',['isshin']),('houjouin','Corporação Houjouin',['seika']),('clube-social','Clube Social',['seika']),('cavaleiros','Cavaleiros (Horse Riders)',['sylvia'])]: L.org(i,n,None,lid,[W,TT])
L.fem=set('charlotte sylvia seika yuu maria ayano erika'.split())
p=L.p
p('teppei','Teppei Arima','protagonista',['arima'],['esgrima'],[('avô','isshin')],tracos=['órfão no segundo ano do colegial, herdeiro forçado do Grupo Arima'],f=[W,TT,TM])
p('charlotte','Charlotte Hazelrink','aliada',[],[],tracos=['princesa de Hazelrink que Teppei salva de bandidos; alegre e provocadora'],f=[W,TT])
p('sylvia','Sylvia van Hossen','aliada',['cavaleiros'],['esgrima'],[('pai','vincent')],tracos=['melhor amiga de Charlotte, capitã dos Cavaleiros flamengos'],f=[W,TT])
p('seika','Seika Houjouin','rival',['houjouin','clube-social'],[],tracos=['presidente do Clube Social, modelo e estilista'],f=[TT,W])
p('yuu','Yuu Fujikura','aliada',['arima'],[],tracos=['criada mandada por Isshin; grata ao avô de Teppei'],f=TT)
p('isshin','Isshin Arima','mentor',['arima'],[],tracos=['dono do Grupo Arima, o homem mais poderoso da economia japonesa'],f=[W,TM])
p('vincent','Vincent van Hossen','neutro',[],[],tracos=['nobre do principado flamengo'],f=TT); p('maria','Maria van Hossen','neutra',[],[],f=TM)
p('ayano','Ayano Kaneko','neutra',[],[],f=W); p('erika','Erika Takezono','neutra',[],[],f=W)
for a,(i,n) in enumerate([('arco-academia','A nova vida na academia'),('arco-crise','A crise do Grupo Arima')]): L.arco(i,n,a+1,'anime',[],f=[W,TM])
ev=L.ev
ev('ev-acidente','os pais de Teppei morrem num acidente',1,'era-acidente',None,['teppei'],'mansao',muda=[],gat=['morte-de-quem-cuidava','acidente'],f=W)
ev('ev-adocao','o avô Isshin adota Teppei e manda que ele suceda o chefe do Grupo Arima',10,'era-shuuhou','arco-academia',['isshin','teppei'],'mansao',causas=['ev-acidente'],gat=['papel-herdado','familia-adotiva'],f=[W,TM])
ev('ev-charlotte','Teppei salva Charlotte de bandidos e a reencontra na academia',11,'era-shuuhou','arco-academia',['teppei','charlotte'],'shuuhou',causas=['ev-adocao'],gat=['primeiro-encontro-com-amor','reencontro'],f=[W,TT])
ev('ev-esgrima','Teppei duela com Sylvia na esgrima',12,'era-shuuhou','arco-academia',['teppei','sylvia'],'shuuhou',causas=['ev-charlotte'],gat=['desafio-de-rival','duelo-decisivo'],f=W)
ev('ev-seika','Teppei causa má impressão em Seika, presidente do Clube Social',13,'era-shuuhou','arco-academia',['teppei','seika'],'shuuhou',causas=['ev-esgrima'],gat=['primeiro-encontro-com-rival'],f=W)
ev('ev-clube','Teppei entra no Clube Social, e se aproxima o baile em que escolherá uma parceira',14,'era-shuuhou','arco-academia',['teppei','seika','yuu','charlotte','sylvia'],'baile',causas=['ev-seika'],gat=['varios-pretendentes','festa-ou-celebracao'],f=TT)
ev('ev-hills','um grupo armado toma Arima Hills; Teppei e Sylvia vão salvar Charlotte, Isshin e os outros',20,'era-shuuhou','arco-crise',['teppei','sylvia','charlotte','isshin'],'arima-hills',causas=['ev-clube'],gat=['sequestro','invasao'],f=W)
ev('ev-perda','"Perda e Renascimento": Teppei passa por uma perda e recomeça',21,'era-shuuhou','arco-crise',['teppei'],'mansao',causas=['ev-hills'],gat=['perda','amadurecimento'],incerto=True,f=TM)
ev('ev-cavalaria','o episódio 11 se chama "Cavalaria e Trem"; a fonte não traz a sinopse',22,'era-shuuhou','arco-crise',['sylvia','teppei'],'trem',causas=['ev-perda'],gat=['grupo-formado','tempo-se-esgotando'],incerto=True,f=TM)
ev('ev-noivo','no anime, Charlotte tem um noivo, mas não desiste de Teppei',23,'era-shuuhou','arco-crise',['charlotte','teppei'],'shuuhou',causas=['ev-cavalaria'],gat=['casamento-arranjado','escolha-entre-dois-amados'],f=W)
ev('ev-princess-lover','no último episódio, Teppei faz sua escolha',24,'era-shuuhou','arco-crise',['teppei','sylvia'],'baile',causas=['ev-noivo'],gat=['declaracao'],incerto=True,f=TM)
g=L.gat
g('orfao-herdeiro','o órfão herdeiro',3,'o órfão comum descobre que é herdeiro do maior grupo do país',['papel-herdado','familia-adotiva'],['ev-adocao'])
g('princesa-salva','a princesa salva',3,'o rapaz salva uma princesa e a reencontra na escola',['primeiro-encontro-com-amor','reencontro'],['ev-charlotte'])
g('cavaleira-esgrimista','a cavaleira esgrimista',3,'a nobre esgrimista desafia o novato',['desafio-de-rival','duelo-decisivo'],['ev-esgrima'])
g('baile-da-escolha','o baile da escolha',3,'no baile o herói precisa escolher uma parceira',['varios-pretendentes','festa-ou-celebracao'],['ev-clube'])
g('ataque-ao-grupo','o ataque ao grupo',3,'um grupo armado toma a sede da família e o herói vai salvar todos',['sequestro','invasao'],['ev-hills'])
L.entrada('aluno-de-shuuhou','ser aluno da Academia Shuuhou',['insercao','reencarnacao'],'ev-charlotte')
L.entrada('corpo-de-teppei','ser Teppei no dia da adoção',['transmigracao'],'ev-adocao',corpo='teppei')
L.entrada('membro-do-clube','entrar no Clube Social',['insercao','transmigracao'],'ev-clube',corpo='erika')
for i,t,o,d,f in [('arima-t','Grupo Arima','Arima Group','o conglomerado',W),('shuuhou-t','Academia Shuuhou','Shuuhou Gakuen','a escola dos ricos',W),('hazelrink-t','Hazelrink','Hazelrink','o principado de Charlotte',W),('clube-t','Clube Social','Social Club','o clube de Seika',TT),('cavaleiros-t','Cavaleiros','Horse Riders','a unidade de Sylvia',W),
 ('flamengo','principado flamengo','Flemish Principality','a terra de Sylvia',TT),('houjouin-t','Corporação Houjouin','Houjouin Corporation','a rival dos Arima',TT),('esgrima-t','esgrima','fencing','o esporte de Sylvia',W),('baile-t','baile','ball','o evento do Clube',TT),('criada-t','criada','maid','Yuu',TT),
 ('arima-hills-t','Arima Hills','Arima Hills','a sede tomada',W),('herdeiro-t','herdeiro','successor','o papel de Teppei',W),('princesa-t','princesa','princess','Charlotte',W),('noivo-t','noivo','fiancé','o de Charlotte no anime',W),('alta-sociedade-t','alta sociedade','high society','o mundo de Teppei',W),
 ('ricotta','Ricotta','Ricotta','a produtora do jogo',W),('ps2','PlayStation 2','PlayStation 2','a versão para console',TT),('gonzo','GONZO','GONZO','o estúdio do anime',W),('comic-valkyrie','Comic Valkyrie','Comic Valkyrie','a revista do mangá',W),('pure-my-heart','Pure My Heart','Princess Lover! Pure My Heart','o mangá',W),
 ('kill-time','Kill Time Communication','Kill Time Communication','a editora do mangá',W),('rotas','rotas','routes','os caminhos do jogo',W),('visual-novel','visual novel','visual novel','o formato do jogo',W),('acidente-t','acidente de carro','car accident','como os pais morreram',W),('segundo-ano','segundo ano','second year','a série de Teppei',W),
 ('perda-t','Perda e Renascimento','Loss and Rebirth','o episódio 10',TM),('cavalaria','Cavalaria e Trem','Cavalry and Train','o episódio 11',TM),('espada-danca','Espada e Dança','Sword and Dance','o episódio 3',W),('rosa-sapato','Rosa e Sapato','Rose and Shoe','o episódio 4',W),('vermelho-azul','Vermelho e Azul','Red and Blue','o episódio 9',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia romântica de alta sociedade',W)
R('fonte-do-poder','não há poderes; há riqueza, posição e esgrima',W,sistemas=['alta-sociedade'])
R('aquisicao','pela herança e pelo treino',W)
R('custo','não há poderes, logo não há custo',W)
R('limites','não se aplica',W)
R('quem-pode','ninguém tem poderes',W)
R('heranca','Teppei herda a posição no Grupo Arima',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva; os pais de Teppei morreram',W)
R('tempo-e-dimensoes','não há viagem no tempo',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"princess-lover","formato":1,"nome":"Princess Lover!","criadores":["Ricotta"],"generos":["comedia","romance"],"tags":["alta-sociedade","harem"],
 "obras":[{"id":"jogo","titulo":"Princess Lover! (jogo, versão para PC adulta e para PS2)","tipo":"jogo","anos":"2009–2010","cont":"jogo"},{"id":"anime","titulo":"Princess Lover! (anime, 12 episódios)","tipo":"anime","anos":"2009","cont":"anime"},{"id":"manga","titulo":"Princess Lover! Pure My Heart (mangá)","tipo":"manga","anos":"2009","cont":"jogo"}],
 "continuidades":[{"id":"anime","nome":"anime de TV","canonicidade":"principal"},{"id":"jogo","nome":"jogo e mangá","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"o jogo tem rotas para cada heroína; o anime segue uma linha própria"}}],
 "referencias":{"arcos":["A nova vida na academia","A crise do Grupo Arima"],"fonte":W,"personagensNomeados":10,"personagensNomeadosNota":"Wikipedia e TV Tropes"}})
