# Lote Basilisk (CA-D17). Fontes: Wikipedia (mangá, romance original e lista de episódios).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
M='wp-basilisk'; N='wp-kouga-ninja-scrolls'; E='wp-basilisk-episodios'
L=Lote('basilisk','ninpo',N)
L.src(M,'Basilisk (manga) — Wikipedia','https://en.wikipedia.org/wiki/Basilisk_(manga)'); L.src(N,'The Kouga Ninja Scrolls — Wikipedia','https://en.wikipedia.org/wiki/The_Kouga_Ninja_Scrolls'); L.src(E,'List of Basilisk episodes — Wikipedia','https://en.wikipedia.com/wiki/List_of_Basilisk_episodes')
L.era('era-rivalidade','Quatrocentos anos de rivalidade','antes-da-obra',1,'Kouga e Iga são inimigos há séculos; Hattori Hanzō, o primeiro, negocia uma trégua pondo os dois a serviço de Ieyasu',M)
L.era('era-1614','A guerra de 1614','obra',2,'Ieyasu desfaz a trégua para decidir a sucessão entre os netos',N)
L.era('era-ouka','Dez anos depois (Ōka Ninpō Chō)','depois-da-obra',3,'jovens ninjas tentam manter as tradições',M)
L.plano('japao-edo','Japão de 1614','o xogunato Tokugawa')
L.lei('consanguinidade','os poderes vêm do sangue','anos de casamentos dentro do clã deram poderes estranhos e deformidades aos dois clãs',N); L.lei('pergaminho','o pergaminho dos dez','os nomes dos dez de cada lado vão num pergaminho e são riscados com sangue quando morrem',M)
L.esp('humano','humano',f=N)
L.sis('ninpo','técnicas ninja (ninpō)','corpo e sangue',['cada ninja tem uma técnica própria, herdada do sangue','os olhos de Gennosuke fazem quem o ataca ferir a si mesmo','os olhos de Oboro anulam técnicas'],['a técnica tem limites (os olhos de Hyouma só à noite)'],[],N)
for i,n in [('manjidani','Kouga Manjidani'),('tsubagakure','Iga Tsubagakure'),('sunpu','castelo de Sunpu'),('passo-toki','passo de Toki')]: L.lugar(i,n,f=N if i!='passo-toki' else E)
L.lugar('provincia-de-iga','província de Iga',f=N); L.lugar('provincia-de-koga','província de Kōga',f=N)
for i,n,l in [('kouga','clã Kouga',['kouga-danjou']),('iga','clã Iga',['ogen']),('xogunato','xogunato Tokugawa',['tokugawa-ieyasu'])]: L.org(i,n,None,l,N)
L.fem=set('kagerou okoi ogen oboro hotarubi akeginu'.split())
p=L.p
for i,n,pod,rel in [('kouga-danjou','Kouga Danjou',[],[('neto','kouga-gennosuke')]),('kouga-gennosuke','Kouga Gennosuke',['olhos de basilisco'],[('avô','kouga-danjou'),('noiva','oboro')]),('jimushi-juubei','Jimushi Juubei',['astrologia','lança escondida na boca'],[]),('kazamachi-shougen','Kazamachi Shougen',['agilidade de aranha','teias'],[]),('kasumi-gyoubu','Kasumi Gyoubu',['corpo que se funde às paredes'],[]),('udono-jousuke','Udono Jousuke',['corpo de borracha'],[('senhor','kouga-gennosuke')]),('kisaragi-saemon','Kisaragi Saemon',['copia rosto e voz'],[('irmã','okoi')]),('muroga-hyouma','Muroga Hyouma',['olhos de basilisco à noite'],[('sobrinho','kouga-gennosuke')]),('kagerou','Kagerou',['hálito venenoso'],[]),('okoi','Okoi',['suga o sangue pelo toque'],[('irmão','kisaragi-saemon')])]:
    p(i,n,'protagonista' if i=='kouga-gennosuke' else 'ninja Kouga',['kouga'],pod,rel,org='manjidani',**({'tracos':['pacífico','leal']} if i=='kouga-gennosuke' else {}))
for i,n,pod,rel in [('ogen','Ogen',[],[('neta','oboro')]),('oboro','Oboro',['olhos que anulam técnicas'],[('avó','ogen'),('noivo','kouga-gennosuke')]),('yashamaru','Yashamaru',['corda de cabelo'],[('amada','hotarubi')]),('azuki-rousai','Azuki Rousai',['membros flexíveis'],[]),('yakushiji-tenzen','Yakushiji Tenzen',['imortalidade'],[('criado','chikuma-koshirou')]),('amayo-jingorou','Amayo Jingorou',['corpo que se dissolve'],[]),('chikuma-koshirou','Chikuma Koshirou',['redemoinhos de ar','foice'],[('mestre','yakushiji-tenzen')]),('mino-nenki','Mino Nenki',['cabelo em agulhas'],[]),('hotarubi','Hotarubi',['controla insetos e répteis'],[('amado','yashamaru')]),('akeginu','Akeginu',['névoa de sangue'],[])]:
    p(i,n,'protagonista' if i=='oboro' else 'ninja Iga',['iga'],pod,rel,org='tsubagakure',**({'tracos':['gentil','hesitante']} if i=='oboro' else {}))
p('tokugawa-ieyasu','Tokugawa Ieyasu','xogum aposentado',['xogunato'],[],[('filho','tokugawa-hidetada')],org='sunpu')
p('tokugawa-hidetada','Tokugawa Hidetada','xogum',['xogunato'],[],[('pai','tokugawa-ieyasu')],f=M)
p('takechiyo','Takechiyo','neto herdeiro',['xogunato'],[]); p('kunichiyo','Kunichiyo','neto herdeiro',['xogunato'],[])
p('hattori-hanzo','Hattori Hanzō (o primeiro)','mediador',['xogunato'],[],f=M)
for i,(a,n,f) in enumerate([('arco-tregua','A trégua desfeita',N),('arco-guerra','A guerra dos dez',N),('arco-herdeiros','O confronto dos herdeiros',N)]): L.arco(a,n,i+1,'manga',[],f=f)
ev=L.ev
ev('ev-tregua-de-hanzo','Hattori Hanzō negocia a trégua entre Kouga e Iga',1,'era-rivalidade',part=['hattori-hanzo'],gat=['negociacao'],f=M)
ev('ev-herdeiros-noivos','Gennosuke e Oboro, herdeiros, se apaixonam e ficam noivos para unir os clãs',10,'era-1614','arco-tregua',['kouga-gennosuke','oboro'],'passo-toki',causas=['ev-tregua-de-hanzo'],gat=['amor-proibido','clas-inimigos'],f=N)
ev('ev-tregua-desfeita','em abril de 1614, Ieyasu desfaz a trégua para decidir a sucessão entre Takechiyo e Kunichiyo',11,'era-1614','arco-tregua',['tokugawa-ieyasu','kouga-danjou','ogen','takechiyo','kunichiyo'],'sunpu',causas=['ev-herdeiros-noivos'],gat=['@pergaminho-dos-dez','ultimato'],f=N)
ev('ev-pergaminhos-lancados','Ieyasu lança os pergaminhos: os Kouga lutam por Kunichiyo e os Iga por Takechiyo',12,'era-1614','arco-tregua',['tokugawa-ieyasu','kouga-danjou','ogen'],'sunpu',causas=['ev-tregua-desfeita'],gat=['@pergaminho-dos-dez'],f=N)
ev('ev-shougen-leva-o-pergaminho','Kazamachi Shougen corre a Manjidani com a cópia Kouga do pergaminho para atacar os Iga',20,'era-1614','arco-guerra',['kazamachi-shougen'],'manjidani',causas=['ev-pergaminhos-lancados'],f=E)
ev('ev-tenzen-queima','com os dois pergaminhos, Tenzen queima a cópia Kouga para que a notícia da guerra não chegue aos Kouga',21,'era-1614','arco-guerra',['yakushiji-tenzen'],'tsubagakure',causas=['ev-shougen-leva-o-pergaminho'],gat=['segredo-guardado','armadilha'],f=E)
ev('ev-gennosuke-em-iga','Gennosuke, Oboro, Udono e Akeginu entram juntos em Tsubagakure',22,'era-1614','arco-guerra',['kouga-gennosuke','oboro','udono-jousuke','akeginu'],'tsubagakure',causas=['ev-tenzen-queima'],f=E)
ev('ev-saemon-disfarcado','Kisaragi Saemon se passa por Tenzen e Yashamaru conta a ele sobre o fim da trégua',23,'era-1614','arco-guerra',['kisaragi-saemon','yashamaru'],causas=['ev-gennosuke-em-iga'],gat=['missao-de-infiltracao'],f=E)
ev('ev-perdas-pesadas','os dois clãs sofrem perdas pesadas',30,'era-1614','arco-herdeiros',['kouga-gennosuke','oboro','yakushiji-tenzen'],causas=['ev-saemon-disfarcado'],gat=['guerra-declarada'],f=N)
ev('ev-herdeiros-frente-a-frente','os herdeiros se encontram no campo de batalha, um diante do outro',31,'era-1614','arco-herdeiros',['kouga-gennosuke','oboro'],causas=['ev-perdas-pesadas'],gat=['escolha-entre-dois-amados','duelo-decisivo'],f=N)
ev('ev-ouka','dez anos depois, jovens ninjas tentam manter vivas as técnicas',40,'era-ouka',causas=['ev-herdeiros-frente-a-frente'],f=M)
g=L.gat
g('pergaminho-dos-dez','o pergaminho dos dez',3,'cada clã escreve dez nomes; cada morte é riscada com sangue até restar um lado',['pergaminho-com-nomes','jogo-mortal-anunciado'],['ev-tregua-desfeita','ev-pergaminhos-lancados'])
g('olhar-que-mata','o olhar que vira o golpe',3,'enfrentar certos olhos faz o atacante se ferir ou perder a técnica',['despertar-de-poder','dilema'],['ev-herdeiros-frente-a-frente'])
g('noivos-de-clas-inimigos','noivos de clãs inimigos',4,'os herdeiros apaixonados são postos em lados opostos de uma guerra até a morte',['clas-inimigos','amor-proibido'],['ev-herdeiros-noivos'])
g('noticia-escondida','a guerra escondida de um dos lados',3,'um lado sabe da guerra e o outro não, e quem sabe ataca primeiro',['segredo-guardado','armadilha'],['ev-tenzen-queima'])
g('sucessao-decidida-por-sangue','a sucessão decidida pela morte de outros',3,'o herdeiro do trono é escolhido pelo clã que sobreviver',['eleicao-ou-sucessao','jogo-mortal-anunciado'],['ev-pergaminhos-lancados'])
L.entrada('decimo-primeiro-ninja','entrar como ninja de um dos clãs, fora do pergaminho',['insercao','invocacao'],'ev-tregua-desfeita')
L.entrada('corpo-de-gennosuke','acordar como Gennosuke no passo de Toki',['transmigracao'],'ev-herdeiros-noivos',corpo='kouga-gennosuke')
L.entrada('antes-da-tregua-cair','voltar para antes de Ieyasu desfazer a trégua',['regressao'],'ev-tregua-desfeita')
for i,t,o,d in [('ninpo-termo','ninpō','ninpō','técnica ninja'),('manjidani-termo','Manjidani','manjidani','vila dos Kouga'),('tsubagakure-termo','Tsubagakure','tsubagakure','vila dos Iga')]: L.termo(i,t,o,d)
L.gravar({"id":"basilisk","formato":1,"nome":"Basilisk (Kōga Ninpō Chō)","criadores":["Futaro Yamada (romance)","Masaki Segawa (mangá)"],"generos":["ninja","historico","jogo-mortal","romance"],"tags":["magia"],
 "obras":[{"id":"romance","titulo":"The Kouga Ninja Scrolls (romance de 1958)","tipo":"romance","anos":"1958–1959","cont":"manga"},{"id":"manga","titulo":"Basilisk (mangá, 5 volumes)","tipo":"manga","anos":"2003–2004","cont":"manga"},{"id":"anime","titulo":"Basilisk (anime, Gonzo)","tipo":"anime","anos":"2005","cont":"anime"},{"id":"ouka","titulo":"Basilisk: Ōka Ninpō Chō","tipo":"anime","anos":"2018","cont":"manga"}],
 "continuidades":[{"id":"manga","nome":"romance, mangá e Ōka","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria"}],
 "referencias":{"arcos":["A trégua desfeita","A guerra dos dez","O confronto dos herdeiros"],"fonte":N,"personagensNomeados":30}})
