# Lote Love Hina (CE-D16). Mangá de Ken Akamatsu como continuidade principal; anime, especiais e Love Hina Again como secundárias.
# Comédia romântica ecchi; Shinobu, Su e Sarah são menores: sem descrição física e sem situação sexual com ninguém.
# Fontes: Wikipedia (obra, personagens, capítulos), a wiki Fandom e TV Tropes.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-love-hina'; PL='wp-love-hina-personagens'; WC='wp-love-hina-capitulos'; FD='fandom-love-hina'; TT='tvtropes-love-hina'; FK='fandom-love-hina-keitaro'; FH='fandom-love-hina-haruka'
L=Lote('love-hina','todai',PL)
L.src(W,'Love Hina — Wikipedia','https://en.wikipedia.org/wiki/Love_Hina')
L.src(PL,'List of Love Hina characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Love_Hina_characters')
L.src(WC,'List of Love Hina chapters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Love_Hina_chapters')
L.src(FD,'Love Hina Wiki (obra, Keitaro, Haruka, Mutsumi)','https://lovehina.fandom.com/wiki/Love_Hina')
L.src(FK,'Keitaro Urashima — Love Hina Wiki','https://lovehina.fandom.com/wiki/Keitaro_Urashima')
L.src(FH,'Haruka Urashima — Love Hina Wiki','https://lovehina.fandom.com/wiki/Haruka_Urashima')
L.src(TT,'Love Hina — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Manga/LoveHIna')
L.era('era-promessa','A promessa de infância','antes-da-obra',1,'na Hinata, Keitaro, Mutsumi e Naru, crianças, prometem entrar juntos na Todai',[PL,FD])
L.era('era-hinata','O pensionato Hinata','obra',2,'Keitaro vira gerente do pensionato feminino da avó enquanto estuda para a Todai',[W,WC])
L.era('era-casamento','Três anos depois','obra',3,'o casamento de Keitaro e Naru na Hinata',W)
L.plano('japao','Japão de hoje','a cidade de Hinata, em Kanagawa',FD); L.plano('molmol','Reino de Molmol','o país de Su',FD)
L.lei('lei-todai','a promessa da Todai','uma história ouvida na infância diz que quem se ama vive feliz para sempre se entrar na Todai',PL)
L.esp('humano','humano',None,[W])
L.sis('todai','o vestibular da Todai','social',['ronins estudam anos para o exame da Universidade de Tóquio','simulados dão a chance de passar'],['nada sobrenatural'],['ronin','gerente','aluno da Todai'],[W,WC])
for i,n in [('hinata-house','o pensionato Hinata'),('cafe','o Café Hinata de Haruka'),('kyoto','Kyoto'),('okinawa','Okinawa'),('parque','o parque da infância'),('aeroporto','o aeroporto'),('molmol-l','o Reino de Molmol')]: L.lugar(i,n,None,f=[W,WC,FD])
for i,n,lid in [('hinata-o','moradoras do Hinata',['keitaro']),('urashima','família Urashima',['hina'])]: L.org(i,n,None,lid,[PL,FD])
L.fem=set('naru mitsune motoko shinobu su mutsumi haruka kanako hina sarah ema mei'.split())
p=L.p
p('keitaro','Keitaro Urashima','protagonista',['hinata-o','urashima'],[],[('esposa','naru'),('irmã adotiva','kanako')],tracos=['ronin de segundo ano expulso de casa por não passar na Todai','vira gerente do pensionato Hinata'],f=[PL,WC])
p('naru','Naru Narusegawa','protagonista',['hinata-o'],[],[('marido','keitaro')],tracos=['primeira do país nos simulados; ajuda Keitaro a estudar','a garota da promessa'],f=[PL,W,FD])
p('mitsune','Mitsune "Kitsune" Konno','aliada',['hinata-o'],[],tracos=['moradora interesseira e mais vivida'],f=[W,PL])
p('motoko','Motoko Aoyama','aliada',['hinata-o'],['espada'],f=[PL,TT]); p('shinobu','Shinobu Maehara','aliada',['hinata-o'],[],f=PL); p('su','Kaolla Su','aliada',['hinata-o'],[],tracos=['princesa de Molmol'],f=[PL,W])
p('mutsumi','Mutsumi Otohime','aliada',[],[],tracos=['de Okinawa; também prometeu entrar na Todai'],f=[W,FD])
p('haruka','Haruka Urashima','neutra',['urashima'],[],tracos=['tia de Keitaro, cuida do café e do pensionato'],f=[PL,FD])
p('seta','Noriyasu Seta','neutro',[],[],tracos=['arqueólogo; foi tutor de Naru'],f=[W,FD])
p('kanako','Kanako Urashima','neutra',['urashima'],[],tracos=['irmã adotiva de Keitaro'],f=[FD,TT])
p('hina','Hina Urashima','neutra',['urashima'],[],tracos=['avó de Keitaro, dona do Hinata'],f=[FD,PL])
p('sarah','Sarah McDougal','neutra',[],[],f=PL); p('ema','Ema Maeda','neutra',[],[],tracos=['nova moradora do epílogo'],f=W); p('mei','Mei Narusegawa','família',[],[],f=PL); p('yoko','Yoko Urashima','família',['urashima'],[],[('filha','haruka')],tracos=['mãe de Haruka, morta num acidente'],f=FD)
for a,(i,n) in enumerate([('arco-hinata','A chegada ao Hinata'),('arco-promessa','A garota da promessa'),('arco-molmol','Molmol e o casamento')]): L.arco(i,n,a+1,'manga',[],f=[WC,FD])
ev=L.ev
ev('ev-promessa','crianças na Hinata, Keitaro, Mutsumi e Naru prometem entrar juntos na Todai; Naru era nova demais e esquece',1,'era-promessa',None,['keitaro','mutsumi','naru'],'parque',gat=['juramento','perda-de-memoria'],f=[FD,PL])
ev('ev-expulso','expulso de casa por não passar na Todai, Keitaro vai ao Hinata da avó, agora um pensionato feminino',10,'era-hinata','arco-hinata',['keitaro'],'hinata-house',causas=['ev-promessa'],gat=['exilio','casa-mudada'],f=[WC,PL])
ev('ev-mal-entendido','as moradoras o tomam por ladrão, mas Haruka diz que ele já passou na Todai e elas deixam que fique',11,'era-hinata','arco-hinata',['keitaro','haruka','naru'],'hinata-house',causas=['ev-expulso'],gat=['falsa-acusacao','mentira-descoberta'],f=PL)
ev('ev-gerente','descoberta a mentira, um fax da avó Hina faz de Keitaro o gerente do Hinata',12,'era-hinata','arco-hinata',['keitaro','hina'],'hinata-house',causas=['ev-mal-entendido'],gat=['papel-herdado','carta-ou-mensagem'],f=FK)
ev('ev-estudo','Naru, primeira do país nos simulados, aceita ajudar Keitaro a estudar',13,'era-hinata','arco-hinata',['naru','keitaro'],'hinata-house',causas=['ev-gerente'],gat=['treino-com-mestre','aliado-improvavel'],f=[WC,FD])
ev('ev-zero','reprovado no simulado com 0% de chance, Keitaro tenta fugir do Hinata de vergonha',14,'era-hinata','arco-hinata',['keitaro'],'hinata-house',causas=['ev-estudo'],gat=['humilhacao-publica','fuga-de-casa'],f=WC)
ev('ev-parque','depois do primeiro dia de prova, Keitaro e Naru acham o parque da infância e ele se convence de que Naru é a garota da promessa',20,'era-hinata','arco-promessa',['keitaro','naru'],'parque',causas=['ev-zero'],gat=['reencontro','exame-ou-prova'],f=WC)
ev('ev-kyoto','em Kyoto, Keitaro e Naru conhecem Mutsumi, outra candidata à Todai, e a levam até Okinawa',21,'era-hinata','arco-promessa',['keitaro','naru','mutsumi'],'kyoto',causas=['ev-parque'],gat=['viagem-obrigatoria','triangulo-amoroso'],f=[WC,W])
ev('ev-mutsumi','Mutsumi chega para o exame, e Naru suspeita que ela seja a garota da promessa',22,'era-hinata','arco-promessa',['mutsumi','naru','keitaro'],'hinata-house',causas=['ev-kyoto'],gat=['ciume','competicao-de-amor'],f=FD)
ev('ev-hina-revela','a avó Hina volta e revela que Naru é a garota da promessa',23,'era-hinata','arco-promessa',['hina','naru','keitaro'],'hinata-house',causas=['ev-mutsumi'],gat=['revelacao','verdadeira-origem'],f=FD)
ev('ev-aeroporto','quando Keitaro vai partir com Seta, Naru se declara no aeroporto e decide esperar',24,'era-hinata','arco-promessa',['naru','keitaro','seta'],'aeroporto',causas=['ev-hina-revela'],gat=['declaracao','partida-de-alguem'],f=W)
ev('ev-kanako','Keitaro volta no ano seguinte e encontra a irmã Kanako no Hinata; a Wikipedia diz que Kanako tinha expulsado as moradoras, e a página de Keitaro na wiki fala de um golpe das moradoras contra ela',30,'era-hinata','arco-molmol',['keitaro','kanako','naru'],'hinata-house',causas=['ev-aeroporto'],gat=['golpe-de-estado','volta-para-casa'],incerto=True,f=[PL,FK])
ev('ev-haruka-seta','aos trinta, Seta volta e pede Haruka em casamento; ela recusa',31,'era-hinata','arco-molmol',['seta','haruka'],'cafe',causas=['ev-kanako'],gat=['promessa-quebrada','amor-nao-correspondido'],f=FD)
ev('ev-molmol','Seta leva Keitaro para devolver um artefato ao Reino de Molmol, e as moradoras vão atrás',32,'era-hinata','arco-molmol',['seta','keitaro','su','haruka'],'molmol-l',causas=['ev-haruka-seta'],gat=['reliquia-roubada','viagem-obrigatoria'],f=FD)
ev('ev-contrato','as moradoras tentam usar um contrato da avó Hina para se casar com Keitaro',33,'era-hinata','arco-molmol',['hina','keitaro','motoko','mitsune'],'molmol-l',causas=['ev-molmol'],gat=['varios-pretendentes','casamento-arranjado'],f=FH)
ev('ev-casamento','três anos depois, Naru e Keitaro se casam no Hinata, cumprindo a promessa; uma nova moradora, Ema, aparece',40,'era-casamento','arco-molmol',['naru','keitaro','ema'],'hinata-house',causas=['ev-contrato'],gat=['festa-ou-celebracao','era-mudou'],f=W)
g=L.gat
g('promessa-esquecida','a promessa esquecida',3,'duas crianças prometem algo, e uma delas esquece quem era a outra',['juramento','perda-de-memoria'],['ev-promessa'])
g('pensionato-feminino','o pensionato feminino',3,'o rapaz chega à casa da avó e descobre que virou pensionato feminino',['casa-mudada','falsa-acusacao'],['ev-expulso','ev-mal-entendido'])
g('ronin-que-estuda','o ronin que estuda',3,'o rapaz que falhou anos no vestibular estuda com a primeira do país',['exame-ou-prova','treino-com-mestre'],['ev-estudo','ev-parque'])
g('duas-candidatas','as duas candidatas à promessa',3,'duas garotas podem ser a da promessa de infância',['triangulo-amoroso','competicao-de-amor'],['ev-kyoto','ev-mutsumi'])
g('declaracao-no-aeroporto','a declaração no aeroporto',3,'ela se declara quando ele vai partir e decide esperá-lo',['declaracao','partida-de-alguem'],['ev-aeroporto'])
L.entrada('morador-do-hinata','chegar ao Hinata como novo morador',['insercao','reencarnacao'],'ev-expulso')
L.entrada('corpo-de-keitaro','ser Keitaro no dia em que chega ao Hinata',['transmigracao'],'ev-expulso',corpo='keitaro')
L.entrada('colega-de-cursinho','estudar para a Todai no mesmo cursinho',['insercao','transmigracao'],'ev-estudo',corpo='seta')
for i,t,o,d,f in [('todai-t','Todai','Todai','a Universidade de Tóquio',PL),('ronin','ronin','ronin','quem estuda de novo para o vestibular',WC),('hinata-t','Hinata','Hinata House','o pensionato',W),('simulado','simulado','mock exam','o teste que dá a chance de passar',WC),('gerente-t','gerente','landlord','o cargo de Keitaro',FD),
 ('promessa-t','promessa','promise','o motor da história',W),('molmol-t','Molmol','Kingdom of Molmol','o país de Su',FD),('kitsune','Kitsune','Kitsune','o apelido de Mitsune',W),('liddo-kun','Liddo-kun','Liddo-kun','o boneco de Naru',FD),('cafe-t','Café Hinata','Hinata Café','o negócio de Haruka',FD),
 ('kanagawa','Kanagawa','Kanagawa','onde fica Hinata',FD),('okinawa-t','Okinawa','Okinawa','a terra de Mutsumi',W),('kyoto-t','Kyoto','Kyoto','a viagem',WC),('fax','fax','fax','como a avó nomeia Keitaro',FD),('golpe-t','golpe','coup','contra Kanako',FD),
 ('again','Love Hina Again','Love Hina Again','a OVA',PL),('natal','especial de Natal','Christmas special','um especial do anime',PL),('primavera','especial de Primavera','Spring special','outro especial',PL),('akamatsu','Ken Akamatsu','Ken Akamatsu','o autor',W),('magazine','Weekly Shōnen Magazine','Weekly Shōnen Magazine','a revista',W),
 ('xebec','Xebec','Xebec','o estúdio do anime',PL),('arqueologo','arqueólogo','archaeologist','a profissão de Seta',W),('artefato','artefato de Molmol','artifact','o que Seta devolve',FD),('contrato','contrato da avó','contract','o que as moradoras usam',FD),('casamento-t','casamento','wedding','o fim da história',W),
 ('fontes-termais','fontes termais','hot springs','o que o Hinata já foi',PL),('dormitorio','dormitório feminino','all-girls dormitory','o que o Hinata virou',PL),('19-anos','19 ou 20 anos','19/20','a idade de Keitaro',PL),('quinze-anos','quinze anos','fifteen years','desde a promessa',W),('tutor','tutor','tutor','o papel de Seta com Naru',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','não, salvo exageros cômicos',W)
R('fonte-do-poder','não há poderes; Motoko luta com espada por treino',PL,sistemas=['todai'])
R('aquisicao','não há poderes a adquirir; só estudo',W)
R('custo','não há poderes, logo não há custo',W)
R('limites','não se aplica',W)
R('quem-pode','ninguém tem poderes',W)
R('heranca','o pensionato Hinata passa da avó para Keitaro, que vira o gerente',FK)
R('tecnologia','a do Japão de hoje; Su inventa aparelhos cômicos',PL)
R('morte','definitiva; os pais de Haruka morreram num acidente',FD)
R('tempo-e-dimensoes','não há viagem no tempo nem outras dimensões',W)
R('divindades','não há deuses',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"love-hina","formato":1,"nome":"Love Hina","criadores":["Ken Akamatsu"],"generos":["comedia","romance"],"tags":["harem","pensionato","ecchi"],
 "obras":[{"id":"manga","titulo":"Love Hina (mangá)","tipo":"manga","anos":"1998–2001","cont":"manga"},{"id":"anime","titulo":"Love Hina (anime, 24 episódios e especiais)","tipo":"anime","anos":"2000–2001","cont":"anime"},{"id":"again","titulo":"Love Hina Again (OVA)","tipo":"ova","anos":"2002","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime, especiais e OVA","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":TT,"nota":"o anime suaviza ou muda cenas; a fonte não detalha um final próprio"}}],
 "referencias":{"arcos":["A chegada ao Hinata","A garota da promessa","Molmol e o casamento"],"fonte":PL,"personagensNomeados":15,"personagensNomeadosNota":"Wikipedia e Fandom"}})
