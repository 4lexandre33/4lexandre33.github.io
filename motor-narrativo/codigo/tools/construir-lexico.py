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
        if p == 'n': syn_de[w].append(syn)

# ---------- hiperônimos: subtipo do catálogo do mundo ----------
pais = collections.defaultdict(set)
texto_rel = open(f'{own_dir}/data/own-en-relations.ttl', encoding='utf8').read()
for st in texto_rel.split(' .\n'):
    st = st.strip()
    m = re.match(r'own-en:synset-(\d{8}-n) ', st)
    if not m: continue
    suj = m.group(1)
    for parte in st[m.end():].split(' ;'):
        parte = parte.strip()
        pm = re.match(r'owns:(\w+) (.*)', parte, re.S)
        if not pm: continue
        objs = re.findall(r'synset-(\d{8}-n)', pm.group(2))
        if pm.group(1) in ('hyponymOf', 'instanceOf'):
            for o in objs: pais[suj].add(o)
        elif pm.group(1) in ('hypernymOf', 'hasInstance'):
            for o in objs: pais[o].add(suj)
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
def mundo_de(w):
    syns = syn_de.get(w)
    if not syns: return ''
    ordem = sorted(syns, key=lambda x: -sem[w][lexname.get(x, '')])
    for x in ordem:
        a = ancora(x)
        if a: return a
    ln = lexname.get(ordem[0], '')
    return PADRAO.get(ln, '')

# ---------- formas flexionadas: quantas o dicionário gera com as regras de afixo ----------
def contar_formas():
    regras = {}
    for line in open(f'{dic_dir}/index.aff', encoding='utf8'):
        p = line.split()
        if len(p) == 4 and p[0] in ('SFX', 'PFX') and p[2] in ('Y', 'N'):
            regras[p[1]] = {'tipo': p[0], 'cross': p[2] == 'Y', 'r': []}
        elif len(p) >= 5 and p[0] in ('SFX', 'PFX') and p[1] in regras:
            regras[p[1]]['r'].append(('' if p[2] == '0' else p[2], '' if p[3] == '0' else p[3], re.compile(('^' if p[0] == 'PFX' else '') + p[4] + ('$' if p[0] == 'SFX' else ''))))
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
    with open(f'{dic_dir}/index.dic', encoding='utf8') as f:
        next(f)
        for line in f:
            w, _, fl = line.strip().partition('/')
            if not w or 'ý' in fl: continue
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
total_formas = contar_formas()
print('formas distintas geradas', total_formas)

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

def classe(w, fl):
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
            campos = [fl, format(codigo[ln], 'x') if ln else '', format(MU.index(mu), 'x') if mu else '']
            while campos and not campos[-1]: campos.pop()
            out.write(b36(k) + w[k:] + ''.join('\t' + x for x in campos) + '\n')
            prev = w
            total += 1
print('verbetes', total, {c: len(saida_por[c]) for c in 'VNAJRP'})
print('com lugar no mundo', sum(1 for v in mundo_por.values() if v), collections.Counter(v for v in mundo_por.values() if v).most_common(12))
print('com sentido', sum(1 for d in saida_por.values() for v in d.values() if v))
