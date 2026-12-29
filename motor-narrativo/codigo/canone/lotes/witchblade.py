# Lote Witchblade (CE-D04). Anime da Gonzo de 2006 como continuidade principal; os quadrinhos da Top Cow, a série da TNT e o mangá Takeru como secundárias.
# Só fatos de enredo, nada sexualizado. Fontes: Wikipedia (anime e quadrinho) e TV Tropes.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-witchblade-2006'; WC='wp-witchblade-quadrinho'; TT='tvtropes-witchblade-anime'
L=Lote('witchblade','witchblade',W)
L.src(W,'Witchblade (2006 TV series) — Wikipedia','https://en.wikipedia.org/wiki/Witchblade_(2006_TV_series)')
L.src(WC,'Witchblade — Wikipedia','https://en.wikipedia.org/wiki/Witchblade')
L.src(TT,'Witchblade (anime) — TV Tropes','https://tvtropes.org/pmwiki/pmwiki.php/Anime/Witchblade')
L.era('era-terremoto','O Grande Terremoto','antes-da-obra',1,'uma catástrofe destrói Tóquio; Masane é achada no marco zero com um bebê, uma joia no pulso e sem memória',[W,TT])
L.era('era-retorno','A volta a Tóquio','obra',2,'seis anos depois, Masane volta a Tóquio com Rihoko',W)
L.plano('mundo','Tóquio','a cidade reconstruída depois do Grande Terremoto',W)
L.lei('lei-witchblade','a Witchblade','uma manopla sobrenatural e senciente, filha da Escuridão e do Angelus, que se une a uma portadora, em geral mulher, e lhe dá poder contra o mal sobrenatural',WC)
for i,n,d in [('humano','humano',None),('neogene','Neogene','usuária de Cloneblade'),('i-weapon','I-Weapon','arma autônoma feita de cadáver')]: L.esp(i,n,d,[W,TT])
L.sis('witchblade','a Witchblade e suas cópias','artefato',['a Witchblade se une a uma portadora e lhe dá uma armadura de combate','a NSWF fabrica Cloneblades, cópias artificiais usadas por Neogenes','a Douji fabrica I-Weapons, armas autônomas feitas de cadáveres'],['o poder da Witchblade consome o corpo de Masane'],['Witchblade','Cloneblade','I-Weapon','Ultimateblade'],[W,WC,TT])
for i,n in [('toquio','Tóquio'),('marco-zero','o marco zero da catástrofe'),('prisao','a cela da polícia'),('nswf-sede','a sede da NSWF'),('douji-sede','a sede do Grupo Douji'),('campo-final','o campo da batalha final')]: L.lugar(i,n,None,f=[W,TT])
for i,n,lid in [('douji','Grupo Douji',['takayama']),('nswf','NSWF',['furumizu']),('neogenes','as Neogenes',['maria']),('bem-estar','Departamento de Serviços de Bem-Estar',[])]: L.org(i,n,None,lid,[W,TT])
L.fem=set('masane rihoko reina maria nora aoi asagi shiori rie'.split())
p=L.p
p('masane','Masane Amaha','protagonista',[],['Witchblade'],[('filha adotiva','rihoko')],tracos=['portadora da Witchblade, sem memória desde a catástrofe','morre na batalha final'],f=[W,TT])
p('rihoko','Rihoko Amaha','família',[],[],[('mãe adotiva','masane'),('mãe biológica','reina'),('pai biológico','takayama')],tracos=['filha adotiva de Masane, sobrevive'],f=[W,TT])
p('takayama','Reiji Takayama','aliado',['douji'],[],tracos=['chefe de departamento da Douji que contrata Masane','pai biológico de Rihoko','fica com Rihoko no fim'],f=[W,TT])
p('reina','Reina Soho','neutra',['neogenes'],['Cloneblade'],tracos=['a Cloneblade original, mãe biológica de Rihoko','morta por Maria'],esp='neogene',f=[W,TT])
p('furumizu','Tatsuoki Furumizu','antagonista',['nswf'],[],tracos=['líder da NSWF, chamado "Pai" pelas Neogenes','morto por Maria'],f=[W,TT])
p('maria','Maria','antagonista',['neogenes','nswf'],['Cloneblade de segunda geração'],[('irmã','aoi')],tracos=['toma a NSWF','vira pó de cristal no fim'],esp='neogene',f=[W,TT])
p('nora','Nora','vilã',['neogenes'],['Cloneblade'],tracos=['captura Masane; morta por Reina'],esp='neogene',f=W)
p('aoi','Aoi','vilã',['neogenes'],['Cloneblade'],[('irmã','maria')],tracos=['amiga leal de Maria, morta por Masane'],esp='neogene',f=[W,TT])
p('asagi','Asagi','neutra',['neogenes'],['Cloneblade'],tracos=['morta por Maria'],esp='neogene',f=W)
p('shiori','Shiori Tsuzuki','neutra',['neogenes'],[],tracos=['obcecada por Reina','vira pó de cristal depois de um surto'],esp='neogene',f=[W,TT])
p('rie','Rie Nishida','neutra',['nswf'],[],tracos=['pesquisadora da Witchblade, morta quando uma I-Weapon esmaga seu carro'],f=[W,TT])
p('wado','Masaya Wado','vilão',['douji'],[],tracos=['diretor da divisão biológica e rival de Takayama','por último aparentemente louco'],f=W)
p('yagi','Yagi','vilão',['douji'],['Ultimateblade'],tracos=['assistente de Wado, forçado a usar uma Ultimateblade; morto por Masane'],f=W)
p('segawa','Hiroki Segawa','neutro',['douji'],[],tracos=['assistente de Takayama'],f=W); p('tozawa','Yusuke Tozawa','aliado',[],[],tracos=['fotógrafo que ajuda Masane'],f=W)
p('michael','Michael','neutro',[],[],tracos=['personagem estoico'],f=TT)
for a,(i,n) in enumerate([('arco-despertar','O despertar da Witchblade'),('arco-neogenes','As Neogenes'),('arco-fim','O fim de Masane')]): L.arco(i,n,a+1,'anime',[],f=W)
ev=L.ev
ev('ev-catastrofe','uma catástrofe destrói Tóquio; Masane é achada no marco zero com um bebê, uma joia no pulso e sem memória',1,'era-terremoto',None,['masane','rihoko'],'marco-zero',gat=['desastre-natural','perda-de-memoria'],f=[W,TT])
ev('ev-volta','seis anos depois, Masane volta a Tóquio com Rihoko, que acredita ser sua filha',10,'era-retorno','arco-despertar',['masane','rihoko'],'toquio',causas=['ev-catastrofe'],gat=['volta-para-casa','crianca-sob-cuidado'],f=W)
ev('ev-presa','Masane é presa por resistir à NSWF, que quer separá-la de Rihoko; um monstro a ataca na cela e desperta a Witchblade',11,'era-retorno','arco-despertar',['masane'],'prisao',causas=['ev-volta'],gat=['prisao','despertar-de-poder'],f=W)
ev('ev-cobaia','a NSWF captura Masane como cobaia; Rihoko foge para achá-la, e Masane é obrigada a lutar contra uma I-Weapon',12,'era-retorno','arco-despertar',['masane','rihoko'],'nswf-sede',causas=['ev-presa'],gat=['membro-capturado','projeto-secreto'],f=W)
ev('ev-takayama','Takayama, da Douji, oferece trabalho a Masane, que só quer reencontrar Rihoko',13,'era-retorno','arco-despertar',['takayama','masane'],'douji-sede',causas=['ev-cobaia'],gat=['proposta-de-alianca','missao-recebida'],f=W)
ev('ev-excons','Masane enfrenta Cloneblades e descobre que os Ex-Cons vêm de humanos',14,'era-retorno','arco-despertar',['masane'],'toquio',causas=['ev-takayama'],gat=['verdade-do-mundo'],f=W)
ev('ev-cadaveres','revela-se que a Douji faz Ex-Cons de cadáveres; surge Maria, uma Neogene perigosa',20,'era-retorno','arco-neogenes',['maria'],'douji-sede',causas=['ev-excons'],gat=['revelacao','estrangeiro-chega'],f=W)
ev('ev-nora','Nora captura Masane, que escapa com a ajuda de Takayama e Tozawa e descobre quem são os pais de Rihoko',21,'era-retorno','arco-neogenes',['nora','masane','takayama','tozawa'],'nswf-sede',causas=['ev-cadaveres'],gat=['membro-capturado','segredo-de-familia'],f=W)
ev('ev-reina','Masane entrega Rihoko a Reina, a mãe biológica; Reina depois mata Nora',22,'era-retorno','arco-neogenes',['masane','rihoko','reina','nora'],'toquio',causas=['ev-nora'],muda=[('nora','vivo',False)],gat=['separacao-forcada','sacrificio-por-ele'],f=[W,TT])
ev('ev-reina-morre','Maria mata Reina; Takayama perde o cargo para Wado, e as I-Weapons da Douji começam a falhar',23,'era-retorno','arco-neogenes',['maria','reina','takayama','wado'],'douji-sede',causas=['ev-reina'],muda=[('reina','vivo',False)],gat=['morte-de-quem-cuidava','queda-em-desgraca'],f=W)
ev('ev-furumizu','Maria mata Furumizu e toma a NSWF',24,'era-retorno','arco-neogenes',['maria','furumizu'],'nswf-sede',causas=['ev-reina-morre'],muda=[('furumizu','vivo',False)],gat=['golpe-de-estado','traicao-do-mestre'],f=W)
ev('ev-rie','Rie Nishida morre quando uma I-Weapon cai sobre o carro dela',25,'era-retorno','arco-neogenes',['rie'],'toquio',causas=['ev-reina-morre'],muda=[('rie','vivo',False)],gat=['acidente'],f=[W,TT])
ev('ev-corpo','o corpo de Masane começa a se desfazer pelo poder da Witchblade, e ela decide levar a Witchblade consigo quando morrer',30,'era-retorno','arco-fim',['masane'],'toquio',causas=['ev-furumizu'],gat=['doenca-grave','morte-anunciada'],f=W)
ev('ev-wado','Wado manda I-Weapons atrás da Witchblade, e elas avançam contra Masane',31,'era-retorno','arco-fim',['wado','masane'],'campo-final',causas=['ev-corpo'],gat=['cacada','monstro-solto'],f=W)
ev('ev-yagi','Masane mata Yagi, forçado a usar uma Ultimateblade, e Aoi',32,'era-retorno','arco-fim',['masane','yagi','aoi'],'campo-final',causas=['ev-wado'],muda=[('yagi','vivo',False),('aoi','vivo',False)],gat=['duelo-decisivo'],f=W)
ev('ev-fim','na batalha final, Masane destrói a si mesma, a Witchblade e todas as I-Weapons para proteger Rihoko; Maria vira pó de cristal',33,'era-retorno','arco-fim',['masane','maria','rihoko'],'campo-final',causas=['ev-yagi'],muda=[('masane','vivo',False),('maria','vivo',False)],gat=['sacrificio-por-ele','grande-guerra-final'],f=[W,TT])
ev('ev-takayama-fica','Rihoko sobrevive, e Takayama assume o papel de pai',34,'era-retorno','arco-fim',['takayama','rihoko'],'toquio',causas=['ev-fim'],gat=['familia-adotiva'],f=[W,TT])
g=L.gat
g('mae-sem-memoria','a mãe sem memória',3,'uma mulher que perdeu a memória numa catástrofe cria um bebê que não é dela e luta para não ser separada dele',['perda-de-memoria','crianca-sob-cuidado'],['ev-catastrofe','ev-volta'])
g('manopla-que-consome','a manopla que consome',3,'a arma que dá poder à portadora a destrói aos poucos',['despertar-de-poder','doenca-grave'],['ev-presa','ev-corpo'])
g('copias-da-arma','as cópias da arma',3,'governo e empresa disputam cópias artificiais de um artefato único',['projeto-secreto','alianca-instavel'],['ev-cobaia','ev-cadaveres'])
g('filha-devolvida','a filha devolvida',3,'a mãe adotiva entrega a criança à mãe biológica, que morre logo depois',['separacao-forcada','morte-de-quem-cuidava'],['ev-reina','ev-reina-morre'])
g('sacrificio-final','o sacrifício final',3,'a heroína leva consigo a arma e todos os seus frutos para proteger a filha',['sacrificio-por-ele','grande-guerra-final'],['ev-fim'])
L.entrada('morador-de-toquio','chegar a Tóquio na mesma época que Masane',['insercao','reencarnacao'],'ev-volta')
L.entrada('corpo-de-masane','ser Masane no dia em que a Witchblade desperta',['transmigracao'],'ev-presa',corpo='masane')
L.entrada('funcionario-da-douji','trabalhar na Douji quando Takayama contrata Masane',['insercao','transmigracao'],'ev-takayama',corpo='segawa')
for i,t,o,d,f in [('witchblade-t','Witchblade','Witchblade','a manopla senciente',WC),('cloneblade','Cloneblade','Cloneblade','cópia artificial da Witchblade',W),('neogene-t','Neogene','Neogene','quem usa uma Cloneblade',W),('i-weapon-t','I-Weapon','I-Weapon','arma autônoma da Douji',W),('ultimateblade','Ultimateblade','Ultimateblade','a arma forçada em Yagi',W),
 ('excon','Ex-Con','Ex-Con','criatura feita de humanos',W),('douji-t','Douji','Douji Group','a corporação',W),('nswf-t','NSWF','NSWF','a agência ligada ao governo',W),('terremoto','Grande Terremoto','Great Quake','a catástrofe que destruiu Tóquio',W),('marco-zero-t','marco zero','ground zero','onde Masane foi achada',TT),
 ('escuridao','Escuridão','the Darkness','uma das forças de que nasce a Witchblade',WC),('angelus','Angelus','the Angelus','a outra força',WC),('portadora','portadora','host','quem carrega a Witchblade',WC),('pai','Pai','Father','como as Neogenes chamam Furumizu',TT),('cristal','pó de cristal','crystal dust','como Maria e Shiori acabam',W),
 ('segunda-geracao','segunda geração','Second-Generation','o tipo de Cloneblade de Maria',W),('divisao-bio','divisão biológica','Bio Division','a área de Wado',W),('bem-estar-t','Serviços de Bem-Estar','Department of Welfare Services','órgão criado pela NSWF',TT),('top-cow','Top Cow','Top Cow Productions','a editora dos quadrinhos',WC),('image','Image Comics','Image Comics','o selo da Top Cow',WC),
 ('gonzo','Gonzo','Gonzo','o estúdio do anime',W),('tnt','TNT','TNT','o canal da série com atores',WC),('takeru','Witchblade Takeru','Witchblade Takeru','o mangá de 2006',WC),('sara','Sara Pezzini','Sara Pezzini','a portadora dos quadrinhos',WC),('dani','Danielle Baptiste','Danielle Baptiste','portadora seguinte nos quadrinhos',WC),
 ('ifc','IFC','IFC','o canal americano do anime',W),('funimation','Funimation','Funimation','a distribuidora americana',W),('joia','joia no pulso','jewel on her wrist','a forma da Witchblade em repouso',TT),('bracelete','bracelete','bracelet','como a Witchblade aparece no pulso',W),('fotografo','fotógrafo','photographer','o ofício de Tozawa',W)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: a Witchblade é uma manopla sobrenatural e senciente, nascida da Escuridão e do Angelus',WC)
R('fonte-do-poder','a Witchblade, unida à portadora, e as cópias artificiais: Cloneblades e I-Weapons',[W,WC],sistemas=['witchblade'])
R('aquisicao','a Witchblade escolhe e se une a uma portadora; Cloneblades são dadas às Neogenes pela NSWF',[W,WC],sistemas=['witchblade'])
R('custo','o poder da Witchblade desfaz o corpo de Masane',W)
R('limites','as Cloneblades viram pó de cristal quando as usuárias chegam ao limite, como Maria e Shiori',W)
R('quem-pode','a portadora da Witchblade, em geral uma mulher, e as Neogenes com Cloneblades',[W,WC])
R('heranca','a Witchblade passa de portadora a portadora; nos quadrinhos, de Sara Pezzini a Danielle Baptiste',WC)
R('tecnologia','moderna, com armas biológicas feitas de cadáveres e cópias artificiais de um artefato',W)
R('morte','definitiva; Masane, Reina e Maria morrem',W)
R('tempo-e-dimensoes','a fonte não descreve viagem no tempo nem outras dimensões',W)
R('divindades','a fonte não descreve deuses; a Witchblade nasce de duas forças, a Escuridão e o Angelus',WC)
R('especies','humanos, Neogenes com Cloneblades e I-Weapons feitas de cadáveres',[W,TT])
L.gravar({"id":"witchblade","formato":1,"nome":"Witchblade","criadores":["Marc Silvestri","David Wohl","Brian Haberlin","Michael Turner"],"generos":["acao","sobrenatural"],"tags":["artefato","maternidade"],
 "obras":[{"id":"anime","titulo":"Witchblade (anime da Gonzo, 24 episódios)","tipo":"anime","anos":"2006","cont":"anime"},{"id":"quadrinhos","titulo":"Witchblade (quadrinhos da Top Cow, 209 edições e relançamentos)","tipo":"quadrinho","anos":"1995–","cont":"quadrinhos"},
  {"id":"tnt","titulo":"Witchblade (filme e série da TNT)","tipo":"live-action","anos":"2000–2002","cont":"tnt"},{"id":"takeru","titulo":"Witchblade Takeru (mangá)","tipo":"manga","anos":"2006","cont":"takeru"}],
 "continuidades":[{"id":"anime","nome":"anime de 2006","canonicidade":"principal"},{"id":"quadrinhos","nome":"quadrinhos da Top Cow","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WC,"nota":"a fonte diz que o anime tem personagens novos mas divide a continuidade dos quadrinhos"}},
  {"id":"tnt","nome":"série da TNT","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WC,"nota":"a fonte só registra as temporadas"}},{"id":"takeru","nome":"Witchblade Takeru","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":WC,"nota":"segue Takeru Ibaraki; a fonte não descreve o enredo"}}],
 "referencias":{"arcos":["O despertar da Witchblade","As Neogenes","O fim de Masane"],"fonte":W,"personagensNomeados":16,"personagensNomeadosNota":"Wikipedia e TV Tropes"}})
