# Lote Kakutou Bijin Wulong (CE-D36). Mangá de Yūgo Ishikawa como continuidade principal; anime (2005 e Rebirth, 2006) e jogo como secundárias.
# Artes marciais com fanservice: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia, Anime News Network e PSX Data Center (jogo).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-wulong'; ANN='ann-wulong'; PSX='psx-wulong'
L=Lote('kakutou-bijin-wulong','estilo-mao',W)
L.src(W,'Fighting Beauty Wulong — Wikipedia','https://en.wikipedia.org/wiki/Fighting_Beauty_Wulong')
L.src(ANN,'Fighting Beauty Wulong (TV) — Anime News Network','https://www.animenewsnetwork.com/encyclopedia/anime.php?id=6347')
L.src(PSX,'Kakutou Bijin Wulong (PS2) — PSX Data Center','https://psxdatacenter.com/psx2/games2/SLPS-25657.html')
L.era('era-mao','O estilo Mao','antes-da-obra',1,'a família Mao guarda um estilo de arte marcial; Gangli foi aluno de Mao Hun',W)
L.era('era-lan','Mao Lan','obra',2,'Mao Lan domina o estilo da família e enfrenta rivais',[ANN,W])
L.plano('china','mundo de artes marciais','escolas e templos de luta',W)
L.lei('lei-estilo','o estilo Mao Juhe','a família Mao tem um estilo próprio, com a técnica Fajing',W)
L.esp('humano','humano',None,[W])
L.sis('estilo-mao','o estilo Mao Juhe','artes-marciais',['Mao Lan domina o estilo da família','a técnica Fajing é a marca do estilo','Gangli ensina o estilo em segredo para combater Lan'],['quem conhece o estilo pode contra-atacá-lo'],['mestre','discípula','rival'],[W,ANN])
for i,n in [('templo-xao','o templo Xao'),('dojo-mao','o dojô da família Mao'),('arena','a arena de luta'),('cidade','a cidade'),('campo-treino','o campo de treino')]: L.lugar(i,n,None,f=[W])
for i,n,lid in [('mao','família Mao',['lan']),('xao','templo Xao',['chun-yan'])]: L.org(i,n,None,lid,[W])
L.fem=set('lan rin-shen chun-yan li-zang sachi'.split())
p=L.p
p('lan','Mao Lan','protagonista',['mao'],['estilo Mao Juhe','Fajing'],tracos=['garota que domina a arte da família apesar da aparência'],f=[ANN,W])
p('rin-shen','Rin Shen','aliada',['mao','xao'],[],[('irmã','lan'),('meia-irmã','chun-yan')],tracos=['irmã mais nova de Lan; foge do templo Xao para aprender com Lan e vencer Chun Yan'],f=W)
p('chun-yan','Chun Yan','rival',['xao'],['estilo Mao'],tracos=['meia-irmã de Rin Shen, que usa como saco de pancadas; treinada em segredo no estilo Mao'],f=W)
p('gangli','Gangli','antagonista',[],[],tracos=['antigo aluno de Mao Hun que ensina Chun Yan'],f=W); p('mao-hun','Mao Hun','mentor',['mao'],[],f=W)
p('li-zang','Li Zang','neutra',[],[],f=ANN); p('sachi','Sachi','neutra',[],[],f=ANN)
for a,(i,n) in enumerate([('arco-lan','As lutas de Lan'),('arco-rebirth','Rebirth')]): L.arco(i,n,a+1,'manga',[],f=[W,ANN])
ev=L.ev
ev('ev-mao-hun','Gangli aprende o estilo Mao com Mao Hun',1,'era-mao',None,['gangli','mao-hun'],'dojo-mao',gat=['treino-com-mestre','traicao-do-mestre'],f=W)
ev('ev-lan','Mao Lan domina o estilo da família',10,'era-lan','arco-lan',['lan'],'dojo-mao',causas=['ev-mao-hun'],gat=['papel-herdado','despertar-de-poder'],f=ANN)
ev('ev-rin-foge','Rin Shen foge do templo Xao para aprender o estilo com Lan',11,'era-lan','arco-lan',['rin-shen','lan'],'templo-xao',causas=['ev-lan'],gat=['fuga-de-casa','encontro-com-mentor'],f=W)
ev('ev-saco','Chun Yan usava Rin Shen como saco de pancadas',12,'era-lan','arco-lan',['chun-yan','rin-shen'],'templo-xao',causas=['ev-rin-foge'],gat=['rivalidade-de-irmaos','juramento-de-vinganca'],f=W)
ev('ev-gangli','Gangli treina Chun Yan em segredo para contra-atacar o Fajing de Lan',13,'era-lan','arco-lan',['gangli','chun-yan','lan'],'campo-treino',causas=['ev-saco'],gat=['projeto-secreto','rival-mais-forte'],f=W)
ev('ev-duelo','Lan enfrenta Chun Yan',14,'era-lan','arco-lan',['lan','chun-yan','rin-shen'],'arena',causas=['ev-gangli'],gat=['duelo-decisivo'],incerto=True,f=W)
ev('ev-rebirth','o anime ganha uma segunda temporada, Rebirth',20,'era-lan','arco-rebirth',['lan'],'cidade',causas=['ev-duelo'],cont='anime',gat=['era-mudou'],f=[W,ANN])
ev('ev-jogo','o jogo de PS2 segue a trama do anime sem mudanças',21,'era-lan','arco-rebirth',['lan'],'arena',causas=['ev-rebirth'],cont='anime',gat=['torneio'],f=PSX)
ev('ev-li-zang','Li Zang aparece em toda a primeira temporada do anime',22,'era-lan','arco-rebirth',['li-zang','lan'],'cidade',causas=['ev-jogo'],cont='anime',gat=['estrangeiro-chega'],incerto=True,f=ANN)
ev('ev-sachi','Sachi aparece em episódios do anime',23,'era-lan','arco-rebirth',['sachi','lan'],'cidade',causas=['ev-li-zang'],cont='anime',gat=['encontro'],incerto=True,f=ANN)
ev('ev-19','o mangá chega a 19 volumes',24,'era-lan','arco-rebirth',['lan'],'cidade',causas=['ev-sachi'],gat=['era-mudou'],f=PSX)
g=L.gat
g('estilo-de-familia','o estilo de família',3,'a heroína domina a arte marcial secreta da família',['papel-herdado','despertar-de-poder'],['ev-lan'])
g('irma-que-foge','a irmã que foge',3,'a caçula foge do templo para aprender com a irmã e vencer a meia-irmã',['fuga-de-casa','encontro-com-mentor'],['ev-rin-foge'])
g('aluno-traidor','o aluno traidor',3,'um antigo aluno ensina o estilo em segredo à rival',['traicao-do-mestre','projeto-secreto'],['ev-mao-hun','ev-gangli'])
g('meia-irma-cruel','a meia-irmã cruel',3,'a meia-irmã maltrata a caçula e vira rival',['rivalidade-de-irmaos','juramento-de-vinganca'],['ev-saco'])
g('contra-tecnica','a contra-técnica',3,'a rival aprende a técnica da heroína para anulá-la',['rival-mais-forte','duelo-decisivo'],['ev-gangli','ev-duelo'])
L.entrada('aluno-do-dojo','treinar no dojô da família Mao',['insercao','reencarnacao'],'ev-rin-foge')
L.entrada('corpo-de-lan','ser Mao Lan',['transmigracao'],'ev-lan',corpo='lan')
L.entrada('monge-xao','ser do templo Xao',['insercao','transmigracao'],'ev-saco',corpo='rin-shen')
for i,t,o,d,f in [('mao-t','estilo Mao Juhe','Mao Juhe style','a arte da família',W),('fajing','Fajing','Fajing','a técnica de Lan',W),('xao-t','templo Xao','Xao temple','de onde Rin Shen foge',W),('saco','saco de pancadas','sparring dummy','como Chun Yan usa Rin Shen',W),('meia-irma','meia-irmã','step-sister','Chun Yan',W),
 ('ishikawa','Yūgo Ishikawa','Yūgo Ishikawa','o autor',W),('young-sunday','Weekly Young Sunday','Weekly Young Sunday','a revista',W),('shogakukan','Shogakukan','Shogakukan','a editora',W),('tms','TMS Entertainment','TMS Entertainment','o estúdio do anime',W),('tv-tokyo','TV Tokyo','TV Tokyo','o canal',W),
 ('rebirth-t','Rebirth','Fighting Beauty Wulong Rebirth','a segunda temporada',W),('25-ep','25 episódios','25 episodes','cada temporada',W),('ps2','PlayStation 2','PlayStation 2','a plataforma do jogo',PSX),('dream-factory','Dream Factory','Dream Factory','o estúdio do jogo',PSX),('namco','Namco Bandai','Namco Bandai','a editora do jogo',PSX),
 ('beat-em-up','luta','beat \'em up','o gênero do jogo',PSX),('19-volumes','19 volumes','19 volumes','o tamanho do mangá',PSX),('saegusa','Yuuka Saegusa','Yuuka Saegusa','a cantora da abertura',ANN),('kimi-no-ai','Kimi no Ai ni Tsuzumarete Itai','Kimi no Ai ni Tsuzumarete Itai','a abertura',ANN),('seinen','seinen','seinen','a demografia',W),
 ('mestre-t','mestre','master','Mao Hun',W),('discipula','discípula','student','Rin Shen com Lan',W),('aparencia','aparência','looks','apesar da qual Lan domina o estilo',ANN),('rival-t','rival','rival','Chun Yan',W),('contra','contra-ataque','counter','o que Gangli ensina',W),
 ('wulong','Wulong','Wulong','"dragão marcial", o título',W),('bishin','Bishin','Bishin','"bela deusa", parte do título',W),('2005','2005','2005','o ano do anime',W),('2006','2006','2006','o ano de Rebirth e do jogo',W),('kanji','武龍','武龍','o título em japonês',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: são artes marciais, com técnicas exageradas',W)
R('fonte-do-poder','o estilo Mao Juhe e a técnica Fajing',[W,ANN],sistemas=['estilo-mao'])
R('aquisicao','pelo treino na família Mao ou com quem a conhece',W)
R('custo','a fonte não registra custo formal',W)
R('limites','quem conhece o estilo pode contra-atacar o Fajing',W)
R('quem-pode','quem treina o estilo Mao',W)
R('heranca','o estilo passa na família Mao',W)
R('tecnologia','a do mundo de hoje',W)
R('morte','definitiva, sem volta registrada',W)
R('tempo-e-dimensoes','não há viagem no tempo',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"kakutou-bijin-wulong","formato":1,"nome":"Kakutou Bijin Wulong","criadores":["Yūgo Ishikawa"],"generos":["acao","artes-marciais"],"tags":["familia","rivais","ecchi"],
 "obras":[{"id":"manga","titulo":"Kakutou Bijin Wulong (mangá, 19 volumes)","tipo":"manga","anos":"2002–","cont":"manga"},{"id":"anime","titulo":"Fighting Beauty Wulong e Rebirth (anime)","tipo":"anime","anos":"2005–2006","cont":"anime"},{"id":"jogo","titulo":"Kakutou Bijin Wulong (jogo de PS2)","tipo":"jogo","anos":"2006","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e jogo","canonicidade":"secundaria","nota":"o jogo segue a trama do anime","fonteNota":PSX}],
 "referencias":{"arcos":["As lutas de Lan","Rebirth"],"fonte":W,"personagensNomeados":7,"personagensNomeadosNota":"Wikipedia e ANN"}})
