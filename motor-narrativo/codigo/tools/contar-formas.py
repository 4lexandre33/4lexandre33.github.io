#!/usr/bin/env python3
"""
Conta as palavras distintas que o motor reconhece:
  1. as formas que as regras de flexão geram a partir dos verbetes (lexico/lexico.txt + lexico/afixos.txt);
  2. as formas verbais com pronome átono colado (ênclise e mesóclise), que o português escrito usa:
     "deu-lho", "fazê-lo", "amamo-nos", "dão-no", "dir-te-ia", "amá-lo-ei", "entregou-se-lhe".
Cada forma é reduzida a um número (hash de 64 bits) e as repetidas são descontadas.
Uso: python3 tools/contar-formas.py lexico/ [amostra.txt]
Escreve a contagem em lexico/formas.txt e, se pedido, 20 mil formas com pronome sorteadas para conferir.
"""
import re, sys, random, collections
import numpy as np

pasta = sys.argv[1].rstrip('/')
saida_amostra = sys.argv[2] if len(sys.argv) > 2 else None

# ---------- léxico e regras ----------
ent = {}; classe_de = {}
classe = 'N'; prev = ''
for l in open(f'{pasta}/lexico.txt', encoding='utf8'):
    l = l.rstrip('\n')
    if not l or l[0] == '#': continue
    if l[0] == '@': classe = l[1]; prev = ''; continue
    c = l.split('\t')
    w = prev[:int(c[0][0], 36)] + c[0][1:]; prev = w
    ent[w] = c[1] if len(c) > 1 else ''
    classe_de[w] = classe
regras = {}
for l in open(f'{pasta}/afixos.txt', encoding='utf8'):
    p = l.split()
    if not p or p[0] not in ('SFX', 'PFX'): continue
    if len(p) == 4 and p[2] in 'YN': regras[p[1]] = {'tipo': p[0], 'cross': p[2] == 'Y', 'r': []}; continue
    if len(p) >= 5 and p[1] in regras:
        try: cond = re.compile(('^' if p[0] == 'PFX' else '') + p[4] + ('$' if p[0] == 'SFX' else ''))
        except re.error: continue
        regras[p[1]]['r'].append(('' if p[2] == '0' else p[2], '' if p[3] == '0' else p[3], cond))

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

hashes = []
buf = []
def guarda(s):
    buf.append(hash(s))
    if len(buf) >= 2_000_000:
        hashes.append(np.unique(np.array(buf, dtype=np.int64))); buf.clear()

# ---------- 1. formas das regras ----------
CONJ = set('acdefghituw')
TERM = set()
for s_ in ('o as a amos ais am ei aste ou astes aram ava avas ávamos áveis avam ara aras áramos áreis arei arás ará aremos areis arão aria arias aríamos aríeis ariam e es emos eis em asse asses ássemos ásseis assem ar ares armos ardes arem ando',
           'o es e emos eis em i este eu estes eram ia ias íamos íeis iam era eras êramos êreis erei erás erá eremos ereis erão eria erias eríamos eríeis eriam a as amos ais am esse esses êssemos êsseis essem er eres ermos erdes erem endo',
           'o es e imos is em i iste iu istes iram ia ias íamos íeis iam ira iras íramos íreis irei irás irá iremos ireis irão iria irias iríamos iríeis iriam a as amos ais am isse isses íssemos ísseis issem ir ires irmos irdes irem indo'):
    TERM.update(s_.split())
bases_verbais = collections.defaultdict(set)
prefixados = collections.defaultdict(set)
n1 = 0
for w, fl in ent.items():
    guarda(w)
    fs = []
    for x in fl:
        if x in regras and regras[x]['tipo'] == 'SFX':
            for y in aplica(w, x):
                guarda(y); fs.append((y, regras[x]['cross']))
                # base para os pronomes: forma conjugada simples de um verbo
                if classe_de.get(w) == 'V' and '-' not in y and (x in CONJ or x >= '\ue000') and any(y.endswith(t) for t in TERM):
                    if not re.search(r'(ado|ada|ados|adas|ido|ida|idos|idas|íssim[oa]s?)$', y): bases_verbais[w].add(y)
    for x in fl:
        if x in regras and regras[x]['tipo'] == 'PFX':
            for y in aplica(w, x): guarda(y)
            if regras[x]['cross']:
                for (y, cr) in fs:
                    if cr:
                        for z in aplica(y, x):
                            guarda(z)
                            # verbo com prefixo ("reabriu", "desfez") também recebe pronome
                            if classe_de.get(w) == 'V' and y in bases_verbais[w]: prefixados[w].add(z)
    if classe_de.get(w) == 'V' and re.search(r'(ar|er|ir|or|ôr)$', w): bases_verbais[w].add(w)

# ---------- 2. pronomes colados ----------
CLUS_O = ['o', 'a', 'os', 'as']
CLUS = ['me', 'te', 'se', 'lhe', 'nos', 'vos', 'lhes', 'mo', 'ma', 'mos', 'mas', 'to', 'ta', 'tos', 'tas', 'lho', 'lha', 'lhos', 'lhas',
        'no-lo', 'no-la', 'no-los', 'no-las', 'vo-lo', 'vo-la', 'vo-los', 'vo-las', 'se-me', 'se-te', 'se-lhe', 'se-nos', 'se-vos', 'se-lhes']
ACENTO = {'a': 'á', 'e': 'ê', 'o': 'ô', 'i': 'i', 'u': 'u', 'ô': 'ô', 'á': 'á', 'ê': 'ê'}
def com_o(b, c):
    if b.endswith('r'):
        st = b[:-1]
        return st[:-1] + ACENTO.get(st[-1], st[-1]) + '-l' + c if st else None
    if b.endswith('z'):
        st = b[:-1]
        return st[:-1] + ACENTO.get(st[-1], st[-1]) + '-l' + c if len(b) <= 4 else st + '-l' + c
    if b.endswith('s'):
        return b[:-1] + '-l' + c
    if b.endswith('m') or b.endswith('ão') or b.endswith('õe'):
        return b + '-n' + c
    return b + '-' + c
def encl(b, c):
    if c == 'nos' and b.endswith('mos'): return b[:-1] + '-nos'
    return b + '-' + c
FUT = ['ei', 'ás', 'á', 'emos', 'eis', 'ão', 'ia', 'ias', 'íamos', 'íeis', 'iam']
RAIZ_FUT = {'fazer': 'far', 'dizer': 'dir', 'trazer': 'trar'}
amostra = []
random.seed(11)
def amostrar(s, base, lema):
    if len(amostra) < 20000: amostra.append((s, lema))
    elif random.random() < 0.0004: amostra[random.randrange(20000)] = (s, lema)
nverbos = 0
for lema, bases in bases_verbais.items():
    nverbos += 1
    for b in bases | prefixados.get(lema, set()):
        for c in CLUS_O:
            s_ = com_o(b, c)
            if s_: guarda(s_); amostrar(s_, b, lema)
        for c in CLUS:
            s_ = encl(b, c); guarda(s_); amostrar(s_, b, lema)
    # mesóclise: futuro e condicional
    m = re.match(r'^(.*)(ar|er|ir|or|ôr)$', lema)
    if m:
        r = RAIZ_FUT.get(lema, lema)
        r_o = r[:-2] + ACENTO.get(r[-2], r[-2]) if r.endswith('r') else r
        for t in FUT:
            for c in CLUS_O:
                s_ = f'{r_o}-l{c}-{t}'; guarda(s_); amostrar(s_, r + t, lema)
            for c in CLUS:
                s_ = f'{r}-{c}-{t}'; guarda(s_); amostrar(s_, r + t, lema)
# ---------- 3. grau produtivo: diminutivo, aumentativo e superlativo dos nomes que o dicionário não flexiona em grau ----------
GRAU_FLAGS = set('HIOPQRSTUVW67')
amostra_grau = []
for w, fl in ent.items():
    c = classe_de.get(w)
    if c not in ('N', 'A', 'J') or len(w) < 4 or not re.match(r'^[a-zà-ÿ]+$', w) or set(fl) & GRAU_FLAGS: continue
    if w.endswith('o') or w.endswith('a'):
        st = w[:-1]
        novas = [st + x for x in ('inho', 'inha', 'inhos', 'inhas', 'ão', 'ões', 'ona', 'onas')]
        if c in ('A', 'J'): novas += [st + x for x in ('íssimo', 'íssima', 'íssimos', 'íssimas')]
    elif re.search(r'[eérlsnzmuiã]$', w):
        novas = [w + x for x in ('zinho', 'zinha', 'zinhos', 'zinhas', 'zão', 'zões')]
    else:
        continue
    for x in novas:
        guarda(x)
        if len(amostra_grau) < 5000: amostra_grau.append((x, w))
        elif random.random() < 0.0005: amostra_grau[random.randrange(5000)] = (x, w)

if buf: hashes.append(np.unique(np.array(buf, dtype=np.int64))); buf.clear()
tudo = np.unique(np.concatenate(hashes))
print('verbos com pronome', nverbos, 'palavras distintas', len(tudo))
open(f'{pasta}/formas.txt', 'w').write(f'{len(tudo)}\n')
# grava o total no cabeçalho do léxico, para o motor mostrar
linhas = open(f'{pasta}/lexico.txt', encoding='utf8').read().split('\n')
linhas = [l for l in linhas if not l.startswith('#formas_total ')]
linhas.insert(2, f'#formas_total {len(tudo)}')
open(f'{pasta}/lexico.txt', 'w', encoding='utf8').write('\n'.join(linhas))
if saida_amostra:
    with open(saida_amostra, 'w', encoding='utf8') as f:
        for s_, lema in amostra: f.write(f'{s_}\t{lema}\n')
    with open(saida_amostra.replace('.txt', '-grau.txt'), 'w', encoding='utf8') as f:
        for s_, lema in amostra_grau: f.write(f'{s_}\t{lema}\n')
