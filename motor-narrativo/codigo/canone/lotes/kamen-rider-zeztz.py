# Lote Kamen Rider ZEZTZ (2025–2026) (CB-D50). Fonte: Wikipedia (sem enredo dos episódios 26–42).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-zeztz'
L=KRL('kamen-rider-zeztz','Kamen Rider ZEZTZ',S,'https://en.wikipedia.org/wiki/Kamen_Rider_ZEZTZ','Kamen Rider ZEZTZ — Wikipedia','reiwa','2025–2026')
L.plano('mundo-sonhos','o mundo dos sonhos','onde os Nightmares atacam e Nem aparece',S)
L.lei('sonho-lucido','sonho lúcido','a habilidade em que a CODE treina seus agentes desde crianças',S)
L.esp('nightmare','Nightmare','monstro que ataca nos sonhos e na realidade',S); L.esp('androide','androide','como o CODE Zeroider',S)
L.sis('poderes-kamen-rider-zeztz','ZEZTZ Driver e Capsems','sonho lúcido',['Baku vira Rider usando o ZEZTZ Driver com Capsems','o treino da CODE lhe deu o sonho lúcido'],['a fonte não descreve limites explícitos; os Nightmares consomem quem sonha com malícia'],[],S)
L.lugar('code-japao','CODE Japão',f=S); L.lugar('hospital','hospital',f=S); L.lugar('armario','armário de Baku',f=S); L.lugar('mundo-sonhos-l','mundo dos sonhos',f=S); L.lugar('japao','Japão',f=S)
for i,n,l in [('code','CODE',['zero']),('paranormal','Divisão de Assuntos Paranormais',['fujimi'])]: L.org(i,n,None,l,S)
L.fem=set('nem nasuka minami kureha lady miyuki haruka ruriko'.split())
L.elenco([('baku','Baku Yorozu (ZEZTZ)','herói',['code']),('nem','Nem','aliado',[]),('fujimi','Tetsuya Fujimi','aliado',['paranormal']),('nasuka','Nasuka Nagumo','aliado',['paranormal']),('minami','Minami Yorozu','aliado',[]),('code-tres','Code Number Three','vilão',['code']),('code-cinco','Code Number Five','neutro',['code']),('kureha','Kureha Miyamoto','neutro',[]),('zero','Comandante Zero (Code Number Zero)','neutro',['code']),('nox','NOX (Kensei Odaka)','vilão',[]),
 ('lady','a Dama','vilão',[]),('sieg','Sieg','vilão',[],'nightmare'),('oblivion','Oblivion','vilão',[],'nightmare'),('todo','Tsukasa Todo','neutro',[]),('asamiya','Miyuki Asamiya','neutro',[]),('papelao','Veterano de Papelão','neutro',[]),('suzuki','Haruka Suzuki','neutro',[]),('sannoh','Rentaro Sannoh','neutro',[])],S)
L.linha('O agente dos sonhos',[
 ('ev-recrutado','Baku Yorozu, rapaz azarado que sonha ser o Code Number Seven da CODE, entra numa luta contra Nightmares; o Comandante Zero o recruta e lhe dá o ZEZTZ Driver',['baku','zero'],['despertar-de-poder','escola-de-herois']),
 ('ev-treinado','Baku descobre que a CODE o treinou desde criança, com outras crianças, para sonhar lucidamente, e descobre a verdade sobre a origem de Nem',['baku','nem'],['segredo-de-familia','verdade-do-mundo']),
 ('ev-nox','NOX (Kensei Odaka) conserta o Knight Invoker e luta contra ZEZTZ como NOX Knight',['nox','baku'],['rival-mais-forte']),
 ('ev-dama','a Dama ataca a CODE Japão; o Code Number Three trai Baku por ele proteger Nem, e Baku é morto',['lady','code-tres','baku','nem'],['traicao-da-organizacao','morte-anunciada'],'code-japao'),
 ('ev-hospital','Baku acorda num hospital logo depois do acidente inicial',['baku'],['regressao-no-tempo','renascer-com-memorias'],'hospital'),
 ('ev-premonicao','ele decide que tudo foi uma premonição de um futuro perigoso, fica com o Driver e o que sabe, e reúne aliados',['baku','fujimi','nasuka'],['profecia','grupo-formado']),
 ('ev-sieg','Sieg, ex-Code Number One fundido a um Nightmare, volta depois de mil anos preso',['sieg'],['inimigo-volta']),
 ('ev-arco-dois','no segundo arco, Baku descobre que tudo foi um sonho e refaz o posto de comando no armário',['baku'],['verdade-do-mundo'],'armario'),
 ('ev-casos-negros','o Code Number Three é eliminado, mas a Somnia Capsem é roubada e usada em "Casos Negros", que transformam quem sonha com malícia em Nightmares; surge o Gore Nightmare Oblivion',['code-tres','oblivion','baku'],['reliquia-roubada','maldicao'],'mundo-sonhos-l',[('code-tres','vivo',False)])],S)
g=L.gat
g('agente-secreto-sonhos','o agente secreto dos sonhos',3,'um rapaz comum é recrutado por uma agência secreta que luta nos sonhos',['escola-de-herois','despertar-de-poder'],['ev-recrutado'])
g('morte-que-volta','a morte que volta ao começo',3,'o herói morre e acorda de volta no início, sabendo o futuro',['regressao-no-tempo','renascer-com-memorias'],['ev-dama','ev-hospital'])
g('criancas-treinadas','as crianças treinadas',3,'o herói descobre que foi treinado em segredo desde criança',['segredo-de-familia'],['ev-treinado'])
g('aliada-so-no-sonho','a aliada só no sonho',3,'a parceira do herói só existe nos sonhos, porque no mundo real está em coma',['dois-mundos-dois-tempos'],['ev-treinado','ev-dama'])
g('sonho-dentro-de-sonho','o sonho dentro do sonho',3,'o herói descobre que um arco inteiro foi um sonho',['verdade-do-mundo'],['ev-arco-dois'])
L.entrada('agente-code','ser agente da CODE',['insercao','reencarnacao'],'ev-recrutado')
L.entrada('policial-paranormal','ser policial da Divisão de Assuntos Paranormais',['insercao'],'ev-premonicao')
L.entrada('corpo-de-baku','ser Baku Yorozu antes do acidente',['transmigracao'],'ev-recrutado',corpo='baku')
L.termos([('nightmare-t','Nightmare','Nightmare','monstro que ataca nos sonhos e na realidade'),('capsem','Capsem','Capsem','cápsula usada na transformação'),('zeztz-driver','ZEZTZ Driver','ZEZTZ Driver','o cinto de Baku'),('code-t','CODE','CODE','organização de agentes secretos'),('code-number','Code Number','Code Number','a designação dos agentes'),('sonho-lucido-t','sonho lúcido','Lucid dreaming','a habilidade treinada pela CODE'),('knight-invoker','Knight Invoker e NOX Knight','Knight Invoker / NOX Knight','a forma de cavaleiro de NOX'),
 ('nox-driver','NOX Driver','NOX Driver','o aparelho de NOX'),('somnia','Somnia Capsem','Somnia Capsem','a Capsem roubada dos Casos Negros'),('caso-negro','Caso Negro','Black Case','uso da Somnia Capsem que transforma em Nightmare'),('gore','Gore Nightmare','Gore Nightmare','tipo poderoso de Nightmare'),('paranormal-t','Divisão de Assuntos Paranormais','Paranormal Affairs Division','a unidade policial de casos sobrenaturais'),('zeroider','CODE Zeroider','CODE Zeroider','o androide de Zero que vira moto'),('code-seven','Code Number Seven','Code Number Seven','o posto que Baku sonha ter'),
 ('code-one','Code Number One','Code Number One','o antigo posto de Sieg'),('premonicao-t','premonição','premonition','como Baku entende o primeiro arco'),('posto-comando','posto de comando','command post','o que Baku refaz no armário'),('mundo-sonhos-t','mundo dos sonhos','dream world','onde se luta contra os Nightmares'),('farewell','Farewell Mission','Farewell Mission','o filme da série'),('global','série global','global-scale series','a primeira série da Toei lançada no mundo todo ao mesmo tempo'),('arco-dois-t','segundo arco','Arc Two','a fase em que o arco anterior se revela um sonho')],[S,KR])
regras(L,{'sobrenatural':'sim: os Nightmares atacam pelos sonhos, e a luta acontece no mundo dos sonhos e no real','fonte-do-poder':'o ZEZTZ Driver com Capsems, somado ao sonho lúcido treinado pela CODE',
 'aquisicao':'o Comandante Zero recruta Baku e lhe dá o cinto; ele foi treinado em sonho lúcido desde criança','custo':'a fonte não descreve custos; Baku morre e volta ao começo','limites':'a fonte não descreve limites explícitos; os Nightmares consomem quem sonha com malícia',
 'quem-pode':'agentes da CODE treinados em sonho lúcido','heranca':'os Code Numbers passam entre agentes; Sieg foi o Code Number One','tecnologia':'o ZEZTZ Driver, as Capsems e o androide CODE Zeroider',
 'morte':'Baku é morto e acorda no hospital antes do acidente; o Code Number Three é eliminado','tempo-e-dimensoes':'há o mundo dos sonhos e o real; Baku volta ao início da história depois de morrer; Sieg ficou mil anos preso','divindades':'a fonte não descreve deuses','especies':'humanos, Nightmares e androides'},S)
L.nomeados(18); L.fechar()
