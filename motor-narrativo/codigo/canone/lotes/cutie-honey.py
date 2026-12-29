# Lote Cutie Honey (CE-D33). A lista pede Shin Cutie Honey (New Cutie Honey, 1994); ela entra aqui dentro da franquia de Go Nagai.
# O mangá de 1973 como continuidade principal; New Cutie Honey como divergente com eventos próprios; as demais versões como secundárias.
# Só fatos de enredo, nada sexualizado; em Cutie Honey Flash, Honey tem 16 anos: sem descrição física.
# Fontes: Wikipedia (Cutie Honey, New Cutie Honey, Cutie Honey Universe, filme de 2004) e a wiki Fandom de Go Nagai.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-cutie-honey'; WN='wp-new-cutie-honey'; WU='wp-cutie-honey-universe'; WF='wp-cutie-honey-filme'; WFL='wp-cutie-honey-flash'; FD='fandom-go-nagai-cutie-honey'
L=Lote('cutie-honey','fixador-elementos',W)
L.src(W,'Cutie Honey — Wikipedia','https://en.wikipedia.org/wiki/Cutie_Honey')
L.src(WN,'New Cutie Honey — Wikipedia','https://en.wikipedia.org/wiki/New_Cutie_Honey')
L.src(WU,'Cutie Honey Universe — Wikipedia','https://en.wikipedia.org/wiki/Cutie_Honey_Universe')
L.src(WF,'Cutie Honey (film) — Wikipedia','https://en.wikipedia.org/wiki/Cutie_Honey_(film)')
L.src(WFL,'Cutie Honey Flash — Wikipedia','https://en.wikipedia.org/wiki/Cutie_Honey_Flash')
L.src(FD,'Cutie Honey — Go Nagai Wiki','https://gonagai.fandom.com/wiki/Cutie_Honey')
L.era('era-kisaragi','O invento do Dr. Kisaragi','antes-da-obra',1,'o Dr. Kisaragi cria a androide Honey com o Fixador de Elementos do Ar, que a deixa se transformar',[WU,FD])
L.era('era-panther','A guerra contra a Panther Claw','obra',2,'a Panther Claw mata o Dr. Kisaragi para roubar o invento, e Honey luta para vingá-lo',[FD,WF])
L.era('era-nova','Cidade de Light','obra',3,'em New Cutie Honey, Honey vive como secretária do prefeito Light numa cidade tomada pelo crime',WN)
L.plano('japao','Japão','onde Honey luta contra a Panther Claw',W)
L.lei('lei-fixador','o Fixador de Elementos do Ar','o aparelho no corpo de Honey junta elementos do ar e lhe dá outras formas, como Cutie Honey',[WU,W])
for i,n,d in [('humano','humano',None),('androide','androide',None),('monstro','monstro da Panther Claw',None)]: L.esp(i,n,d,[W,FD])
L.sis('fixador-elementos','o Fixador de Elementos do Ar','tecnologia',['o aparelho do Dr. Kisaragi deixa Honey se transformar','Honey tem várias formas além de Cutie Honey','a Panther Claw quer o aparelho'],['o aparelho é o alvo de todos os vilões'],['Cutie Honey','Honey Idol','Panther Claw'],[WU,FD])
for i,n in [('laboratorio','o laboratório do Dr. Kisaragi'),('casa-hayami','a casa dos Hayami'),('saint-chapel','a escola Saint Chapel'),('covil','o covil da Panther Claw'),('cidade-light','a cidade do prefeito Light'),('prefeitura','a prefeitura')]: L.lugar(i,n,None,f=[WU,WN,FD])
for i,n,lid in [('panther','Panther Claw',['jill']),('hayami','família Hayami',['danbei']),('dolmeck-o','o bando de Dolmeck',['dolmeck'])]: L.org(i,n,None,lid,[FD,WN])
L.fem=set('honey jill zora natsuko deathstar seira miharu'.split())
p=L.p
p('honey','Honey Kisaragi','protagonista',[],['Cutie Honey','outras formas'],[('pai','kisaragi')],tracos=['androide criada pelo Dr. Kisaragi, guerreira do amor'],esp='androide',f=[WU,FD,W])
p('kisaragi','Dr. Kisaragi','família',[],[],tracos=['cientista que inventou o Fixador; morto pela Panther Claw'],f=[WF,FD])
p('danbei','Danbei Hayami','aliado',['hayami'],[],tracos=['pai de Seiji e Junpei, milionário com senso de justiça'],f=[WU,FD]); p('seiji','Seiji Hayami','aliado',['hayami'],[],tracos=['jornalista, o primeiro a descobrir o segredo de Honey'],f=[FD,W])
p('junpei','Junpei Hayami','aliado',['hayami'],[],f=[W,FD]); p('naojiro','Naojiro','aliado',['hayami'],[],tracos=['sobrinho de Danbei'],f=[W,FD])
p('jill','Sister Jill','vilã',['panther'],['chicote'],tracos=['chefe da Panther Claw no Japão, a principal inimiga de Honey'],f=[FD,WU])
p('zora','Panther Zora','vilã',['panther'],[],tracos=['irmã mais velha de Jill, comanda a Panther Claw'],f=[W,FD])
p('light','o prefeito Light','aliado',[],[],tracos=['prefeito da cidade de New Cutie Honey'],f=WN); p('dolmeck','Dolmeck','vilão',['dolmeck-o'],[],tracos=['quer governar a cidade sob seu comando'],f=WN)
p('chokkei','Chokkei Hayami','aliado',['hayami'],[],f=WN); p('akakabu','Akakabu Hayami','aliado',['hayami'],[],f=WN); p('daiko','Daiko Hayami','aliada',['hayami'],[],f=WN)
p('deathstar','Deathstar','vilã',['dolmeck-o'],[],f=WN); p('natsuko','Natsuko','aliada',[],[],tracos=['policial no filme de 2004'],f=WF)
p('zera','Príncipe Zera','neutro',[],[],tracos=['o "Príncipe do Crepúsculo" de Cutie Honey Flash'],f=WFL); p('seira','Seira','neutra',[],[],f=WFL)
p('gold-claw','Gold Claw','vilã',['panther'],[],f=WF); p('scarlet-claw','Scarlet Claw','vilã',['panther'],[],f=W); p('cobalt','Cobalt Claw','vilã',['panther'],[],f=W)
for a,(i,n) in enumerate([('arco-vinganca','A vingança de Honey'),('arco-nova','New Cutie Honey')]): L.arco(i,n,a+1,'manga',[],f=[FD,WN])
ev=L.ev
ev('ev-criacao','o Dr. Kisaragi cria Honey e o Fixador de Elementos do Ar',1,'era-kisaragi',None,['kisaragi','honey'],'laboratorio',gat=['descoberta-cientifica','verdadeira-origem'],f=[WU,FD])
ev('ev-morte-pai','a Panther Claw mata o Dr. Kisaragi para roubar o invento',10,'era-panther','arco-vinganca',['kisaragi','jill','honey'],'laboratorio',causas=['ev-criacao'],muda=[('kisaragi','vivo',False)],gat=['morte-de-quem-cuidava','juramento-de-vinganca'],f=[WF,FD])
ev('ev-hayami','Honey é ajudada por Danbei e os filhos, o jornalista Seiji e o pequeno Junpei; Seiji descobre o segredo dela',11,'era-panther','arco-vinganca',['honey','danbei','seiji','junpei'],'casa-hayami',causas=['ev-morte-pai'],gat=['familia-adotiva','mascara-caida'],f=[W,FD])
ev('ev-androides','Jill manda vários androides atacar Honey e tentar roubar o invento',12,'era-panther','arco-vinganca',['jill','honey'],'covil',causas=['ev-hayami'],gat=['monstro-solto','reliquia-roubada'],f=FD)
ev('ev-saint-chapel','em Cutie Honey Universe, a Panther Claw ataca a escola Saint Chapel para levar Honey ao desespero',13,'era-panther','arco-vinganca',['jill','honey'],'saint-chapel',causas=['ev-androides'],gat=['ataque-a-escola','juramento-de-vinganca'],f=WU)
ev('ev-covil','Honey invade o covil da Panther Claw para deter Sister Jill',14,'era-panther','arco-vinganca',['honey','jill','zora'],'covil',causas=['ev-saint-chapel'],gat=['invasao','duelo-decisivo'],f=[WU,FD])
ev('ev-dolmeck','em New Cutie Honey, Dolmeck para os atacantes e propõe ao prefeito Light governar a cidade sob ele',20,'era-nova','arco-nova',['dolmeck','light'],'prefeitura',causas=['ev-criacao'],cont='nova',gat=['vilao-revela-plano','proposta-de-alianca'],f=WN)
ev('ev-secretaria','sem que ninguém saiba, a secretária de Light é Honey Kisaragi',21,'era-nova','arco-nova',['honey','light'],'prefeitura',causas=['ev-dolmeck'],cont='nova',gat=['identidade-dupla'],f=WN)
ev('ev-memoria','Honey enfrenta uma gangue e Deathstar, recupera poderes e memórias perdidos e vence o grupo',22,'era-nova','arco-nova',['honey','deathstar'],'cidade-light',causas=['ev-secretaria'],cont='nova',gat=['perda-de-memoria','despertar-na-crise'],f=WN)
ev('ev-light-acordo','Light aceita combater o crime com a ajuda de Honey',23,'era-nova','arco-nova',['light','honey'],'prefeitura',causas=['ev-memoria'],cont='nova',gat=['proposta-de-alianca','grupo-formado'],f=WN)
ev('ev-mudanca','Honey vai morar na casa de Danbei Hayami, personagem que volta da série de 1973',24,'era-nova','arco-nova',['honey','danbei','chokkei'],'casa-hayami',causas=['ev-light-acordo'],cont='nova',gat=['familia-adotiva','reencontro'],f=WN)
g=L.gat
g('filha-androide','a filha androide',3,'um cientista cria uma androide como filha e é morto pelo invento',['descoberta-cientifica','morte-de-quem-cuidava'],['ev-criacao','ev-morte-pai'])
g('familia-que-acolhe','a família que acolhe',3,'uma família excêntrica acolhe a heroína e descobre o segredo dela',['familia-adotiva','mascara-caida'],['ev-hayami'])
g('organizacao-que-cobica','a organização que cobiça',3,'uma organização manda monstros atrás do invento que a heroína carrega',['monstro-solto','reliquia-roubada'],['ev-androides'])
g('secretaria-secreta','a secretária secreta',3,'a secretária do prefeito é a heroína que combate o crime',['identidade-dupla','proposta-de-alianca'],['ev-secretaria','ev-light-acordo'])
g('memoria-que-volta','a memória que volta',3,'a heroína recupera poderes e memórias no meio da luta',['perda-de-memoria','despertar-na-crise'],['ev-memoria'])
L.entrada('amigo-dos-hayami','ser amigo da família Hayami',['insercao','reencarnacao'],'ev-hayami')
L.entrada('corpo-de-honey','ser Honey no dia em que o pai morre',['transmigracao'],'ev-morte-pai',corpo='honey')
L.entrada('morador-da-cidade','ser morador da cidade de Light',['insercao','transmigracao'],'ev-dolmeck',corpo='chokkei')
for i,t,o,d,f in [('fixador','Fixador de Elementos do Ar','Airborne Element Fixing Device','o aparelho de Honey',WU),('honey-system','Honey System','Honey System','outro nome do aparelho',W),('panther-t','Panther Claw','Panther Claw','a organização inimiga',FD),('guerreira-amor','guerreira do amor','warrior of love','Cutie Honey',WU),('honey-idol','Honey Idol','Idol Honey','uma das formas',WU),
 ('quatro-generais','Quatro Generais','Four Generals','os servos de Jill',W),('pcis','PCIS','PCIS','a polícia de Universe',WU),('saint-chapel-t','Saint Chapel','Saint Chapel','a escola de Universe',WU),('principe-crepusculo','Príncipe do Crepúsculo','Twilight Prince','Zera',W),('i-system','I-System','I-System','o invento no filme',WF),
 ('nagai','Go Nagai','Go Nagai','o criador',W),('toei','Toei','Toei','o estúdio de 1973 e 1994',WN),('flash','Cutie Honey Flash','Cutie Honey Flash','a série de 1997',W),('re-cutie','Re: Cutie Honey','Re: Cutie Honey','a OVA de 2004',W),('universe','Cutie Honey Universe','Cutie Honey Universe','a série de 2018',WU),
 ('anno','Hideaki Anno','Hideaki Anno','diretor do filme de 2004',WF),('the-live','Cutie Honey: The Live','Cutie Honey: The Live','a série live-action',W),('adv','ADV Films','ADV Films','a licenciadora de New Cutie Honey',WN),('shin','Shin Cutie Honey','Shin Kyūtī Hanī','o título japonês de New Cutie Honey',WN),('1973','1973','1973','o ano da criação',WN),
 ('abashiri','Abashiri Family','Abashiri Family','a obra que inspirou Danbei',W),('devilman','Devilman','Devilman','outra obra de Nagai com participação',W),('mazinger','Mazinger Z','Mazinger Z','outra obra de Nagai',W),('chicote','chicote','whip','a arma de Jill',W),('secretaria-t','secretária','secretary','o disfarce de Honey em 1994',WN),
 ('prefeito-t','prefeito','Mayor','Light',WN),('jornalista','jornalista','journalist','Seiji',FD),('milionario','milionário','millionaire','Danbei',WU),('androide-t','androide','android','o que Honey é',WU),('vinganca','vingança','revenge','o motivo de Honey',FD)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','em parte: Honey é uma androide; a Panther Claw tem monstros e seres antigos',[W,FD])
R('fonte-do-poder','o Fixador de Elementos do Ar dentro do corpo de Honey',[WU,W],sistemas=['fixador-elementos'])
R('aquisicao','Honey foi construída com o aparelho pelo Dr. Kisaragi',[WU,FD])
R('custo','o aparelho faz de Honey alvo constante da Panther Claw; o pai dela morreu por ele',FD)
R('limites','a fonte não registra limites gerais do aparelho',W)
R('quem-pode','só Honey tem o aparelho',WU)
R('heranca','o invento vem do pai de Honey',WU)
R('tecnologia','alta: androides e aparelhos que fixam elementos',W)
R('morte','definitiva; o Dr. Kisaragi morre',WF)
R('tempo-e-dimensoes','cada série é uma continuidade própria; o one-shot Oedo Honey tem viagem no tempo',W)
R('divindades','não há deuses registrados; algumas versões têm elementos angelicais',W)
R('especies','humanos, androides e monstros da Panther Claw',[W,FD])
L.gravar({"id":"cutie-honey","formato":1,"nome":"Cutie Honey","criadores":["Go Nagai"],"generos":["acao","ficcao-cientifica"],"tags":["androide","transformacao","ecchi"],
 "obras":[{"id":"manga","titulo":"Cutie Honey (mangá)","tipo":"manga","anos":"1973–1974","cont":"manga"},{"id":"anime-1973","titulo":"Cutie Honey (anime)","tipo":"anime","anos":"1973–1974","cont":"manga"},{"id":"shin","titulo":"Shin Cutie Honey / New Cutie Honey (OVA)","tipo":"ova","anos":"1994–1995","cont":"nova"},
  {"id":"flash","titulo":"Cutie Honey Flash","tipo":"anime","anos":"1997","cont":"outras"},{"id":"filme","titulo":"Cutie Honey (filme live-action)","tipo":"live-action","anos":"2004","cont":"outras"},{"id":"re","titulo":"Re: Cutie Honey (OVA)","tipo":"ova","anos":"2004","cont":"outras"},{"id":"universe","titulo":"Cutie Honey Universe","tipo":"anime","anos":"2018","cont":"outras"}],
 "continuidades":[{"id":"manga","nome":"mangá e anime de 1973","canonicidade":"principal"},{"id":"nova","nome":"New Cutie Honey","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-dolmeck","ev-secretaria","ev-memoria","ev-light-acordo","ev-mudanca"],"nota":"história própria na cidade do prefeito Light"},
  {"id":"outras","nome":"Flash, filme, Re: e Universe","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"cada uma reconta a origem a seu modo"}}],
 "referencias":{"arcos":["A vingança de Honey","New Cutie Honey"],"fonte":W,"personagensNomeados":20,"personagensNomeadosNota":"Wikipedia e Fandom"}})
