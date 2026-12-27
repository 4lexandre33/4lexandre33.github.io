# Lote Kamen Rider Kabuto (2006–2007) (CB-D30). Fonte: Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-kabuto'
L=KRL('kamen-rider-kabuto','Kamen Rider Kabuto',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Kabuto','Kamen Rider Kabuto — Wikipedia','heisei','2006–2007')
L.plano('toquio-kabuto','Tóquio depois do meteoro','Shibuya foi atingida por um meteorito que trouxe os Worms',S)
L.lei('zecters-escolhem','os Zecters escolhem','os Zecters têm vontade própria e podem rejeitar quem os usa',S)
L.esp('worm','Worm','alienígenas parecidos com insetos',S); L.esp('nativo','Nativo','espécie de Worm que chegou 35 anos antes',S)
L.sis('poderes-kamen-rider-kabuto','Masked Rider System','Zecters',['os Zecters vão da sede da ZECT a pessoas escolhidas','a maioria tem Masked Form e Rider Form; os Hopper e Kabutech têm só uma','na Rider Form, o Clock Up dá movimento em alta velocidade'],['os Zecters podem rejeitar quem os usa','só Kabuto usou o Hyper Zecter na série'],['Masked Form','Rider Form','Hyper'],S)
lugares(L,['Shibuya','Tóquio','Japão','Bangkok','Varanasi','Arizona'],S)
for i,n,l in [('zect','ZECT',['kagami']),('zectroopers','ZECTroopers',None)]: L.org(i,n,None,l,S)
L.fem=set('hiyori renge jyuka yuzuki satomi rena gon'.split())
L.elenco([('tendou','Souji Tendou (Kabuto)','herói',[]),('kagami','Arata Kagami (Gatack)','herói',['zect']),('hiyori','Hiyori Kusakabe','aliado',[]),('yaguruma','Sou Yaguruma','neutro',['zect']),('kageyama','Shun Kageyama','neutro',['zect']),('kazama','Daisuke Kazama','neutro',[]),('tsurugi','Tsurugi Kamishiro','neutro',[]),('renge','Renge Takatori','aliado',[]),('jyuka','Jyuka Tendou','aliado',[]),('tadokoro','Shuichi Tadokoro','aliado',['zect']),
 ('yuzuki','Yuzuki Misaki','aliado',[]),('gon','Gon','aliado',[]),('jiiya','Jiiya','aliado',[]),('soichi','Soichi Kusakabe','neutro',[]),('satomi','Satomi Kusakabe','neutro',[]),('rena','Rena Mamiya','vilão',[],'worm'),('nogi','Reiji Nogi','vilão',[]),('mishima','Masato Mishima','vilão',['zect']),('yamato','Tetsuki Yamato (Ketaros)','neutro',[])],S)
L.linha('Kabuto contra os Worms',[
 ('ev-treino','Souji Tendou treina por sete anos esperando o Kabuto Zecter',['tendou'],['treino-de-montanha','profecia']),
 ('ev-inimigos','Tendou faz muitos inimigos e encontra outros Riders de origem misteriosa; quer destruir todo Worm que ameace a humanidade',['tendou','yaguruma','kageyama','tsurugi','kazama'],['rival-mais-forte','juramento-de-vinganca']),
 ('ev-gatack','o agente da ZECT Arata Kagami vira Kamen Rider Gatack',['kagami'],['despertar-de-poder']),
 ('ev-dupla','Tendou e Kagami se unem contra os Worms',['tendou','kagami'],['aliado-improvavel','grupo-formado']),
 ('ev-conspiracao','eles descobrem conspirações na ZECT e o papel dos Nativos, Worms que chegaram 35 anos antes',['tendou','kagami','mishima'],['governo-mundial-esconde','traicao-da-organizacao']),
 ('ev-nativos','os Nativos criaram os Zecters e os deram aos humanos para se defender de Worms futuros',['tendou'],['verdade-do-mundo','segredo-guardado']),
 ('ev-adeus','os títulos "Adeus, Gon" (18) e "Adeus, Tsurugi!!" (46) indicam que esses personagens saem da história',['gon','tsurugi'],['partida-de-alguem','morte-de-amigo']),
 ('ev-tendou','o episódio 48 se chama "Tendou morre!!", e o final, "O Caminho do Céu"',['tendou'],['morte-anunciada'])],S)
L.ev('ev-meteoro','sete anos antes da série, um meteorito cai em Shibuya e libera os Worms alienígenas',1,'era-antes',part=[],lugar='shibuya',gat=['invasao','verdade-do-mundo'],f=S)
g=L.gat
g('meteoro-invasor','o meteoro invasor',3,'um meteorito traz alienígenas que se misturam aos humanos',['invasao'],['ev-meteoro'])
g('heroi-que-espera','o herói que espera',3,'o herói passa anos se preparando para o dia em que receberá o poder',['treino-de-montanha','profecia'],['ev-treino'])
g('arma-dos-inimigos','a arma vinda dos inimigos',3,'o poder dos heróis foi criado por uma facção dos próprios invasores',['verdade-do-mundo','segredo-guardado'],['ev-nativos'])
g('organizacao-corrupta','a organização corrupta',3,'a organização de defesa esconde conspirações',['governo-mundial-esconde','traicao-da-organizacao'],['ev-conspiracao'])
g('riders-rivais','os Riders rivais',3,'cada novo Rider chega com seus próprios objetivos',['rival-mais-forte'],['ev-inimigos','ev-gatack'])
L.entrada('agente-zect','ser agente da ZECT',['insercao','reencarnacao'],'ev-gatack')
L.entrada('sobrevivente-shibuya','ser sobrevivente da queda do meteoro em Shibuya',['insercao','reencarnacao'],'ev-treino')
L.entrada('corpo-de-tendou','ser Souji Tendou durante o treino',['transmigracao'],'ev-treino',corpo='tendou')
L.termos([('worms-t','Worms','Worms','alienígenas parecidos com insetos'),('zect-t','ZECT','ZECT','organização que defende a Terra dos Worms'),('nativos-t','Nativos','Natives','espécie de Worm que criou os Zecters'),('zecters','Zecters','Zecters','aparelhos que dão a transformação'),('masked-system','Masked Rider System','Masked Rider System','o conjunto dos Zecters'),('masked-form','Masked Form','Masked Form','forma blindada e pesada'),('rider-form','Rider Form','Rider Form','forma mais leve com Clock Up'),('clock-up','Clock Up','Clock Up','movimento em alta velocidade'),
 ('zectroopers-t','ZECTroopers','ZECTroopers','soldados de apoio da ZECT'),('kabuto-zecter','Kabuto Zecter','Kabuto Zecter','transforma em Kabuto'),('gatack-zecter','Gatack Zecter','Gatack Zecter','transforma em Gatack'),('perfect-zecter','Perfect Zecter','Perfect Zecter','a arma principal de Kabuto'),('hyper-zecter','Hyper Zecter','Hyper Zecter','reforça um Zecter'),('kabutech','Kabutech Riders','Kabutech Riders','Riders sem duas formas'),('hopper','Hopper Riders','Hopper Riders','Riders sem duas formas'),('thebee','TheBee','Kamen Rider TheBee','um dos oito Riders'),
 ('drake','Drake','Kamen Rider Drake','um dos oito Riders'),('sasword','Sasword','Kamen Rider Sasword','Rider de aracnídeo'),('kick-hopper','Kick Hopper','Kamen Rider Kick Hopper','um Hopper Rider'),('punch-hopper','Punch Hopper','Kamen Rider Punch Hopper','um Hopper Rider'),('dark-kabuto','Dark Kabuto','Kamen Rider Dark Kabuto','um dos oito Riders'),('projeto-masked','Masked Rider Project','Masked Rider Project','projeto que a série diz ter começado em 3 de abril de 1971')],S)
regras(L,{'sobrenatural':'não; os Worms são alienígenas, e o poder vem de aparelhos chamados Zecters','fonte-do-poder':'os Zecters do Masked Rider System, criados pelos Nativos',
 'aquisicao':'os Zecters saem da sede da ZECT e vão até pessoas escolhidas','custo':'a fonte não descreve custo físico','limites':'os Zecters podem rejeitar quem os usa; só a Rider Form tem Clock Up; Hopper e Kabutech têm uma forma só',
 'quem-pode':'quem um Zecter escolhe','heranca':'os Nativos deram os Zecters à humanidade para se defender','tecnologia':'Zecters, o Hyper Zecter, o Perfect Zecter e os ZECTroopers',
 'morte':'a fonte cita pelos títulos "Tendou morre!!" e a saída de Gon e Tsurugi, sem detalhes','tempo-e-dimensoes':'o Clock Up acelera o movimento; a fonte não descreve viagem no tempo','divindades':'a fonte não descreve deuses','especies':'humanos, Worms e Nativos'},S)
L.nomeados(19); L.fechar()
