# Lote 1+2=Paradise (CE-D35). Mangá de Sumiko Kamimura como continuidade principal; OVA de 1990 como secundária.
# Comédia erótica: só fatos de enredo, sem descrição física e sem nada sexualizado. O incidente de infância que causa o medo
# de Yusuke fica descrito só como um susto, sem detalhes.
# Fontes: Wikipedia, Anime News Network (mangá e OVA) e MyAnimeList.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-1-2-paradise'; ANN='ann-1-2-paradise'; AO='ann-1-2-paradise-ova'
L=Lote('1-2-paradise','vida-comum',W)
L.src(W,'1+2=Paradise — Wikipedia','https://en.wikipedia.org/wiki/1%2B2%3DParadise')
L.src(ANN,'1+2=Paradise (manga) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/manga.php?id=2464')
L.src(AO,'1+2=Paradise (OAV) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=3226')
L.era('era-infancia','A infância de Yusuke','antes-da-obra',1,'criança, Yusuke leva um grande susto das vizinhas gêmeas Yuka e Rika e passa a ter medo de mulheres',W)
L.era('era-gemeas','As gêmeas em casa','obra',2,'o pai de Yusuke recebe as gêmeas em casa para curar o medo do filho',[W,ANN])
L.plano('japao','Japão de hoje','a casa da família Yamamoto',W)
L.lei('lei-comum','mundo comum','não há nada sobrenatural; é uma comédia romântica',W)
L.esp('humano','humano',None,[W])
L.sis('vida-comum','vida comum','social',['Yusuke tem medo de mulheres','as gêmeas disputam a atenção dele'],['nenhum poder'],['vizinha','rival'],[W,ANN])
for i,n in [('casa-yamamoto','a casa dos Yamamoto'),('casa-nakamura','a casa das gêmeas Nakamura'),('escola','a escola de Yusuke'),('rua','a rua do cachorro bravo'),('faculdade','a faculdade das gêmeas')]: L.lugar(i,n,None,f=[W,AO])
L.org('yamamoto','família Yamamoto',None,['pai-yamamoto'],[W])
L.fem=set('yuka rika'.split())
p=L.p
p('yusuke','Yusuke Yamamoto','protagonista',['yamamoto'],[],tracos=['adolescente, filho de dois ginecologistas, com medo de mulheres'],f=[W,ANN])
p('yuka','Yuka Nakamura','neutra',[],[],[('irmã gêmea','rika')],tracos=['a gêmea mais ousada'],f=[W,AO])
p('rika','Rika Nakamura','neutra',[],[],tracos=['a gêmea mais reservada'],f=[W,AO])
p('pai-yamamoto','o pai de Yusuke','família',['yamamoto'],[],tracos=['recebe as gêmeas para curar o medo do filho'],f=W)
L.arco('arco-gemeas','As gêmeas e Yusuke',1,'manga',[],f=[W,ANN])
ev=L.ev
ev('ev-susto','criança, Yusuke leva um grande susto das gêmeas vizinhas e passa a ter medo de mulheres',1,'era-infancia',None,['yusuke','yuka','rika'],'casa-nakamura',gat=['acidente','perda'],f=W)
ev('ev-cachorro','Yusuke salva as gêmeas de um cachorro bravo, e elas se apaixonam por ele',10,'era-gemeas','arco-gemeas',['yusuke','yuka','rika'],'rua',causas=['ev-susto'],gat=['primeiro-encontro-com-amor','despertar-na-crise'],f=AO)
ev('ev-casa','o pai de Yusuke recebe as gêmeas em casa enquanto estudam na faculdade perto dali, para curar o medo do filho',11,'era-gemeas','arco-gemeas',['pai-yamamoto','yuka','rika','yusuke'],'casa-yamamoto',causas=['ev-cachorro'],gat=['casa-mudada','estrangeiro-chega'],f=[W,ANN])
ev('ev-disputa','as gêmeas fazem de tudo para conquistar Yusuke',12,'era-gemeas','arco-gemeas',['yuka','rika','yusuke'],'casa-yamamoto',causas=['ev-casa'],gat=['competicao-de-amor','rivalidade-de-irmaos'],f=ANN)
ev('ev-terceira','uma terceira rival aparece para disputar Yusuke',13,'era-gemeas','arco-gemeas',['yusuke','yuka','rika'],'escola',causas=['ev-disputa'],gat=['varios-pretendentes'],f=AO)
ev('ev-confronto','as "Irmãs Rosa" enfrentam a rival no fim da OVA',14,'era-gemeas','arco-gemeas',['yuka','rika'],'escola',causas=['ev-terceira'],gat=['duelo-decisivo','ciume'],f=AO)
ev('ev-cancelado','por causa do conteúdo, o mangá entra em listas de "mangá nocivo" e a Kodansha o encerra',15,'era-gemeas','arco-gemeas',['yusuke'],'escola',causas=['ev-confronto'],gat=['era-mudou'],f=W)
g=L.gat
g('medo-de-infancia','o medo de infância',3,'um susto de infância deixa o rapaz com medo de mulheres',['acidente','perda'],['ev-susto'])
g('salvador-inesperado','o salvador inesperado',3,'o rapaz medroso salva as garotas e elas se apaixonam',['primeiro-encontro-com-amor','despertar-na-crise'],['ev-cachorro'])
g('gemeas-em-casa','as gêmeas em casa',3,'o pai traz as gêmeas para morar em casa e curar o medo do filho',['casa-mudada','estrangeiro-chega'],['ev-casa'])
g('irmas-rivais','as irmãs rivais',3,'duas irmãs disputam o mesmo rapaz',['competicao-de-amor','rivalidade-de-irmaos'],['ev-disputa'])
g('terceira-rival','a terceira rival',3,'uma terceira garota entra na disputa',['varios-pretendentes','ciume'],['ev-terceira','ev-confronto'])
L.entrada('colega-de-yusuke','ser colega de Yusuke',['insercao','reencarnacao'],'ev-casa')
L.entrada('corpo-de-yusuke','ser Yusuke quando as gêmeas chegam',['transmigracao'],'ev-casa',corpo='yusuke')
L.entrada('vizinho','ser vizinho dos Yamamoto',['insercao','transmigracao'],'ev-cachorro',corpo='pai-yamamoto')
for i,t,o,d,f in [('gemeas','gêmeas','twins','Yuka e Rika',W),('medo','medo de mulheres','fear of women','o problema de Yusuke',ANN),('ginecologistas','ginecologistas','gynaecologists','a profissão dos pais',W),('vizinhas','vizinhas','neighbours','as gêmeas na infância',W),('cachorro','cachorro bravo','wild dog','de quem Yusuke as salva',AO),
 ('faculdade-t','faculdade','college','onde as gêmeas estudam',W),('irmas-rosa','Irmãs Rosa','Pink Sisters','apelido das gêmeas',AO),('rival-t','rival','competitor','a terceira garota',AO),('kamimura','Sumiko Kamimura','Sumiko Kamimura','a autora',W),('magazine','Monthly Shōnen Magazine','Monthly Shōnen Magazine','a revista',W),
 ('kodansha','Kodansha','Kodansha','a editora original',W),('shobunkan','Shōbunkan','Shōbunkan','relançou o mangá',W),('toei','Toei Video','Toei Video','a distribuidora da OVA',W),('jc-staff','J.C.Staff','J.C.Staff','o estúdio',AO),('nocivo','mangá nocivo','harmful manga','a lista em que entrou',W),
 ('animage','Animage','Animage','a revista que resenhou a OVA',W),('cinco-volumes','cinco volumes','5 volumes','o tamanho do mangá',W),('dois-episodios','dois episódios','2 episodes','a OVA',AO),('1990','1990','1990','o ano da OVA',W),('parodia','paródia','parody','como Yusuke é visto pelo crítico',W),
 ('nakamura','Nakamura','Nakamura','o sobrenome das gêmeas',W),('yamamoto-t','Yamamoto','Yamamoto','o sobrenome de Yusuke',W),('susto','susto','incident','o que causou o medo',W),('cura','cura','cure','o plano do pai',W),('comedia','comédia romântica','romantic comedy','o gênero',W),
 ('harem','harém','harem','o tipo de história',W),('luna','Luna-sensei','Luna-sensei','outra obra da autora',W),('watanabe','Jun\'ichi Watanabe','Jun\'ichi Watanabe','diretor da OVA',W),('kappei','Kappei Yamaguchi','Kappei Yamaguchi','voz de Yusuke',W),('agent21','Agent 21','Agent 21','a produtora',AO)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é uma comédia romântica sem nada sobrenatural',W)
R('fonte-do-poder','não há poderes',W,sistemas=['vida-comum'])
R('aquisicao','não há poderes a adquirir',W)
R('custo','não há poderes, logo não há custo',W)
R('limites','não se aplica',W)
R('quem-pode','ninguém tem poderes',W)
R('heranca','não há herança',W)
R('tecnologia','a do Japão do fim dos anos 1980',W)
R('morte','definitiva, como no mundo real',W)
R('tempo-e-dimensoes','não há viagem no tempo',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"1-2-paradise","formato":1,"nome":"1+2=Paradise","criadores":["Sumiko Kamimura"],"generos":["comedia","romance"],"tags":["gemeas","harem","ecchi"],
 "obras":[{"id":"manga","titulo":"1+2=Paradise (mangá, 5 volumes)","tipo":"manga","anos":"1988–1990","cont":"manga"},{"id":"ova","titulo":"1+2=Paradise (OVA, 2 episódios)","tipo":"ova","anos":"1990","cont":"ova"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"ova","nome":"OVA","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":AO,"nota":"segue o começo do mangá"}}],
 "referencias":{"arcos":["As gêmeas e Yusuke"],"fonte":W,"personagensNomeados":4,"personagensNomeadosNota":"Wikipedia e ANN"}})
