#!/usr/bin/env python3
"""
Constrói lexico/relacoes.txt: relações de sentido entre palavras do português, do OpenWordNet-PT (CC BY-SA 4.0).
Uso: python3 tools/construir-relacoes.py <pasta-do-openWordnet-PT> <saida>

Para cada palavra (forma de dicionário):
  S sinônimos (mesmo conceito)          A antônimos
  G mais gerais (hiperônimos)            E mais específicos (hipônimos)
  P partes (merônimos)                   T todo de que faz parte (holônimos)
  M grupo de que faz parte (matilha)     N membros (de um grupo)
  C causa ou implica (verbos: matar → morrer)
  V parecidos (adjetivos: similarTo)     X sentido (lexname) de cada conceito, para escolher pelo contexto
Formato: uma lista de palavras (#palavras) e, por linha, "<id>\t<tipo>:<ids separados por ,>\t...",
com ids em base 36 para o arquivo ficar pequeno.
"""
import re, sys, collections
own, saida = sys.argv[1], sys.argv[2]
D = f'{own}/data'

label = collections.defaultdict(list)
cur = None
syn_ws = collections.defaultdict(list)
with open(f'{D}/own-pt-wordsenses.ttl', encoding='utf8') as f:
    for line in f:
        m = re.match(r'own-pt:wordsense-((\d{8}-[nvars])-\d+) a', line)
        if m: cur = m.group(1); continue
        m = re.search(r'rdfs:label "([^"]+)"@pt', line)
        if m and cur:
            w = m.group(1).strip()
            if w[:1].islower() or len(w) > 1 and not w[1:].islower(): w = w.lower() if w[:1].islower() else w
            label[cur] = w
            syn_ws[cur.rsplit('-', 1)[0]].append(cur)
            cur = None

lexname = {}
with open(f'{D}/own-en-synsets.ttl', encoding='utf8') as f:
    cs = None
    for line in f:
        m = re.match(r'own-en:synset-(\d{8}-[nvars]) a', line)
        if m: cs = m.group(1); continue
        m = re.search(r'owns:lexicographerFile "([^"]+)"', line)
        if m and cs: lexname[cs] = m.group(1)

def palavras(syn):
    return [label[w] for w in syn_ws.get(syn, []) if w in label and ' ' not in label[w] and len(label[w]) > 1]

rel = collections.defaultdict(lambda: collections.defaultdict(set))  # synset -> tipo -> synsets
ant = collections.defaultdict(set)  # wordsense -> wordsenses
texto = open(f'{D}/own-pt-relations.ttl', encoding='utf8').read()
MAPA = {'hyponymOf': ('G', False), 'hypernymOf': ('E', False), 'instanceOf': ('G', False), 'hasInstance': ('E', False),
        'partHolonymOf': ('T', False), 'partMeronymOf': ('P', False), 'substanceHolonymOf': ('T', False), 'substanceMeronymOf': ('P', False),
        'memberHolonymOf': ('M', False), 'memberMeronymOf': ('N', False), 'causes': ('C', False), 'entails': ('C', False),
        'similarTo': ('V', False), 'sameVerbGroupAs': ('V', False), 'seeAlso': ('V', False)}
for st in texto.split(' .\n'):
    st = st.strip()
    m = re.match(r'own-pt:(synset|wordsense)-(\S+) ', st)
    if not m: continue
    kind, suj = m.groups()
    for parte in st[m.end():].split(' ;'):
        pm = re.match(r'\s*owns:(\w+) (.*)', parte, re.S)
        if not pm: continue
        pred = pm.group(1)
        if kind == 'wordsense' and pred == 'antonymOf':
            for o in re.findall(r'wordsense-(\S+?)(?=[\s,;.]|$)', pm.group(2)): ant[suj].add(o)
        elif kind == 'synset' and pred in MAPA:
            t, _ = MAPA[pred]
            for o in re.findall(r'synset-(\d{8}-[nvars])', pm.group(2)): rel[suj][t].add(o)
del texto
# antônimos do WordNet em inglês, por conceito: a palavra portuguesa herda o antônimo do conceito
ant_syn = collections.defaultdict(set)
for line in open(f'{D}/own-en-relations.ttl', encoding='utf8'):
    if 'antonymOf' not in line: continue
    m = re.match(r'own-en:wordsense-(\d{8}-[nvars])-\d+ owns:antonymOf (.*)', line)
    if not m: continue
    for o in re.findall(r'wordsense-(\d{8}-[nvars])-\d+', m.group(2)): ant_syn[m.group(1)].add(o)

# palavra -> synsets na ordem em que aparecem
syns_de = collections.defaultdict(list)
for syn, wss in syn_ws.items():
    for ws in wss:
        w = label.get(ws)
        if w and ' ' not in w: syns_de[w].append(syn)

LIM = {'S': 10, 'A': 5, 'G': 4, 'E': 16, 'P': 8, 'T': 4, 'M': 4, 'N': 8, 'C': 4, 'V': 8}
saida_rel = {}
for w, syns in syns_de.items():
    # sentido mais frequente da palavra primeiro (mais conceitos com o mesmo lexname)
    cont = collections.Counter(lexname.get(s, '') for s in syns)
    syns = sorted(dict.fromkeys(syns), key=lambda s: -cont[lexname.get(s, '')])
    r = collections.OrderedDict((k, []) for k in 'SAGEPTMNCV')
    def put(t, ws):
        for x in ws:
            if x != w and x not in r[t] and len(r[t]) < LIM[t]: r[t].append(x)
    pos_dom = syns[0][-1] if syns else 'n'
    pos_dom = 'a' if pos_dom == 's' else pos_dom
    for s in syns:
        p = 'a' if s[-1] == 's' else s[-1]
        mesmo = p == pos_dom
        if mesmo: put('S', palavras(s))
        for t, alvos in rel.get(s, {}).items():
            if not mesmo and t in 'SGECV': continue
            for a in alvos: put(t, palavras(a))
        if mesmo:
            for o in ant_syn.get(s, ()): put('A', palavras(o))
        for ws in syn_ws.get(s, []):
            if label.get(ws) == w:
                for o in ant.get(ws, ()):
                    if o in label and ' ' not in label[o]: put('A', [label[o]])
    r['X'] = sorted({lexname.get(s, '') for s in syns if lexname.get(s)}, key=lambda l: -cont[l])[:4]
    if any(r[k] for k in 'SAGEPTMNCV'): saida_rel[w] = r

vocab = sorted({w for w in saida_rel} | {x for r in saida_rel.values() for k, v in r.items() if k != 'X' for x in v})
idx = {w: i for i, w in enumerate(vocab)}
def b36(n):
    s = ''; a = '0123456789abcdefghijklmnopqrstuvwxyz'
    while True:
        s = a[n % 36] + s; n //= 36
        if not n: return s
with open(saida, 'w', encoding='utf8') as out:
    out.write('#relacoes-motor-narrativo 1\n#fonte OpenWordNet-PT (CC BY-SA 4.0)\n')
    out.write('#palavras ' + str(len(vocab)) + '\n')
    for w in vocab: out.write(w + '\n')
    out.write('#relacoes ' + str(len(saida_rel)) + '\n')
    for w in sorted(saida_rel, key=lambda x: idx[x]):
        r = saida_rel[w]
        campos = [b36(idx[w])]
        for k in 'SAGEPTMNCV':
            if r[k]: campos.append(k + ':' + ','.join(b36(idx[x]) for x in r[k]))
        if r['X']: campos.append('X:' + ','.join(r['X']))
        out.write('\t'.join(campos) + '\n')
tot = collections.Counter()
for r in saida_rel.values():
    for k in 'SAGEPTMNCV':
        tot[k] += len(r[k])
print('palavras com relações', len(saida_rel), 'vocabulário', len(vocab), dict(tot), 'total', sum(tot.values()))
