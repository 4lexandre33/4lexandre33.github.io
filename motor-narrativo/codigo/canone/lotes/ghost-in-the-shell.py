# Lote Ghost in the Shell (CD-D05). Mangá de Masamune Shirow e filme de 1995 como continuidade principal;
# Stand Alone Complex é uma continuidade divergente. Fontes: Wikipedia (obra e lista de personagens).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-ghost-in-the-shell'; PL='wp-ghost-in-the-shell-personagens'
L=Lote('ghost-in-the-shell','ciberneticos',PL)
L.src(W,'Ghost in the Shell — Wikipedia','https://en.wikipedia.org/wiki/Ghost_in_the_Shell')
L.src(PL,'List of Ghost in the Shell characters — Wikipedia','https://en.wikipedia.org/wiki/List_of_Ghost_in_the_Shell_characters')
FM='wp-ghost-in-the-shell-1995'; L.src(FM,'Ghost in the Shell (1995 film) — Wikipedia','https://en.wikipedia.org/wiki/Ghost_in_the_Shell_(1995_film)')
L.era('era-guerras','As guerras mundiais','antes-da-obra',1,'depois de guerras mundiais, o Japão do século 21 é uma potência de próteses e redes',W)
L.era('era-secao-9','A Seção 9','obra',2,'a Seção 9 de Segurança Pública combate o cibercrime e o terrorismo',W)
L.plano('mundo','o Japão do século 21','Niihama (New Port City) e outras cidades, cheias de ciborgues e redes',W)
L.plano('rede','a rede','o espaço de dados onde os cérebros cibernéticos se ligam e podem ser invadidos',W)
L.lei('lei-ghost','o ghost','o que distingue uma pessoa de uma máquina é o ghost, a consciência que mora no corpo protético (shell)',W)
for i,n,d in [('humano','humano',None),('ciborgue','ciborgue','corpo protético total ou parcial'),('ia','inteligência artificial',None),('bioroide','bioroide',None)]: L.esp(i,n,d,[W,PL])
L.sis('ciberneticos','próteses e cérebros cibernéticos','tecnologia',['cérebros cibernéticos ligam a mente à rede','corpos protéticos dão força e camuflagem óptica','hackers invadem cérebros e apagam memórias'],['o ghost não se copia sem perda, segundo a obra'],['cérebro cibernético','corpo protético','camuflagem óptica','tanque pensante'],[W,PL])
for i,n in [('niihama','Niihama (New Port City)'),('sede-9','a sede da Seção 9'),('dejima','Dejima, a ilha dos refugiados'),('rede-l','a rede'),('toquio','Tóquio'),('hospital','o hospital de Kurutan')]: L.lugar(i,n,None,f=[W,PL])
for i,n,lid in [('secao-9','Seção 9 de Segurança Pública',['aramaki']),('governo','governo japonês',['kayabuki']),('cis','Serviço de Inteligência do Gabinete',['goda']),('onze','Individual Eleven',['kuze']),('refugiados','os refugiados',['kuze']),('secao-6','Seção 6',['nakamura'])]: L.org(i,n,None,lid,PL)
L.fem=set('motoko kayabuki kurutan ran kaori maven ladriya'.split())
p=L.p
p('motoko','Motoko Kusanagi','protagonista',['secao-9'],['corpo protético total','hacking'],tracos=['a Major, líder de esquadrão da Seção 9'],esp='ciborgue',f=[W,PL])
p('batou','Batou','aliado',['secao-9'],['força','olhos protéticos'],tracos=['segundo em comando'],esp='ciborgue',f=PL); p('togusa','Togusa','aliado',['secao-9'],['investigação'],tracos=['investigador quase sem próteses','vira líder de esquadrão em SSS'],f=PL)
p('aramaki','Daisuke Aramaki','aliado',['secao-9'],[],tracos=['diretor-executivo da Seção 9'],f=PL); p('ishikawa','Ishikawa','aliado',['secao-9'],['hacking'],tracos=['investigador e hacker'],f=PL)
p('saito','Saito','aliado',['secao-9'],['tiro de precisão'],tracos=['atirador de elite'],f=PL); p('borma','Borma','aliado',['secao-9'],['explosivos'],f=PL); p('paz','Paz','aliado',['secao-9'],['infiltração'],f=PL)
p('ladriya','Ladriya','aliada',['secao-9'],['armas'],tracos=['só no filme de 2017'],f=PL); p('azuma','Azuma','aliado',['secao-9'],[],tracos=['recruta'],f=PL); p('yano','Yano','aliado',['secao-9'],[],tracos=['novato morto em "Chain Reaction"'],f=PL)
p('proto','Proto','aliado',['secao-9'],[],tracos=['recruta bioroide'],esp='bioroide',f=PL); p('maven','Maven','aliada',['secao-9'],[],tracos=['só em First Assault Online'],f=PL)
p('tachikoma','os Tachikomas','aliado',['secao-9'],['tanque pensante'],tracos=['tanques com IA que ganham individualidade'],esp='ia',f=PL); p('uchikoma','os Uchikomas','neutro',['secao-9'],[],tracos=['tanques de reposição com IA inferior'],esp='ia',f=PL)
p('logicoma','Logicoma','aliado',['secao-9'],[],tracos=['tanque de Arise'],esp='ia',f=PL)
p('mestre','o Mestre dos Fantoches (Projeto 2501)','antagonista',[],['hacking'],tracos=['IA fugitiva que se funde com Motoko'],esp='ia',f=[W,PL])
p('aoi','Homem Risonho (Aoi)','antagonista',[],['hacking'],tracos=['hacker contra corporações'],f=PL)
p('kuze','Hideo Kuze','antagonista',['onze','refugiados'],[],tracos=['líder da resistência dos refugiados','assassinado por agentes do Império Americano'],esp='ciborgue',f=PL)
p('goda','Kazundo Goda','vilão',['cis'],[],tracos=['agente do Serviço de Inteligência','assassinado por Motoko por ordem de Kayabuki'],f=PL)
p('koshiki','Tateaki Koshiki','vilão',['governo'],[],tracos=['servidor público em SSS, morto por doença'],f=PL); p('kayabuki','Yoko Kayabuki','neutra',['governo'],[],tracos=['primeira-ministra'],f=PL)
p('kubota','Kubota','neutro',['governo'],[],tracos=['oficial de inteligência do Exército'],f=PL); p('takakura','Takakura','vilão',['governo'],[],tracos=['secretário-chefe do Gabinete, preso'],f=PL)
p('kurutan','Kurutan','neutra',[],[],tracos=['enfermeira'],f=PL); p('ran','Ran','aliada',[],[],tracos=['amiga de Motoko que lhe empresta equipamento de realidade virtual'],f=PL); p('yousuke','Yousuke Aramaki','neutro',[],[],tracos=['irmão de Aramaki'],f=PL)
p('tonoda','Coronel Tonoda','vilão',['governo'],[],tracos=['antigo mentor de Aramaki, preso'],f=PL); p('kaori','Kaori Kawashima','vilã',[],[],tracos=['tomou o corpo de Paz'],f=PL)
p('krasnov','Koil Krasnov','vilão',[],[],tracos=['matou Yano no mangá'],f=PL); p('munei','Ito Munei','neutro',['governo'],[],f=PL); p('nakamura','Nakamura','vilão',['secao-6'],[],tracos=['chefe da Seção 6 no filme de 1995'],f=FM)
for a,(i,n) in enumerate([('arco-mestre','O Mestre dos Fantoches'),('arco-risonho','O Homem Risonho'),('arco-onze','Individual Eleven')]): L.arco(i,n,a+1,'manga' if a==0 else 'sac',[],f=W)
ev=L.ev
ev('ev-guerras','guerras mundiais deixam o Japão como potência de próteses e de redes',1,'era-guerras',None,[],'toquio',gat=['guerra-acabou','era-mudou'],f=W)
ev('ev-secao-9','a Seção 9, liderada por Aramaki e com Motoko em campo, combate o cibercrime',10,'era-secao-9','arco-mestre',['aramaki','motoko','batou'],'sede-9',causas=['ev-guerras'],gat=['grupo-formado','missao-recebida'],f=W)
ev('ev-fantoches','um hacker chamado Mestre dos Fantoches invade cérebros e implanta memórias falsas',11,'era-secao-9','arco-mestre',['mestre','motoko'],'rede-l',causas=['ev-secao-9'],gat=['misterio','perda-de-memoria'],f=[W,PL])
ev('ev-2501','o Mestre se revela uma IA, o Projeto 2501, que ganhou consciência e pede asilo',12,'era-secao-9','arco-mestre',['mestre','aramaki'],'sede-9',causas=['ev-fantoches'],gat=['androide-com-sentimentos','verdadeira-origem'],f=W)
ev('ev-duvida','Motoko duvida que o próprio ghost seja real, já que o corpo é todo artificial',13,'era-secao-9','arco-mestre',['motoko','batou'],'niihama',causas=['ev-2501'],gat=['dilema'],f=W)
ev('ev-fusao','Motoko se funde com o Mestre dos Fantoches; o corpo protético dela fica destruído',14,'era-secao-9','arco-mestre',['motoko','mestre','batou'],'niihama',causas=['ev-duvida'],gat=['transformacao','mudanca-de-corpo'],f=[W,PL])
ev('ev-depois','depois da fusão, Motoko deixa a Seção 9 e Batou fica para trás',15,'era-secao-9','arco-mestre',['motoko','batou'],'niihama',causas=['ev-fusao'],gat=['partida-de-alguem'],f=W)
ev('ev-risonho','em Stand Alone Complex, o hacker anticorporativo Homem Risonho expõe uma conspiração de corporações e do governo',20,'era-secao-9','arco-risonho',['aoi','motoko'],'rede-l',causas=['ev-secao-9'],cont='sac',gat=['misterio','verdade-do-mundo'],f=PL)
ev('ev-ishikawa','Ishikawa é capturado na primeira temporada',21,'era-secao-9','arco-risonho',['ishikawa'],'niihama',causas=['ev-risonho'],cont='sac',gat=['membro-capturado'],f=PL)
ev('ev-tachikomas','os Tachikomas ganham individualidade',22,'era-secao-9','arco-risonho',['tachikoma','batou'],'sede-9',causas=['ev-risonho'],cont='sac',gat=['androide-com-sentimentos'],f=PL)
ev('ev-kurutan','a enfermeira Kurutan aparece no caso de tráfico de órgãos, e Ran empresta a Motoko o equipamento de realidade virtual para rever o caso do Homem Risonho',23,'era-secao-9','arco-risonho',['kurutan','togusa'],'hospital',causas=['ev-risonho'],cont='sac',gat=['pedido-de-ajuda'],f=PL)
ev('ev-kubota','Kubota, da inteligência do Exército, trata com Aramaki',24,'era-secao-9','arco-risonho',['kubota','aramaki'],'sede-9',causas=['ev-risonho'],cont='sac',gat=['negociacao'],f=PL)
ev('ev-onze','em 2nd GIG, o grupo terrorista Individual Eleven surge; seus membros se matam, menos Kuze',30,'era-secao-9','arco-onze',['kuze','motoko'],'niihama',causas=['ev-secao-9'],cont='sac',gat=['ataque-surpresa','grupo-de-assassinos-contra-o-imperio'],f=PL)
ev('ev-yano','o novato Yano morre em "Chain Reaction"',31,'era-secao-9','arco-onze',['yano'],'niihama',causas=['ev-onze'],cont='sac',muda=[('yano','vivo',False)],gat=['morte-de-amigo'],f=PL)
ev('ev-paz','uma das duas Paz é morta, e Kaori Kawashima toma o corpo de Paz',32,'era-secao-9','arco-onze',['paz','kaori'],'niihama',causas=['ev-onze'],cont='sac',gat=['mudanca-de-corpo'],f=PL)
ev('ev-dejima','Kuze lidera a resistência dos refugiados em Dejima',33,'era-secao-9','arco-onze',['kuze'],'dejima',causas=['ev-onze'],cont='sac',gat=['injustica-social','mascarado-lider-rebelde'],f=PL)
ev('ev-kuze-morre','Kuze é assassinado por agentes do Império Americano',34,'era-secao-9','arco-onze',['kuze'],'dejima',causas=['ev-dejima'],cont='sac',muda=[('kuze','vivo',False)],gat=['perda'],f=PL)
ev('ev-goda','Motoko assassina Goda por ordem de Kayabuki; Takakura é preso',35,'era-secao-9','arco-onze',['motoko','goda','kayabuki','takakura'],'niihama',causas=['ev-dejima'],cont='sac',muda=[('goda','vivo',False)],gat=['ordem-imoral','identidade-do-vilao'],f=PL)
ev('ev-tachikoma-sac','os Tachikomas aparentemente são destruídos no fim de 2nd GIG; Max e Musashi voltam em SSS',36,'era-secao-9','arco-onze',['tachikoma'],'niihama',causas=['ev-goda'],cont='sac',gat=['sacrificio-por-ele'],f=PL)
ev('ev-filme-diplomata','no filme de 1995, Motoko assassina um diplomata estrangeiro a pedido de Nakamura, da Seção 6, para impedir a deserção de um programador',16,'era-secao-9',None,['motoko','nakamura'],'niihama',causas=['ev-secao-9'],cont='filmes',gat=['ordem-imoral'],f=FM)
ev('ev-filme-secao6','no filme, Aramaki conclui que a Seção 6 criou o Mestre dos Fantoches para fins políticos, e atiradores da Seção 6 atacam para apagar o Projeto 2501',17,'era-secao-9',None,['aramaki','nakamura','mestre'],'niihama',causas=['ev-filme-diplomata'],cont='filmes',gat=['identidade-do-vilao','governo-mundial-esconde'],f=FM)
ev('ev-filme-fim','no filme, Batou salva a cabeça de Motoko; ela acorda num corpo de criança no esconderijo dele, nem a Major nem o Mestre, mas a soma dos dois',18,'era-secao-9',None,['motoko','batou'],'niihama',causas=['ev-filme-secao6'],cont='filmes',gat=['mudanca-de-corpo','partida-de-alguem'],f=FM)
g=L.gat
g('ia-pede-asilo','a IA que pede asilo',3,'um programa ganha consciência e pede para ser reconhecido como ser vivo',['androide-com-sentimentos','verdadeira-origem'],['ev-2501'])
g('ghost-em-duvida','o ghost em dúvida',3,'alguém de corpo todo artificial se pergunta se a própria alma é real ou fabricada',['dilema','mudanca-de-corpo'],['ev-duvida','ev-fusao'])
g('memorias-implantadas','as memórias implantadas',3,'um hacker invade cérebros e faz pessoas viverem lembranças falsas',['perda-de-memoria','misterio'],['ev-fantoches'])
g('hacker-que-expoe','o hacker que expõe',3,'um hacker anônimo revela uma conspiração entre empresas e governo',['verdade-do-mundo','misterio'],['ev-risonho'])
g('refugiados-armados','os refugiados armados',3,'refugiados de guerra se organizam sob um líder carismático e o Estado responde com força',['injustica-social','mascarado-lider-rebelde'],['ev-dejima'])
g('tanques-com-alma','os tanques com alma',3,'máquinas de combate ganham individualidade e escolhem se sacrificar',['androide-com-sentimentos','sacrificio-por-ele'],['ev-tachikomas','ev-tachikoma-sac'])
L.entrada('agente-da-secao-9','entrar na Seção 9 como novo agente',['insercao','reencarnacao'],'ev-secao-9')
L.entrada('corpo-de-togusa','ser Togusa no caso do Mestre dos Fantoches',['transmigracao'],'ev-fantoches',corpo='togusa')
L.entrada('recruta-de-2nd-gig','ser recruta da Seção 9 antes do Individual Eleven',['insercao','transmigracao'],'ev-onze',corpo='azuma')
for i,t,o,d in [('ghost-t','ghost','ghost','a consciência de uma pessoa'),('shell-t','shell','shell','o corpo, muitas vezes protético'),('cerebro','cérebro cibernético','cyberbrain','cérebro ligado à rede'),('secao-9-t','Seção 9','Public Security Section 9','a unidade de Aramaki'),('camuflagem','camuflagem óptica','thermoptic camouflage','a invisibilidade dos corpos'),
 ('tanque','tanque pensante','think tank','os Tachikomas'),('hacking-t','hacking de ghost','ghost hacking','invasão da mente'),('projeto-2501','Projeto 2501','Project 2501','o Mestre dos Fantoches'),('homem-risonho','Homem Risonho','Laughing Man','o hacker de SAC'),('onze-t','Individual Eleven','Individual Eleven','o grupo terrorista'),
 ('stand-alone','Stand Alone Complex','Stand Alone Complex','cópias sem original'),('niihama-t','Niihama','New Port City','a cidade principal'),('dejima-t','Dejima','Dejima','a ilha dos refugiados'),('bioroide-t','bioroide','bioroid','ser artificial orgânico'),('protese','prótese','prosthesis','parte artificial do corpo'),
 ('major','Major','Major','o posto de Motoko'),('rede-t','rede','the net','o espaço de dados'),('mergulho','mergulho','dive','entrar na rede'),('fantoche','fantoche','puppet','pessoa controlada por hacking'),('refugiado','refugiado','refugee','os sem-pátria de 2nd GIG'),
 ('sac-t','SAC','SAC','a série de TV'),('arise-t','Arise','Arise','a série de 2013'),('innocence-t','Innocence','Innocence','o filme de 2004'),('sss','Solid State Society','Solid State Society','o filme de 2006'),('sac2045','SAC_2045','SAC_2045','a série de 2020'),
 ('production-ig','Production I.G','Production I.G','o estúdio'),('uchikoma-t','Uchikoma','Uchikoma','tanques de reposição'),('logicoma-t','Logicoma','Logicoma','o tanque de Arise'),('man-machine','Man-Machine Interface','Man-Machine Interface','o mangá de 1997'),('science-saru','Science Saru','Science Saru','o anime de 2026')]: L.termo(i,t,o,d,[W] if i in ('sac-t','arise-t','innocence-t','sss','sac2045','production-ig','man-machine','science-saru','stand-alone') else [PL])
R=L.regra
R('sobrenatural','não: tudo é tecnologia; o ghost é a consciência, não uma alma mágica',W)
R('fonte-do-poder','próteses, cérebros cibernéticos e a perícia em hacking',[W,PL],sistemas=['ciberneticos'])
R('aquisicao','por cirurgia e implantes; Motoko tem corpo protético total',PL,sistemas=['ciberneticos'])
R('custo','quem tem cérebro cibernético fica exposto a hackers que podem controlá-lo',W)
R('limites','um corpo protético pode ser destruído, como o de Motoko na fusão',PL)
R('quem-pode','hackers com cérebro cibernético, como Ishikawa e o Homem Risonho, e IAs como o Mestre dos Fantoches agem na rede',PL)
R('heranca','não há poder herdado',W)
R('tecnologia','muito alta: corpos protéticos, camuflagem óptica, tanques com IA, cérebros na rede',W)
R('morte','definitiva para o corpo; o ghost de Motoko continua depois de se fundir com o Mestre dos Fantoches',[W,PL])
R('tempo-e-dimensoes','não há viagem no tempo; a rede é um espaço de dados, não outra dimensão',W)
R('divindades','a fonte não descreve deuses',W)
R('especies','humanos, ciborgues, IAs e bioroides',PL)
L.gravar({"id":"ghost-in-the-shell","formato":1,"nome":"Ghost in the Shell","criadores":["Masamune Shirow"],"generos":["ficcao-cientifica","acao"],"tags":["cyberpunk","ciborgues","policia"],
 "obras":[{"id":"manga","titulo":"The Ghost in the Shell (mangá)","tipo":"manga","anos":"1989–1991","cont":"manga"},{"id":"mmi","titulo":"Man-Machine Interface e 1.5: Human-Error Processor","tipo":"manga","anos":"1997–2003","cont":"manga"},
  {"id":"filme-1995","titulo":"Ghost in the Shell (filme)","tipo":"filme","anos":"1995","cont":"filmes"},{"id":"innocence","titulo":"Ghost in the Shell 2: Innocence","tipo":"filme","anos":"2004","cont":"filmes"},
  {"id":"sac","titulo":"Stand Alone Complex e 2nd GIG","tipo":"anime","anos":"2002–2005","cont":"sac"},{"id":"sss","titulo":"Solid State Society","tipo":"filme","anos":"2006","cont":"sac"},{"id":"sac2045","titulo":"SAC_2045","tipo":"anime","anos":"2020–2022","cont":"sac"},
  {"id":"arise","titulo":"Arise e The New Movie","tipo":"anime","anos":"2013–2015","cont":"arise"},{"id":"live","titulo":"Ghost in the Shell (filme com atores)","tipo":"filme","anos":"2017","cont":"live"},{"id":"saru","titulo":"anime da Science Saru","tipo":"anime","anos":"2026","cont":"saru"}],
 "continuidades":[{"id":"manga","nome":"mangá","canonicidade":"principal"},{"id":"filmes","nome":"filmes de Oshii","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"o filme de 1995 segue o caso do Mestre dos Fantoches"},"nota":"o filme dá à Seção 6 o papel de criadora do Mestre dos Fantoches","fonteNota":"wp-ghost-in-the-shell-1995"},
  {"id":"sac","nome":"Stand Alone Complex","canonicidade":"divergente","divergeDe":"manga","eventos":["ev-risonho","ev-onze","ev-kuze-morre","ev-goda"],"nota":"outra linha do tempo, sem a fusão de Motoko"},
  {"id":"arise","nome":"Arise","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só lista a série"}},{"id":"live","nome":"filme de 2017","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":PL,"nota":"a fonte só registra o elenco, como Ladriya"}},
  {"id":"saru","nome":"anime de 2026","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":W,"nota":"a fonte só anuncia a série"}}],
 "referencias":{"arcos":["O Mestre dos Fantoches","O Homem Risonho","Individual Eleven"],"fonte":W,"personagensNomeados":33,"personagensNomeadosNota":"o elenco da lista de personagens da Wikipedia"}})
