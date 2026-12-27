# Lote Kamen Rider 555 (2003–2004) (CB-D27). Fonte: Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-555'
L=KRL('kamen-rider-555','Kamen Rider 555',S,'https://en.wikipedia.org/wiki/Kamen_Rider_555','Kamen Rider 555 — Wikipedia','heisei','2003–2004')
L.plano('toquio-555','Tóquio','onde a polícia investiga os assassinatos dos Orphnoch',S)
L.lei('defeito-orphnoch','o defeito dos Orphnoch','um defeito no DNA mata os Orphnoch, e só o Rei Orphnoch pode consertá-lo',S)
L.esp('orphnoch','Orphnoch','o "próximo estágio da humanidade"',S); L.esp('androide','androide','como o clone Kitazaki',S)
L.sis('poderes-kamen-rider-555','Rider Gear','armadura que aumenta a força',['o Driver forma a armadura','só os Orphnoch usam as Gears naturalmente; humanos precisam de modificação genética','cada Gear tem um código digitado no teclado do celular, ou dito, no caso da Delta'],['cintos com defeito mataram quem os usou','a Smart Buckle dá uma transformação mais fraca em Riotrooper'],[],S)
lugares(L,['Tóquio','Escola Ryusei','sede da Smart Brain','laboratório da polícia'],S); L.lugar('casa-sonoda','casa de Mari Sonoda',f=S)
for i,n,l in [('smart-brain','Smart Brain',None),('ryuseiji','Ryuseiji',['hanagata']),('lucky-clover','Lucky Clover',None),('policia','polícia de Tóquio',None)]: L.org(i,n,None,l,S)
L.fem=set('mari yuka chie'.split())
L.elenco([('takumi','Takumi Inui (Faiz)','herói',[]),('mari','Mari Sonoda','aliado',['ryuseiji']),('keitaro','Keitaro Kikuchi','aliado',['ryuseiji']),('kiba','Yuji Kiba (Orga)','neutro',[],'orphnoch'),('yuka','Yuka Osada','neutro',[],'orphnoch'),('kaido','Naoya Kaido','neutro',[],'orphnoch'),('kusaka','Masato Kusaka (Kaixa)','herói',['ryuseiji']),('mihara','Shuji Mihara (Delta)','herói',['ryuseiji']),('hanagata','Hanagata (Orphnoch Bode)','neutro',['ryuseiji'],'orphnoch'),
 ('teruo','Teruo Suzuki','neutro',[]),('rei-orphnoch','Rei Orphnoch','vilão',[],'orphnoch'),('takuma','Itsuro Takuma','vilão',['lucky-clover'],'orphnoch'),('kitazaki','Kitazaki','vilão',['lucky-clover'],'androide'),('arch','Arch Orphnoch','vilão',[],'orphnoch'),('caranguejo','Orphnoch Caranguejo','vilão',[],'orphnoch'),('chie','Chie Morishita','neutro',[]),('toda','Eiichi Toda','neutro',[]),('aoki','Shigehisa Aoki','neutro',[])],S)
L.linha('Faiz contra a Smart Brain',[
 ('ev-smart-brain','a corporação Smart Brain usa em segredo os Orphnoch para matar a humanidade e dominar o mundo',[],['governo-mundial-esconde','vilao-revela-plano']),
 ('ev-hanagata','Hanagata, Orphnoch Bode e ex-chefe da Smart Brain, rouba as Rider Gears e as dá aos filhos adotivos, os Ryuseiji',['hanagata','mari','keitaro','kusaka','mihara'],['reliquia-roubada','familia-adotiva']),
 ('ev-faiz','Takumi Inui vira Kamen Rider Faiz para salvar Mari Sonoda',['takumi','mari'],['despertar-de-poder','sacrificio-por-ele']),
 ('ev-caca','a Smart Brain caça Takumi para recuperar a Faiz Gear',['takumi'],['jogo-mortal-anunciado']),
 ('ev-coexistir','alguns Orphnoch querem viver com os humanos e resistem à Smart Brain, que passa a caçá-los também',['kiba','yuka','kaido'],['rival-deserta','injustica-social']),
 ('ev-renegados','a maioria dos Orphnoch renegados morre, fica neutra ou se une aos Ryuseiji',['kiba','yuka','kaido'],['alianca-instavel']),
 ('ev-policia','a polícia de Tóquio descobre que os Orphnoch estão por trás dos assassinatos e faz experiências com os capturados sem entender as facções',[],['injustica-social'],'laboratorio-da-policia'),
 ('ev-mari','Mari morre (episódio 33); antes, os testes de cinto de Hanagata mataram quem os usou',['mari'],['morte-do-amor'],None,[('mari','vivo',False)]),
 ('ev-rei','o Rei Orphnoch desperta em Teruo Suzuki, menino amigo de Naoya Kaido e Keitaro Kikuchi',['teruo','rei-orphnoch','kaido','keitaro'],['despertar-de-poder','crianca-sob-cuidado']),
 ('ev-kusaka','Masato Kusaka morre (episódio 48), e os portadores das Gears se unem para defender a humanidade',['kusaka','takumi','mihara'],['morte-de-amigo','grupo-formado'],None,[('kusaka','vivo',False)])],S)
g=L.gat
g('corporacao-assassina','a corporação assassina',3,'uma empresa poderosa usa monstros em segredo para tomar o mundo',['governo-mundial-esconde','vilao-revela-plano'],['ev-smart-brain'])
g('armaduras-roubadas','as armaduras roubadas',3,'um desertor rouba as armaduras do inimigo e as dá aos filhos',['reliquia-roubada','familia-adotiva'],['ev-hanagata'])
g('monstros-que-querem-paz','os monstros que querem paz',3,'parte dos monstros quer viver com os humanos e vira alvo dos dois lados',['rival-deserta','injustica-social'],['ev-coexistir','ev-policia'])
g('rei-numa-crianca','o rei numa criança',3,'o líder dos monstros desperta num menino inocente',['crianca-sob-cuidado','despertar-de-poder'],['ev-rei'])
g('codigo-de-transformacao','o código de transformação',3,'a armadura só ativa com um código, e quem não é compatível morre',['exame-ou-prova'],['ev-faiz','ev-mari'])
L.entrada('aluno-ryusei','ser aluno da Escola Ryusei com os Ryuseiji',['insercao','reencarnacao'],'ev-hanagata')
L.entrada('orphnoch-pacifico','ser um Orphnoch que quer viver com os humanos',['insercao','reencarnacao'],'ev-coexistir')
L.entrada('corpo-de-takumi','ser Takumi Inui antes de salvar Mari',['transmigracao'],'ev-hanagata',corpo='takumi')
L.termos([('orphnoch-t','Orphnoch','Orphnoch','o "próximo estágio da humanidade"'),('rei-t','Rei Orphnoch','Orphnoch King','quem pode consertar o defeito no DNA'),('rider-gear','Rider Gear','Rider Gear','armaduras feitas para os Orphnoch'),('smart-brain-t','Smart Brain','Smart Brain','a corporação'),('smart-buckle','Smart Buckle','Smart Buckle','cinto em série que cria Riotroopers'),('riotrooper','Riotrooper','Riotrooper','soldado blindado genérico'),('ryuseiji-t','Ryuseiji','Ryuseiji','os filhos adotivos de Hanagata'),
 ('faiz-gear','Faiz Gear','Faiz Gear','traje Φ de Takumi'),('kaixa-gear','Kaixa Gear','Kaixa Gear','traje Χ de Masato'),('delta-gear','Delta Gear','Delta Gear','traje Δ de Shuji'),('psyga','Psyga Gear','Psyga Gear','traje Ψ do filme'),('orga','Orga Gear','Orga Gear','traje Ω do filme'),('muez','Muez Gear','Muez Gear','traje μ da continuação'),('alpha','Alpha Gear','Alpha Gear','traje α do teatro'),('beta','Beta Gear','Beta Gear','traje β do teatro'),('gamma','Gamma Gear','Gamma Gear','traje γ do teatro'),
 ('goroawase','goroawase','Goroawase','leitura de números como palavras, como 9-1-3 para "Ka-I-Sa"'),('lucky-clover-t','Lucky Clover','Lucky Clover','o grupo de Takuma'),('dark-clover','Dark Clover','Dark Clover','a fase sombria do grupo'),('smart-lady','Smart Lady','Smart Lady','a personagem da Smart Brain'),('letras-gregas','motivo das letras gregas','Greek-letter motif','cada armadura segue uma letra grega')],S)
regras(L,{'sobrenatural':'em parte: a Smart Brain vê os Orphnoch como o próximo estágio da evolução humana, e o poder dos Riders vem das armaduras Rider Gear','fonte-do-poder':'as Rider Gears, cujo Driver forma a armadura',
 'aquisicao':'vestindo uma Rider Gear e digitando o código; humanos precisam de modificação genética','custo':'cintos com defeito mataram quem os usou; os Orphnoch morrem por um defeito no DNA','limites':'só os Orphnoch usam as Gears naturalmente; cada Gear tem código; a Smart Buckle é mais fraca',
 'quem-pode':'Orphnoch e humanos geneticamente modificados','heranca':'Hanagata passa as Gears roubadas aos filhos adotivos','tecnologia':'Rider Gears, Drivers com código de celular, Smart Buckles e o androide Kitazaki',
 'morte':'definitiva: Mari e Masato Kusaka morrem; o Rei Orphnoch poderia curar o defeito que mata os Orphnoch','tempo-e-dimensoes':'a fonte não descreve viagem no tempo nem outras dimensões','divindades':'a fonte não descreve deuses; o Rei Orphnoch é o líder da raça','especies':'humanos, Orphnoch e androides'},S)
L.nomeados(18); L.fechar()
