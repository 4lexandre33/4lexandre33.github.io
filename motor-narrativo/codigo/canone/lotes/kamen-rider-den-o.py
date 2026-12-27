# Lote Kamen Rider Den-O (2007–2008) (CB-D31). Fonte: Wikipedia (só a visão geral do enredo).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-den-o'
L=KRL('kamen-rider-den-o','Kamen Rider Den-O',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Den-O','Kamen Rider Den-O — Wikipedia','heisei','2007–2008')
L.plano('linha-do-tempo','a linha do tempo','os Imagin vêm de um futuro alternativo e tentam mudar o passado',S)
L.plano('estacao-imagin','Estação Terminal dos Imagin','cenário de episódios e curtas',S)
L.lei('desejos-imagin','os desejos dos Imagin','os Imagin realizam desejos de humanos fracos e depois destroem a lembrança mais preciosa da pessoa',S)
L.esp('imagin','Imagin','seres de um futuro alternativo',S)
L.sis('poderes-kamen-rider-den-o','Den-O e o passe','poder dos Imagin aliados',['Ryotaro vira Den-O com a ajuda de Momotaros, depois que um Imagin o possui'],['a fonte não descreve limites','um Imagin que perde a forma humanoide vira o gigante Gigandeath'],[],S)
lugares(L,['Japão','Kagoshima','Tóquio','Mundo Demoníaco','País das Maravilhas'],S); L.lugar('denliner','DenLiner',f=S)
for i,n,l in [('taro','os Taros',['momotaros'])]: L.org(i,n,None,l,S)
L.fem=set('hana airi naomi yuka'.split())
L.elenco([('ryotaro','Ryotaro Nogami (Den-O)','herói',[]),('momotaros','Momotaros','aliado',['taro'],'imagin'),('urataros','Urataros','aliado',['taro'],'imagin'),('kintaros','Kintaros','aliado',['taro'],'imagin'),('ryutaros','Ryutaros','aliado',['taro'],'imagin'),('deneb','Deneb','aliado',[],'imagin'),('yuto','Yuto Sakurai (Zeronos)','herói',[]),('sakurai','Sakurai','neutro',[]),('hana','Hana (Kohana)','aliado',[]),('airi','Airi Nogami','aliado',[]),
 ('naomi','Naomi','aliado',[]),('owner','o Dono','aliado',[]),('kai','Kai','vilão',[]),('ozaki','Seigi Ozaki','neutro',[]),('miura','Issei Miura','neutro',[]),('homem-passado','Homem do Passado','neutro',[]),('sieg','Sieg','aliado',[],'imagin'),('gaoh','Gaoh','vilão',[]),('makoto','Makoto','neutro',[]),('yuka','Yuka Sawada','neutro',[]),('masuda','Akio Masuda','neutro',[]),('toyama','Shuji Toyama','neutro',[])],S)
L.linha('Den-O pelo tempo',[
 ('ev-passe','o azarado Ryotaro Nogami acha um passe estranho e conhece uma garota misteriosa e um trem que viaja no tempo',['ryotaro','hana'],['artefato-encontrado','primeiro-encontro-com-rival']),
 ('ev-possuido','ele é possuído por um Imagin, um ser de um futuro alternativo',['ryotaro','momotaros'],['maldicao','dois-mundos-dois-tempos']),
 ('ev-den-o','o esquentado Momotaros o ajuda a virar Kamen Rider Den-O',['ryotaro','momotaros'],['despertar-de-poder','aliado-improvavel']),
 ('ev-denliner','ele viaja pelo tempo no DenLiner para impedir que Imagin maus mudem o passado',['ryotaro','hana','owner','naomi'],['regressao-no-tempo','viajante-entre-mundos'],'denliner'),
 ('ev-taros','Urataros, Kintaros e Ryutaros se juntam a ele',['urataros','kintaros','ryutaros','ryotaro'],['grupo-formado']),
 ('ev-zeronos','ele conhece Yuto Sakurai, Kamen Rider Zeronos, versão mais jovem do noivo desaparecido de Airi',['yuto','airi','sakurai','ryotaro'],['segredo-de-familia','dois-mundos-dois-tempos']),
 ('ev-deneb','Yuto luta ao lado do atrapalhado Imagin Deneb',['yuto','deneb'],['aliado-improvavel']),
 ('ev-juncao','os mistérios de Yuto se ligam aos Imagin e a uma pessoa chamada Ponto de Junção',['yuto','ryotaro','kai'],['misterio','verdade-do-mundo'])],S)
g=L.gat
g('trem-do-tempo','o trem do tempo',3,'um trem leva o herói pelo tempo para proteger o passado',['regressao-no-tempo','viajante-entre-mundos'],['ev-denliner'])
g('possessao-amiga','a possessão amiga',3,'o herói fraco é possuído por um ser que o ajuda a lutar',['maldicao','aliado-improvavel'],['ev-possuido','ev-den-o'])
g('desejo-com-preco','o desejo com preço',3,'um ser realiza o desejo de alguém fraco e cobra destruindo suas memórias',['negociacao','perda-de-memoria'],['ev-possuido'])
g('versao-jovem','a versão mais jovem',3,'o herói conhece a versão jovem de alguém que sumiu no presente',['dois-mundos-dois-tempos','segredo-de-familia'],['ev-zeronos'])
g('ponto-de-juncao','o ponto de junção',3,'uma pessoa é a chave que liga os mistérios do tempo',['misterio','verdade-do-mundo'],['ev-juncao'])
L.entrada('passageiro-denliner','ser passageiro do DenLiner',['insercao'],'ev-denliner')
L.entrada('cliente-airi','frequentar o café de Airi',['insercao','reencarnacao'],'ev-zeronos')
L.entrada('corpo-de-ryotaro','ser Ryotaro antes de achar o passe',['transmigracao'],'ev-passe',corpo='ryotaro')
L.termos([('imagin-t','Imagin','Imagin','seres do futuro que tentam mudar o passado'),('gigandeath','Gigandeath','Gigandeath','a forma gigante de um Imagin descontrolado'),('denliner-t','DenLiner','DenLiner','o trem que viaja no tempo'),('juncao-t','Ponto de Junção','Junction Point','pessoa ligada aos mistérios dos Imagin'),('den-o-t','Den-O','Den-O','a forma de Rider de Ryotaro'),('zeronos-t','Zeronos','Zeronos','a forma de Rider de Yuto'),('passe','passe','Pass','o objeto que Ryotaro acha no início'),
 ('double-action','Double-Action','Double-Action','a música de encerramento, com variantes por forma'),('climax-jump','Climax Jump','Climax Jump','a abertura, com variantes'),('taro-t','Taros','Tarō','o nome coletivo de Momotaros, Urataros, Kintaros e Ryutaros'),('heisei-t','período Heisei','Heisei period','a era em que a série foi feita'),('super-hero-time','Super Hero Time','Super Hero Time','o horário da TV'),('shocker-t','Shocker','Shocker','organização vilã da era Showa'),('grande-lider','Grande Líder','Great Leader','o líder da Shocker'),
 ('kiva-t','Kamen Rider Kiva','Kamen Rider Kiva','série com filme em conjunto'),('nega-den-o','Nega Den-O','Kamen Rider Nega Den-O','um Rider relacionado'),('ova','OVA','OVA','a série de curtas animados'),('imagin-anime','Imagin Anime','Imagin Anime','as coletâneas de curtas'),('cho-den-o','Cho-Den-O','Cho-Den-O','a série de filmes depois da TV'),('showa-t','Showa','Shōwa','a era anterior de Kamen Rider'),('estacao-t','Estação Terminal dos Imagin','Imagin Terminal Station','cenário de episódios e curtas')],S)
regras(L,{'sobrenatural':'sim: os Imagin vêm de um futuro alternativo e possuem pessoas','fonte-do-poder':'a possessão por Imagin aliados, como Momotaros, que permite a Ryotaro virar Den-O',
 'aquisicao':'Ryotaro é possuído por um Imagin e, com a ajuda de Momotaros, vira Den-O','custo':'os Imagin cobram os desejos destruindo a lembrança mais preciosa da pessoa','limites':'a fonte não descreve limites; um Imagin que perde a forma humanoide vira Gigandeath',
 'quem-pode':'quem um Imagin possui','heranca':'Yuto é uma versão mais jovem do noivo desaparecido de Airi','tecnologia':'o DenLiner, trem que viaja no tempo, e o passe',
 'morte':'a fonte não descreve mortes','tempo-e-dimensoes':'o DenLiner viaja pelo tempo; os Imagin tentam mudar o passado; há um futuro alternativo','divindades':'a fonte não descreve deuses','especies':'humanos e Imagin'},S)
L.nomeados(22); L.fechar()
