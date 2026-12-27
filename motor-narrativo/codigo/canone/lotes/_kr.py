# Ajudante dos lotes de Kamen Rider (programa CB, D15–D52). Cada série é uma franquia própria, membro do grupo
# canone/grupos/kamen-rider.json. Este módulo monta o lote a partir de uma descrição compacta da série:
# elementos comuns da franquia (glossário, espécie humana, era antes da obra) vêm da página geral da Wikipedia.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
KR = 'wp-kamen-rider'
KR_URL = ('Kamen Rider — Wikipedia', 'https://en.wikipedia.org/wiki/Kamen_Rider')
ERAS_KR = {'showa': 'Era Showa (1971–1989)', 'heisei': 'Era Heisei (2000–2019)', 'reiwa': 'Era Reiwa (desde 2019)'}
TERMOS_KR = [
 ('henshin', 'henshin', 'Henshin!', 'o grito de transformação do Rider'),
 ('driver', 'Driver', 'Driver', 'o cinto de transformação'),
 ('rider-kick', 'Rider Kick', 'Rider Kick', 'o chute voador que finaliza a luta'),
 ('rider-machine', 'Rider Machine', 'Rider Machine', 'o veículo do Rider, em geral uma moto'),
 ('kaijin', 'kaijin', 'kaijin', 'monstro criado em geral por uma organização do mal'),
 ('monstro-semana', 'monstro da semana', 'monster of the week', 'a estrutura de episódios com um inimigo por vez'),
 ('tokusatsu', 'tokusatsu', 'tokusatsu', 'gênero japonês de efeitos especiais ao vivo'),
 ('toei', 'Toei', 'Toei', 'a produtora das séries'),
 ('ishinomori', 'Shotaro Ishinomori', 'Shotaro Ishinomori', 'o criador da franquia'),
]

class KRL(Lote):
    """Lote de uma série de Kamen Rider. `fonte` é o id da página da série; a página geral entra sempre."""
    def __init__(s, fid, nome, fonte, url, titulo, era_kr, anos):
        super().__init__(fid, 'poderes-' + fid, fonte)
        s.nome_serie, s.era_kr, s.anos = nome, era_kr, anos
        s.src(fonte, titulo, url); s.src(KR, *KR_URL)
        s.era('era-antes', 'Antes da série', 'antes-da-obra', 0, 'o mundo antes de o primeiro Rider da série surgir', fonte)
        s.era('era-serie', nome + ' (' + anos + ')', 'obra', 1, 'os acontecimentos da série', fonte)
        s.esp('humano', 'humano', None, KR)
        s._termos_kr = True
    def termos(s, lista, f=None):
        for i, t, o, d in lista: s.termo(i, t, o, d, f)
    def elenco(s, lista, f=None):
        """lista de (id, nome, papel, [orgs], espécie|None)."""
        for x in lista:
            i, n, pap, af = x[:4]; esp = x[4] if len(x) > 4 and x[4] else 'humano'
            s.p(i, n, pap, af, [], esp=esp, f=f)
    def linha(s, arco_nome, evs, f=None, inicio=10, obra=None):
        """evs: (id, texto, [part], [gatilhos], lugar|None, [muda]|None). Encadeia as causas na ordem."""
        ant = None; ids = []
        for k, e in enumerate(evs):
            i, t, part, gat = e[:4]; lugar = e[4] if len(e) > 4 else None; muda = e[5] if len(e) > 5 and e[5] else ()
            s.ev(i, t, inicio + k, 'era-serie', 'arco-' + s.fid, list(part), lugar, causas=[ant] if ant else [], gat=list(gat), muda=list(muda), f=f)
            ant = i; ids.append(i)
        s.arco('arco-' + s.fid, arco_nome, 1, obra or s.fid, [], f=f)
        return ids
    def fechar(s, criadores=('Shotaro Ishinomori', 'Toei'), nota=None, cont_extra=(), tipo='tokusatsu', generos=('tokusatsu', 'super-herois', 'acao')):
        for i, t, o, d in TERMOS_KR: s.termo('kr-' + i, t, o, d, KR)
        n = len(s.d['personagens']) if 'personagens' in s.d else None
        obras = [{'id': s.fid, 'titulo': s.nome_serie, 'tipo': tipo, 'anos': s.anos, 'cont': 'serie'}] + [o for o, _ in cont_extra]
        conts = [{'id': 'serie', 'nome': s.nome_serie, 'canonicidade': 'principal'}] + [c for _, c in cont_extra]
        s.gravar({'id': s.fid, 'formato': 1, 'nome': s.nome_serie, 'criadores': list(criadores), 'generos': list(generos), 'tags': ['kamen-rider', s.era_kr],
                  'grupo': 'kamen-rider', 'obras': obras, 'continuidades': conts,
                  'referencias': {'arcos': [a['nome'] for a in s.d['arcos']], 'fonte': s.fonte, 'personagensNomeados': s._nomeados, 'personagensNomeadosNota': nota or 'personagens citados na página da série'}})
    def nomeados(s, n): s._nomeados = n

def regras(L, d, f):
    """d: {pergunta: resposta}; as duas primeiras ligam ao sistema de poderes da série."""
    for i, r in d.items(): L.regra(i, r, f, ['poderes-' + L.fid] if i in ('sobrenatural', 'fonte-do-poder') else ())
def lugares(L, nomes, f):
    import re
    for n in nomes: L.lugar(re.sub(r'[^a-z0-9]+', '-', n.lower().translate(str.maketrans('áàâãéêíóôõúçō', 'aaaaeeiooouco'))).strip('-'), n, f=f)
