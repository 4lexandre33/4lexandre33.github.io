# Lote Kamen Rider Black (1987–1988) (CB-D22). Fonte: Wikipedia (a página cobre a premissa, não os episódios).
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _kr import KRL, KR, regras, lugares
S='wp-kr-black'
L=KRL('kamen-rider-black','Kamen Rider Black',S,'https://en.wikipedia.org/wiki/Kamen_Rider_Black','Kamen Rider Black — Wikipedia','showa','1987–1988')
L.plano('japao-gorgom','Japão sob a Gorgom','o culto Gorgom age no Japão',S)
L.lei('reis-do-seculo','os Reis do Século','os dois candidatos operados lutam entre si, e o vencedor vira o Rei da Criação',S)
L.esp('mutante','mutante','os monstros da Gorgom e os candidatos operados',S)
L.sis('poderes-kamen-rider-black','cirurgia de ciborgue mutante','poder do Rei do Século',['a cirurgia faz dos candidatos Reis do Século','o poder do Rei da Criação passa ao sucessor eleito'],['a lavagem cerebral de Kotaro não foi concluída','a rivalidade é de vida ou morte: o vencedor leva tudo'],[],S)
lugares(L,['Tóquio','Japão','Yubari','Onigashima','Passo do Diabo'],S)
for i,n,l in [('gorgom','Gorgom',['rei-criacao'])]: L.org(i,n,None,l,S)
L.fem=set('kyoko katsumi bishum capanga kimie'.split())
L.elenco([('kotaro','Kotaro Minami (Kamen Rider Black)','herói',[],'mutante'),('nobuhiko','Nobuhiko Akizuki (Shadow Moon)','vilão',['gorgom'],'mutante'),('soichiro','Soichiro Akizuki','aliado',[]),('kyoko','Kyoko Akizuki','aliado',[]),('katsumi','Katsumi Kida','aliado',[]),('kuromatsu','Hideomi Kuromatsu','neutro',[]),('bishum','Alta Sacerdotisa Bishum','vilão',['gorgom'],'mutante'),('bilgenia','Kensei Bilgenia','vilão',['gorgom'],'mutante'),('rei-criacao','Rei da Criação','vilão',['gorgom'],'mutante'),
 ('darom','Alto Sacerdote Darom','vilão',['gorgom'],'mutante'),('baraom','Alto Sacerdote Baraom','vilão',['gorgom'],'mutante'),('todo','Masaru Todo','neutro',[]),('hayami','Hayami','neutro',[]),('morita','Morita','neutro',[]),('capanga','Capanga da Gorgom','vilão',['gorgom']),('ryusuke','Ryusuke Taki','neutro',[]),('kimie','Kimie Tadokoro','neutro',[]),('bufalo','Mutante Búfalo','vilão',['gorgom'],'mutante'),('kuwagata','Mutante Kuwagata','vilão',['gorgom'],'mutante'),('kujira','Mutante Kujira','aliado',[],'mutante')],S)
L.linha('Black contra a Gorgom',[
 ('ev-rei-morre','o Rei da Criação do culto Gorgom está morrendo, e um sucessor eleito herdará seu poder',['rei-criacao'],['rei-ou-reino-em-crise','heranca']),
 ('ev-sequestro','no aniversário de 19 anos, os irmãos de criação Kotaro Minami e Nobuhiko Akizuki são sequestrados pela Gorgom',['kotaro','nobuhiko'],['ameaca-a-familia']),
 ('ev-cirurgia','os dois passam pela cirurgia de ciborgue mutante para virar candidatos a Rei da Criação, destinados a lutar entre si',['kotaro','nobuhiko'],['despertar-de-poder','rivalidade-de-irmaos']),
 ('ev-fuga','Kotaro foge antes da lavagem cerebral com a ajuda do pai de criação, Soichiro, e se volta contra a Gorgom',['kotaro','soichiro'],['traicao-da-organizacao']),
 ('ev-segredo','Soichiro revela que a Gorgom matou os pais de Kotaro e que os dois nasceram num eclipse, por isso Black Sun e Shadow Moon',['soichiro','kotaro'],['segredo-de-familia','profecia']),
 ('ev-black','Kotaro vira Kamen Rider Black para salvar Nobuhiko e proteger o Japão',['kotaro'],['identidade-dupla','juramento-de-vinganca']),
 ('ev-shadow-moon','Nobuhiko surge como Shadow Moon e luta com Kotaro; quem sobreviver será o Rei da Criação',['nobuhiko','kotaro'],['amigo-feito-inimigo','rivalidade-de-irmaos']),
 ('ev-ultimo-dia','a série termina com o episódio "O Último Dia da Gorgom" (1988)',['kotaro','rei-criacao'],['primeira-vitoria'])],S)
g=L.gat
g('irmaos-rivais','os irmãos rivais',3,'dois irmãos são transformados para lutar até a morte pelo mesmo trono',['rivalidade-de-irmaos','amigo-feito-inimigo'],['ev-cirurgia','ev-shadow-moon'])
g('nascidos-no-eclipse','os nascidos no eclipse',3,'um nascimento sob um sinal no céu marca o destino de dois heróis',['profecia','segredo-de-familia'],['ev-segredo'])
g('sucessao-do-rei','a sucessão do rei',3,'o líder moribundo de um culto precisa de herdeiro',['rei-ou-reino-em-crise','heranca'],['ev-rei-morre'])
g('fuga-da-lavagem','a fuga da lavagem cerebral',3,'o escolhido foge antes de ter a mente tomada',['traicao-da-organizacao','despertar-de-poder'],['ev-fuga'])
g('salvar-o-irmao','salvar o irmão',3,'o herói luta para trazer de volta o irmão que ficou do lado do inimigo',['amigo-feito-inimigo'],['ev-black','ev-shadow-moon'])
L.entrada('amigo-akizuki','ser amigo da família Akizuki',['insercao','reencarnacao'],'ev-sequestro')
L.entrada('candidato-gorgom','ser outro sequestrado pela Gorgom',['insercao'],'ev-cirurgia')
L.entrada('corpo-de-kotaro','ser Kotaro Minami antes do aniversário',['transmigracao'],'ev-rei-morre',corpo='kotaro')
L.termos([('gorgom-t','Gorgom','Gorgom','o culto do mal'),('rei-criacao-t','Rei da Criação','Creation King','o líder do culto, que passa o poder ao sucessor'),('reis-seculo','Reis do Século','Century Kings','os dois candidatos operados'),('black-sun','Black Sun','Black Sun','o nome de Kotaro pelo nascimento'),('shadow-moon-t','Shadow Moon','Shadow Moon','o nome de Nobuhiko pelo nascimento'),('cirurgia-t','cirurgia de ciborgue','Cyborg surgery','o processo que cria os candidatos'),('lavagem','lavagem cerebral','Brainwashing','a última etapa da cirurgia'),
 ('shocker-t','Shocker','Shocker','vilões citados no jogo'),('gel-shocker-t','Gel-Shocker','Gel-Shocker','vilões citados no jogo'),('king-stone','King Stone','King Stone','fonte de poder dentro de Kotaro no jogo'),('battle-hopper','Battle Hopper','Battle Hopper','veículo no jogo'),('kensei-t','Kensei','Kensei','título de santo da espada'),('sacerdote','Alto Sacerdote','High Priest','posto da Gorgom'),('mbs','MBS','MBS','a emissora'),('jnn','JNN','JNN','a rede'),('manga-matsuri','Toei Manga Matsuri','Toei Manga Matsuri','o festival que lançou os filmes'),
 ('masked-black','Masked Rider Black','Masked Rider Black','título internacional'),('rx-t','Kamen Rider Black RX','Kamen Rider Black RX','a série seguinte'),('black-sun-2022','Kamen Rider Black Sun','Kamen Rider Black Sun','o reboot de 2022'),('eclipse','eclipse solar','solar eclipse','quando os dois nasceram'),('ultimo-dia','O Último Dia da Gorgom','Gorgom\'s Last Day','o último episódio'),('mutantes-t','mutantes','Mutants','os monstros da Gorgom')],S)
regras(L,{'sobrenatural':'em parte: a Gorgom é um culto, e os poderes vêm de uma cirurgia de ciborgue mutante','fonte-do-poder':'a cirurgia que transforma os candidatos em Reis do Século; no jogo, a King Stone dentro de Kotaro',
 'aquisicao':'Kotaro e Nobuhiko são sequestrados e operados no aniversário de 19 anos','custo':'a rivalidade é de vida ou morte: só um sobrevive para virar Rei da Criação','limites':'a fonte não descreve limites; a lavagem cerebral de Kotaro ficou incompleta',
 'quem-pode':'Kotaro e Nobuhiko, nascidos no mesmo eclipse e transformados pela Gorgom em candidatos a Rei da Criação','heranca':'o poder do Rei da Criação passa ao sucessor eleito','tecnologia':'cirurgia de ciborgue mutante',
 'morte':'a fonte cita pelos títulos as mortes dos sacerdotes Bishum, Baraom e Darom, sem detalhes','tempo-e-dimensoes':'a fonte não descreve viagem no tempo nem outras dimensões','divindades':'não há deuses; o Rei da Criação é o líder de um culto','especies':'humanos e mutantes'},S)
L.nomeados(20); L.fechar()
