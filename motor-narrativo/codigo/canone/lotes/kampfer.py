# Lote Kämpfer (CE-D17). Light novels de Toshihiko Tsukiji como continuidade principal; mangá e anime têm finais próprios.
# Comédia de ação ecchi com colegiais: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia (obra e episódios), TV Tropes e MangaUpdates.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-kampfer'; WE='wp-kampfer-episodios'; TT='tvtropes-kampfer'; MU='mangaupdates-kampfer'
L=Lote('kampfer','kampfer-sistema',W)
L.src(W,'Kämpfer — Wikipedia','https://en.wikipedia.org/wiki/K%C3%A4mpfer')
L.src(WE,'List of Kämpfer episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_K%C3%A4mpfer_episodes')
L.src(TT,'Kämpfer — TV Tropes (obra e YMMV)','https://www.tvtropes.org/pmwiki/pmwiki.php/Literature/Kampfer')
L.src(MU,'Kämpfer (Novel) — MangaUpdates','https://www.mangaupdates.com/series/wbkb7sy/kaempfer-novel')
L.era('era-moderador','O Moderador','antes-da-obra',1,'o Moderador escolhe candidatas e as faz lutar até a morte por meio de mensageiros',[W,TT])
L.era('era-seitetsu','As lutas de Seitetsu','obra',2,'Natsuru vira Kämpfer e entra na guerra entre Vermelhas e Azuis',[W,WE])
L.plano('japao','Japão de hoje','a escola Seitetsu',W)
L.lei('lei-kampfer','as Kämpfer','toda Kämpfer é mulher; as escolhidas ganham um bracelete e lutam contra as da outra cor',[W,TT])
for i,n,d in [('humano','humano',None),('mensageiro','mensageiro','bicho de pelúcia que fala')]: L.esp(i,n,d,[W,MU])
L.sis('kampfer-sistema','Kämpfer e braceletes','magia',['a cor do bracelete define a facção: Vermelha ou Azul','há os tipos Zauber (magia), Gewehr (arma de fogo) e Schwert (lâmina)','quem não quer lutar forma as Brancas'],['as escolhidas devem lutar até a morte, segundo os mensageiros'],['Zauber','Gewehr','Schwert','Branca'],[W,TT])
for i,n in [('seitetsu','a escola Seitetsu'),('casa-natsuru','a casa de Natsuru'),('biblioteca','a biblioteca'),('karaoke','o karaokê'),('festival','o festival da escola'),('piscina','a piscina'),('casa-shizuku','a casa de Shizuku')]: L.lugar(i,n,None,f=[W,WE])
for i,n,lid in [('azuis','Kämpfer Azuis',['natsuru']),('vermelhas','Kämpfer Vermelhas',['shizuku']),('brancas','Kämpfer Brancas',['kaede']),('conselho','conselho estudantil',['shizuku'])]: L.org(i,n,None,lid,[W,TT])
L.fem=set('akane shizuku mikoto kaede sayaka hitomi rika'.split())
p=L.p
p('natsuru','Natsuru Senou','protagonista',['azuis'],['Zauber de fogo'],tracos=['colegial comum que, como Kämpfer, vira garota','gosta de Kaede'],f=[W,MU])
p('akane','Akane Mishima','aliada',['azuis'],['Gewehr'],tracos=['tímida da biblioteca que, transformada, vira atiradora falastrona','também gosta de Natsuru'],f=[W,TT])
p('shizuku','Shizuku Sangou','neutra',['vermelhas','conselho'],['Schwert'],tracos=['presidente do conselho; quer expor o Moderador'],f=[W,WE])
p('mikoto','Mikoto Kondou','neutra',['vermelhas'],[],tracos=['amiga de infância de Natsuru, depois Kämpfer Vermelha'],f=[W,WE])
p('kaede','Kaede Sakura','antagonista',['brancas'],['katana','pistola'],tracos=['se apaixona pela forma Kämpfer de Natsuru','no mangá, a personalidade dominante é o Moderador'],f=[W,TT])
p('tora','Harakiri Tora','mensageiro',[],[],tracos=['tigre de pelúcia, mensageiro de Natsuru'],esp='mensageiro',f=MU)
p('usagi','Seppuku Kuro Usagi','mensageiro',[],[],tracos=['coelho, mensageiro de Akane'],esp='mensageiro',f=W)
p('leao','o Leão Queimado','mensageiro',[],[],tracos=['mensageiro de Kaede'],esp='mensageiro',f=WE)
p('moderador','o Moderador','vilão',[],[],tracos=['escolhe as Kämpfer e as faz lutar'],f=[W,TT])
p('sayaka','Sayaka Nakao','neutra',[],[],f=W); p('hitomi','Hitomi Minagawa','neutra',[],[],f=W); p('rika','Rika Ueda','neutra',[],[],f=W)
for a,(i,n) in enumerate([('arco-azuis','As Azuis e as Vermelhas'),('arco-moderador','As Brancas e o Moderador')]): L.arco(i,n,a+1,'ln',[],f=[W,WE])
ev=L.ev
ev('ev-moderador','o Moderador escolhe candidatas e manda mensageiros dizer que elas devem lutar até a morte',1,'era-moderador',None,['moderador'],'seitetsu',gat=['jogo-mortal-anunciado','ordem-imoral'],f=TT)
ev('ev-acorda','Natsuru acorda como garota; o tigre de pelúcia Harakiri Tora diz que ele é Kämpfer',10,'era-seitetsu','arco-azuis',['natsuru','tora'],'casa-natsuru',causas=['ev-moderador'],gat=['mudanca-de-corpo','chamado'],f=[MU,W])
ev('ev-salva-kaede','como Kämpfer, Natsuru salva Kaede do ataque de Akane, e Kaede se apaixona pela forma dele',11,'era-seitetsu','arco-azuis',['natsuru','kaede','akane'],'seitetsu',causas=['ev-acorda'],gat=['identidade-dupla','primeiro-encontro-com-amor'],f=W)
ev('ev-aliadas','Natsuru e Akane descobrem que são aliadas por terem braceletes azuis',12,'era-seitetsu','arco-azuis',['natsuru','akane'],'biblioteca',causas=['ev-salva-kaede'],gat=['aliado-improvavel','grupo-formado'],f=WE)
ev('ev-shizuku','Natsuru descobre que Shizuku é a Kämpfer inimiga; ele e Akane a detêm e fazem um acordo: ela vive se deixar Kaede em paz',13,'era-seitetsu','arco-azuis',['natsuru','akane','shizuku'],'seitetsu',causas=['ev-aliadas'],gat=['negociacao','mascara-caida'],f=WE)
ev('ev-karaoke','Kaede, Akane e Shizuku disputam um dueto com Natsuru no karaokê',14,'era-seitetsu','arco-azuis',['kaede','akane','shizuku','natsuru'],'karaoke',causas=['ev-shizuku'],gat=['competicao-de-amor','varios-pretendentes'],f=WE)
ev('ev-mikoto','no festival, uma nova Kämpfer Vermelha ataca Natsuru, e ele reconhece Mikoto',20,'era-seitetsu','arco-moderador',['mikoto','natsuru','kaede'],'festival',causas=['ev-karaoke'],gat=['rival-de-infancia','amigo-feito-inimigo'],f=WE)
ev('ev-tregua','parte das Vermelhas e das Azuis faz uma trégua para revelar quem puxa os fios, e surgem as Brancas',21,'era-seitetsu','arco-moderador',['shizuku','natsuru','akane'],'seitetsu',causas=['ev-mikoto'],gat=['proposta-de-alianca','grupo-formado'],f=[W,TT])
ev('ev-leao','Shizuku faz o Leão Queimado de Kaede contar sobre o sistema Kämpfer',22,'era-seitetsu','arco-moderador',['shizuku','leao','natsuru'],'casa-shizuku',causas=['ev-tregua'],gat=['revelacao','segredo-guardado'],f=WE)
ev('ev-kaede-moderador','Kaede empunha katana e pistola contra a coalizão de Vermelhas e Azuis; as Brancas seguem as ordens dela',23,'era-seitetsu','arco-moderador',['kaede','natsuru','shizuku'],'seitetsu',causas=['ev-leao'],gat=['identidade-do-vilao','participante-revela-se'],f=W)
ev('ev-final-ln','no último volume das novels, Natsuru fica com Akane, segundo uma versão antiga da Wikipedia; a atual só diz que Akane passa a gostar dele',24,'era-seitetsu','arco-moderador',['natsuru','akane'],'seitetsu',causas=['ev-kaede-moderador'],gat=['declaracao','escolha-entre-dois-amados'],incerto=True,f=W)
ev('ev-final-manga','no mangá, Natsuru se apaixona por Shizuku',30,'era-seitetsu','arco-moderador',['natsuru','shizuku'],'seitetsu',causas=['ev-kaede-moderador'],cont='manga',gat=['o-enredo-diverge'],f=W)
ev('ev-final-anime','no anime, a escolha fica em aberto',31,'era-seitetsu','arco-moderador',['natsuru'],'seitetsu',causas=['ev-kaede-moderador'],cont='anime',gat=['o-enredo-diverge'],f=W)
g=L.gat
g('acordar-garota','acordar garota',3,'o rapaz acorda no corpo de uma garota e é chamado para uma guerra',['mudanca-de-corpo','chamado'],['ev-acorda'])
g('amada-ama-a-outra','a amada ama a outra forma',3,'a garota que ele ama se apaixona pela forma transformada dele',['identidade-dupla','primeiro-encontro-com-amor'],['ev-salva-kaede'])
g('guerra-de-cores','a guerra de cores',3,'meninas escolhidas lutam até a morte conforme a cor do bracelete',['jogo-mortal-anunciado','ordem-imoral'],['ev-moderador'])
g('tregua-contra-mestre','a trégua contra o mestre',3,'facções inimigas se unem para descobrir quem as obriga a lutar',['proposta-de-alianca','identidade-do-vilao'],['ev-tregua','ev-kaede-moderador'])
g('tres-finais','três finais',3,'cada versão termina com uma escolha diferente',['escolha-entre-dois-amados','o-enredo-diverge'],['ev-final-ln','ev-final-manga'])
L.entrada('colega-de-seitetsu','ser aluno de Seitetsu',['insercao','reencarnacao'],'ev-acorda')
L.entrada('corpo-de-natsuru','ser Natsuru na manhã em que acorda Kämpfer',['transmigracao'],'ev-acorda',corpo='natsuru')
L.entrada('kampfer-nova','ser escolhida como Kämpfer',['insercao','transmigracao'],'ev-aliadas',corpo='akane')
for i,t,o,d,f in [('kampfer-t','Kämpfer','Kämpfer','"lutador" em alemão; as escolhidas',W),('bracelete','bracelete','bracelet','o que ativa os poderes',W),('zauber','Zauber','Zauber','tipo mágico',W),('gewehr','Gewehr','Gewehr','tipo de arma de fogo',W),('schwert','Schwert','Schwert','tipo de lâmina',W),
 ('azul','Azul','Blue','a facção de Natsuru',WE),('vermelha','Vermelha','Red','a facção inimiga',WE),('branca','Branca','White','quem não quer lutar',W),('moderador-t','Moderador','Moderator','quem escolhe as Kämpfer',W),('mensageiro-t','mensageiro','messenger','o bicho de pelúcia que fala',W),
 ('harakiri','Harakiri Tora','Harakiri Tora','o tigre de Natsuru',MU),('seppuku','Seppuku Kuro Usagi','Black Seppuku Rabbit','o coelho de Akane',W),('leao-t','Leão Queimado','Burnt To Death Lion','o mensageiro de Kaede',WE),('tres-belezas','Três Belezas de Seitetsu','Three Beauties','Shizuku, Kaede e a forma de Natsuru',W),('seitetsu-t','Seitetsu','Seitetsu','a escola',W),
 ('beretta','Beretta 93R','Beretta 93R','a pistola de Kaede',W),('m1911','M1911A1','M1911A1','a pistola de Akane',W),('adagas','adagas com corrente','chained daggers','as armas de Shizuku',W),('bola-fogo','bola de fogo','fireball','o poder de Natsuru',W),('alemao','alemão','German','a língua dos termos',W),
 ('tsukiji','Toshihiko Tsukiji','Toshihiko Tsukiji','o autor',W),('senmu','Senmu','Senmu','o ilustrador',W),('mf-bunko','MF Bunko J','MF Bunko J','o selo',W),('media-factory','Media Factory','Media Factory','a editora',W),('nomad','Nomad','Nomad','o estúdio do anime',WE),
 ('fur-die-liebe','Für die Liebe','Kämpfer für die Liebe','os episódios extras',TT),('kaempferin','Kämpferin','Kämpferin','o feminino em alemão',TT),('karaoke-t','karaokê','karaoke','o dueto disputado',WE),('trégua','trégua','truce','o acordo entre facções',W),('quinze-volumes','quinze volumes','fifteen volumes','as novels',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: braceletes mágicos, mensageiros de pelúcia e transformação',[W,MU])
R('fonte-do-poder','o bracelete dado pelo Moderador, que transforma e dá um tipo de poder',[W,TT],sistemas=['kampfer-sistema'])
R('aquisicao','ser escolhida pelo Moderador',W)
R('custo','as Kämpfer devem lutar até a morte, segundo os mensageiros; muitas garotas morreram, segundo o TV Tropes',TT)
R('limites','toda Kämpfer é mulher, por isso Natsuru vira garota ao se transformar',W)
R('quem-pode','as escolhidas pelo Moderador',W)
R('heranca','não há herança',W)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva, sem volta registrada',TT)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses registrados; o leão mensageiro revela o motivo das lutas',W)
R('especies','humanos e mensageiros de pelúcia',[W,MU])
L.gravar({"id":"kampfer","formato":1,"nome":"Kämpfer","criadores":["Toshihiko Tsukiji"],"generos":["acao","comedia"],"tags":["troca-de-corpo","harem","ecchi"],
 "obras":[{"id":"ln","titulo":"Kämpfer (light novels)","tipo":"light-novel","anos":"2006–2011","cont":"ln"},{"id":"manga","titulo":"Kämpfer (mangá)","tipo":"manga","anos":"2008–2014","cont":"manga"},{"id":"anime","titulo":"Kämpfer (anime) e Für die Liebe","tipo":"anime","anos":"2009–2011","cont":"anime"}],
 "continuidades":[{"id":"ln","nome":"light novels","canonicidade":"principal"},{"id":"manga","nome":"mangá","canonicidade":"divergente","divergeDe":"ln","eventos":["ev-final-manga"],"nota":"no mangá Natsuru fica com Shizuku"},{"id":"anime","nome":"anime","canonicidade":"divergente","divergeDe":"ln","eventos":["ev-final-anime"],"nota":"no anime o final fica em aberto"}],
 "referencias":{"arcos":["As Azuis e as Vermelhas","As Brancas e o Moderador"],"fonte":W,"personagensNomeados":12,"personagensNomeadosNota":"Wikipedia e MangaUpdates"}})
