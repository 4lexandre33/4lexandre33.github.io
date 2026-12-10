#!/usr/bin/env python3
"""
Constrói o léxico grande do motor (lexico/lexico.txt) a partir de duas fontes abertas:
  - VERO (Hunspell pt-BR, LGPLv3/MPL), pacote npm dictionary-pt: verbetes e flags de flexão
  - OpenWordNet-PT (CC BY-SA 4.0): classe gramatical e categoria de sentido (lexname do WordNet)
Uso: python3 tools/construir-lexico.py <pasta-do-dictionary-pt> <pasta-do-openWordnet-PT> <saida>
Formato de saída (texto, uma seção por classe, palavras ordenadas com prefixo compartilhado):
  @V verbo  @N substantivo  @A adjetivo  @J substantivo ou adjetivo  @R advérbio  @P nome próprio
  cada linha: <n>|<resto>[\t<sentido>]   n = letras iguais à palavra anterior (base 36)
"""
import re, sys, collections, unicodedata

dic_dir, own_dir, saida = sys.argv[1], sys.argv[2], sys.argv[3]
ptpt_dir = sys.argv[4] if len(sys.argv) > 4 else None  # dicionário de Portugal (Natura/UMinho), opcional

# ---------- OpenWordNet-PT ----------
lexname = {}
cur = None
with open(f'{own_dir}/data/own-en-synsets.ttl', encoding='utf8') as f:
    for line in f:
        m = re.match(r'own-en:synset-(\d{8}-[nvars]) a', line)
        if m: cur = m.group(1); continue
        m = re.search(r'owns:lexicographerFile "([^"]+)"', line)
        if m and cur: lexname[cur] = m.group(1)

label = {}
syn_ws = collections.defaultdict(list)
cur = None; cur_syn = None
with open(f'{own_dir}/data/own-pt-wordsenses.ttl', encoding='utf8') as f:
    for line in f:
        m = re.match(r'own-pt:wordsense-(\S+) a owns:WordSense', line)
        if m: cur = m.group(1); cur_syn = None; continue
        m = re.match(r'own-pt:synset-(\d{8}-[nvars]) owns:containsWordSense (.*)', line)
        if m: cur_syn = m.group(1); cur = None; rest = m.group(2)
        if cur_syn:
            for ws in re.findall(r'own-pt:wordsense-(\S+?)[ ,.;]', line + ' '):
                syn_ws[cur_syn].append(ws)
            if line.rstrip().endswith('.'): cur_syn = None
            continue
        m = re.search(r'rdfs:label "([^"]+)"@pt', line)
        if m and cur: label[cur] = m.group(1)

# palavra -> contagem de lexnames e de classes
sem = collections.defaultdict(collections.Counter)
syn_de = collections.defaultdict(list)
pos_wn = collections.defaultdict(set)
for syn, wss in syn_ws.items():
    ln = lexname.get(syn)
    p = syn[-1]
    for ws in wss:
        w = label.get(ws)
        if not w or ' ' in w: continue
        w = w.strip().lower() if not w[:1].isupper() or w.isupper() is False and w[1:].islower() and False else w.strip()
        w = w.lower() if w[:1].islower() else w
        pos_wn[w].add('a' if p == 's' else p)
        if ln: sem[w][ln] += 1
        syn_de[w].append(syn)

# ---------- hiperônimos: subtipo do catálogo do mundo ----------
pais = collections.defaultdict(set)
similar = collections.defaultdict(set)
texto_rel = open(f'{own_dir}/data/own-en-relations.ttl', encoding='utf8').read()
for st in texto_rel.split(' .\n'):
    st = st.strip()
    m = re.match(r'own-en:synset-(\d{8}-[nvars]) ', st)
    if not m: continue
    suj = m.group(1)
    for parte in st[m.end():].split(' ;'):
        parte = parte.strip()
        pm = re.match(r'owns:(\w+) (.*)', parte, re.S)
        if not pm: continue
        objs = re.findall(r'synset-(\d{8}-[nvars])', pm.group(2))
        if pm.group(1) in ('hyponymOf', 'instanceOf'):
            for o in objs: pais[suj].add(o)
        elif pm.group(1) in ('hypernymOf', 'hasInstance'):
            for o in objs: pais[o].add(suj)
        elif pm.group(1) == 'similarTo':
            for o in objs: similar[suj].add(o)
        elif pm.group(1) == 'attribute':
            for o in objs: similar[suj].add(o)
del texto_rel
ANCORAS = {
  '04105893-n': 'lugar.interior', '03259505-n': 'lugar.edificacao', '02913152-n': 'lugar.edificacao', '04096066-n': 'lugar.urbano',
  '04334599-n': 'lugar.urbano', '04426618-n': 'lugar.urbano', '04565375-n': 'objeto.arma', '03051540-n': 'objeto.vestuario',
  '03597469-n': 'objeto.acessorio', '03800933-n': 'objeto.musica', '04524313-n': 'objeto.veiculo', '03405725-n': 'objeto.mobilia',
  '03094503-n': 'objeto.recipiente', '04451818-n': 'objeto.ferramenta', '03183080-n': 'objeto.tecnologia', '04341686-n': 'lugar.edificacao',
  '01503061-n': 'criatura.ave', '01661091-n': 'criatura.reptil', '02512053-n': 'criatura.aquatico', '02159955-n': 'criatura.inseto',
  '01317541-n': 'criatura.domestico', '09484664-n': 'criatura.fantastica', '09504135-n': 'criatura.espirito', '09505418-n': 'criatura.divino',
  '09225146-n': 'lugar.agua', '09239740-n': 'lugar.celeste', '09287968-n': 'lugar.natural', '09284015-n': 'lugar.natural',
  '08524735-n': 'lugar.urbano', '08665504-n': 'lugar.urbano', '08672738-n': 'lugar.urbano', '08544813-n': 'lugar.regiao', '08630985-n': 'lugar.regiao',
  '08198398-n': 'grupo.militar', '08191230-n': 'grupo.militar', '08244062-n': 'grupo.faccao', '07881800-n': 'objeto.comida', '07557434-n': 'objeto.comida',
  '13104059-n': 'natureza.planta', '11669335-n': 'natureza.planta',
}
PADRAO = {'noun.person': 'personagem.sem_nome', 'noun.animal': 'criatura.selvagem', 'noun.plant': 'natureza.planta', 'noun.artifact': 'objeto.ferramenta',
  'noun.location': 'lugar.regiao', 'noun.body': 'corpo.parte', 'noun.food': 'objeto.comida', 'noun.group': 'grupo.instituicao', 'noun.substance': 'natureza.materia',
  'noun.object': 'natureza.materia', 'noun.event': 'evento.encontro', 'noun.time': 'tempo.periodo', 'noun.phenomenon': 'natureza.fenomeno'}
cache_anc = {}
def ancora(syn):
    if syn in cache_anc: return cache_anc[syn]
    vistos = {syn}; fila = [syn]; r = None
    for _ in range(14):
        prox = []
        for x in fila:
            if x in ANCORAS: r = ANCORAS[x]; break
            for p in pais.get(x, ()):
                if p not in vistos: vistos.add(p); prox.append(p)
        if r or not prox: break
        fila = prox
    cache_anc[syn] = r
    return r
# ---------- terceiro nível: função.subtipo.sub-subtipo pelos hiperônimos (verbos e nomes) e por similaridade (adjetivos) ----------
ANCORAS3 = {
  '02129289-v': 'focalizar.percepcao.visao', '02130524-v': 'focalizar.percepcao.visao', '02169702-v': 'focalizar.percepcao.audicao', '02169891-v': 'focalizar.percepcao.audicao',
  '02124748-v': 'focalizar.percepcao.olfato', '02125032-v': 'focalizar.percepcao.olfato', '02191546-v': 'focalizar.percepcao.paladar', '02127358-v': 'focalizar.percepcao.tato',
  '02106006-v': 'focalizar.percepcao.sensacao',
  '07527352-n': 'interiorizar.emocao.alegria', '07526757-n': 'interiorizar.emocao.alegria', '07532440-n': 'interiorizar.emocao.tristeza', '07519253-n': 'interiorizar.emocao.medo',
  '07523905-n': 'interiorizar.emocao.ansiedade', '07516354-n': 'interiorizar.emocao.raiva', '07503260-n': 'interiorizar.emocao.nojo', '07510348-n': 'interiorizar.emocao.surpresa',
  '07543288-n': 'interiorizar.emocao.amor', '07506569-n': 'interiorizar.emocao.vergonha', '07536245-n': 'interiorizar.emocao.culpa', '07541053-n': 'interiorizar.emocao.esperanca',
  '07550079-n': 'interiorizar.emocao.ciume', '07508486-n': 'interiorizar.emocao.orgulho', '07534108-n': 'interiorizar.emocao.solidao',
  '01780202-v': 'interiorizar.emocao.medo', '01780434-v': 'interiorizar.emocao.ansiedade', '01775164-v': 'interiorizar.emocao.amor', '01775535-v': 'interiorizar.emocao.amor', '01774136-v': 'interiorizar.emocao.odio',
  '01148283-a': 'interiorizar.emocao.alegria', '01361863-a': 'interiorizar.emocao.tristeza', '00077645-a': 'interiorizar.emocao.medo', '00113818-a': 'interiorizar.emocao.raiva',
  '02357479-a': 'interiorizar.emocao.surpresa', '00153898-a': 'interiorizar.emocao.vergonha', '00154583-s': 'interiorizar.emocao.culpa', '02456157-s': 'interiorizar.emocao.ansiedade',
  '01228530-a': 'interiorizar.emocao.esperanca', '02464105-s': 'interiorizar.emocao.ciume', '01889256-a': 'interiorizar.emocao.orgulho', '00704360-s': 'interiorizar.emocao.solidao',
  '00529657-s': 'interiorizar.emocao.calma',
  '01904930-v': 'representar.movimento.marcha', '01882170-v': 'representar.movimento.marcha', '01926311-v': 'representar.movimento.corrida', '01963942-v': 'representar.movimento.salto',
  '01972298-v': 'representar.movimento.queda', '01984317-v': 'representar.movimento.queda', '01970826-v': 'representar.movimento.queda', '01921964-v': 'representar.movimento.subida',
  '01923909-v': 'representar.movimento.subida', '01885845-v': 'representar.movimento.rastejo', '01960911-v': 'representar.movimento.nado', '01835496-v': 'representar.movimento.deslocamento',
  '01400044-v': 'representar.acao.golpe', '01227088-v': 'representar.acao.ferimento', '01216004-v': 'representar.acao.agarrar', '01448100-v': 'representar.acao.puxar',
  '01508368-v': 'representar.acao.lancar', '01090335-v': 'representar.acao.luta', '01119169-v': 'representar.acao.ataque', '01118449-v': 'representar.acao.ataque', '01120069-v': 'representar.acao.ataque',
  '00028565-v': 'representar.gesto.sorriso', '00066191-v': 'representar.gesto.choro', '00031820-v': 'representar.gesto.riso', '00004032-v': 'representar.gesto.suspiro',
  '00014201-v': 'representar.gesto.tremor', '00103317-v': 'representar.gesto.rubor', '00032981-v': 'representar.gesto.careta', '00898210-v': 'representar.gesto.aceno', '00992041-v': 'representar.gesto.aceno',
  '00912473-v': 'representar.fala_relatada.grito', '00912048-v': 'representar.fala_relatada.grito', '00915830-v': 'representar.fala_relatada.sussurro', '00784342-v': 'representar.fala_relatada.pergunta',
  '00784727-v': 'representar.fala_relatada.pergunta', '00815686-v': 'representar.fala_relatada.resposta', '00746718-v': 'representar.fala_relatada.ordem', '00747135-v': 'representar.fala_relatada.ordem',
  '00981544-v': 'representar.fala_relatada.gagueira',
  '04956594-n': 'descrever.sensorial.cor', '04674968-n': 'descrever.sensorial.cor', '04981139-n': 'descrever.sensorial.som', '05713737-n': 'descrever.sensorial.cheiro', '04980008-n': 'descrever.sensorial.cheiro',
  '04946877-n': 'descrever.sensorial.textura', '05011790-n': 'descrever.sensorial.temperatura', '05725378-n': 'descrever.sensorial.temperatura', '11473954-n': 'descrever.sensorial.luz',
  '11524662-n': 'descrever.sensorial.clima', '01251128-a': 'descrever.sensorial.temperatura', '01247240-a': 'descrever.sensorial.temperatura', '00273082-a': 'descrever.sensorial.luz',
  '00278551-a': 'descrever.sensorial.luz', '01452593-a': 'descrever.sensorial.som',
  '01123148-a': 'avaliar.juizo.positivo', '01125429-a': 'avaliar.juizo.negativo', '00217728-a': 'avaliar.juizo.belo', '00220956-a': 'avaliar.juizo.feio',
  '10235549-n': 'expor.relacao.parentesco',
}
cache3 = {}
def ancora3(syn):
    if syn in cache3: return cache3[syn]
    r = None
    if syn[-1] in 'as':
        r = ANCORAS3.get(syn)
        if not r:
            for o in similar.get(syn, ()):
                if o in ANCORAS3: r = ANCORAS3[o]; break
    else:
        vistos = {syn}; fila = [syn]
        for _ in range(10):
            prox = []
            for x in fila:
                if x in ANCORAS3: r = ANCORAS3[x]; break
                for pp in pais.get(x, ()):
                    if pp not in vistos: vistos.add(pp); prox.append(pp)
            if r or not prox: break
            fila = prox
    cache3[syn] = r
    return r
def n3_de(w, classe):
    syns = syn_de.get(w)
    if not syns: return ''
    quer = {'V': 'v', 'N': 'n', 'A': 'as', 'J': 'nas', 'R': 'r', 'P': 'n'}.get(classe, 'nvas')
    ordem = sorted([x for x in syns if x[-1] in quer], key=lambda x: -sem[w][lexname.get(x, '')])
    for x in ordem:
        a = ancora3(x)
        if a: return a
    return ''

# sementes em português de cada sub-subtipo; cada uma espalha o código para os sinônimos e os mais específicos
SEMENTES3 = {
 'focalizar.percepcao.visao': 'ver olhar fitar encarar mirar espiar contemplar observar vislumbrar avistar enxergar perscrutar esquadrinhar espreitar entrever divisar notar reparar admirar vigiar',
 'focalizar.percepcao.audicao': 'ouvir escutar auscultar entreouvir',
 'focalizar.percepcao.olfato': 'cheirar farejar fungar aspirar inalar',
 'focalizar.percepcao.paladar': 'provar saborear degustar experimentar',
 'focalizar.percepcao.tato': 'tocar tatear apalpar acariciar afagar roçar alisar sentir',
 'focalizar.percepcao.sensacao': 'arrepiar formigar latejar doer arder queimar coçar',
 'interiorizar.pensamento.raciocinio': 'pensar raciocinar refletir ponderar considerar analisar matutar meditar cogitar',
 'interiorizar.pensamento.deducao': 'deduzir concluir inferir depreender presumir supor induzir dedução conclusão inferência',
 'interiorizar.pensamento.crenca': 'crer acreditar julgar crença convicção certeza opinião',
 'interiorizar.pensamento.compreensao': 'entender compreender sacar compreensão entendimento',
 'interiorizar.memoria.lembranca': 'lembrar recordar rememorar evocar relembrar reviver lembrança recordação memória reminiscência',
 'interiorizar.memoria.esquecimento': 'esquecer olvidar esquecimento olvido',
 'interiorizar.memoria.reconhecimento': 'reconhecer identificar reconhecimento',
 'interiorizar.memoria.nostalgia': 'saudade nostalgia nostálgico saudoso',
 'interiorizar.corpo.dor': 'dor doer latejar arder pontada aflição queimação',
 'interiorizar.corpo.fome': 'fome sede apetite faminto sedento esfomeado',
 'interiorizar.corpo.cansaco': 'cansaço exaustão fadiga sono sonolência esgotamento cansado exausto sonolento esgotado',
 'interiorizar.corpo.nausea': 'náusea enjoo tontura vertigem zonzo tonto enjoado nauseado',
 'interiorizar.corpo.arrepio': 'arrepio calafrio frêmito',
 'interiorizar.corpo.coracao': 'palpitação pulsação batimento coração respiração fôlego ofegante',
 'interiorizar.desejo.vontade': 'querer desejar ansiar almejar cobiçar ambicionar aspirar vontade desejo anseio ânsia cobiça ambição',
 'interiorizar.desejo.intencao': 'pretender planejar tencionar intentar visar intenção plano propósito objetivo',
 'interiorizar.desejo.necessidade': 'precisar necessitar carecer necessidade carência',
 'interiorizar.decisao.escolha': 'escolher optar eleger preferir escolha opção',
 'interiorizar.decisao.resolucao': 'decidir resolver determinar decidir-se decisão resolução determinação',
 'interiorizar.decisao.renuncia': 'desistir renunciar abdicar abandonar desistência renúncia',
 'interiorizar.decisao.aceitacao': 'aceitar consentir concordar admitir aceitação',
 'interiorizar.duvida.incerteza': 'duvidar hesitar vacilar titubear dúvida incerteza hesitação indecisão',
 'interiorizar.duvida.suspeita': 'suspeitar desconfiar estranhar suspeita desconfiança',
 'interiorizar.duvida.confusao': 'confuso perplexo desnorteado atordoado confusão perplexidade',
 'interiorizar.imaginacao.sonho': 'sonhar devanear sonho devaneio',
 'interiorizar.imaginacao.fantasia': 'imaginar fantasiar idealizar visualizar fantasia imaginação',
 'interiorizar.imaginacao.pesadelo': 'pesadelo delírio delirar alucinação alucinar',
 'interiorizar.intuicao.pressentimento': 'pressentir intuir adivinhar pressentimento intuição palpite presságio',
 'interiorizar.intuicao.instinto': 'instinto faro',
 'interiorizar.emocao.alegria': 'alegria felicidade júbilo contentamento euforia êxtase prazer deleite satisfação regozijo feliz alegre contente radiante eufórico exultante',
 'interiorizar.emocao.tristeza': 'tristeza melancolia desânimo pesar mágoa dor luto desolação abatimento amargura triste melancólico abatido desolado amargurado cabisbaixo',
 'interiorizar.emocao.medo': 'medo pavor terror pânico temor horror receio susto apavorado assustado amedrontado aterrorizado temeroso receoso temer recear',
 'interiorizar.emocao.ansiedade': 'ansiedade angústia aflição inquietação nervosismo apreensão agonia ansioso aflito inquieto nervoso apreensivo angustiado',
 'interiorizar.emocao.raiva': 'raiva ira fúria cólera irritação indignação revolta furioso irado irritado colérico enfurecido indignado zangado enraivecido',
 'interiorizar.emocao.nojo': 'nojo asco repulsa aversão repugnância náusea enojado nauseado',
 'interiorizar.emocao.surpresa': 'surpresa espanto assombro estupefação admiração pasmo surpreso espantado atônito estupefato pasmo boquiaberto',
 'interiorizar.emocao.amor': 'amor paixão carinho afeto ternura adoração apego amar adorar apaixonado amoroso carinhoso terno',
 'interiorizar.emocao.odio': 'ódio rancor desprezo aversão odiar detestar abominar desprezar odioso rancoroso',
 'interiorizar.emocao.vergonha': 'vergonha constrangimento embaraço humilhação acanhamento envergonhado constrangido embaraçado acanhado encabulado',
 'interiorizar.emocao.culpa': 'culpa remorso arrependimento culpado arrependido',
 'interiorizar.emocao.esperanca': 'esperança expectativa otimismo fé esperançoso otimista confiante',
 'interiorizar.emocao.ciume': 'ciúme ciúmes inveja ciumento invejoso',
 'interiorizar.emocao.orgulho': 'orgulho vaidade altivez soberba orgulhoso vaidoso altivo soberbo',
 'interiorizar.emocao.solidao': 'solidão abandono isolamento saudade sozinho solitário abandonado isolado',
 'interiorizar.emocao.calma': 'calma serenidade tranquilidade paz alívio sossego calmo sereno tranquilo aliviado sossegado',
 'representar.movimento.marcha': 'andar caminhar marchar passear perambular vaguear vagar errar deambular cambalear arrastar-se mancar',
 'representar.movimento.corrida': 'correr disparar galopar trotar fugir apressar-se precipitar-se',
 'representar.movimento.salto': 'saltar pular saltitar transpor lançar-se atirar-se',
 'representar.movimento.queda': 'cair tombar despencar desabar desmoronar tropeçar escorregar desfalecer',
 'representar.movimento.subida': 'subir escalar trepar galgar ascender',
 'representar.movimento.rastejo': 'rastejar arrastar-se engatinhar esgueirar-se',
 'representar.movimento.nado': 'nadar mergulhar boiar flutuar',
 'representar.movimento.deslocamento': 'ir vir chegar partir entrar sair voltar retornar avançar recuar aproximar-se afastar-se atravessar cruzar viajar seguir',
 'representar.acao.golpe': 'bater golpear socar esmurrar chutar estapear espancar surrar esbofetear martelar',
 'representar.acao.ferimento': 'ferir cortar furar perfurar esfaquear apunhalar trespassar rasgar dilacerar decepar',
 'representar.acao.agarrar': 'agarrar segurar pegar apanhar empunhar apertar prender agarrar-se',
 'representar.acao.puxar': 'puxar arrastar empurrar arrancar',
 'representar.acao.lancar': 'lançar atirar arremessar jogar disparar',
 'representar.acao.luta': 'lutar combater duelar brigar enfrentar confrontar',
 'representar.acao.ataque': 'atacar investir assaltar agredir emboscar avançar',
 'representar.gesto.sorriso': 'sorrir sorriso',
 'representar.gesto.choro': 'chorar soluçar lacrimejar choramingar pranto choro lágrima',
 'representar.gesto.riso': 'rir gargalhar riso gargalhada risada',
 'representar.gesto.suspiro': 'suspirar suspiro bufar ofegar arfar',
 'representar.gesto.tremor': 'tremer estremecer tiritar arrepiar-se tremor calafrio',
 'representar.gesto.rubor': 'corar enrubescer ruborizar',
 'representar.gesto.careta': 'franzir carranca careta fazer-careta',
 'representar.gesto.aceno': 'acenar assentir gesticular apontar',
 'representar.fala_relatada.grito': 'gritar berrar bradar urrar clamar vociferar exclamar grito berro',
 'representar.fala_relatada.sussurro': 'sussurrar murmurar cochichar ciciar balbuciar sussurro murmúrio',
 'representar.fala_relatada.pergunta': 'perguntar indagar questionar interrogar inquirir pergunta',
 'representar.fala_relatada.resposta': 'responder retrucar replicar retorquir resposta',
 'representar.fala_relatada.ordem': 'ordenar mandar comandar exigir ordem comando',
 'representar.fala_relatada.gagueira': 'gaguejar titubear hesitar',
 'descrever.sensorial.cor': 'vermelho azul verde amarelo roxo preto branco cinza dourado prateado rosa laranja marrom violeta carmesim escarlate púrpura',
 'descrever.sensorial.luz': 'luz brilho clarão penumbra sombra escuridão trevas reflexo lampejo cintilar brilhar escuro claro sombrio luminoso',
 'descrever.sensorial.som': 'som ruído barulho estrondo zumbido chiado eco estalo rangido silêncio sussurro trovão',
 'descrever.sensorial.cheiro': 'cheiro aroma odor perfume fedor fragrância bafio',
 'descrever.sensorial.textura': 'áspero liso macio rugoso aveludado pegajoso viscoso sedoso',
 'descrever.sensorial.temperatura': 'frio calor gelado quente morno gélido abafado fresco',
 'descrever.sensorial.clima': 'chuva vento neve tempestade névoa neblina garoa nuvem trovoada granizo',
 'avaliar.juizo.positivo': 'bom ótimo excelente admirável nobre justo digno generoso',
 'avaliar.juizo.negativo': 'mau ruim péssimo terrível horrível cruel injusto vil mesquinho covarde',
 'avaliar.juizo.belo': 'belo bonito lindo formoso deslumbrante esplêndido magnífico',
 'avaliar.juizo.feio': 'feio horrendo medonho grotesco repulsivo',
 'expor.relacao.parentesco': 'pai mãe filho filha irmão irmã avô avó tio tia primo prima neto neta sobrinho sobrinha marido esposa',
}
filhos = collections.defaultdict(set)
for x, ps in pais.items():
    for pp in ps: filhos[pp].add(x)
pal_de_syn = collections.defaultdict(set)
for w, ss in syn_de.items():
    for x in ss: pal_de_syn[x].add(w)
semente_de = {}
for cod, ws in SEMENTES3.items():
    for w in ws.split():
        semente_de.setdefault(w.replace('-se', ''), cod)
LEXOK = {'focalizar.percepcao': ('verb.perception',), 'interiorizar.emocao': ('noun.feeling', 'verb.emotion', 'adj.all'),
         'interiorizar.pensamento': ('verb.cognition', 'noun.cognition'), 'interiorizar.memoria': ('verb.cognition', 'noun.cognition', 'noun.feeling'),
         'interiorizar.corpo': ('noun.state', 'noun.feeling', 'verb.body', 'adj.all'), 'interiorizar.desejo': ('verb.emotion', 'verb.cognition', 'noun.feeling', 'noun.motive', 'noun.cognition'),
         'interiorizar.decisao': ('verb.cognition', 'noun.act', 'noun.cognition'), 'interiorizar.duvida': ('verb.cognition', 'noun.cognition', 'noun.state', 'adj.all'),
         'interiorizar.imaginacao': ('verb.cognition', 'verb.creation', 'noun.cognition', 'noun.state'), 'interiorizar.intuicao': ('noun.cognition', 'verb.cognition'),
         'representar.movimento': ('verb.motion',), 'representar.acao': ('verb.contact', 'verb.competition'), 'representar.gesto': ('verb.body', 'noun.act'),
         'representar.fala_relatada': ('verb.communication',), 'descrever.sensorial': ('noun.attribute', 'noun.phenomenon', 'adj.all', 'noun.cognition'),
         'avaliar.juizo': ('adj.all',), 'expor.relacao': ('noun.person',)}
espalhado = {}
for w, cod in semente_de.items():
    ok = LEXOK.get('.'.join(cod.split('.')[:2]), ())
    for x in syn_de.get(w, []):
        if ok and lexname.get(x, '') not in ok: continue
        fila = [(x, 0)]
        while fila:
            y, d = fila.pop()
            for v in pal_de_syn.get(y, ()):
                espalhado.setdefault(v, cod)
            if d < 2:
                for f in filhos.get(y, ()): fila.append((f, d + 1))
print('sementes', len(semente_de), 'espalhadas', len(espalhado))
_n3_de = n3_de
EMO_VERB = {
 'interiorizar.emocao.medo': 'apavorar assustar amedrontar aterrorizar atemorizar horrorizar arrepiar',
 'interiorizar.emocao.raiva': 'irritar enfurecer indignar enraivecer exasperar zangar revoltar',
 'interiorizar.emocao.tristeza': 'entristecer magoar desanimar abater desolar amargurar',
 'interiorizar.emocao.alegria': 'alegrar animar encantar deliciar',
 'interiorizar.emocao.vergonha': 'envergonhar constranger embaraçar humilhar acanhar',
 'interiorizar.emocao.surpresa': 'surpreender espantar assombrar pasmar',
 'interiorizar.emocao.ansiedade': 'angustiar afligir inquietar preocupar',
 'interiorizar.emocao.nojo': 'enojar nausear repugnar',
 'interiorizar.emocao.calma': 'acalmar tranquilizar aliviar sossegar serenar',
}
for cod, ws in EMO_VERB.items():
    for w in ws.split(): semente_de.setdefault(w, cod)
EMO_VERBOS = set('temer recear amar adorar odiar detestar abominar desprezar'.split()) | {w for ws in EMO_VERB.values() for w in ws.split()}
def compativel(cod, classe, w):
    # emoção, sentidos do ambiente e juízo como verbo só nos verbos de emoção listados ("pesar" não é tristeza)
    if classe == 'V' and (cod.startswith('interiorizar.emocao') or cod.startswith('descrever.sensorial') or cod.startswith('avaliar') or cod.startswith('expor')):
        return w in EMO_VERBOS
    if classe in 'NAJ' and cod.split('.')[0] in ('representar', 'focalizar') and not cod.startswith('representar.gesto') and not cod.startswith('representar.fala'):
        return False
    return True
forte3 = set()
def n3_de(w, classe):
    for k, cand in enumerate((semente_de.get(w), _n3_de(w, classe), espalhado.get(w))):
        if cand and compativel(cand, classe, w):
            if k == 0: forte3.add(w)
            return cand
    return ''

def mundo_de(w):
    syns = syn_de.get(w)
    if not syns: return ''
    ordem = sorted(syns, key=lambda x: -sem[w][lexname.get(x, '')])
    for x in ordem:
        a = ancora(x)
        if a: return a
    ln = lexname.get(ordem[0], '')
    return PADRAO.get(ln, '')


# ---------- VERO ----------
VERBO_FLAGS = set('acdefghituw')
ent = {}
with open(f'{dic_dir}/index.dic', encoding='utf8') as f:
    next(f)
    for line in f:
        line = line.strip()
        if not line: continue
        w, _, fl = line.partition('/')
        ent[w] = fl

genero = {}
novos_pt = 0
MAPA_FLAG = lambda f: chr(0xE000 + ord(f))
cat_pt = {}
if ptpt_dir:
    CATS = {'nc': 'N', 'adj': 'A', 'a': 'A', 'v': 'V', 'adv': 'R', 'np': 'P'}
    with open(f'{ptpt_dir}/index.dic', encoding='utf8') as f:
        next(f)
        for line in f:
            corpo, _, morf = line.rstrip('\n').partition('\t')
            w, _, fl = corpo.strip().partition('/')
            if not w or not re.match(r"^[\wÀ-ÿ'-]+$", w): continue
            m = re.search(r'CAT=(\w+)', morf); cat = CATS.get(m.group(1)) if m else None
            if not cat: continue
            # forma verbal solta (não infinitivo) fica de fora: as regras já a geram a partir do verbo
            if cat == 'V' and not re.search(r'(ar|er|ir|or|ôr)$', w): continue
            g = re.search(r'G=([mf])\b', morf)
            fl2 = ''.join(MAPA_FLAG(x) for x in fl)
            variantes = [w] + re.findall(r'PREAO90=([^,\]]+)', morf)
            for v in variantes:
                if cat == 'N' and g: genero.setdefault(v, g.group(1))
                if v in ent:
                    if fl2 and fl2 not in ent[v]: ent[v] += fl2
                else:
                    ent[v] = fl2; cat_pt[v] = cat; novos_pt += 1
    print('do dicionário de Portugal: verbetes novos', novos_pt, 'gênero de', len(genero), 'nomes')

def ler_regras(aff, mapa=None):
    regras = {}; linhas = []
    for line in open(aff, encoding='utf8'):
        p = line.split()
        if len(p) == 4 and p[0] in ('SFX', 'PFX') and p[2] in ('Y', 'N'):
            fl = mapa(p[1]) if mapa else p[1]
            regras[fl] = {'tipo': p[0], 'cross': p[2] == 'Y', 'r': []}
            linhas.append(f'{p[0]} {fl} {p[2]} {p[3]}')
        elif len(p) >= 5 and p[0] in ('SFX', 'PFX'):
            fl = mapa(p[1]) if mapa else p[1]
            if fl not in regras: continue
            ad = p[3].split('/')[0]
            try: cond = re.compile(('^' if p[0] == 'PFX' else '') + p[4] + ('$' if p[0] == 'SFX' else ''))
            except re.error: continue
            regras[fl]['r'].append(('' if p[2] == '0' else p[2], '' if ad == '0' else ad, cond))
            linhas.append(f'{p[0]} {fl} {p[2]} {ad or "0"} {p[4]}')
    return regras, linhas

def contar_formas(regras, entradas):
    def aplica(w, f):
        g = regras[f]; out = []
        for st, ad, cond in g['r']:
            if not cond.search(w): continue
            if g['tipo'] == 'SFX':
                if st and not w.endswith(st): continue
                out.append(w[:len(w) - len(st)] + ad)
            else:
                if st and not w.startswith(st): continue
                out.append(ad + w[len(st):])
        return out
    formas = set()
    for w, fl in entradas.items():
        if 'ý' in fl: continue
        formas.add(w)
        fs = []
        for x in fl:
            if x in regras and regras[x]['tipo'] == 'SFX':
                for y in aplica(w, x): formas.add(y); fs.append((y, regras[x]['cross']))
        for x in fl:
            if x in regras and regras[x]['tipo'] == 'PFX':
                for y in aplica(w, x): formas.add(y)
                if regras[x]['cross']:
                    for (y, cr) in fs:
                        if cr:
                            for z in aplica(y, x): formas.add(z)
    return len(formas)

regras_br, linhas_br = ler_regras(f'{dic_dir}/index.aff')
regras_pt, linhas_pt = ler_regras(f'{ptpt_dir}/index.aff', MAPA_FLAG) if ptpt_dir else ({}, [])
total_formas = contar_formas({**regras_br, **regras_pt}, ent)
print('formas distintas geradas', total_formas)
import os
with open(os.path.join(os.path.dirname(saida), 'afixos.txt'), 'w', encoding='utf8') as fa:
    fa.write('#afixos-motor-narrativo 2\n#fontes VERO (LGPLv3/MPL) e dicionário de Portugal da UMinho (GPL/LGPL/MPL); marcas de Portugal em U+E000\n')
    fa.write('\n'.join(linhas_br + linhas_pt) + '\n')

def classe(w, fl):
    if w in cat_pt: return cat_pt[w]
    if w[:1].isupper(): return 'P'
    pw = pos_wn.get(w, set())
    if re.search(r'(ar|er|ir|or|ôr)$', w) and (set(fl) & VERBO_FLAGS or 'v' in pw): return 'V'
    if w.endswith('mente') and len(w) > 6: return 'R'
    if 'r' in pw and not pw - {'r'}: return 'R'
    if pw:
        if 'n' in pw and 'a' in pw: return 'J'
        if 'a' in pw: return 'A'
        if 'n' in pw: return 'N'
    if set(fl) & set('HIJK'): return 'A'
    if re.search(r'(ção|ções|dade|mento|ismo|ura|eza|agem|ância|ência|ude|ista|eiro|eira|ário|ária|or|ora)$', w): return 'N' if not re.search(r'(dor|dora)$', w) else 'J'
    if re.search(r'(oso|osa|ável|ível|ivo|iva|ico|ica|ado|ada|ido|ida|ento|enta|ante|ente|inte|al|il|ar)$', w): return 'A' if not w.endswith('ar') else 'N'
    if 'D' in fl or 'F' in fl: return 'J'
    return 'N'

saida_por = collections.defaultdict(dict)
mundo_por = {}
for w, fl in ent.items():
    c = classe(w, fl)
    s = sem.get(w)
    ln = ''
    if s:
        # lexname mais frequente compatível com a classe
        pref = {'V': 'verb.', 'N': 'noun.', 'A': 'adj.', 'J': 'noun.', 'R': 'adv.', 'P': 'noun.'}[c]
        cand = [(n, k) for k, n in s.items() if k.startswith(pref)] or [(n, k) for k, n in s.items()]
        cand.sort(reverse=True)
        ln = cand[0][1]
        if c == 'J':
            a = [k for k in s if k.startswith('adj.')]
            if not [k for k in s if k.startswith('noun.')] and a: ln = a[0]
    saida_por[c][w] = ln
    if c in 'NJP': mundo_por[w] = mundo_de(w)

# sentido por derivação quando o WordNet não tem a palavra (marcado com ~ no código)
DERIV = [
    (r'(ista|istas|ólogo|óloga|ógrafo|ógrafa|eiro|eira|dor|dora|triz|ante|ente|nauta|cida)$', {'N', 'J'}, 'noun.person'),
    (r'(aria|eria|ório|tório|douro|dromo|ódromo|teca|tério)$', {'N'}, 'noun.location'),
    (r'(ção|ções|mento|mentos|agem|ada|adas|ida|idas|ura|anço|ança)$', {'N'}, 'noun.act'),
    (r'(ite|ose|ia|ismo|ice)$', {'N'}, 'noun.state'),
    (r'(dade|dades|ez|eza|ezas|ura|ude|ância|ência)$', {'N'}, 'noun.attribute'),
    (r'(ense|enses|ano|ana|ês|esa|ino|ina|ita|eta|ota)$', {'A', 'J'}, 'adj.pert'),
    (r'(ear|ejar|izar|ificar|ecer|escer)$', {'V'}, 'verb.change'),
]
inferidos = 0
for c, d in saida_por.items():
    for w, ln in list(d.items()):
        if ln: continue
        for rx, cls, sx in DERIV:
            if c in cls and re.search(rx, w) and len(w) > 5:
                d[w] = sx + '~'; inferidos += 1; break
print('sentido por derivação', inferidos)

# palavras do WordNet que o VERO não tem (compostos sem hífen ficam de fora)
for w, pw in pos_wn.items():
    if w in ent or not re.match(r"^[a-zà-ÿ][a-zà-ÿ'-]+$", w): continue
    c = 'V' if 'v' in pw and re.search(r'(ar|er|ir|or)$', w) else 'J' if {'n', 'a'} <= pw else 'A' if 'a' in pw else 'R' if 'r' in pw else 'N'
    s = sem.get(w)
    saida_por[c][w] = s.most_common(1)[0][0] if s else ''
    if c in 'NJ': mundo_por[w] = mundo_de(w)

# códigos curtos para os lexnames
LN = sorted({v for d in saida_por.values() for v in d.values() if v})
MU = sorted({v for v in mundo_por.values() if v})
N3 = sorted(set(ANCORAS3.values()) | set(SEMENTES3.keys()) | set(EMO_VERB.keys()))
cont3 = collections.Counter()
codigo = {ln: i for i, ln in enumerate(LN)}

def b36(n):
    a = '0123456789abcdefghijklmnopqrstuvwxyz'
    return a[n] if n < 36 else 'z'

total = 0
with open(saida, 'w', encoding='utf8') as out:
    out.write('#lexico-motor-narrativo 2\n')
    out.write(f'#formas {total_formas}\n')
    out.write('#fontes VERO (LGPLv3/MPL) + OpenWordNet-PT (CC BY-SA 4.0)\n')
    out.write('#sentidos ' + ' '.join(LN) + '\n')
    out.write('#mundo ' + ' '.join(MU) + '\n')
    out.write('#narrativa ' + ' '.join(N3) + '\n')
    for c in 'VNAJRP':
        ws = sorted(saida_por[c])
        out.write(f'@{c} {len(ws)}\n')
        prev = ''
        for w in ws:
            k = 0
            while k < min(len(prev), len(w), 35) and prev[k] == w[k]: k += 1
            ln = saida_por[c][w]
            mu = mundo_por.get(w, '') if c in 'NJP' else ''
            fl = ''.join(ch for ch in ent.get(w, '') if ch != 'ý')
            n3 = n3_de(w, c)
            if n3: cont3[n3] += 1
            campos = [fl, format(codigo[ln], 'x') if ln else '', format(MU.index(mu), 'x') if mu else '', genero.get(w, ''), (format(N3.index(n3), 'x') + ('!' if w in forte3 else '')) if n3 else '']
            while campos and not campos[-1]: campos.pop()
            out.write(b36(k) + w[k:] + ''.join('\t' + x for x in campos) + '\n')
            prev = w
            total += 1
print('verbetes', total, {c: len(saida_por[c]) for c in 'VNAJRP'})
print('com lugar no mundo', sum(1 for v in mundo_por.values() if v), collections.Counter(v for v in mundo_por.values() if v).most_common(12))
print('terceiro nível', sum(cont3.values()), cont3.most_common(60))
print('com sentido', sum(1 for d in saida_por.values() for v in d.values() if v))
