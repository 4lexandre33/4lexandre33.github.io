# Lote Hundred (CE-D14). Light novels de Jun Misaki como continuidade principal; anime de 2016 e mangás como secundárias.
# Só fatos de enredo, nada sexualizado.
# Fontes: Wikipedia, TV Tropes e Anibase (fichas e sinopse).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-hundred'; TT='tvtropes-hundred'; AB='anibase-hundred'
L=Lote('hundred','hundred-armas',W)
L.src(W,'Hundred (novel series) — Wikipedia','https://en.wikipedia.org/wiki/Hundred_(novel_series)')
L.src(TT,'Hundred — TV Tropes','https://www.tvtropes.org/pmwiki/pmwiki.php/Literature/Hundred')
L.src(AB,'Hundred — Anibase (obra e Hayato Kisaragi)','https://anibase.net/en/character/4dKVa/Hayato-Kisaragi')
L.era('era-infancia','O vírus Savage','antes-da-obra',1,'criança, Hayato é exposto ao vírus Savage ao tentar ajudar Emilia e vira um Variante',AB)
L.era('era-little-garden','Little Garden','obra',2,'Hayato entra no navio-academia Little Garden para lutar contra os Savages',[W,AB])
L.plano('terra','Terra invadida','a Terra atacada por seres misteriosos chamados Savages',[AB,W])
L.lei('lei-hundred','as Hundred','só as armas chamadas Hundred enfrentam os Savages; quem as usa é um Slayer',[AB,W])
for i,n,d in [('humano','humano',None),('variante','Variante','humano infectado pelo vírus Savage'),('savage','Savage','ser misterioso que invade a Terra')]: L.esp(i,n,d,[AB,W])
L.sis('hundred-armas','Hundred e Slayers','arma',['as Hundred são armas que só funcionam com alta compatibilidade','os Slayers estudam e lutam a partir de Little Garden','Variantes têm compatibilidade muito alta'],['a compatibilidade decide quem pode usar'],['Slayer','Variante','Rainha'],[W,AB])
for i,n in [('little-garden','o navio-academia Little Garden'),('yamato','o Império de Yamato'),('orfanato','o orfanato de Hayato e Karen'),('dormitorio','o quarto de Hayato e Emilia'),('campo-batalha','o campo de batalha contra os Savages')]: L.lugar(i,n,None,f=[AB,TT])
for i,n,lid in [('little-garden-o','Little Garden',['claire']),('conselho','conselho estudantil',['claire']),('warslan','Warslan',['judar'])]: L.org(i,n,None,lid,[AB,W])
L.fem=set('emilia claire sakura karen erica liddy vitaly charlotte miharu nakri nesat souffle'.split())
p=L.p
p('hayato','Hayato Kisaragi','protagonista',['little-garden-o','conselho'],['Hundred','Variante'],[('irmã','karen'),('amiga de infância','emilia')],tracos=['órfão que entra em Little Garden para pagar o tratamento da irmã','tem a maior compatibilidade com Hundred da história'],esp='variante',f=[AB,W])
p('emilia','Emilia Hermit (Emile Crossfode)','protagonista',['little-garden-o'],[],tracos=['colega de quarto disfarçada de rapaz; amiga de infância de Hayato'],f=[AB,W,TT])
p('claire','Claire Harvey','aliada',['conselho'],['Hundred'],tracos=['presidente do conselho, a "Rainha", a Slayer mais forte'],f=[AB,TT])
p('sakura','Sakura Kirishima','aliada',['little-garden-o'],[],tracos=['ídolo famosa; Hayato vira guarda-costas dela'],f=[W,TT])
p('karen','Karen Kisaragi','família',[],[],tracos=['irmã doente de Hayato; desconfiou de Emilia desde o início'],f=[W,AB])
p('judar','Judar Harvey','antagonista',['warslan'],[],f=W); p('erica','Erica Candle','neutra',['conselho'],[],f=W); p('liddy','Liddy Steinberg','rival',['little-garden-o'],[],f=W)
p('fritz','Fritz Granz','neutro',['little-garden-o'],[],f=W); p('vitaly','Vitaly Tynyanov','antagonista',[],[],f=[W,AB]); p('charlotte','Charlotte Dimandias','neutra',[],[],f=W)
p('miharu','Miharu Kashiwagi','aliada',['little-garden-o'],[],f=AB)
for a,(i,n) in enumerate([('arco-chegada','A chegada a Little Garden'),('arco-variantes','Sakura e os Variantes')]): L.arco(i,n,a+1,'ln',[],f=[AB,TT])
ev=L.ev
ev('ev-virus','criança, Hayato é exposto ao vírus Savage ao tentar ajudar Emilia e promete ser o cavaleiro dela',1,'era-infancia',None,['hayato','emilia'],'yamato',gat=['juramento','mordido'],f=AB)
ev('ev-orfanato','órfão, Hayato cresce num orfanato com a irmã doente, Karen',2,'era-infancia',None,['hayato','karen'],'orfanato',causas=['ev-virus'],gat=['pobreza','doenca-grave'],f=AB)
ev('ev-teste','num teste ao acaso, Hayato tira a maior compatibilidade com Hundred da história e vai a Little Garden',10,'era-little-garden','arco-chegada',['hayato'],'little-garden',causas=['ev-orfanato'],gat=['convite-para-escola','exame-ou-prova'],f=AB)
ev('ev-emile','o colega de quarto Emile parece saber muito sobre Hayato e desperta nele uma nostalgia',11,'era-little-garden','arco-chegada',['hayato','emilia'],'dormitorio',causas=['ev-teste'],gat=['identidade-dupla','reencontro'],f=[AB,W])
ev('ev-duelo-claire','logo depois de entrar, Hayato é desafiado para um duelo pela "Rainha" Claire',12,'era-little-garden','arco-chegada',['claire','hayato'],'little-garden',causas=['ev-emile'],gat=['desafio-de-rival','duelo-decisivo'],f=AB)
ev('ev-savage','Hayato, Emilia e os colegas começam a lutar contra os Savages',13,'era-little-garden','arco-chegada',['hayato','emilia','claire','miharu'],'campo-batalha',causas=['ev-duelo-claire'],gat=['invasao','grupo-formado'],f=AB)
ev('ev-variante','Emilia explica a Hayato que ele é um Variante',14,'era-little-garden','arco-chegada',['emilia','hayato'],'little-garden',causas=['ev-savage'],gat=['verdadeira-origem','revelacao'],f=AB)
ev('ev-guarda-costas','Hayato vira guarda-costas da ídolo Sakura, e algo se move nas sombras',20,'era-little-garden','arco-variantes',['hayato','sakura'],'little-garden',causas=['ev-variante'],gat=['missao-recebida','espiao-no-grupo'],f=TT)
ev('ev-cabo','depois que Sakura entra em Little Garden, Claire e Emilia disputam Hayato com ela',21,'era-little-garden','arco-variantes',['sakura','claire','emilia','hayato'],'little-garden',causas=['ev-guarda-costas'],gat=['competicao-de-amor','varios-pretendentes'],f=TT)
ev('ev-karen-amiga','Karen fica amiga de Sakura',22,'era-little-garden','arco-variantes',['karen','sakura'],'little-garden',causas=['ev-cabo'],gat=['aliado-improvavel'],f=W)
ev('ev-vice','Hayato vira vice-presidente do conselho, dividido entre Emilia e Claire',23,'era-little-garden','arco-variantes',['hayato','emilia','claire'],'little-garden',causas=['ev-karen-amiga'],gat=['promocao','triangulo-amoroso'],incerto=True,f=AB)
ev('ev-yamato','no volume 4, Hayato, Emilia, Sakura, Karen e Miharu visitam Yamato; o anime pula essa parte',24,'era-little-garden','arco-variantes',['hayato','emilia','sakura','karen','miharu'],'yamato',causas=['ev-vice'],gat=['volta-para-casa'],f=TT)
g=L.gat
g('irmao-pela-irma','o irmão pela irmã',3,'o órfão entra na academia de guerra para pagar o tratamento da irmã doente',['doenca-grave','convite-para-escola'],['ev-orfanato','ev-teste'])
g('colega-disfarcada','a colega disfarçada',3,'o colega de quarto é na verdade a amiga de infância disfarçada',['identidade-dupla','reencontro'],['ev-emile'])
g('rainha-desafia','a rainha desafia',3,'a aluna mais forte desafia o novato recém-chegado',['desafio-de-rival','duelo-decisivo'],['ev-duelo-claire'])
g('infectado-pelo-inimigo','o infectado pelo inimigo',3,'o herói tirou o poder do vírus do inimigo que enfrenta',['mordido','verdadeira-origem'],['ev-virus','ev-variante'])
g('guarda-da-idolo','o guarda da ídolo',3,'o herói vira guarda-costas de uma ídolo enquanto algo se move nas sombras',['missao-recebida','espiao-no-grupo'],['ev-guarda-costas'])
L.entrada('aluno-de-little-garden','ser aluno novato de Little Garden',['insercao','reencarnacao'],'ev-teste')
L.entrada('corpo-de-hayato','ser Hayato no dia do teste',['transmigracao'],'ev-teste',corpo='hayato')
L.entrada('membro-do-conselho','entrar no conselho estudantil',['insercao','transmigracao'],'ev-duelo-claire',corpo='fritz')
for i,t,o,d,f in [('hundred-t','Hundred','Hundred','a arma contra os Savages',W),('slayer','Slayer','Slayer','quem usa Hundred',AB),('savage-t','Savage','Savage','o invasor',AB),('variante-t','Variante','Variant','humano infectado',AB),('little-garden-t','Little Garden','Little Garden','o navio-academia',W),
 ('rainha-t','Rainha','Queen','o apelido de Claire',AB),('compatibilidade','compatibilidade','compatibility','a nota que decide quem usa Hundred',AB),('virus','vírus Savage','Savage virus','o que fez de Hayato um Variante',AB),('yamato-t','Yamato','Yamato','o país de Hayato',AB),('conselho-t','conselho estudantil','student council','o grupo de Claire',AB),
 ('cavaleiro','cavaleiro','knight','a promessa de Hayato a Emilia',AB),('idolo','ídolo','idol','a profissão de Sakura',W),('warslan-t','Warslan','Warslan','a empresa de Judar',W),('ga-bunko','GA Bunko','GA Bunko','o selo das novels',W),('sb','SB Creative','SB Creative','a editora',W),
 ('misaki','Jun Misaki','Jun Misaki','o autor',W),('okuma','Nekosuke Ōkuma','Nekosuke Ōkuma','o ilustrador',W),('ims','Production IMS','Production IMS','o estúdio do anime',W),('dragon-age','Monthly Dragon Age','Monthly Dragon Age','a revista do mangá',AB),('16-volumes','16 volumes','16 volumes','o tamanho das novels',AB),
 ('navio','navio-cidade','ship city','o que Little Garden é',AB),('orfanato-t','orfanato','orphanage','onde Hayato cresceu',AB),('guarda','guarda-costas','bodyguard','a missão de Hayato com Sakura',TT),('vice','vice-presidente','vice-president','o cargo de Hayato',AB),('nitro','Nitroplus','Nitro+','o estúdio do ilustrador',AB),
 ('funimation','Funimation','Funimation','a licenciadora',TT),('crunchyroll','Crunchyroll','Crunchyroll','o streaming do anime',TT),('quatro-volumes','quatro volumes','first four volumes','o que o anime adapta',TT),('emile-t','Emile Crossfode','Emile Crossfode','o disfarce de Emilia',AB),('duelo-t','duelo','duel','o desafio de Claire',AB)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não: é ficção científica com armas e invasores alienígenas',W)
R('fonte-do-poder','as armas Hundred e a compatibilidade de quem as usa; Variantes ganham poder do vírus Savage',[W,AB],sistemas=['hundred-armas'])
R('aquisicao','por teste de compatibilidade e treino em Little Garden; ou pela infecção do vírus',AB)
R('custo','a fonte não registra custo formal',W)
R('limites','só quem tem compatibilidade usa Hundred',AB)
R('quem-pode','Slayers com compatibilidade; Variantes têm mais',AB)
R('heranca','não há herança registrada',W)
R('tecnologia','alta: navios-cidade e armas Hundred',W)
R('morte','definitiva, sem volta registrada',W)
R('tempo-e-dimensoes','não há viagem no tempo registrada',W)
R('divindades','não há deuses',W)
R('especies','humanos, Variantes e Savages',AB)
L.gravar({"id":"hundred","formato":1,"nome":"Hundred","criadores":["Jun Misaki"],"generos":["acao","ficcao-cientifica"],"tags":["academia","invasores","ecchi"],
 "obras":[{"id":"ln","titulo":"Hundred (light novel, 16 volumes)","tipo":"light-novel","anos":"2012–2017","cont":"ln"},{"id":"anime","titulo":"Hundred (anime, 12 episódios)","tipo":"anime","anos":"2016","cont":"anime"},{"id":"manga","titulo":"Hundred (mangá)","tipo":"manga","anos":"2014–2017","cont":"ln"}],
 "continuidades":[{"id":"ln","nome":"light novels e mangá","canonicidade":"principal"},{"id":"anime","nome":"anime","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"adapta os quatro primeiros volumes e pula a visita a Yamato"}}],
 "referencias":{"arcos":["A chegada a Little Garden","Sakura e os Variantes"],"fonte":W,"personagensNomeados":12,"personagensNomeadosNota":"Wikipedia e Anibase"}})
