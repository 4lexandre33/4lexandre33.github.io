# Lote Tenjou Tenge (CE-D19). Mangá de Oh! Great como continuidade principal; anime de 2004 e OVA como secundárias.
# Ação violenta com fanservice entre colegiais: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia (obra, personagens, episódios), TV Tropes e Anime News Network.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-tenjou-tenge'; PL='wp-tenjou-tenge-personagens'; WE='wp-tenjou-tenge-episodios'; TT='tvtropes-tenjou-tenge'; ANN='ann-tenjou-tenge'
L=Lote('tenjou-tenge','ki-artes',PL)
L.src(W,'Tenjho Tenge — Wikipedia','https://en.wikipedia.org/wiki/Tenjho_Tenge')
L.src(PL,'List of Tenjho Tenge characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Tenjho_Tenge_characters')
L.src(WE,'List of Tenjho Tenge episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_Tenjho_Tenge_episodes')
L.src(TT,'Tenjho Tenge — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Manga/TenjhoTenge')
L.src(ANN,'Tenjo Tenge Full Contact Edition GN 4 — Anime News Network','https://www.animenewsnetwork.com/review/tenjo-tenge-full-contact-edition/gn-4')
L.era('era-shin','O Juken Club de Shin','antes-da-obra',1,'dois anos antes, Shin Natsume funda o Juken Club com Maya e Mitsuomi; a história gira em torno dos atos e da morte de Shin',[PL,ANN])
L.era('era-toudou','A Academia Toudou','obra',2,'Souichiro e Bob chegam à Academia Toudou, uma escola que ensina combate',[W,WE])
L.plano('japao','Japão com artes marciais','a Academia Toudou, onde o conselho manda',W)
L.lei('lei-conselho','o Conselho Executivo','o conselho da Toudou tem autoridade até para matar quem cause problemas na escola',TT)
L.esp('humano','humano',None,[W])
L.sis('ki-artes','ki e artes marciais','ki',['os lutadores usam ki e técnicas de artes marciais','os Olhos de Dragão dão poder a alguns da família Natsume','Maya assume uma forma infantil para poupar ki'],['os Olhos de Dragão levaram Shin à loucura'],['Olhos de Dragão','Reiki','Juken Club'],[PL,TT])
for i,n in [('toudou','a Academia Toudou'),('sala-juken','a sala do Juken Club'),('lavanderia','a lavanderia'),('banheiro','o banheiro onde Emi embosca Maya'),('telhado','o telhado da escola')]: L.lugar(i,n,None,f=[WE,TT])
for i,n,lid in [('juken','Juken Club',['maya']),('conselho','Conselho Executivo',['mitsuomi']),('katana','Grupo Katana',['shin']),('takayanagi','família Takayanagi',['mitsuomi'])]: L.org(i,n,None,lid,[PL,ANN])
L.fem=set('maya aya emi chiaki'.split())
p=L.p
p('souichiro','Souichiro Nagi','protagonista',['juken'],['ki'],[('noiva','aya'),('amigo de infância','bob')],tracos=['delinquente que quer mandar na escola nova','aprende técnicas em dias'],f=[W,TT])
p('bob','Bob Makihara','protagonista',['juken'],[],tracos=['amigo de infância de Souichiro, meio brasileiro'],f=[W,TT])
p('maya','Maya Natsume','mentora',['juken'],['forma infantil'],[('irmã','aya'),('irmão','shin')],tracos=['líder do Juken Club, ex-namorada de Mitsuomi','sem Olhos de Dragão, ao contrário dos irmãos'],f=[PL,TT])
p('aya','Aya Natsume','aliada',['juken'],['Olhos de Dragão'],[('noivo','souichiro')],tracos=['quer apoiar Souichiro como puder'],f=[PL,TT])
p('masataka','Masataka Takayanagi','aliado',['juken','takayanagi'],[],[('irmão','mitsuomi')],tracos=['afastado do irmão por andar com Maya'],f=[PL,TT])
p('mitsuomi','Mitsuomi Takayanagi','antagonista',['conselho','takayanagi'],[],tracos=['presidente do Conselho Executivo, fortíssimo'],f=[WE,ANN])
p('shin','Shin Natsume','neutro',['juken','katana'],['Olhos de Dragão','Reiki'],tracos=['fundou o Juken Club; os Olhos de Dragão o enlouqueceram'],f=PL)
p('bunshichi','Bunshichi Tawara','neutro',['juken'],[],f=PL); p('kagesada','Kagesada Sugano','neutro',['juken'],[],f=PL)
p('emi','Emi Isuzu','rival',['conselho'],[],tracos=['vice-presidente do conselho'],f=WE); p('tagami','Shirō Tagami','rival',['conselho'],[],f=WE)
p('ryuuzaki','Tsutomu Ryuuzaki','rival',['conselho'],[],f=WE); p('chiaki','Chiaki','neutra',[],[],[('namorado','bob')],f=W)
p('mae-nagi','a mãe de Souichiro','família',[],[],f=TT)
for a,(i,n) in enumerate([('arco-chegada','A chegada à Toudou'),('arco-conselho','Contra o Conselho')]): L.arco(i,n,a+1,'manga',[],f=[WE,ANN])
ev=L.ev
ev('ev-juken-shin','Shin Natsume cria o Juken Club para unir o que restava do Grupo Katana, com Mitsuomi, Bunshichi, Maya e Kagesada',1,'era-shin',None,['shin','mitsuomi','bunshichi','maya','kagesada'],'sala-juken',gat=['grupo-formado','torneio'],f=PL)
ev('ev-loucura','os Olhos de Dragão levam Shin à loucura, e ele morre; Maya culpa Mitsuomi',2,'era-shin',None,['shin','maya','mitsuomi'],'toudou',causas=['ev-juken-shin'],muda=[('shin','vivo',False)],gat=['virar-monstro','culpa-por-morte'],f=[PL,ANN])
ev('ev-chegada','Souichiro e Bob chegam à Toudou para mandar na escola; Maya joga Souichiro pela janela',10,'era-toudou','arco-chegada',['souichiro','bob','maya'],'toudou',causas=['ev-loucura'],gat=['convite-para-escola','derrota-esmagadora'],f=[WE,W])
ev('ev-noivado','Souichiro cai na sala do Juken Club, e Aya decide que vai se casar com ele',11,'era-toudou','arco-chegada',['souichiro','aya'],'sala-juken',causas=['ev-chegada'],gat=['casamento-arranjado','primeiro-encontro-com-amor'],f=[TT,WE])
ev('ev-ryuuzaki','o conselho manda Tsutomu Ryuuzaki atrás dos dois, e eles são derrotados',12,'era-toudou','arco-chegada',['ryuuzaki','bob','souichiro'],'lavanderia',causas=['ev-noivado'],gat=['derrota-esmagadora','ameaca'],f=[WE,TT])
ev('ev-entram','vencidos, Souichiro e Bob entram no Juken Club, a única oposição ao conselho',13,'era-toudou','arco-chegada',['souichiro','bob','maya','masataka'],'sala-juken',causas=['ev-ryuuzaki'],gat=['recrutar-companheiro','grupo-formado'],f=[W,WE])
ev('ev-treino','Maya vê o potencial de Souichiro, que domina técnicas em poucos dias',14,'era-toudou','arco-chegada',['maya','souichiro'],'sala-juken',causas=['ev-entram'],gat=['treino-com-mestre','despertar-de-poder'],f=TT)
ev('ev-divididos','o clube é dividido; Emi embosca Maya e Shirō enfrenta Aya',20,'era-toudou','arco-conselho',['emi','maya','tagami','aya'],'banheiro',causas=['ev-treino'],gat=['grupo-dividido','ataque-surpresa'],f=WE)
ev('ev-mitsuomi','Mitsuomi, irmão de Masataka e presidente do conselho, entra na luta',21,'era-toudou','arco-conselho',['mitsuomi','masataka','bob'],'telhado',causas=['ev-divididos'],gat=['rival-mais-forte','identidade-do-vilao'],f=[WE,ANN])
ev('ev-passado','a história volta ao passado de Shin, Maya e Mitsuomi e ao plano dos Takayanagi de criar o "guerreiro supremo"',22,'era-toudou','arco-conselho',['maya','mitsuomi'],'toudou',causas=['ev-mitsuomi'],gat=['segredo-de-familia','projeto-secreto'],f=ANN)
ev('ev-maya-sai','depois da batalha, Maya decide largar a escola',23,'era-toudou','arco-conselho',['maya'],'toudou',causas=['ev-passado'],gat=['partida-de-alguem'],f=W)
ev('ev-aya-maya','desesperada, Aya desafia a irmã por Souichiro',24,'era-toudou','arco-conselho',['aya','maya','souichiro'],'sala-juken',causas=['ev-maya-sai'],gat=['rivalidade-de-irmaos','ciume'],f=W)
g=L.gat
g('delinquentes-novatos','os delinquentes novatos',3,'dois brigões chegam para mandar na escola e apanham no primeiro dia',['convite-para-escola','derrota-esmagadora'],['ev-chegada'])
g('conselho-absoluto','o conselho absoluto',3,'o conselho estudantil tem poder de vida e morte e só um clube se opõe',['lei-injusta','grupo-formado'],['ev-entram'])
g('irmao-louco','o irmão enlouquecido',3,'o irmão mais velho foi levado à loucura por um poder de família, e sua morte move tudo',['virar-monstro','culpa-por-morte'],['ev-loucura'])
g('irmaos-em-lados','irmãos em lados opostos',3,'o caçula luta no clube rebelde contra o irmão que preside o conselho',['amigo-feito-inimigo','lealdade-dividida'],['ev-mitsuomi'])
g('guerreiro-supremo','o guerreiro supremo',3,'uma família tenta criar o guerreiro supremo e falha',['projeto-secreto','segredo-de-familia'],['ev-passado'])
L.entrada('novato-da-toudou','ser novato na Academia Toudou',['insercao','reencarnacao'],'ev-chegada')
L.entrada('corpo-de-souichiro','ser Souichiro no primeiro dia',['transmigracao'],'ev-chegada',corpo='souichiro')
L.entrada('membro-do-juken','entrar no Juken Club',['insercao','transmigracao'],'ev-entram',corpo='bob')
for i,t,o,d,f in [('juken-t','Juken Club','Jūkenbu','o clube de Maya',PL),('conselho-t','Conselho Executivo','Executive Council','quem manda na escola',TT),('toudou-t','Academia Toudou','Toudou Academy','a escola',W),('olhos-dragao','Olhos de Dragão','Dragon Eyes','poder da família Natsume',PL),('reiki','Reiki','Reiki','o que enlouqueceu Shin',PL),
 ('katana-t','Grupo Katana','Katana Group','o grupo que deu origem ao clube',PL),('torneio-eleicao','Torneio de Eleição','Election Tournament','a disputa que o clube entrou',PL),('ki-t','ki','ki','a energia dos lutadores',TT),('forma-infantil','forma infantil','childlike form','Maya poupando ki',TT),('guerreiro','guerreiro supremo','supreme warrior','o plano dos Takayanagi',ANN),
 ('knuckle','Knuckle Bombs','Knuckle Bombs','o grupo de Bob',W),('noivado','noivado','arranged marriage','Aya e Souichiro',TT),('delinquente','delinquente','delinquent','Souichiro e Bob',TT),('oh-great','Oh! Great','Oh! Great','o autor',W),('ultra-jump','Ultra Jump','Ultra Jump','a revista',W),
 ('madhouse','Madhouse','Madhouse','o estúdio do anime',W),('ultimate-fight','The Ultimate Fight','Tenjou Tenge: The Ultimate Fight','o especial',W),('full-contact','Full Contact Edition','Full Contact Edition','a edição em inglês',ANN),('air-gear-t','Air Gear','Air Gear','outra obra do autor',TT),('expulsao','expulsão','expulsion','a ameaça de Ryuuzaki',WE),
 ('janela','janela','window','por onde Maya joga Souichiro',WE),('presidente','presidente do conselho','council president','Mitsuomi',WE),('vice','vice-presidente','vice president','Emi',WE),('dois-anos','dois anos','two years','desde o clube de Shin',ANN),('brasileiro','meio brasileiro','half-Brazilian','Bob',TT),
 ('lavanderia-t','lavanderia','laundromat','onde Ryuuzaki ataca',WE),('telhado-t','telhado','roof','onde Souichiro cai',WE),('takayanagi-t','Takayanagi','Takayanagi','a família de Mitsuomi',ANN),('natsume-t','Natsume','Natsume','a família de Maya',PL),('tapa-olho','tapa-olho','eyepatch','marca da mãe de Souichiro',TT)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','em parte: o ki e os Olhos de Dragão vão além do humano',[PL,TT])
R('fonte-do-poder','o ki, as artes marciais e, para alguns Natsume, os Olhos de Dragão',[PL,TT],sistemas=['ki-artes'])
R('aquisicao','pelo treino; os Olhos de Dragão vêm de família',PL)
R('custo','os Olhos de Dragão levaram Shin à loucura',PL)
R('limites','Maya precisa poupar ki numa forma infantil',TT)
R('quem-pode','lutadores treinados; Olhos de Dragão só em alguns Natsume',PL)
R('heranca','os Olhos de Dragão passam na família Natsume',PL)
R('tecnologia','a do Japão de hoje',W)
R('morte','definitiva; a morte de Shin move a trama',PL)
R('tempo-e-dimensoes','não há viagem no tempo; há longas lembranças do passado',ANN)
R('divindades','não há deuses registrados',W)
R('especies','só humanos, sem outras espécies',W)
L.gravar({"id":"tenjou-tenge","formato":1,"nome":"Tenjou Tenge","criadores":["Oh! Great"],"generos":["acao","artes-marciais"],"tags":["escola","conselho","ecchi"],
 "obras":[{"id":"manga","titulo":"Tenjou Tenge (mangá)","tipo":"manga","anos":"1997–2016","cont":"manga"},{"id":"anime","titulo":"Tenjou Tenge (anime, 24 episódios)","tipo":"anime","anos":"2004","cont":"anime"},{"id":"ultimate","titulo":"Tenjou Tenge: The Ultimate Fight","tipo":"especial","anos":"2005","cont":"anime"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"anime","nome":"anime e especial","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WE,"nota":"adapta o começo do mangá"}}],
 "referencias":{"arcos":["A chegada à Toudou","Contra o Conselho"],"fonte":PL,"personagensNomeados":14,"personagensNomeadosNota":"Wikipedia e TV Tropes"}})
