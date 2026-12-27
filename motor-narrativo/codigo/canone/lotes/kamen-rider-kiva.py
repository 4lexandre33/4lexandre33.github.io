# Lote Kamen Rider Kiva (2008–2009) (CB-D32). Fonte: Wikipedia. As duas linhas (1986 e 2008) ficam na mesma continuidade.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-kiva'
L=KRL('kamen-rider-kiva','Kamen Rider Kiva',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Kiva','Kamen Rider Kiva — Wikipedia','heisei','2008–2009')
L.era('era-1986','1986','obra',0.5,'a luta de Otoya Kurenai contra os Fangire',S)
L.plano('mundo-demonio','Mundo Demoníaco','cenário do filme O Rei do Castelo no Mundo Demoníaco',S)
L.lei('kiva-rei','Kiva, o rei dos vampiros','"Kiva" abrevia "King of Vampire"',S)
L.esp('fangire','Fangire','vampiros que drenam a força vital e têm forma de vitral',S); L.esp('wolfen','Wolfen',None,S); L.esp('merman','Merman',None,S); L.esp('franken','Franken',None,S); L.esp('kivat','Kivat','companheiro em forma de morcego',S)
L.sis('poderes-kamen-rider-kiva','Kiva e os sistemas Ixa','formas de Kiva',['Wataru está destinado a virar Kiva','o sistema Ixa é a arma humana contra os Fangire'],['a forma Dark Kiva custa a vida de Otoya'],['Garulu','Basshaa','Dogga','Emperor'],S)
lugares(L,['casa assombrada','Café mald\'amour','Castelo do Dragão','Japão'],S); L.lugar('kagoshima','Kagoshima',f=S)
for i,n,l in [('checkmate','Checkmate Four',['rei-fangire']),('cacadores','Caçadores de Fangire',None)]: L.org(i,n,None,l,S)
L.fem=set('megumi yuri shizuka mio maya'.split())
L.elenco([('wataru','Wataru Kurenai (Kiva)','herói',[]),('otoya','Otoya Kurenai','herói',[]),('nago','Keisuke Nago (Ixa)','herói',['cacadores']),('megumi','Megumi Aso','aliado',['cacadores']),('yuri','Yuri Aso','aliado',['cacadores']),('taiga','Taiga Nobori (Saga)','neutro',[],'fangire'),('eritate','Kengo Eritate','neutro',[]),('shizuka','Shizuka Nomura','aliado',[]),('mio','Mio Suzuki','neutro',[],'fangire'),('shima','Mamoru Shima','neutro',[]),('kido','Akira Kido','neutro',[]),
 ('jiro','Jiro','aliado',[],'wolfen'),('ramon','Ramon','aliado',[],'merman'),('riki','Riki','aliado',[],'franken'),('maya','Maya','aliado',[],'fangire'),('rei-fangire','Rei Fangire','vilão',['checkmate'],'fangire'),('rook','Rook','neutro',['checkmate'],'fangire'),('bishop','Bishop','vilão',['checkmate'],'fangire'),('kivat2','Kivat-bat II','aliado',[],'kivat'),('kivat3','Kivat-bat III','aliado',[],'kivat'),('tatsulot','Tatsulot','aliado',[]),('itoya','Ryo Itoya','neutro',[])],S)
ev=L.ev
ev('ev-1986','em 1986, Otoya Kurenai, Yuri Aso e os sobreviventes das raças de monstros Jiro, Ramon e Riki lutam contra Fangires recém-nascidos com o sistema Ixa Ver. I',5,'era-1986','arco-kamen-rider-kiva',['otoya','yuri','jiro','ramon','riki'],gat=['grupo-formado','aliado-improvavel'],f=S)
ev('ev-maya','a ex-Rainha Fangire Maya se redime e passa a viver entre os humanos',6,'era-1986','arco-kamen-rider-kiva',['maya','otoya'],causas=['ev-1986'],gat=['rival-deserta','triangulo-amoroso'],f=S)
ev('ev-kivat2','Kivat II abandona o Rei Fangire, o primeiro Dark Kiva',7,'era-1986','arco-kamen-rider-kiva',['kivat2','rei-fangire'],causas=['ev-maya'],gat=['traicao-da-organizacao'],f=S)
ev('ev-otoya','Otoya se sacrifica como o segundo Dark Kiva para destruir o líder Fangire que odeia a humanidade',8,'era-1986','arco-kamen-rider-kiva',['otoya','rei-fangire','kivat2'],causas=['ev-kivat2'],gat=['sacrificio-por-ele','morte-de-quem-cuidava'],muda=[('otoya','vivo',False),('rei-fangire','vivo',False)],f=S)
L.linha('As duas épocas de Kiva',[
 ('ev-2008','em 2008, 22 anos depois do sumiço do pai, Wataru Kurenai vive numa "casa assombrada" e está destinado a virar Kiva',['wataru'],['profecia','heranca'],'casa-assombrada'),
 ('ev-fangires','os Fangires, vampiros que drenam vida, são o inimigo; os Riders Ixa e Saga também entram na história',['wataru','nago','taiga'],['rival-mais-forte']),
 ('ev-equipe-2008','Wataru, Keisuke Nago e Megumi Aso enfrentam os Fangires hostis que restam',['wataru','nago','megumi'],['grupo-formado','alianca-instavel']),
 ('ev-rei-volta','o Rei Fangire é ressuscitado',['rei-fangire'],['inimigo-volta'],None,[('rei-fangire','vivo',True)]),
 ('ev-taiga','o ex-inimigo Taiga Nobori, meio-irmão de Wataru, se junta aos heróis; no final, Saga vira o Dark Kiva do presente',['taiga','wataru'],['rivalidade-de-irmaos','reconciliacao']),
 ('ev-fim','o Rei Fangire é destruído de vez, a paz se mantém, e Keisuke e Megumi se casam',['rei-fangire','wataru','nago','megumi'],['primeira-vitoria'],None,[('rei-fangire','vivo',False)])],S,inicio=20)
g=L.gat
g('duas-epocas','as duas épocas',3,'a história alterna entre o pai no passado e o filho no presente',['dois-mundos-dois-tempos','heranca'],['ev-1986','ev-2008'])
g('rainha-redimida','a rainha redimida',3,'uma rainha inimiga se apaixona e passa a viver entre os humanos',['rival-deserta','triangulo-amoroso'],['ev-maya'])
g('pai-sacrificado','o pai sacrificado',3,'o pai dá a vida usando um poder proibido para salvar o mundo do filho',['sacrificio-por-ele'],['ev-otoya'])
g('meio-irmao-rival','o meio-irmão rival',3,'o rival é meio-irmão do herói e acaba do lado dele',['rivalidade-de-irmaos','reconciliacao'],['ev-taiga'])
g('rei-ressuscitado','o rei ressuscitado',3,'o vilão derrotado no passado volta no presente',['inimigo-volta'],['ev-rei-volta'])
L.entrada('cacador-1986','ser Caçador de Fangire em 1986',['insercao','reencarnacao'],'ev-1986')
L.entrada('vizinho-wataru','ser vizinho da casa assombrada de Wataru',['insercao'],'ev-2008')
L.entrada('corpo-de-wataru','ser Wataru Kurenai em 2008',['transmigracao'],'ev-2008',corpo='wataru')
L.termos([('kiva-t','Kamen Rider Kiva','Kamen Rider Kiva','a identidade de Wataru'),('fangire-t','Fangire','Fangire','espécie de vampiro'),('ixa-t','Kamen Rider Ixa','Kamen Rider Ixa','o herói anti-Fangire'),('ixa-v1','Ixa Ver. I','Ixa Ver. I system','o sistema de 1986'),('ixa-vx','Ixa Ver. X','Ixa Ver. X','a versão de Keisuke'),('saga-t','Kamen Rider Saga','Kamen Rider Saga','a forma de Taiga'),('dark-kiva','Dark Kiva','Dark Kiva','variante de Kiva do Rei e depois de Otoya'),('cacador-t','Caçador de Fangire','Fangire Hunter','humano que luta contra Fangires'),
 ('rei-t','Rei Fangire','Fangire King','o líder dos Fangires hostis'),('racas','Wolfen, Merman, Franken','Wolfen, Merman, Franken','as raças de Jiro, Ramon e Riki'),('kivat-t','Kivat','Kivat','o companheiro morcego de Kiva'),('tatsulot-t','Tatsulot','Tatsulot','companheiro que resume os episódios'),('garulu','Garulu Form','Garulu Form','forma de Kiva'),('basshaa','Basshaa Form','Basshaa Form','forma de Kiva'),('dogga','Dogga Form','Dogga Form','forma de Kiva'),('emperor','Emperor Form','Emperor Form','forma secreta de Kiva'),
 ('checkmate-t','Checkmate Four','Checkmate Four','o grupo do Rei'),('sabbat','Sabbat','Sabbat','forma gigante do Fangire Leão'),('neo-fangire','Neo-Fangires','Neo-Fangires','Fangires protegidos no final'),('rey','Kamen Rider Rey','Kamen Rider Rey','o herói do filme'),('arc','Kamen Rider Arc','Kamen Rider Arc','o vilão do filme')],S)
regras(L,{'sobrenatural':'sim: os Fangires são vampiros, e há raças de monstros como Wolfen, Merman e Franken','fonte-do-poder':'o destino de Kiva, ligado ao companheiro Kivat, e os sistemas humanos Ixa',
 'aquisicao':'Wataru está destinado a ser Kiva; a fonte não descreve o processo','custo':'o Dark Kiva custa a vida de Otoya','limites':'a fonte não especifica outros limites',
 'quem-pode':'quem está destinado a Kiva, quem usa os sistemas Ixa e Fangires como Taiga (Saga)','heranca':'Wataru herda o caminho do pai, Otoya; Taiga, meio-irmão de Wataru, vira o Dark Kiva do presente','tecnologia':'os sistemas Ixa Ver. I e Ver. X',
 'morte':'Otoya morre em 1986; o Rei Fangire é ressuscitado em 2008 e destruído de vez','tempo-e-dimensoes':'a história alterna 1986 e 2008, mas sem viagem no tempo; há o Mundo Demoníaco do filme','divindades':'a fonte não descreve deuses; o Rei Fangire governa a espécie','especies':'humanos, Fangires, Wolfen, Merman, Franken e os Kivat'},S)
L.nomeados(22); L.fechar()
