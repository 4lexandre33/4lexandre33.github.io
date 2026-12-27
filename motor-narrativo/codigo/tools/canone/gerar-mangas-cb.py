#!/usr/bin/env python3
# CB-F03: mangá em toda franquia. Gera canone/mangas/<id>.json (continuidade do mangá que o lote lê sozinho) e
# canone/catalogos-cb/mangas.json (para cada franquia: se tem mangá conhecido, onde ele está registrado e a fonte).
import json, os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
def F(i,t,u): return {'id':i,'titulo':t,'url':u}
KRS=F('fandom-kr-spirits','Kamen Rider Spirits — Kamen Rider Wiki (livros oficiais)','https://kamenrider.fandom.com/wiki/Kamen_Rider_Spirits')
KRW=F('wp-kamen-rider-manga','Kamen Rider — Wikipedia','https://Www.Wikipedia.org/wiki/Kamen_Rider')
def ev(i,t,o,era,cont,f,part=(),gat=('verdade-do-mundo',)):
    return {'id':i,'titulo':t,'ordem':o,'era':era,'participantes':list(part),'causas':[],'gatilhos':list(gat),'muda':[],'fontes':[f],'cont':cont}
def mg(fid,titulo,anos,f,cont='manga',nome='mangá',eventos=None,nota=None):
    c={'id':cont,'nome':nome,'canonicidade':'secundaria'}
    if not eventos: c['semDivergenciaRegistrada']={'fonte':f['id'],**({'nota':nota} if nota else {})}
    return {'fontes':[f],'obras':[{'id':cont+'-obra','titulo':titulo,'tipo':'manga','anos':anos,'cont':cont}],'continuidades':[c],'eventos':eventos or []}
D={}
D['code-geass']=mg('code-geass','Code Geass: Lelouch of the Rebellion (mangá de Majiko!)','2006–2010',F('wp-code-geass-capitulos','List of Code Geass chapters — Wikipedia','https://en.wikipedia.com/wiki/List_of_Code_Geass_chapters'),nota='o primeiro mangá segue Lelouch com poucas diferenças da série; a Kadokawa fez cinco mangás, cada um com enredo alternativo')
VT=F('anilist-v-tamer','Digimon Adventure V-Tamer 01 — AniList','https://anilist.co/manga/36774/social')
D['digimon']=mg('digimon','Digimon Adventure V-Tamer 01','1998–2003',VT,cont='v-tamer',nome='V-Tamer 01 (universo alternativo)',eventos=[ev('mg-v-tamer','no mangá V-Tamer 01, Taichi é chamado ao Mundo Digital por Lord HolyAngemon e conhece Zeromaru, o Veedramon do seu V-Pet',1,'era-adventure','v-tamer','anilist-v-tamer',gat=('viajante-entre-mundos','criatura-encontrada'))])
D['overlord']=mg('overlord','Overlord (mangá de Satoshi Oshio e Hugin Miyama)','2014–2023',F('wp-overlord-novel','Overlord (novel series) — Wikipedia','https://Www.Wikipedia.org/wiki/Overlord_(anime)'),nota='adaptação dos light novels, serializada na Comp Ace')
K1=F('wp-kr-1971','Kamen Rider (1971 TV series) — Wikipedia','https://en.wikipedia.org/wiki/Kamen_Rider_(1971_TV_series)')
D['kamen-rider-1971']=mg('kamen-rider-1971','Kamen Rider (mangá de Shotaro Ishinomori)','1971',K1,eventos=[
 ev('mg-cerebro','no mangá, o cérebro de Takeshi sobrevive ao ferimento mortal e guia o corpo de Hayato, e os dois lutam como um só',1,'era-serie','manga','wp-kr-1971',part=['takeshi','hayato'],gat=('sacrificio-por-ele','memorias-de-outra-vida')),
 ev('mg-outubro','no mangá, a Shocker põe em marcha o Projeto Outubro, uma lavagem cerebral por supercomputador; o comandante Big Machine aparece só no mangá',2,'era-serie','manga','wp-kr-1971',gat=('vilao-revela-plano',))])
for k,t in [('v3','Kamen Rider V3'),('x','Kamen Rider X'),('amazon','Kamen Rider Amazon'),('stronger','Kamen Rider Stronger'),('skyrider','Skyrider'),('super-1','Kamen Rider Super-1'),('black-rx','Kamen Rider Black RX')]:
    D['kamen-rider-'+k]=mg('kamen-rider-'+k,t+' (mangá)','sem data na fonte',KRS,nota='mangá listado entre os livros oficiais; a fonte não registra mudanças de enredo')
D['kamen-rider-black']=mg('kamen-rider-black','Kamen Rider Black (mangá)','1987–1988',KRW,eventos=[ev('mg-black','o mangá de Black reconta e reimagina a continuidade de Black e RX',1,'era-serie','manga','wp-kamen-rider-manga',part=['kotaro'],gat=('o-enredo-diverge',))])
KU=F('prh-kuuga-manga','Kamen Rider Kuuga (mangá) — Penguin Random House','https://penguinrandomhouse.com/series/0VN/kamen-rider-kuuga')
D['kamen-rider-kuuga']=mg('kamen-rider-kuuga','Kamen Rider Kuuga (mangá)','2014–',KU,eventos=[ev('mg-kuuga-agito','no mangá de Kuuga, que reconta a série, Kamen Rider Agito também aparece',1,'era-serie','manga','prh-kuuga-manga',part=['yusuke'],gat=('aliado-improvavel','o-enredo-diverge'))])
FP=F('wp-fuuto-pi','Fuuto PI — Wikipedia','https://www.wikipedia.org/wiki/Fuuto_PI')
D['kamen-rider-w']=mg('kamen-rider-w','Fuuto PI (mangá de Riku Sanjo e Masaki Sato)','2017–',FP,cont='fuuto-pi',nome='Fuuto PI (continuação em mangá)',eventos=[ev('mg-fuuto-pi','em Fuuto PI, dois anos depois do fim da série, Shotaro Hidari e Philip voltam a investigar em Fuuto',100,'era-serie','fuuto-pi','wp-fuuto-pi',part=['shotaro','philip'],gat=('volta-para-casa','misterio'))])
for fid,M in D.items(): json.dump(M,open(os.path.join(R,'canone','mangas',fid+'.json'),'w'),ensure_ascii=False,indent=1)
# catálogo
ids=sorted(os.listdir(os.path.join(R,'canone','franquias')))
ext={'marvel':'marvel-manga','marvel-filmes':'marvel-manga','marvel-animacao':'marvel-manga','dc':'dc-manga','dc-filmes':'dc-manga','dc-animacao':'dc-manga'}
sem={'lord-of-mysteries':'a obra tem adaptação em quadrinhos chinesa (manhua), não mangá'}
cat={'formato':1,'descricao':'para cada franquia: se há mangá conhecido e onde ele está registrado; gerado por tools/canone/gerar-mangas-cb.py','franquias':{}}
for i in ids:
    fr=json.load(open(os.path.join(R,'canone','franquias',i,'franquia.json')))
    obras=[o for o in fr.get('obras',[]) if o.get('tipo')=='manga']
    if i in D: obras+= D[i]['obras']
    if obras: cat['franquias'][i]={'temManga':True,'continuidades':sorted({o['cont'] for o in obras}),'fonte':(D[i]['fontes'][0]['id'] if i in D else 'lote da franquia')}
    elif i in ext: cat['franquias'][i]={'temManga':True,'emOutraFranquia':ext[i],'fonte':'grupo '+i.split('-')[0]}
    else: cat['franquias'][i]={'temManga':False,'nota':sem.get(i,'nenhum mangá encontrado nas fontes consultadas')}
json.dump(cat,open(os.path.join(R,'canone','catalogos-cb','mangas.json'),'w'),ensure_ascii=False,indent=1)
print(sum(v['temManga'] for v in cat['franquias'].values()),len(ids))
