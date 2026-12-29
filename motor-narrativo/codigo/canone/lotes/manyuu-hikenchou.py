# Lote Manyuu Hikenchou (CE-D26). Inclui o anime de 2011 e os Specials, tratados como uma só franquia.
# Mangá de Hideki Yamada como continuidade principal; anime e especiais como secundária com diferenças.
# A premissa gira em torno da aparência do corpo das mulheres: aqui ela é descrita só como regra social, sem nada sexualizado.
# Fontes: Wikipedia, TV Tropes e a wiki Fandom.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-manyuu-hikenchou'; TT='tvtropes-manyuu-hikenchou'; FD='fandom-manyuu-hikenchou'
L=Lote('manyuu-hikenchou','tecnica-manyuu',W)
L.src(W,'Manyu Scroll — Wikipedia','https://en.wikipedia.org/wiki/Manyu_Scroll')
L.src(TT,'Manyu Hikencho — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Anime/ManyuHikencho')
L.src(FD,'Manyuu Hikenchou Wiki (episódio 12)','https://manyuuhikenchou.fandom.com/wiki/Breast_Flow!')
L.era('era-cla','O domínio do clã Manyuu','antes-da-obra',1,'aliado ao xogunato, o clã Manyuu impõe uma sociedade em que a aparência do corpo das mulheres define posição e riqueza',[W,TT])
L.era('era-fuga','A fuga de Chifusa','obra',2,'numa versão alternativa da era Edo, a herdeira Chifusa foge com o pergaminho secreto do clã',W)
L.plano('edo','Edo alternativa','um Japão do xogunato Tokugawa com técnicas secretas',W)
L.lei('lei-manyuu','a regra do clã','a aparência física das mulheres define status, e o clã Manyuu controla essa aparência com técnicas secretas',W)
L.esp('humano','humano',None,[W])
L.sis('tecnica-manyuu','as técnicas do clã Manyuu','tecnica',['um golpe de espada do clã tira de uma mulher o atributo que dá status','o pergaminho secreto guarda as técnicas','Chifusa busca dominar a técnica que devolve o que foi tirado'],['as técnicas só valem para quem as estuda no clã'],['herdeira','inspetor','assassina'],[W,TT])
for i,n in [('castelo-manyuu','o castelo do clã Manyuu'),('estrada','as estradas de Edo'),('vila','as vilas por onde passam'),('atelie','o ateliê de Sakuji'),('esconderijo','o esconderijo de Kagefusa e da avó')]: L.lugar(i,n,None,f=[W,FD])
for i,n,lid in [('manyuu','clã Manyuu',['munenori']),('fugitivas','Chifusa e Kaede',['chifusa'])]: L.org(i,n,None,lid,[W,TT])
L.fem=set('chifusa kaede kagefusa ouka kyouka kokage tsuyuha hazuki avo'.split())
p=L.p
p('chifusa','Chifusa Manyuu','protagonista',['fugitivas'],['técnica Manyuu','espada'],[('irmã','kagefusa')],tracos=['herdeira do clã que foge com o pergaminho para lutar contra o mundo que o clã criou'],f=[W,TT])
p('kaede','Kaede','aliada',['fugitivas'],[],tracos=['amiga de toda a vida e criada de Chifusa, que deixa o clã com ela'],f=W)
p('kagefusa','Kagefusa Manyuu','rival',['manyuu'],['espingarda'],tracos=['irmã mais velha e sádica de Chifusa; depois se reconcilia'],f=[W,TT])
p('ouka','Ouka Sayama','rival',['manyuu'],['katana grande'],tracos=['assassina e guarda-costas de Muneyuki'],f=[W,TT])
p('muneyuki','Muneyuki Manyuu','neutro',['manyuu'],[],tracos=['inspetor-chefe do clã'],f=W); p('munenori','Munenori Manyuu','vilão',['manyuu'],[],tracos=['senhor do clã'],f=[W,TT])
p('kyouka','Kyouka Manyuu','rival',['manyuu'],[],tracos=['filha mais velha de Munenori'],f=W); p('sakuji','Sakuji','neutro',[],['pintura'],tracos=['jovem pintor que se apaixona por Kaede no anime'],f=TT)
p('kokage','Kokage','neutra',[],[],f=FD); p('tsuyuha','Tsuyuha','neutra',[],[],f=FD); p('hazuki','Hazuki','neutra',[],[],f=FD); p('avo','a avó de Chifusa','família',['manyuu'],[],f=FD)
L.arco('arco-fuga','A fuga com o pergaminho',1,'manga',[],f=[W,TT])
ev=L.ev
ev('ev-cla','o clã Manyuu, aliado ao xogunato, impõe a regra que define o valor das mulheres pela aparência',1,'era-cla',None,['munenori'],'castelo-manyuu',gat=['lei-injusta','injustica-social'],f=[W,TT])
ev('ev-deserta','Chifusa, herdeira do clã, deserta e leva o pergaminho secreto; Kaede vai com ela',10,'era-fuga','arco-fuga',['chifusa','kaede'],'castelo-manyuu',causas=['ev-cla'],gat=['fuga-de-casa','reliquia-roubada'],f=W)
ev('ev-perseguicao','o clã manda assassinas como Ouka atrás das duas',11,'era-fuga','arco-fuga',['ouka','chifusa','kaede'],'estrada',causas=['ev-deserta'],gat=['cacada','alvo-com-recompensa'],f=[W,TT])
ev('ev-kagefusa','Kagefusa persegue Chifusa por vingança pessoal',12,'era-fuga','arco-fuga',['kagefusa','chifusa'],'vila',causas=['ev-perseguicao'],gat=['rivalidade-de-irmaos','juramento-de-vinganca'],f=W)
ev('ev-sakuji','no anime, Kaede conhece o pintor Sakuji, que se apaixona por ela',13,'era-fuga','arco-fuga',['kaede','sakuji'],'atelie',causas=['ev-kagefusa'],gat=['primeiro-encontro-com-amor'],f=TT)
ev('ev-esconderijo','Chifusa e Kaede acham Kagefusa, Kokage, Tsuyuha e a avó, que venceram os assassinos e fugiram também',14,'era-fuga','arco-fuga',['chifusa','kaede','kagefusa','kokage','tsuyuha','avo'],'esconderijo',causas=['ev-sakuji'],gat=['reencontro','aliado-improvavel'],f=FD)
ev('ev-reconcilia','Chifusa devolve Hazuki a Tsuyuha e se reconcilia com Kagefusa, prometendo restaurar o que ela perdeu quando dominar a técnica Chichinagare; depois segue viagem com Kaede',15,'era-fuga','arco-fuga',['chifusa','kagefusa','hazuki','tsuyuha','kaede'],'esconderijo',causas=['ev-esconderijo'],gat=['reconciliacao','juramento'],f=[FD,TT])
g=L.gat
g('herdeira-desertora','a herdeira desertora',3,'a herdeira foge com o segredo do clã para combater a injustiça que ele criou',['fuga-de-casa','reliquia-roubada'],['ev-deserta'])
g('sociedade-injusta','a sociedade injusta',3,'um clã impõe a regra que decide o valor das pessoas',['lei-injusta','injustica-social'],['ev-cla'])
g('assassinas-do-cla','as assassinas do clã',3,'o clã manda assassinas atrás da desertora',['cacada','alvo-com-recompensa'],['ev-perseguicao'])
g('irma-vingativa','a irmã vingativa',3,'a irmã mais velha persegue a caçula e no fim se reconcilia',['rivalidade-de-irmaos','reconciliacao'],['ev-kagefusa','ev-reconcilia'])
g('promessa-de-restaurar','a promessa de restaurar',3,'a heroína promete desfazer o mal que a técnica do clã causou',['juramento','amadurecimento'],['ev-reconcilia'])
L.entrada('viajante-de-edo','ser um viajante nas estradas de Edo',['insercao','reencarnacao'],'ev-deserta')
L.entrada('corpo-de-chifusa','ser Chifusa na noite da fuga',['transmigracao'],'ev-deserta',corpo='chifusa')
L.entrada('membro-do-cla','ser membro do clã Manyuu',['insercao','transmigracao'],'ev-perseguicao',corpo='muneyuki')
for i,t,o,d,f in [('manyuu-t','clã Manyuu','Manyū clan','o clã das técnicas secretas',W),('pergaminho','pergaminho secreto','secret scroll','as técnicas do clã',W),('taihei','era Taihei','Taihei Edo period','a época alternativa',W),('xogunato','xogunato Tokugawa','Tokugawa shogunate','o governo aliado ao clã',W),('chichinagare','Chichinagare','Chichinagare','a técnica que Chifusa quer dominar',TT),
 ('kunoichi','kunoichi','kunoichi','ninja mulher',W),('samurai','samurai','samurai','o que Chifusa aprende a ser',W),('herdeira-t','herdeira','heir','o papel de Chifusa',W),('inspetor','inspetor-chefe','chief inspector','o cargo de Muneyuki',W),('assassina','assassina','assassin','o papel de Ouka',W),
 ('teppo','teppō','teppo','a espingarda de Kagefusa',W),('katana-grande','katana grande','large katana','a arma de Ouka',TT),('criada','criada','handmaiden','o papel de Kaede no anime',TT),('pintor','pintor','painter','Sakuji',TT),('vinganca','vingança','vendetta','o motivo de Kagefusa',W),
 ('yamada','Hideki Yamada','Hideki Yamada','o autor',TT),('tech-gian','Tech Gian','Tech Gian','a revista',W),('enterbrain','Enterbrain','Enterbrain','a editora',W),('hoods','Hoods Entertainment','Hoods Entertainment','o estúdio do anime',W),('drama-cd','drama CD','drama CD','a adaptação em áudio',W),
 ('specials','Manyuu Hikenchou Specials','Specials','os episódios extras',TT),('ova-4','quarto especial','fourth OVA','passado antes do episódio 1',TT),('sete-volumes','sete volumes','7 volumes','o tamanho do mangá',W),('doze-episodios','doze episódios','12 episodes','o anime',TT),('reconciliacao-t','reconciliação','reconciling','o fim do anime',TT),
 ('estrada-t','estrada','road','a viagem das duas',W),('fuga-t','fuga','defection','o início da história',W),('status-t','status','status','o que o clã controla',W),('desertora','desertora','defector','Chifusa',W),('avo-t','avó','grandmother','a avó de Chifusa',FD)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: as técnicas do clã alteram o corpo das pessoas',W)
R('fonte-do-poder','as técnicas secretas do clã Manyuu, escritas no pergaminho',[W,TT],sistemas=['tecnica-manyuu'])
R('aquisicao','o pergaminho guarda as técnicas do clã, mas a técnica que restaura passa pela linhagem materna; Chifusa a aprende com a tia',W)
R('custo','quem sofre o golpe perde o que lhe dava posição; Kagefusa ficou traumatizada',TT)
R('limites','Chifusa ainda não domina a técnica que restaura o que foi tirado',TT)
R('quem-pode','membros do clã treinados nas técnicas',W)
R('heranca','a liderança do clã passa à herdeira, Chifusa',W)
R('tecnologia','a da era Edo, com espingardas',W)
R('morte','definitiva, sem volta registrada',W)
R('tempo-e-dimensoes','é uma versão alternativa da era Edo; não há viagem no tempo',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"manyuu-hikenchou","formato":1,"nome":"Manyuu Hikenchou","criadores":["Hideki Yamada"],"generos":["acao","comedia"],"tags":["edo","cla","ecchi"],
 "obras":[{"id":"manga","titulo":"Manyuu Hikenchou (mangá, 7 volumes)","tipo":"manga","anos":"2005–2011","cont":"manga"},{"id":"anime","titulo":"Manyuu Hikenchou (anime, 12 episódios)","tipo":"anime","anos":"2011","cont":"anime"},{"id":"specials","titulo":"Manyuu Hikenchou Specials","tipo":"especial","anos":"2011","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e especiais","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"o anime faz Kaede acompanhar Chifusa como criada e cria o episódio de Sakuji"}}],
 "referencias":{"arcos":["A fuga com o pergaminho"],"fonte":W,"personagensNomeados":12,"personagensNomeadosNota":"Wikipedia, TV Tropes e Fandom"}})
