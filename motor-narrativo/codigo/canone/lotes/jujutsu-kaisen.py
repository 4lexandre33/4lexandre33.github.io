# Lote da franquia Jujutsu Kaisen (CA-D01). Fatos tirados das fontes citadas; texto escrito para o motor.
import json, sys
W='wp-jjk'; P='wp-jjk-personagens'; C='wp-jjk-capitulos'; S1='wp-jjk-t1'; S3='wp-jjk-t3'; J0='wp-jjk0-filme'
F={"id":"jujutsu-kaisen","formato":1,"nome":"Jujutsu Kaisen","nomesAlternativos":["呪術廻戦","JJK"],"criadores":["Gege Akutami"],
 "generos":["batalha","sobrenatural","escola-de-poderes","cacadores-de-demonios"],"tags":["energia","magia","tecnologia moderna"],
 "obras":[
  {"id":"jjk0","titulo":"Jujutsu Kaisen 0 (Escola Técnica de Jujutsu da Metrópole de Tóquio)","tipo":"manga","anos":"2017","cont":"manga"},
  {"id":"manga","titulo":"Jujutsu Kaisen (Weekly Shōnen Jump, 30 volumes)","tipo":"manga","anos":"2018–2024","cont":"manga"},
  {"id":"modulo","titulo":"Jujutsu Kaisen Modulo","tipo":"manga","anos":"2025–2026","cont":"manga"},
  {"id":"anime","titulo":"Jujutsu Kaisen (anime, MAPPA)","tipo":"anime","anos":"2020–","cont":"anime"},
  {"id":"filme-0","titulo":"Jujutsu Kaisen 0 (filme)","tipo":"filme","anos":"2021","cont":"anime"},
  {"id":"novels","titulo":"romances leves de Ballad Kitaguni","tipo":"light-novel","anos":"2019–2020","cont":"novels"}],
 "continuidades":[{"id":"manga","nome":"mangá (Jujutsu Kaisen 0, série principal e Modulo)","canonicidade":"principal"},
  {"id":"anime","nome":"anime e filme (adaptação do mangá)","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":"wp-jjk-t1","nota":"as páginas das temporadas resumem os episódios sem registrar mudanças em relação ao mangá"}},
  {"id":"novels","nome":"romances leves (histórias paralelas)","canonicidade":"secundaria"}],
 "referencias":{"arcos":["Ryomen Sukuna","Fearsome Womb","Young Fish and Reverse Punishment","Kyoto Sister-School Goodwill Event","The Origin of Obedience","Hidden Inventory / Premature Death","Shibuya Incident","Perfect Preparation","Culling Game","Inhuman Makyo Shinjuku Showdown","From Now On","Jujutsu Kaisen 0"],"fonte":C,"personagensNomeados":116,"notaPersonagens":"a lista de personagens da fonte nomeia cerca de 116 personagens"}}
fontes=[{"id":W,"titulo":"Jujutsu Kaisen — Wikipedia","url":"https://en.wikipedia.org/wiki/Jujutsu_Kaisen"},
 {"id":P,"titulo":"List of Jujutsu Kaisen characters — Wikipedia","url":"https://en.wikipedia.org/wiki/List_of_Jujutsu_Kaisen_characters"},
 {"id":C,"titulo":"List of Jujutsu Kaisen chapters — Wikipedia","url":"https://en.wikipedia.org/wiki/List_of_Jujutsu_Kaisen_chapters"},
 {"id":S1,"titulo":"Jujutsu Kaisen season 1 — Wikipedia","url":"https://en.wikipedia.org/wiki/Jujutsu_Kaisen_season_1"},{"id":S3,"titulo":"Jujutsu Kaisen season 3 — Wikipedia","url":"https://en.wikipedia.org/wiki/Jujutsu_Kaisen_season_3"},{"id":J0,"titulo":"Jujutsu Kaisen 0 (film) — Wikipedia","url":"https://en.wikipedia.org/wiki/Jujutsu_Kaisen_0_(film)"},{"id":"viz-jjk-novels","titulo":"The World of Jujutsu Kaisen Expands in the Novels — VIZ","url":"https://www.viz.com/blog/posts/the-world-of-jujutsu-kaisen-expands-in-the-novels"},{"id":"ss-jjk-thorny","titulo":"Jujutsu Kaisen: Thorny Road at Dawn — Simon & Schuster","url":"https://www.simonandschuster.ca/books/Jujutsu-Kaisen-Thorny-Road-at-Dawn/Gege-Akutami/Jujutsu-Kaisen-Novels/9781974732562"}]
cosmo={"eras":[
 {"id":"era-heian","nome":"Era Heian, a era de ouro do jujutsu","ancora":"antes-da-obra","ordem":1,"descricao":"cerca de mil anos antes da história: Sukuna, Kenjaku, Tengen, Uraume e os feiticeiros que voltam no Jogo do Abate viveram aqui","fontes":[W,P]},
 {"id":"era-antiga","nome":"Séculos seguintes (Edo e Meiji)","ancora":"antes-da-obra","ordem":2,"descricao":"feiticeiros como Ishigori Ryu viveram na era Edo; Kenjaku troca de corpo várias vezes, inclusive o de Noritoshi Kamo","fontes":[P,C]},
 {"id":"era-passado-recente","nome":"Juventude de Gojo e Geto (2006–2007)","ancora":"antes-da-obra","ordem":3,"descricao":"a missão do Recipiente do Plasma Estelar e a deserção de Geto","fontes":[C]},
 {"id":"era-jjk0","nome":"Ano de Yuta (2017)","ancora":"antes-da-obra","ordem":4,"descricao":"Yuta Okkotsu entra na escola de Tóquio; Geto ataca na véspera de Natal","fontes":[W]},
 {"id":"era-obra","nome":"A história principal (2018)","ancora":"obra","ordem":5,"descricao":"de Yuji engolir o dedo até a queda de Sukuna em Shinjuku","fontes":[W,C]},
 {"id":"era-epilogo","nome":"Depois de Shinjuku","ancora":"depois-da-obra","ordem":6,"descricao":"os epílogos do volume 30 e, décadas depois, Modulo","fontes":[W,P]}],
 "planos":[{"id":"mundo-humano","nome":"o mundo comum","descricao":"o Japão contemporâneo, onde maldições nascem da energia negativa das pessoas","fontes":[W]}],
 "leis":[{"id":"lei-energia-negativa","nome":"a energia amaldiçoada vem das emoções negativas","descricao":"todo ser vivo produz energia amaldiçoada; quem não controla deixa vazar, e o acúmulo vira maldição","fontes":[W]},
  {"id":"lei-votos","nome":"votos vinculantes","descricao":"uma restrição aceita por vontade própria, ou imposta no nascimento, aumenta o poder em troca de algo","fontes":[W]}]}
especies=[{"id":"humano","nome":"humano","fontes":[W]},{"id":"espirito-amaldicoado","nome":"espírito amaldiçoado (maldição)","descricao":"ser nascido do acúmulo de energia negativa; os mais fortes têm consciência e técnica","fontes":[W]},
 {"id":"hibrido-amaldicoado","nome":"híbrido de maldição e humano (Pintura da Morte)","fontes":[P]},{"id":"cadaver-amaldicoado","nome":"cadáver amaldiçoado","descricao":"boneco animado por núcleos de energia","fontes":[P]},
 {"id":"simuriano","nome":"simuriano","descricao":"povo vindo de fora da Terra, em Modulo","fontes":[P]},{"id":"shikigami","nome":"shikigami","fontes":[P]}]
sistemas=[{"id":"energia-amaldicoada","nome":"energia amaldiçoada","recurso":"energia amaldiçoada","fontes":[W,P],
 "regras":["nasce das emoções negativas","feiticeiros a controlam; técnicas inatas costumam passar pelo sangue","a expansão de domínio fecha um espaço onde a técnica acerta sempre","domínio aberto troca o fechamento por alcance","voto vinculante: aceitar uma restrição dá mais poder","restrição celestial: troca imposta no nascimento (corpo por energia, ou energia por corpo)","técnica reversa: energia positiva que cura","Black Flash: golpe em que a energia atinge no mesmo instante do impacto, com força multiplicada"],
 "limites":["sem energia, a técnica para","a técnica reversa é rara e difícil","domínios se anulam quando colidem; vence o mais refinado"],"niveis":["grau 4","grau 3","grau 2","grau 1","grau especial"]}]
L=lambda i,n,d=None,f=W:{"id":i,"nome":n,**({"dentro":d} if d else {}),"fontes":[f]}
lugares=[L("japao","Japão"),L("toquio","Tóquio","japao"),L("escola-toquio","Escola Técnica de Jujutsu da Metrópole de Tóquio","toquio"),L("quioto","Quioto","japao"),L("escola-quioto","Escola Técnica de Jujutsu de Quioto","quioto"),
 L("shibuya","Shibuya","toquio",C),L("shinjuku","Shinjuku","toquio",C),L("sendai","Sendai","japao",C),L("roppongi","Roppongi","toquio",C),L("colonia-toquio-1","Colônia Tóquio nº 1 (Jogo do Abate)","toquio",C),L("mansao-zenin","residência do clã Zen'in","quioto",C),L("okinawa","Okinawa","japao",C)]
O=lambda i,n,sede=None,lid=None,f=W:{"id":i,"nome":n,**({"sede":sede} if sede else {}),**({"lideres":lid} if lid else {}),"fontes":[f]}
orgs=[O("escola-toquio","Escola de Jujutsu de Tóquio","escola-toquio",["masamichi-yaga"]),O("escola-quioto","Escola de Jujutsu de Quioto","escola-quioto",["yoshinobu-gakuganji"]),O("sede-jujutsu","Sede do Jujutsu (os superiores)",None,None),
 O("cla-gojo","clã Gojo",None,["satoru-gojo"],P),O("cla-zenin","clã Zen'in","mansao-zenin",["naobito-zenin"],P),O("cla-kamo","clã Kamo",None,None,P),O("faccao-de-maldicoes","facção de maldições de Kenjaku",None,["kenjaku"],W),O("seita-de-geto","seguidores de Geto (usuários de maldição)",None,["suguru-geto"],P),
 O("jogadores-do-abate","jogadores do Jogo do Abate",None,None,P),O("pinturas-da-morte","irmãos Pinturas da Morte",None,["choso"],P),O("faccao-q","Q",None,None,P),O("simurianos","simurianos (Modulo)",None,None,P)]
def pe(i,n,papel,af=(),pod=(),fam=(),esp="humano",org=None,est=None,f=P,**k):
  r={"id":i,"nome":n,"papel":papel,"especie":esp,"afiliacoes":[a if isinstance(a,dict) else {"org":a} for a in af],"poderes":[{"nome":p,"sistema":"energia-amaldicoada"} for p in pod],"familia":[{"rel":r_,"id":x} if not x.startswith('~') else {"rel":r_,"nome":x[1:]} for r_,x in fam],"fontes":[f]}
  if org: r["origem"]=org
  if est: r["estreia"]=est
  r.update(k); return r
FEM=set(['nobara-kugisaki', 'maki-zenin', 'kirara-hoshi', 'shoko-ieiri', 'akari-nitta', 'mai-zenin', 'kasumi-miwa', 'momo-nishimiya', 'utahime-iori', 'mei-mei', 'uraume', 'nanako-hasaba', 'mimiko-hasaba', 'rika-orimoto', 'takako-uro', 'yorozu', 'tsumiki-fushiguro', 'hana-kurusu', 'kaori-itadori', 'riko-amanai', 'misato-kuroi', 'yuko-ozawa', 'yuka-okkotsu'])
pers=[
 pe("yuji-itadori","Yuji Itadori","protagonista",["escola-toquio"],["Manipulação do Sangue","Santuário (herdado de Sukuna)","Black Flash"],[("avô","wasuke-itadori"),("mãe","kaori-itadori"),("irmão","choso")],org="sendai",est="ev-yuji-come-dedo",tracos=["altruísta","resistente","sincero"]),
 pe("megumi-fushiguro","Megumi Fushiguro","protagonista",["escola-toquio",{"org":"cla-zenin","desde":"ev-maki-massacra-zenin"}],["Técnica das Dez Sombras"],[("pai","toji-fushiguro"),("meia-irmã","tsumiki-fushiguro")],tracos=["contido","calculista"]),
 pe("nobara-kugisaki","Nobara Kugisaki","protagonista",["escola-toquio"],["Técnica do Boneco de Palha"],tracos=["confiante","franca"]),
 pe("satoru-gojo","Satoru Gojo","mentor",["escola-toquio","cla-gojo"],["Seis Olhos","Ilimitado","Roxo Oco","Expansão de Domínio: Vazio Imensurável"],tracos=["debochado","o mais forte"]),
 pe("maki-zenin","Maki Zen'in","aliada",[{"org":"escola-toquio"},{"org":"cla-zenin","ate":"ev-maki-massacra-zenin"}],["Restrição Celestial (sem energia amaldiçoada)"],[("irmã gêmea","mai-zenin"),("pai","ogi-zenin")]),
 pe("toge-inumaki","Toge Inumaki","aliado",["escola-toquio"],["Fala Amaldiçoada"]),
 pe("panda","Panda","aliado",["escola-toquio"],["três núcleos intercambiáveis"],[("criador","masamichi-yaga")],esp="cadaver-amaldicoado"),
 pe("yuta-okkotsu","Yuta Okkotsu","aliado",["escola-toquio"],["Cópia","Expansão de Domínio: Amor Mútuo Autêntico"],[("ex-noiva","rika-orimoto")]),
 pe("kinji-hakari","Kinji Hakari","aliado",["escola-toquio"],["Aposta da Morte Ociosa"]),
 pe("kirara-hoshi","Kirara Hoshi","aliado",["escola-toquio"],["Encontro Amoroso"]),
 pe("kiyotaka-ijichi","Kiyotaka Ijichi","apoio",["escola-toquio"],["criação de cortina"]),
 pe("shoko-ieiri","Shoko Ieiri","médica",["escola-toquio"],["Técnica Reversa"]),
 pe("kento-nanami","Kento Nanami","mentor",["escola-toquio"],["Técnica da Proporção","voto de hora extra"]),
 pe("akari-nitta","Akari Nitta","apoio",["escola-toquio"],[],[("irmão","arata-nitta")]),
 pe("atsuya-kusakabe","Atsuya Kusakabe","aliado",["escola-toquio"],["Estilo da Nova Sombra: Domínio Simples"]),
 pe("masamichi-yaga","Masamichi Yaga","diretor",["escola-toquio"],["Cadáver Amaldiçoado"]),
 pe("aoi-todo","Aoi Todo","aliado",["escola-quioto"],["Boogie Woogie"]),
 pe("mai-zenin","Mai Zen'in","aliada",["escola-quioto","cla-zenin"],["Construção"],[("irmã gêmea","maki-zenin"),("pai","ogi-zenin")]),
 pe("kasumi-miwa","Kasumi Miwa","aliada",["escola-quioto"],["Domínio Simples"]),
 pe("kokichi-muta","Kokichi Muta (Mechamaru)","traidor",["escola-quioto"],["Manipulação de Marionetes"]),
 pe("momo-nishimiya","Momo Nishimiya","aliada",["escola-quioto"],["Manipulação de Ferramentas"]),
 pe("noritoshi-kamo","Noritoshi Kamo","aliado",["escola-quioto","cla-kamo"],["Manipulação do Sangue"]),
 pe("arata-nitta","Arata Nitta","apoio",["escola-quioto"],["técnica que impede piorar ferimentos"],[("irmã","akari-nitta")]),
 pe("yoshinobu-gakuganji","Yoshinobu Gakuganji","diretor",["escola-quioto"],["amplificação de energia pela guitarra"]),
 pe("utahime-iori","Utahime Iori","professora",["escola-quioto"],["Área Proibida Solo"]),
 pe("takuma-ino","Takuma Ino","aliado",["escola-toquio"],["Invocação das Bestas Auspiciosas"]),
 pe("mei-mei","Mei Mei","mercenária",[],["Manipulação de Corvos Negros"],[("irmão","ui-ui")]),
 pe("ui-ui","Ui Ui","aliado",[],["teletransporte espacial"],[("irmã","mei-mei")]),
 pe("yu-haibara","Yu Haibara","aluno",["escola-toquio"]),
 pe("tengen","Tengen","guardião",["sede-jujutsu"],["imortalidade"]),
 pe("naobito-zenin","Naobito Zen'in","chefe de clã",["cla-zenin"],["Feitiçaria de Projeção"]),
 pe("naoya-zenin","Naoya Zen'in","rival",["cla-zenin"],["Feitiçaria de Projeção"]),
 pe("ogi-zenin","Ogi Zen'in","antagonista",["cla-zenin"],["Coragem Ardente"]),
 pe("toji-fushiguro","Toji Fushiguro","antagonista",[],["Restrição Celestial","Lança Invertida do Céu"],[("filho","megumi-fushiguro")]),
 pe("ryomen-sukuna","Ryomen Sukuna","vilão",[],["Santuário","Corte","Desmanche","Chama Divina","Expansão de Domínio: Santuário Malevolente"],esp="espirito-amaldicoado",tracos=["cruel","soberano"]),
 pe("kenjaku","Kenjaku","vilão",["faccao-de-maldicoes"],["transferência de cérebro","Manipulação de Espíritos Amaldiçoados (do corpo de Geto)"],tracos=["paciente","curioso"]),
 pe("mahito","Mahito","vilão",["faccao-de-maldicoes"],["Transfiguração Ociosa"],esp="espirito-amaldicoado"),
 pe("jogo","Jogo","vilão",["faccao-de-maldicoes"],["Máximo: Meteoro"],esp="espirito-amaldicoado"),
 pe("dagon","Dagon","vilão",["faccao-de-maldicoes"],["Horizonte do Skandha Cativante"],esp="espirito-amaldicoado"),
 pe("hanami","Hanami","vilão",["faccao-de-maldicoes"],["Mar Brilhante de Galhos Crescentes"],esp="espirito-amaldicoado"),
 pe("uraume","Uraume","vilão",[],["Formação de Gelo"]),
 pe("suguru-geto","Suguru Geto","antagonista",[{"org":"escola-toquio","ate":"ev-geto-deserta"},{"org":"seita-de-geto","desde":"ev-geto-deserta"}],["Manipulação de Espíritos Amaldiçoados"]),
 pe("nanako-hasaba","Nanako Hasaba","antagonista",["seita-de-geto"],["manipulação por fotos"],[("irmã gêmea","mimiko-hasaba")]),
 pe("mimiko-hasaba","Mimiko Hasaba","antagonista",["seita-de-geto"],["técnica do boneco amaldiçoado"],[("irmã gêmea","nanako-hasaba")]),
 pe("miguel-oduol","Miguel Oduol","antagonista que vira aliado",["seita-de-geto"],["Canção de Oração","Corda Negra"]),
 pe("junpei-yoshino","Junpei Yoshino","amigo",[],["shikigami água-viva"],[("mãe","~Nagi Yoshino")]),
 pe("rika-orimoto","Rika Orimoto","espírito vingativo",[],[],[("noivo","yuta-okkotsu")],esp="espirito-amaldicoado"),
 pe("hajime-kashimo","Hajime Kashimo","rival",["jogadores-do-abate"],["Âmbar da Besta Mítica"]),
 pe("ryu-ishigori","Ryu Ishigori","rival",["jogadores-do-abate"],["descarga de energia amaldiçoada"]),
 pe("takako-uro","Takako Uro","rival",["jogadores-do-abate"],["manipulação do céu"]),
 pe("yorozu","Yorozu","vilã",["jogadores-do-abate"],["Construção","Aflição Tripla"]),
 pe("tsumiki-fushiguro","Tsumiki Fushiguro","família",[],[],[("meio-irmão","megumi-fushiguro")]),
 pe("hiromi-higuruma","Hiromi Higuruma","rival que vira aliado",["jogadores-do-abate"],["Sentença Mortal"]),
 pe("hana-kurusu","Hana Kurusu (Anjo)","aliada",["jogadores-do-abate"],["Extinção de Técnicas"]),
 pe("fumihiko-takaba","Fumihiko Takaba","aliado",["jogadores-do-abate"],["Comediante"]),
 pe("reggie-star","Reggie Star","rival",["jogadores-do-abate"],["Recriação Contratual"]),
 pe("charles-bernard","Charles Bernard","rival",["jogadores-do-abate"],["G Warstaff"]),
 pe("choso","Choso","rival que vira aliado",["pinturas-da-morte"],["Manipulação do Sangue"],[("irmão","yuji-itadori"),("irmão","eso"),("irmão","kechizu")],esp="hibrido-amaldicoado"),
 pe("eso","Eso","antagonista",["pinturas-da-morte"],["Técnica da Podridão"],[("irmão","choso")],esp="hibrido-amaldicoado"),
 pe("kechizu","Kechizu","antagonista",["pinturas-da-morte"],[],[("irmão","choso")],esp="hibrido-amaldicoado"),
 pe("wasuke-itadori","Wasuke Itadori","família",[],[],[("neto","yuji-itadori")],org="sendai"),
 pe("kaori-itadori","Kaori Itadori","família",[],["Antigravidade"],[("filho","yuji-itadori")]),
 pe("riko-amanai","Riko Amanai","protegida",[],[]),
 pe("misato-kuroi","Misato Kuroi","guardiã",[],[]),
 pe("yuko-ozawa","Yuko Ozawa","colega",[]),
 pe("yuka-okkotsu","Yuka Okkotsu","descendente",[],["Técnica das Dez Sombras"]),
 pe("tsurugi-okkotsu","Tsurugi Okkotsu","descendente",[],["Estilo da Sombra: Domínio Simples"]),
 pe("dabura-karaba","Dabura Karaba","campeão",["simurianos"],["Luz","Escuridão"],esp="simuriano"),
]
A=lambda i,n,o,obra,evs,f=C:{"id":i,"nome":n,"ordem":o,"obra":obra,"eventos":evs,"fontes":[f]}
arcos=[A("arco-jjk0","Jujutsu Kaisen 0",0,"jjk0",["ev-yuta-chega","ev-noite-dos-cem-demonios"],W),
 A("arco-sukuna","Ryomen Sukuna",1,"manga",["ev-yuji-come-dedo","ev-roppongi"]),A("arco-utero","Fearsome Womb",2,"manga",["ev-yuji-morre-e-volta","ev-jogo-ataca-gojo"]),
 A("arco-peixe-jovem","Young Fish and Reverse Punishment",3,"manga",["ev-cinema-mutados","ev-junpei-morre"]),A("arco-intercambio","Kyoto Sister-School Goodwill Event",4,"manga",["ev-todo-e-yuji","ev-ataque-ao-intercambio"]),
 A("arco-obediencia","The Origin of Obedience",5,"manga",["ev-eso-kechizu-atacam","ev-eso-kechizu-morrem"]),A("arco-inventario","Hidden Inventory / Premature Death",6,"manga",["ev-missao-riko","ev-toji-mata-riko","ev-haibara-morre","ev-geto-deserta","ev-mechamaru-exposto"]),
 A("arco-shibuya","Shibuya Incident",7,"manga",["ev-plano-de-shibuya","ev-gojo-selado","ev-hanami-exorcizada","ev-toji-volta","ev-choso-poupa-yuji","ev-dagon-exorcizado","ev-sukuna-assume-shibuya","ev-jogo-morre","ev-nanami-morre","ev-nobara-ferida","ev-yuji-vence-mahito","ev-kenjaku-revelado"]),
 A("arco-preparacao","Perfect Preparation",8,"manga",["ev-execucao-reinstaurada","ev-yaga-executado","ev-maki-massacra-zenin"]),
 A("arco-abate","Culling Game",9,"manga",["ev-jogo-do-abate-comeca","ev-higuruma-julgamento","ev-hakari-vence-kashimo","ev-ataque-americano","ev-sukuna-toma-megumi","ev-tsumiki-morre"]),
 A("arco-shinjuku","Inhuman Makyo Shinjuku Showdown",10,"manga",["ev-gojo-libertado","ev-gojo-morre","ev-kenjaku-morre","ev-choso-morre","ev-sukuna-cai"]),
 A("arco-epilogo","From Now On",11,"manga",["ev-epilogo"])]
def ev(i,t,o,era,arco=None,part=(),lugar=None,causas=(),gat=(),muda=(),f=C,**k):
  r={"id":i,"titulo":t,"ordem":o,"era":era,"participantes":list(part),"causas":list(causas),"gatilhos":list(gat),"muda":[{"personagem":p,"campo":c,"valor":v,**({"sai":True} if s else {})} for (p,c,v,*s) in muda],"fontes":[f]}
  if arco: r["arco"]=arco
  if lugar: r["lugar"]=lugar
  r.update(k); return r
X='jujutsu-kaisen:'
evs=[
 ev("ev-sukuna-heian","Sukuna, o Rei das Maldições, domina a era Heian; seus dedos se tornam relíquias amaldiçoadas",1,"era-heian",part=["ryomen-sukuna"],gat=[X+"rei-das-maldicoes"],f=W),
 ev("ev-sukuna-devora-gemeo","ainda no ventre, Sukuna devora o irmão gêmeo, cuja alma renasce na linhagem de Yuji",0.5,"era-heian",part=["ryomen-sukuna"],f=W),
 ev("ev-kenjaku-pinturas","Kenjaku, no corpo de Noritoshi Kamo da era Meiji, cria as Pinturas da Morte",2,"era-antiga",part=["kenjaku"],f=C),
 ev("ev-missao-riko","Gojo e Geto, ainda alunos, escoltam Riko Amanai, o Recipiente do Plasma Estelar",3,"era-passado-recente","arco-inventario",["satoru-gojo","suguru-geto","riko-amanai","misato-kuroi"],"okinawa"),
 ev("ev-toji-mata-riko","Toji Fushiguro mata Riko Amanai e derrota Gojo; Gojo desperta a técnica reversa e mata Toji",4,"era-passado-recente","arco-inventario",["toji-fushiguro","satoru-gojo","riko-amanai","misato-kuroi"],causas=["ev-missao-riko"],gat=[X+"restricao-celestial"],muda=[("riko-amanai","vivo",False),("misato-kuroi","vivo",False),("toji-fushiguro","vivo",False)]),
 ev("ev-haibara-morre","Yu Haibara morre numa missão (2007)",5,"era-passado-recente","arco-inventario",["yu-haibara"],muda=[("yu-haibara","vivo",False)],f=P),
 ev("ev-geto-deserta","Geto massacra uma vila de não feiticeiros e abandona o jujutsu",6,"era-passado-recente","arco-inventario",["suguru-geto"],causas=["ev-toji-mata-riko","ev-haibara-morre"],gat=["rival-deserta"],muda=[("suguru-geto","afiliacao","escola-toquio",True),("suguru-geto","afiliacao","seita-de-geto")]),
 ev("ev-yuta-chega","Yuta Okkotsu, assombrado pelo espírito de Rika, entra na escola de Tóquio",7,"era-jjk0","arco-jjk0",["yuta-okkotsu","rika-orimoto","satoru-gojo"],"escola-toquio",gat=[X+"espirito-vingativo-preso"],f=W),
 ev("ev-noite-dos-cem-demonios","na véspera de Natal, Geto ataca Tóquio e Quioto; Yuta o vence, Rika é libertada e Gojo mata Geto",8,"era-jjk0","arco-jjk0",["suguru-geto","yuta-okkotsu","rika-orimoto","satoru-gojo"],"toquio",causas=["ev-yuta-chega","ev-geto-deserta"],muda=[("suguru-geto","vivo",False),("rika-orimoto","vivo",False)],f=P),
 ev("ev-kenjaku-toma-corpo-de-geto","Kenjaku toma o corpo morto de Geto",8.5,"era-jjk0",part=["kenjaku"],causas=["ev-noite-dos-cem-demonios"],gat=[X+"troca-de-corpo-por-cerebro"],f=P),
 ev("ev-yuji-come-dedo","Yuji engole um dedo de Sukuna para salvar Megumi e vira o recipiente dele",10,"era-obra","arco-sukuna",["yuji-itadori","megumi-fushiguro","ryomen-sukuna"],"sendai",gat=[X+"dedo-de-sukuna-consumido"],muda=[("yuji-itadori","poder","Santuário (herdado de Sukuna)")],f=W),
 ev("ev-gojo-adia-execucao","Gojo leva Yuji para Tóquio e adia a execução até ele comer os vinte dedos",11,"era-obra","arco-sukuna",["satoru-gojo","yuji-itadori"],"escola-toquio",causas=["ev-yuji-come-dedo"],muda=[("yuji-itadori","afiliacao","escola-toquio")],f=W),
 ev("ev-roppongi","Yuji, Megumi e Nobara enfrentam uma maldição em Roppongi",12,"era-obra","arco-sukuna",["yuji-itadori","megumi-fushiguro","nobara-kugisaki"],"roppongi",causas=["ev-gojo-adia-execucao"]),
 ev("ev-yuji-morre-e-volta","Yuji morre contra um útero amaldiçoado e é revivido por Sukuna",13,"era-obra","arco-utero",["yuji-itadori","ryomen-sukuna"],causas=["ev-roppongi"],gat=[X+"voto-com-sukuna"]),
 ev("ev-jogo-ataca-gojo","Jogo enfrenta Gojo e é humilhado pelo domínio dele",14,"era-obra","arco-utero",["jogo","satoru-gojo","yuji-itadori"]),
 ev("ev-cinema-mutados","Mahito transforma pessoas num cinema; Yuji conhece Junpei",15,"era-obra","arco-peixe-jovem",["mahito","junpei-yoshino","yuji-itadori"]),
 ev("ev-junpei-morre","Mahito manipula Junpei e o mata na frente de Yuji",16,"era-obra","arco-peixe-jovem",["mahito","junpei-yoshino","yuji-itadori","kento-nanami"],causas=["ev-cinema-mutados"],gat=["morte-de-amigo"],muda=[("junpei-yoshino","vivo",False)]),
 ev("ev-todo-e-yuji","no intercâmbio com Quioto, Todo enfrenta Yuji e vira seu aliado",17,"era-obra","arco-intercambio",["aoi-todo","yuji-itadori"],"escola-toquio",gat=["amigo-feito-inimigo"]),
 ev("ev-ataque-ao-intercambio","maldições invadem o intercâmbio; Yuji acerta o Black Flash e Mahito foge",18,"era-obra","arco-intercambio",["yuji-itadori","aoi-todo","mahito","hanami"],"escola-toquio",causas=["ev-todo-e-yuji"],gat=["ataque-a-escola"]),
 ev("ev-eso-kechizu-atacam","as Pinturas da Morte Eso e Kechizu atacam Yuji e Nobara",19,"era-obra","arco-obediencia",["eso","kechizu","yuji-itadori","nobara-kugisaki"]),
 ev("ev-eso-kechizu-morrem","Yuji e Nobara matam Eso e Kechizu",20,"era-obra","arco-obediencia",["eso","kechizu","yuji-itadori","nobara-kugisaki"],causas=["ev-eso-kechizu-atacam"],muda=[("eso","vivo",False),("kechizu","vivo",False)]),
 ev("ev-mechamaru-exposto","Mechamaru é exposto como espião da facção de maldições e é morto por Mahito",21,"era-obra","arco-inventario",["kokichi-muta","mahito"],muda=[("kokichi-muta","vivo",False)],gat=["espiao-no-grupo"]),
 ev("ev-plano-de-shibuya","a facção marca o ataque a Shibuya para 31 de outubro",22,"era-obra","arco-shibuya",["kenjaku","mahito","jogo"],causas=["ev-mechamaru-exposto"]),
 ev("ev-gojo-selado","em Shibuya, no Halloween, Gojo é selado no Reino-Prisão pelo falso Geto",23,"era-obra","arco-shibuya",["satoru-gojo","kenjaku"],"shibuya",causas=["ev-plano-de-shibuya"],gat=[X+"selamento-do-mais-forte"],muda=[("satoru-gojo","papel","selado")]),
 ev("ev-hanami-exorcizada","Gojo destrói Hanami antes de ser selado",22.9,"era-obra","arco-shibuya",["satoru-gojo","hanami"],"shibuya",causas=["ev-plano-de-shibuya"],muda=[("hanami","vivo",False)],f=W),
 ev("ev-toji-volta","a alma de Toji volta num corpo emprestado e exorciza Dagon",24,"era-obra","arco-shibuya",["toji-fushiguro","dagon","megumi-fushiguro"],"shibuya",causas=["ev-dagon-exorcizado"],muda=[("toji-fushiguro","vivo",True),("dagon","vivo",False)]),
 ev("ev-dagon-exorcizado","Naobito, Maki e Megumi enfrentam Dagon dentro do domínio dele",23.95,"era-obra","arco-shibuya",["naobito-zenin","maki-zenin","megumi-fushiguro","dagon"],"shibuya",causas=["ev-plano-de-shibuya"],f=P),
 ev("ev-choso-poupa-yuji","Choso vence Yuji, mas o poupa ao perceber que são irmãos",25,"era-obra","arco-shibuya",["choso","yuji-itadori"],"shibuya",gat=["verdadeira-origem"],f=W),
 ev("ev-toji-se-mata","Toji reconhece o filho e tira a própria vida",25.5,"era-obra","arco-shibuya",["toji-fushiguro","megumi-fushiguro"],"shibuya",causas=["ev-toji-volta"],muda=[("toji-fushiguro","vivo",False)]),
 ev("ev-sukuna-assume-shibuya","Jogo faz Yuji engolir dez dedos; Sukuna assume o corpo, mata Jogo e devasta Shibuya",26,"era-obra","arco-shibuya",["jogo","ryomen-sukuna","yuji-itadori","mimiko-hasaba","nanako-hasaba"],"shibuya",causas=["ev-gojo-selado"],gat=[X+"dedo-de-sukuna-consumido"],muda=[("nanako-hasaba","vivo",False),("mimiko-hasaba","vivo",False)]),
 ev("ev-jogo-morre","Sukuna mata Jogo",26.1,"era-obra","arco-shibuya",["ryomen-sukuna","jogo"],"shibuya",causas=["ev-sukuna-assume-shibuya"],muda=[("jogo","vivo",False)],f=P),
 ev("ev-nanami-morre","Nanami, queimado por Jogo, é morto por Mahito diante de Yuji",27,"era-obra","arco-shibuya",["kento-nanami","mahito","yuji-itadori"],"shibuya",causas=["ev-sukuna-assume-shibuya"],gat=["mestre-se-sacrifica"],muda=[("kento-nanami","vivo",False)],f=P),
 ev("ev-nobara-ferida","Mahito toca Nobara, que cai gravemente ferida",28,"era-obra","arco-shibuya",["mahito","nobara-kugisaki","yuji-itadori"],"shibuya",causas=["ev-nanami-morre"],muda=[("nobara-kugisaki","papel","fora de combate")]),
 ev("ev-yuji-vence-mahito","Yuji, com a ajuda de Todo, derrota Mahito",29,"era-obra","arco-shibuya",["yuji-itadori","aoi-todo","mahito"],"shibuya",causas=["ev-nobara-ferida"],f=W),
 ev("ev-kenjaku-revelado","Kenjaku absorve Mahito, revela quem é e desperta feiticeiros por todo o Japão",30,"era-obra","arco-shibuya",["kenjaku","mahito","choso"],"shibuya",causas=["ev-yuji-vence-mahito"],muda=[("mahito","vivo",False)],gat=["vilao-revela-plano"],f=W),
 ev("ev-execucao-reinstaurada","os superiores reinstauram a execução de Yuji e põem Yuta como carrasco; Gojo é exilado",31,"era-obra","arco-preparacao",["yuji-itadori","yuta-okkotsu"],causas=["ev-kenjaku-revelado"],f=C),
 ev("ev-yaga-executado","Gakuganji executa Yaga depois de Shibuya",32,"era-obra","arco-preparacao",["masamichi-yaga","yoshinobu-gakuganji"],causas=["ev-kenjaku-revelado"],muda=[("masamichi-yaga","vivo",False)],f=P),
 ev("ev-maki-massacra-zenin","Mai morre forjando uma espada para Maki; Maki massacra o clã Zen'in e mata Ogi",33,"era-obra","arco-preparacao",["maki-zenin","mai-zenin","ogi-zenin","naoya-zenin"],"mansao-zenin",causas=["ev-execucao-reinstaurada"],gat=[X+"restricao-celestial","massacre-da-familia"],muda=[("mai-zenin","vivo",False),("ogi-zenin","vivo",False),("naoya-zenin","vivo",False),("maki-zenin","afiliacao","cla-zenin",True),("megumi-fushiguro","afiliacao","cla-zenin")]),
 ev("ev-jogo-do-abate-comeca","começa o Jogo do Abate; Tengen revela o plano de Kenjaku de fundir a população japonesa",34,"era-obra","arco-abate",["tengen","kenjaku","yuji-itadori","yuta-okkotsu"],causas=["ev-kenjaku-revelado"],gat=[X+"jogo-do-abate","jogo-mortal-anunciado"],f=W),
 ev("ev-higuruma-julgamento","Yuji enfrenta o tribunal de Higuruma na colônia de Tóquio nº 1",35,"era-obra","arco-abate",["yuji-itadori","hiromi-higuruma"],"colonia-toquio-1",causas=["ev-jogo-do-abate-comeca"]),
 ev("ev-hakari-vence-kashimo","Hakari vence Charles e Kashimo",36,"era-obra","arco-abate",["kinji-hakari","hajime-kashimo","charles-bernard"],causas=["ev-jogo-do-abate-comeca"]),
 ev("ev-ataque-americano","Kenjaku negocia com os Estados Unidos; soldados atacam a escola e são vencidos",37,"era-obra","arco-abate",["kenjaku"],"escola-toquio",causas=["ev-jogo-do-abate-comeca"]),
 ev("ev-sukuna-toma-megumi","Sukuna passa para o corpo de Megumi",38,"era-obra","arco-abate",["ryomen-sukuna","megumi-fushiguro","yuji-itadori"],causas=["ev-jogo-do-abate-comeca"],gat=[X+"troca-de-corpo-por-cerebro","acordar-em-outro-corpo"],f=W),
 ev("ev-tsumiki-morre","Sukuna, no corpo de Megumi, mata Tsumiki, que estava possuída por Yorozu",39,"era-obra","arco-abate",["ryomen-sukuna","tsumiki-fushiguro","yorozu","megumi-fushiguro"],causas=["ev-sukuna-toma-megumi"],muda=[("tsumiki-fushiguro","vivo",False),("yorozu","vivo",False)],f=W),
 ev("ev-gojo-libertado","Gojo é libertado do Reino-Prisão; a luta final é marcada para 24 de dezembro",40,"era-obra","arco-shinjuku",["satoru-gojo"],causas=["ev-gojo-selado"],muda=[("satoru-gojo","papel","livre")]),
 ev("ev-gojo-morre","Gojo vence a disputa de domínios, mas é cortado ao meio por Sukuna e morre",41,"era-obra","arco-shinjuku",["satoru-gojo","ryomen-sukuna"],"shinjuku",causas=["ev-gojo-libertado"],gat=[X+"queda-do-mais-forte","mestre-se-sacrifica"],muda=[("satoru-gojo","vivo",False)]),
 ev("ev-kenjaku-morre","Takaba segura Kenjaku e Yuta o decapita; antes, Kenjaku põe Sukuna no comando do jogo",42,"era-obra","arco-shinjuku",["kenjaku","fumihiko-takaba","yuta-okkotsu"],"shinjuku",causas=["ev-gojo-morre"],muda=[("kenjaku","vivo",False)]),
 ev("ev-choso-morre","Choso morre protegendo Yuji da Chama Divina",43,"era-obra","arco-shinjuku",["choso","yuji-itadori","ryomen-sukuna"],"shinjuku",causas=["ev-kenjaku-morre"],gat=["sacrificio-por-ele"],muda=[("choso","vivo",False)]),
 ev("ev-sukuna-cai","Yuji separa a alma de Megumi da de Sukuna, que se desfaz",44,"era-obra","arco-shinjuku",["yuji-itadori","megumi-fushiguro","ryomen-sukuna","nobara-kugisaki"],"shinjuku",causas=["ev-choso-morre"],gat=[X+"rei-das-maldicoes-cai"],muda=[("ryomen-sukuna","vivo",False)],f=W),
 ev("ev-epilogo","epílogos com Yuko, Uraume, Nobara e Panda; resta um último dedo de Sukuna",45,"era-epilogo","arco-epilogo",["yuji-itadori","nobara-kugisaki","panda","yuko-ozawa"],causas=["ev-sukuna-cai"],f=W),
 ev("ev-modulo","décadas depois, os netos de Yuta e Maki vivem a chegada dos simurianos",46,"era-epilogo",part=["yuka-okkotsu","tsurugi-okkotsu","dabura-karaba"],f=P),
]
itens=[{"id":"dedos-de-sukuna","nome":"os vinte dedos de Sukuna","descricao":"relíquias que guardam o poder do Rei das Maldições; comê-los devolve esse poder a quem o hospeda","fontes":[W]},
 {"id":"reino-prisao","nome":"Reino-Prisão","descricao":"objeto que sela quem fica preso dentro dele; usado para selar Gojo","fontes":[C]},
 {"id":"lanca-invertida-do-ceu","nome":"Lança Invertida do Céu","descricao":"ferramenta amaldiçoada que anula técnicas; arma de Toji","fontes":[P]}]
G=lambda i,n,niv,d,pais,ex=():{"id":X+i,"nivel":niv,"universo":"jujutsu-kaisen","nome":n,"def":d,"pais":pais,"exemplos":list(ex),"fontes":[W]}
gat=[G("dedo-de-sukuna-consumido","um dedo de Sukuna é consumido",3,"quem come um dedo devolve parte do poder ao Rei das Maldições; o recipiente pode perder o controle",["poder-selado-dentro","objeto-amaldicoado"],["ev-yuji-come-dedo","ev-sukuna-assume-shibuya"]),
 G("voto-com-sukuna","acordo com a maldição interior",3,"o hospedeiro aceita um voto com o ser selado dentro dele para voltar à vida ou ganhar algo",["pacto","poder-selado-dentro"],["ev-yuji-morre-e-volta"]),
 G("restricao-celestial","alguém com restrição celestial age",3,"quem nasceu trocando energia amaldiçoada por corpo supera feiticeiros e escapa da percepção deles",["jogador-sem-poder-num-mundo-de-poderes","despertar-de-poder"],["ev-toji-mata-riko","ev-maki-massacra-zenin"]),
 G("troca-de-corpo-por-cerebro","um corpo é tomado por outra mente",3,"um feiticeiro antigo passa para o corpo de alguém; quem o conhecia pode ser enganado",["identidade-do-vilao","mudanca-de-corpo"],["ev-kenjaku-toma-corpo-de-geto","ev-sukuna-toma-megumi"]),
 G("espirito-vingativo-preso","um espírito vingativo se prende a alguém",3,"a morte de alguém querido gera uma maldição presa a quem ficou",["maldicao","morte-do-amor"],["ev-yuta-chega"]),
 G("selamento-do-mais-forte","o mais forte é selado",3,"o pilar que mantinha o equilíbrio sai de cena e os inimigos avançam",["armadilha","lider-cai"],["ev-gojo-selado"]),
 G("jogo-do-abate","o Jogo do Abate",3,"feiticeiros despertados são obrigados a lutar por pontos em colônias fechadas",["jogo-mortal-anunciado","guerra-declarada"],["ev-jogo-do-abate-comeca"]),
 G("rei-das-maldicoes","o Rei das Maldições se impõe",4,"Sukuna age como força soberana que despreza todos",["monstro-solto","fim-do-mundo-iminente"],["ev-sukuna-heian"]),
 G("queda-do-mais-forte","Gojo cai diante de Sukuna",4,"a morte do feiticeiro mais forte da era deixa os outros sem o seu escudo",["mestre-se-sacrifica"],["ev-gojo-morre"]),
 G("rei-das-maldicoes-cai","Sukuna é derrotado em Shinjuku",4,"a união dos sobreviventes derruba o Rei das Maldições",["grande-guerra-final"],["ev-sukuna-cai"])]
ent=[{"id":"corpo-de-gojo-crianca","nome":"acordar no corpo de Satoru Gojo criança, antes da missão de Riko","modos":["transmigracao"],"corpo":"satoru-gojo","quando":"ev-missao-riko","fontes":[W],"vantagens":["Seis Olhos e Ilimitado","anos para mudar o destino de Geto"],"riscos":["Toji Fushiguro","os superiores do jujutsu"]},
 {"id":"renascer-na-era-heian","nome":"renascer na era Heian, contemporâneo de Sukuna","modos":["reencarnacao"],"quando":"ev-sukuna-heian","fontes":[W]},
 {"id":"aluno-do-primeiro-ano","nome":"entrar como aluno novo da escola de Tóquio no ano de Yuji","modos":["insercao","invocacao"],"quando":"ev-gojo-adia-execucao","fontes":[W]},
 {"id":"voltar-antes-de-shibuya","nome":"voltar no tempo para antes de 31 de outubro","modos":["regressao"],"quando":"ev-plano-de-shibuya","fontes":[C]},
 {"id":"no-lugar-de-yuji","nome":"acordar como Yuji antes de engolir o dedo","modos":["transmigracao","troca-de-corpo"],"corpo":"yuji-itadori","quando":"ev-yuji-come-dedo","fontes":[W]}]
glos=[{"id":t,"termo":t2,"original":o,"def":d,"fontes":[W]} for t,t2,o,d in [
 ("energia-amaldicoada","energia amaldiçoada","juryoku","energia que nasce das emoções negativas"),("maldicao","maldição","juryo","ser formado pelo acúmulo de energia negativa"),
 ("feiticeiro","feiticeiro jujutsu","jujutsushi","quem controla a energia amaldiçoada"),("tecnica-inata","técnica amaldiçoada","jutsushiki","técnica inata de um feiticeiro"),
 ("expansao-de-dominio","expansão de domínio","ryoiki tenkai","espaço fechado onde a técnica acerta sempre"),("voto-vinculante","voto vinculante","shibari","restrição que aumenta o poder"),
 ("restricao-celestial","restrição celestial","tenyo jubaku","troca imposta no nascimento"),("tecnica-reversa","técnica reversa","hanten jutsushiki","energia positiva que cura"),
 ("black-flash","Black Flash","kokusen","golpe com energia no instante do impacto"),("usuario-de-maldicao","usuário de maldição","juso-shi","feiticeiro que usa o poder contra as regras")]]
for _p in pers: _p['genero']='f' if _p['id'] in FEM else 'm'
novos=[ev("ev-rika-resgata","na primeira missão com Maki, Yuta invoca Rika por vontade própria para salvar os dois",7.2,"era-jjk0","arco-jjk0",["yuta-okkotsu","rika-orimoto","maki-zenin"],None,causas=["ev-yuta-chega"],gat=["amadurecimento"],f=J0),
ev("ev-geto-recruta","Geto tenta recrutar Yuta, que recusa quando Geto insulta os amigos; Geto declara guerra para matar Yuta e tomar Rika",7.5,"era-jjk0","arco-jjk0",["suguru-geto","yuta-okkotsu"],"escola-toquio",causas=["ev-rika-resgata"],gat=["proposta-de-alianca","vilao-revela-plano"],f=J0),
ev("ev-yuta-entrega","Geto derruba todos; só Yuta fica de pé e se oferece a Rika, o que fere Geto gravemente",7.8,"era-jjk0","arco-jjk0",["yuta-okkotsu","rika-orimoto","suguru-geto","maki-zenin","toge-inumaki","panda"],"escola-toquio",causas=["ev-geto-recruta"],gat=["sacrificio-por-ele"],f=J0),
ev("ev-rika-parte","Gojo conta que foi Yuta quem amaldiçoou Rika sem saber; Yuta desfaz a maldição e ela parte em paz",8.5,"era-jjk0","arco-jjk0",["yuta-okkotsu","satoru-gojo"],"escola-toquio",causas=["ev-noite-dos-cem-demonios"],gat=["verdadeira-origem"],f=J0),
ev("ev-megumi-busca","Megumi vem buscar um dedo de Sukuna",9.5,"era-obra","arco-sukuna",["megumi-fushiguro","yuji-itadori"],"sendai",gat=[X+"dedo-de-sukuna-consumido"],f=S1),
ev("ev-gojo-proposta","Gojo vence Sukuna e propõe que Yuji coma os vinte dedos para destruí-lo; Yuji aceita e entra na escola de Tóquio",10.5,"era-obra","arco-sukuna",["satoru-gojo","yuji-itadori","ryomen-sukuna"],"escola-toquio",causas=["ev-yuji-come-dedo"],gat=["convite-para-escola"],f=S1),
ev("ev-nobara-chega","Nobara entra no grupo vencendo uma maldição que fazia um menino de refém",11.5,"era-obra","arco-sukuna",["nobara-kugisaki","yuji-itadori","megumi-fushiguro","satoru-gojo"],"roppongi",causas=["ev-gojo-proposta"],gat=["grupo-formado"],f=S1),
ev("ev-mao-perdida","no centro de detenção, Yuji perde a mão para uma maldição de grau especial e Sukuna assume",12.5,"era-obra","arco-utero",["yuji-itadori","ryomen-sukuna"],None,causas=["ev-roppongi"],gat=["perda-de-membro"],f=S1),
ev("ev-sukuna-megumi","Sukuna arranca o coração de Yuji e vence Megumi",12.8,"era-obra","arco-utero",["ryomen-sukuna","megumi-fushiguro","yuji-itadori"],None,causas=["ev-mao-perdida"],gat=["derrota-esmagadora"],f=S1),
ev("ev-gojo-esconde","Gojo esconde que Yuji voltou à vida",13.5,"era-obra","arco-utero",["satoru-gojo","yuji-itadori","shoko-ieiri"],"escola-toquio",causas=["ev-yuji-morre-e-volta"],gat=["segredo-guardado"],f=S1),
ev("ev-hanami-foge","Gojo vence Jogo com a Expansão de Domínio, mas Hanami foge com a cabeça de Jogo",14.5,"era-obra","arco-utero",["satoru-gojo","jogo","hanami"],None,causas=["ev-jogo-ataca-gojo"],gat=["inimigo-volta"],f=S1),
ev("ev-junpei-pede","Junpei Yoshino procura Mahito depois que os que o perseguiam morrem; Yuji e Nanami investigam",15.2,"era-obra","arco-peixe-jovem",["junpei-yoshino","mahito","yuji-itadori","kento-nanami"],None,causas=["ev-cinema-mutados"],gat=["aliado-improvavel"],f=S1),
ev("ev-nanami-hora-extra","passado o horário de trabalho, Nanami luta com toda a força",15.4,"era-obra","arco-peixe-jovem",["kento-nanami","mahito"],None,causas=["ev-junpei-pede"],gat=["limite-atingido"],f=S1),
ev("ev-mae-de-junpei","a mãe de Junpei é morta, e Mahito o manipula para atrair Yuji à escola",15.6,"era-obra","arco-peixe-jovem",["junpei-yoshino","nagi-yoshino","mahito"],None,causas=["ev-nanami-hora-extra"],muda=[("nagi-yoshino","vivo",False)],gat=["morte-de-quem-cuidava"],f=S1),
ev("ev-dominio-mahito","Nanami fica preso no domínio de Mahito, e Sukuna fere Mahito",16.5,"era-obra","arco-peixe-jovem",["kento-nanami","mahito","ryomen-sukuna","yuji-itadori"],None,causas=["ev-junpei-morre"],gat=["derrota-esmagadora"],f=S1),
ev("ev-panda-mechamaru","Panda vence Mechamaru, o boneco controlado por Kokichi Muta",17.5,"era-obra","arco-intercambio",["panda","kokichi-muta"],"escola-quioto",causas=["ev-todo-e-yuji"],gat=["desafio-de-rival"],f=S1),
ev("ev-maki-bala","Maki vence Miwa, Mai atira em Nobara, e Maki pega a bala de Mai com a mão",17.7,"era-obra","arco-intercambio",["maki-zenin","kasumi-miwa","mai-zenin","nobara-kugisaki"],"escola-quioto",causas=["ev-todo-e-yuji"],gat=["desafio-de-rival"],f=S1),
ev("ev-black-flash","Yuji usa o Black Flash, o Boogie Woogie de Todo e os golpes de Yuji vencem Hanami, e Gojo destrói a barreira",18.5,"era-obra","arco-intercambio",["yuji-itadori","aoi-todo","hanami","satoru-gojo"],"escola-quioto",causas=["ev-ataque-ao-intercambio"],gat=["proposta-de-alianca"],f=S1),
ev("ev-beisebol","Mahito revela que roubou seis dedos da escola de Tóquio, e Gojo troca o resto do evento por um jogo de beisebol",18.8,"era-obra","arco-intercambio",["mahito","satoru-gojo"],None,causas=["ev-black-flash"],gat=["reliquia-roubada"],f=S1),
ev("ev-escola-megumi","Megumi, Nobara e Yuji investigam mortes ligadas à antiga escola de Megumi, e Tsumiki pode ser a próxima",19.2,"era-obra","arco-obediencia",["megumi-fushiguro","nobara-kugisaki","yuji-itadori","tsumiki-fushiguro"],None,causas=["ev-beisebol"],gat=["misterio"],f=S1),
ev("ev-jardim-quimera","Megumi usa pela primeira vez o Jardim das Sombras Quiméricas, exorciza uma maldição de grau especial e recupera um dedo",19.5,"era-obra","arco-obediencia",["megumi-fushiguro"],None,causas=["ev-escola-megumi"],gat=["amadurecimento"],f=S1),
ev("ev-promocao","Sukuna engole o dedo trazido por Megumi, e Todo e Mei Mei indicam vários alunos para promoção",20.5,"era-obra","arco-obediencia",["ryomen-sukuna","aoi-todo","mei-mei","yuji-itadori"],"escola-toquio",causas=["ev-eso-kechizu-morrem"],gat=["exame-ou-prova"],f=S1),
ev("ev-yuta-finge","Yuta, como carrasco, parece matar Yuji, mas depois revela que fingiu; Choso vence Naoya",31.5,"era-obra","arco-preparacao",["yuta-okkotsu","yuji-itadori","choso","naoya-zenin"],None,causas=["ev-execucao-reinstaurada"],gat=["segredo-guardado"],f=S3),
ev("ev-tengen-conta","Tengen conta que Kenjaku está por trás do Jogo do Abate; o grupo se divide, e Yuji e Megumi vão recrutar Hakari",32.5,"era-obra","arco-preparacao",["tengen","yuji-itadori","megumi-fushiguro","kinji-hakari"],None,causas=["ev-yuta-finge"],gat=["identidade-do-vilao"],f=S3),
ev("ev-uraume-fim","com a morte de Sukuna, Uraume tira a própria vida",44.5,"era-epilogo","arco-epilogo",["uraume"],"shinjuku",causas=["ev-sukuna-cai"],muda=[("uraume","vivo",False)],gat=["morte-do-mentor"],f=P),
ev("ev-higuruma-vive","Higuruma sobrevive à batalha de Shinjuku",44.7,"era-epilogo","arco-epilogo",["hiromi-higuruma"],"shinjuku",causas=["ev-sukuna-cai"],gat=["sobrevivente-unico"],f=P),
ev("ev-yuta-gojo","depois da morte de Satoru, Yuta assume a chefia do clã Gojo até 2035",46,"era-epilogo","arco-epilogo",["yuta-okkotsu"],None,causas=["ev-gojo-morre"],gat=["heranca"],f=P),
ev("ev-yuji-68","sessenta e oito anos depois, Yuji é tido como o feiticeiro mais forte da humanidade e ninguém sabe onde está",47,"era-epilogo","arco-epilogo",["yuji-itadori"],None,causas=["ev-epilogo"],gat=["misterio"],f=P),
ev("ev-novel-mahito","num conto do primeiro romance, um velho cego consegue ver Mahito tramando",15.8,"era-obra",None,["mahito"],None,causas=["ev-cinema-mutados"],gat=["misterio"],cont="novels",f="viz-jjk-novels"),
ev("ev-novel-olheiro","num conto do segundo romance, um caça-talentos que aborda Nobara na rua é um usuário de Fala Amaldiçoada com segundas intenções",19.8,"era-obra",None,["nobara-kugisaki"],None,causas=["ev-nobara-chega"],gat=["identidade-dupla"],cont="novels",f="ss-jjk-thorny"),
]
evs+=novos
for e in novos:
  if not e.get('arco'): continue
  next(a for a in arcos if a['id']==e['arco'])['eventos'].append(e['id'])
for i,n,papel,esp,f_ in [("jinichi-zenin","Jinichi Zen'in","clã","humano",P),("ranta-zenin","Ranta Zen'in","clã","humano",P),("chojuro-zenin","Chojuro Zen'in","clã","humano",P),("nobuaki-zenin","Nobuaki Zen'in","clã","humano",P),("tanabe","Tanabe","neutro","humano",P),("haruta-shigemo","Haruta Shigemo","vilão","humano",P),("juzo-kumiya","Juzo Kumiya","vilão","humano",P),("jiro-awasaka","Jiro Awasaka","vilão","humano",P),("ogami","Ogami","vilã","humano",P),("niji-ebina","Niji Ebina","vilã","humano",P),("kokun","Kokun","vilão","humano",P),("bayer","Bayer","vilão","humano",P),("larue","Larue","vilão","humano",P),("manami-suda","Manami Suda","vilã","humano",P),("toshihisa-negi","Toshihisa Negi","vilão","humano",P),("locust-guy","Locust Guy","maldição","espirito-amaldicoado",P),("kuchisaki-onna","Kuchisaki-Onna","maldição","espirito-amaldicoado",P),("yuki-tsukumo","Yuki Tsukumo","aliada","humano",P),("rin-amai","Rin Amai","neutra","humano",P),("remi","Remi","neutra","humano",P),("chizuru-hari","Chizuru Hari","neutro","humano",P),("iori-hazenoki","Iori Hazenoki","vilão","humano",P),("hanyu","Hanyu","neutra","humano",P),("haba","Haba","neutro","humano",P),("kurourushi","Kurourushi","maldição","espirito-amaldicoado",P),("hagane-daido","Hagane Daido","neutro","humano",P),("rokujushi-miyo","Rokujushi Miyo","neutro","humano",P),("kogane","Kogane","neutro","shikigami",P),("marulu","Marulu (Maru)","neutro","simuriano",P),("cross","Cross","neutro","simuriano",P),("setsuko-sasaki","Setsuko Sasaki","neutra","humano",P),("takeshi-iguchi","Takeshi Iguchi","neutro","humano",P),("nagi-yoshino","Nagi Yoshino","neutra","humano",P),("nobuko-takada","Nobuko Takada","neutra","humano",P),("shiu-kong","Shiu Kong","neutro","humano",P),("saori","Saori","neutra","humano",P),("fumi","Fumi","neutra","humano",P),("jin-itadori","Jin Itadori","família","humano",P),("takeru","Takeru","neutro","humano",P),("cyrus-veil","Cyrus Veil","neutro","humano",P),("garry-johnson","Garry K. Johnson","neutro","humano",P),("kairi-minato","Kairi Minato","neutro","humano",P),("yu-makimura","Yu Makimura","neutro","humano",P),("tsurube-kaya","Tsurube Kaya","neutro","humano",P),("koizumi","Koizumi","neutro","humano",P),("saki-rindo","Saki Rindo","neutra","humano",P),("kaito-yuki","Kaito Yuki","neutro","humano",P),("kensuke-nagino","Kensuke Nagino","neutro","humano",P),("rozetsu","Rozetsu","neutro","humano",P),("dhruv","Dhruv Lakdawalla","vilão","humano",S3)]:
  pers.append(pe(i,n,papel,esp=esp,f=f_))
glos+=[{"id":t,"termo":t2,"original":o,"def":d,"fontes":[f_]} for t,t2,o,d,f_ in [("dedo-sukuna","dedo de Sukuna","Sukuna finger","um dos vinte dedos que guardam o poder de Sukuna",S1),("recipiente","recipiente","vessel","quem abriga Sukuna, como Yuji",S1),("grau-especial","grau especial","special grade","a categoria mais alta de maldições e feiticeiros",S1),("utero-amaldicoado","útero amaldiçoado","cursed womb","a maldição do centro de detenção",S1),("evento-intercambio","evento de intercâmbio","Goodwill Event","a competição entre as escolas de Tóquio e Quioto",S1),("boogie-woogie","Boogie Woogie","Boogie Woogie","a técnica de troca de lugar de Todo",S1),("jardim-sombras","Jardim das Sombras Quiméricas","Chimera Shadow Garden","o domínio de Megumi",S1),("pinturas-morte","Pinturas da Morte","Death Paintings","os irmãos híbridos de maldição e humano",S1),("mechamaru","Mechamaru","Mechamaru","o boneco de Kokichi Muta",S1),("jogo-abate","Jogo do Abate","Culling Game","o jogo de sobrevivência de Kenjaku",S3),("colonia","colônia","colony","cada área cercada do Jogo do Abate",S3),("pontos","pontos","points","o que os jogadores ganham matando e trocam por regras",S3),("tribunal","domínio do tribunal","courtroom Domain","o domínio de Higuruma",S3),("copia","Cópia","Copy","a técnica de Yuta",S3),("clube-luta","clube de luta","fight club","o ringue ilegal de Hakari",S3),("execucao-yuji","execução de Yuji","execution","a sentença reinstaurada pelos superiores",S3),("cla-gojo","clã Gojo","Gojo clan","o clã que Yuta passa a chefiar",P),("cla-zenin","clã Zen'in","Zen'in clan","o clã que Maki destrói",P),("simurianos","simurianos","Simurians","a raça alienígena que chega à Terra em 2086",P),("rika-maldicao","maldição de Rika","curse","o laço que Yuta criou sem saber",J0)]]

import os
_rp=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','regras','jujutsu-kaisen.json'); regras=[]
if os.path.exists(_rp):
    _R=json.load(open(_rp)); _ids={f["id"] for f in fontes}; fontes+=[f for f in _R.get("fontes",[]) if f["id"] not in _ids]; regras=_R["regras"]
lote={"franquia":F,"fontes":fontes,"cosmologia":cosmo,"especies":especies,"sistemas":sistemas,"lugares":lugares,"organizacoes":orgs,"personagens":pers,"arcos":arcos,"eventos":evs,"itens":itens,"gatilhos":gat,"entradas":ent,"glossario":glos,"regras":regras}
json.dump(lote,open(sys.argv[1],'w'),ensure_ascii=False,indent=1)
print(len(pers),len(evs))
