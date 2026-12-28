# Lote Freezing (CD-D12). Mangá de Dall-Young Lim e Kwang-Hyun Kim como continuidade principal; anime e spin-offs como secundárias.
# Só fatos de enredo, nada sexualizado. Fonte: Wikipedia (obra), que nomeia poucos personagens.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-freezing'
L=Lote('freezing','estigmas',W)
L.src(W,'Freezing (manga) — Wikipedia','https://en.wikipedia.org/wiki/Freezing_(manga)')
L.era('era-nova','Os Nova Clashes','antes-da-obra',1,'seres de outra dimensão, os Nova, atacam a Terra; meninas com Estigmas, as Pandoras, são treinadas para enfrentá-los',W)
L.era('era-genetics','West Genetics','obra',2,'Kazuya Aoi entra na academia West Genetics, onde Pandoras e Limiters se formam',W)
L.plano('terra','Terra','o mundo de 2065, sob ataques dos Nova',W); L.plano('elca-p','Elca','o mundo de origem dos Nova',W)
L.lei('lei-pandora','Pandoras e Limiters','Pandoras lutam com Estigmas implantados; Limiters as acompanham e usam o freezing para imobilizar inimigos',W)
for i,n,d in [('humano','humano',None),('pandora','Pandora','menina com Estigmas'),('nova','Nova','ser de Elca')]: L.esp(i,n,d,[W])
L.sis('estigmas','Estigmas e freezing','implante',['as Pandoras recebem Estigmas e lutam com armas de energia','os Limiters usam o freezing para imobilizar','o projeto E-Pandora dá Estigmas a meninas comuns'],['uma E-Pandora pode perder o controle, conforme a obra'],['Pandora','Limiter','E-Pandora','Buster','Valquíria'],[W])
for i,n in [('west-genetics','a academia West Genetics'),('lab','o laboratório subterrâneo da escola'),('alasca','a base do Alasca'),('chevalier-l','a sede da Chevalier'),('elca-l','Elca')]: L.lugar(i,n,None,f=W)
for i,n,lid in [('genetics','West Genetics',[]),('chevalier','Chevalier',[]),('valquirias','Valquírias',[]),('busters','Busters',[]),('lendarias','Pandoras Lendárias',[]),('projeto-gengo','o projeto de Gengo',['gengo'])]: L.org(i,n,None,lid,W)
L.fem=set('satellizer rana amelia kazuha chiffon ticy yumi elize arcadia elizabeth cleo'.split())
p=L.p
p('kazuya','Kazuya Aoi','protagonista',['genetics'],['freezing'],[('parceira','satellizer'),('avô','gengo')],tracos=['Limiter da West Genetics, cuja irmã falecida era Pandora'],f=W)
p('satellizer','Satellizer el Bridget','protagonista',['genetics'],['Estigmas'],[('parceiro','kazuya'),('irmão','louis')],tracos=['Pandora conhecida como "Rainha Intocável"'],esp='pandora',f=W)
p('rana','Rana Linchen','rival',['genetics'],[],tracos=['rival de Satellizer, acha que Kazuya é sua alma gêmea'],esp='pandora',f=W)
p('amelia','Amelia Evans','vilã',[],['Estigmas'],tracos=['E-Pandora que lidera a rebelião no Alasca'],esp='pandora',f=W)
p('gengo','Gengo Aoi','neutro',['projeto-gengo'],['ciência'],tracos=['avô de Kazuya, dono de um projeto de Pandoras'],f=W)
p('kazuha','Kazuha Aoi','neutra',['genetics'],['Estigmas'],tracos=['protagonista de Zero, no segundo ano da West Genetics'],esp='pandora',f=W)
p('chiffon','Chiffon Fairchild','neutra',['genetics'],[],tracos=['de First Chronicle, depois presidente do conselho estudantil'],esp='pandora',f=W)
p('ticy','Ticy Phenyl','neutra',['genetics'],['Estigmas'],tracos=['depois vice-presidente do conselho'],esp='pandora',f=W)
p('yumi','Yumi Kim','neutra',['genetics'],[],tracos=['de Zero'],esp='pandora',f=W); p('elize','Elize Schmitz','neutra',['genetics'],[],tracos=['companheira de Kazuha Aoi em Zero'],esp='pandora',f=W)
p('louis','Louis','neutro',[],[],tracos=['irmão de Satellizer'],f=W); p('arcadia','Arcadia 01 (Filha de Cassandra)','neutra',[],[],tracos=['desperta da estase em resposta ao poder do irmão'],f=W)
p('elizabeth','Elizabeth','neutra',['genetics'],[],f=W); p('cleo','Cleo Brand','neutra',['genetics'],[],f=W)
for a,(i,n) in enumerate([('arco-genetics','West Genetics e o Alasca'),('arco-gengo','Gengo, os Busters e Elca')]): L.arco(i,n,a+1,'manga',[],f=W)
ev=L.ev
ev('ev-irma','a irmã de Kazuya, uma Pandora, morre',1,'era-nova',None,['kazuya'],'west-genetics',gat=['morte-de-quem-cuidava'],f=W)
ev('ev-parceria','Kazuya ajuda Satellizer a vencer lutas e vira o Limiter dela',10,'era-genetics','arco-genetics',['kazuya','satellizer'],'west-genetics',causas=['ev-irma'],gat=['primeiro-parceiro','pacto-de-vinculo'],f=W)
ev('ev-rana','Rana chega e disputa Kazuya com Satellizer',11,'era-genetics','arco-genetics',['rana','satellizer','kazuya'],'west-genetics',causas=['ev-parceria'],gat=['competicao-de-amor','desafio-de-rival'],f=W)
ev('ev-nova-lab','Novas atacam o laboratório subterrâneo da escola e a rivalidade é posta de lado',12,'era-genetics','arco-genetics',['satellizer','rana','kazuya'],'lab',causas=['ev-rana'],gat=['ataque-a-escola','aliado-improvavel'],f=W)
ev('ev-e-pandora','Satellizer e Kazuya ajudam no projeto E-Pandora, que dá Estigmas a meninas comuns',13,'era-genetics','arco-genetics',['satellizer','kazuya'],'alasca',causas=['ev-nova-lab'],gat=['projeto-secreto'],f=W)
ev('ev-berserk','uma E-Pandora perde o controle',14,'era-genetics','arco-genetics',['amelia'],'alasca',causas=['ev-e-pandora'],gat=['monstro-solto'],f=W)
ev('ev-rebeliao','Amelia Evans lidera uma rebelião que vira um Nova Clash completo',15,'era-genetics','arco-genetics',['amelia','satellizer','kazuya'],'alasca',causas=['ev-berserk'],gat=['golpe-de-estado','guerra-declarada'],f=W)
ev('ev-valquirias','Satellizer e Rana entram num time com as Valquírias do projeto de Gengo',20,'era-genetics','arco-gengo',['satellizer','rana','gengo'],'west-genetics',causas=['ev-rebeliao'],gat=['grupo-formado'],f=W)
ev('ev-demonstracao','numa demonstração, ilusões e falsos Novas se multiplicam e devastam a Genetics',21,'era-genetics','arco-gengo',['gengo'],'west-genetics',causas=['ev-valquirias'],gat=['plano-falha','destruicao-do-lar'],f=W)
ev('ev-lendarias','Gengo solta as Pandoras Lendárias, que são tias de Kazuya',22,'era-genetics','arco-gengo',['gengo','kazuya'],'west-genetics',causas=['ev-demonstracao'],gat=['segredo-de-familia'],f=W)
ev('ev-busters','a Chevalier tenta assassinar Gengo usando os Busters, condenados; o plano falha quando Pandoras Lendárias viram Novas',23,'era-genetics','arco-gengo',['gengo'],'chevalier-l',causas=['ev-lendarias'],gat=['traicao-da-organizacao','virar-monstro'],f=W)
ev('ev-freezing','o poder de freezing de Kazuya derrota as Pandoras Lendárias transformadas',24,'era-genetics','arco-gengo',['kazuya'],'west-genetics',causas=['ev-busters'],gat=['despertar-de-poder','duelo-decisivo'],f=W)
ev('ev-arcadia','Arcadia 01 desperta da estase em resposta ao poder do irmão',25,'era-genetics','arco-gengo',['arcadia'],'chevalier-l',causas=['ev-freezing'],gat=['despertar-de-poder'],f=W)
ev('ev-elca','Gengo manda Kazuya a Elca, mundo dos Novas, onde ele acha versões alternativas de conhecidos',26,'era-genetics','arco-gengo',['kazuya','gengo'],'elca-l',causas=['ev-freezing'],gat=['portal-para-outro-reino','verdade-do-mundo'],f=W)
g=L.gat
g('parceiro-de-batalha','o parceiro de batalha',3,'um garoto vira o parceiro de combate da lutadora que todos evitam',['primeiro-parceiro','pacto-de-vinculo'],['ev-parceria'])
g('soldadas-artificiais','as soldadas artificiais',3,'meninas comuns recebem implantes para lutar, e uma delas perde o controle',['projeto-secreto','monstro-solto'],['ev-e-pandora','ev-berserk'])
g('rebeliao-das-cobaias','a rebelião das cobaias',3,'as cobaias de um projeto se revoltam e a revolta vira guerra',['golpe-de-estado','guerra-declarada'],['ev-rebeliao'])
g('avo-cientista','o avô cientista',3,'o avô do herói comanda experimentos e esconde que as armas são parentes dele',['segredo-de-familia','projeto-secreto'],['ev-lendarias'])
g('mundo-dos-invasores','o mundo dos invasores',3,'o herói vai ao mundo de onde vêm os monstros e encontra cópias de quem conhece',['portal-para-outro-reino','verdade-do-mundo'],['ev-elca'])
L.entrada('aluno-da-genetics','entrar na West Genetics junto com Kazuya',['insercao','reencarnacao'],'ev-parceria')
L.entrada('corpo-de-kazuya','ser Kazuya no dia em que conhece Satellizer',['transmigracao'],'ev-parceria',corpo='kazuya')
L.entrada('pandora-do-alasca','ser uma Pandora na base do Alasca',['insercao','transmigracao'],'ev-e-pandora',corpo='chiffon')
for i,t,o in [('pandora-t','Pandora','Pandora'),('limiter-t','Limiter','Limiter'),('nova-t','Nova','Nova'),('estigma','Estigma','Stigmata'),('freezing-t','freezing','freezing'),('e-pandora','E-Pandora','E-Pandora'),('genetics-t','West Genetics','West Genetics'),('chevalier-t','Chevalier','Chevalier'),
 ('valquiria','Valquíria','Valkyrie'),('buster','Buster','Buster'),('lendaria','Pandora Lendária','Legendary Pandora'),('anti-freezing','anti-freezing','anti-freezing'),('nova-clash','Nova Clash','Nova Clash'),('elca-t','Elca','Elca'),('rainha','Rainha Intocável','Untouchable Queen'),
 ('alasca-t','Alasca','Alaska'),('estase','estase','stasis'),('conselho','conselho estudantil','Student Council'),('first-chronicle','First Chronicle','Freezing: First Chronicle'),('zero-t','Zero','Freezing: Zero'),('pair-love','Pair Love Stories','Freezing Pair Love Stories'),('vibration','Vibration','Freezing Vibration'),
 ('acgt','A.C.G.T','A.C.G.T'),('comic-valkyrie','Comic Valkyrie','Comic Valkyrie'),('extension','Extension','Freezing Extension'),('genetics-tv','Genetics TV','Freezing: Genetics TV'),('hiato','hiato','hiatus'),('2065','2065','2065'),('dimensao','outra dimensão','other dimension'),('academia','academia','academy')]:
    L.termo(i,t,o,{'pandora-t':'menina com Estigmas','limiter-t':'parceiro da Pandora','nova-t':'o invasor','estigma':'o implante das Pandoras','freezing-t':'o poder de imobilizar'}.get(i,'termo da obra'),[W])
R=L.regra
R('sobrenatural','em parte: os Nova vêm de outro mundo; os poderes humanos vêm de implantes',W)
R('fonte-do-poder','os Estigmas implantados nas Pandoras e o freezing dos Limiters',W,sistemas=['estigmas'])
R('aquisicao','por implante de Estigmas; o projeto E-Pandora tenta isso em meninas comuns',W,sistemas=['estigmas'])
R('custo','uma E-Pandora perdeu o controle; Pandoras Lendárias viraram Novas',W)
R('limites','o anti-freezing dos Busters faz algumas Pandoras Lendárias virarem Novas',W)
R('quem-pode','Pandoras, Limiters e quem recebe os implantes',W)
R('heranca','a família Aoi está ligada ao projeto: as Pandoras Lendárias são tias de Kazuya',W)
R('tecnologia','futurista, de 2065, com implantes e estase',W)
R('morte','definitiva; a irmã de Kazuya morreu',W)
R('tempo-e-dimensoes','os Nova vêm de Elca, outro mundo que pode estar ligado diretamente à Terra',W)
R('divindades','a fonte não descreve deuses',W)
R('especies','humanos, Pandoras e Novas',W)
L.gravar({"id":"freezing","formato":1,"nome":"Freezing","criadores":["Dall-Young Lim","Kwang-Hyun Kim"],"generos":["acao","ficcao-cientifica"],"tags":["academia","invasores"],
 "obras":[{"id":"manga","titulo":"Freezing (mangá, em hiato)","tipo":"manga","anos":"2007–2019","cont":"manga"},{"id":"anime-1","titulo":"Freezing (anime)","tipo":"anime","anos":"2011","cont":"anime"},{"id":"vibration","titulo":"Freezing Vibration (anime)","tipo":"anime","anos":"2013","cont":"anime"},
  {"id":"first","titulo":"Freezing: First Chronicle","tipo":"manga","anos":"2011–2012","cont":"spinoffs"},{"id":"zero","titulo":"Freezing: Zero","tipo":"manga","anos":"2012–2015","cont":"spinoffs"},{"id":"pair","titulo":"Freezing Pair Love Stories","tipo":"manga","anos":"2013–2014","cont":"spinoffs"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só lista as temporadas"}},{"id":"spinoffs","nome":"spin-offs","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só os lista"}}],
 "referencias":{"arcos":["West Genetics e o Alasca","Gengo, os Busters e Elca"],"fonte":W,"personagensNomeados":14,"personagensNomeadosNota":"a Wikipedia nomeia poucos personagens; o elenco aqui é o que ela nomeia"}})
