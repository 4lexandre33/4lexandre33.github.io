# Ajudantes comuns para escrever lotes de franquias (programa CA). Texto escrito para o motor; fatos com fonte.
import json, sys
class Lote:
    def __init__(s, fid, sistema=None, fonte=None):
        s.fid=fid; s.sistema=sistema; s.fonte=fonte; s.d={k:[] for k in ['personagens','eventos','arcos','lugares','organizacoes','sistemas','especies','itens','glossario','gatilhos','entradas','regras']}; s.cosmo={'eras':[],'planos':[],'leis':[]}; s.fontes=[]; s.fem=set()
    def F(s,f): return [f or s.fonte] if isinstance(f or s.fonte,str) else list(f or s.fonte)
    def src(s,i,t,url): s.fontes.append({'id':i,'titulo':t,'url':url})
    def era(s,i,n,anc,o,d,f=None): s.cosmo['eras'].append({'id':i,'nome':n,'ancora':anc,'ordem':o,'descricao':d,'fontes':s.F(f)})
    def plano(s,i,n,d,f=None): s.cosmo['planos'].append({'id':i,'nome':n,'descricao':d,'fontes':s.F(f)})
    def lei(s,i,n,d,f=None): s.cosmo['leis'].append({'id':i,'nome':n,'descricao':d,'fontes':s.F(f)})
    def lugar(s,i,n,dentro=None,f=None,**k): s.d['lugares'].append({'id':i,'nome':n,**({'dentro':dentro} if dentro else {}),'fontes':s.F(f),**k})
    def org(s,i,n,sede=None,lid=None,f=None,**k): s.d['organizacoes'].append({'id':i,'nome':n,**({'sede':sede} if sede else {}),**({'lideres':lid} if lid else {}),'fontes':s.F(f),**k})
    def esp(s,i,n,d=None,f=None,**k): s.d['especies'].append({'id':i,'nome':n,**({'descricao':d} if d else {}),'fontes':s.F(f),**k})
    def sis(s,i,n,recurso,regras,limites=(),niveis=(),f=None): s.d['sistemas'].append({'id':i,'nome':n,'recurso':recurso,'regras':list(regras),'limites':list(limites),'niveis':list(niveis),'fontes':s.F(f)})
    def item(s,i,n,d,f=None): s.d['itens'].append({'id':i,'nome':n,'descricao':d,'fontes':s.F(f)})
    def termo(s,i,t,o,d,f=None): s.d['glossario'].append({'id':i,'termo':t,'original':o,'def':d,'fontes':s.F(f)})
    def p(s,i,n,papel,af=(),pod=(),fam=(),esp='humano',g=None,org=None,est=None,f=None,sis=None,**k):
        r={'id':i,'nome':n,'papel':papel,'especie':esp,'afiliacoes':[a if isinstance(a,dict) else {'org':a} for a in af],
           'poderes':[{'nome':x,'sistema':sis or s.sistema} if (sis or s.sistema) else {'nome':x} for x in pod],
           'familia':[{'rel':r_,'id':x} if not x.startswith('~') else {'rel':r_,'nome':x[1:]} for r_,x in fam],'fontes':s.F(f)}
        if g: r['genero']=g
        if org: r['origem']=org
        if est: r['estreia']=est
        r.update(k); s.d['personagens'].append(r)
    def arco(s,i,n,o,obra,evs,f=None,**k): s.d['arcos'].append({'id':i,'nome':n,'ordem':o,'obra':obra,'eventos':list(evs),'fontes':s.F(f),**k})
    def ev(s,i,t,o,era,arco=None,part=(),lugar=None,causas=(),gat=(),muda=(),f=None,**k):
        r={'id':i,'titulo':t,'ordem':o,'era':era,'participantes':list(part),'causas':list(causas),'gatilhos':[g if (':' in g or not g.startswith('@')) else s.fid+':'+g[1:] for g in gat],
           'muda':[{'personagem':m[0],'campo':m[1],'valor':m[2],**({'sai':True} if len(m)>3 and m[3] else {})} for m in muda],'fontes':s.F(f)}
        if arco: r['arco']=arco
        if lugar: r['lugar']=lugar
        r.update(k); s.d['eventos'].append(r)
    def gat(s,i,n,niv,d,pais,ex=(),f=None): s.d['gatilhos'].append({'id':s.fid+':'+i,'nivel':niv,'universo':s.fid,'nome':n,'def':d,'pais':[x if not x.startswith('@') else s.fid+':'+x[1:] for x in pais],'exemplos':list(ex),'fontes':s.F(f)})
    def entrada(s,i,n,modos,quando,corpo=None,f=None,**k): s.d['entradas'].append({'id':i,'nome':n,'modos':list(modos),'quando':quando,**({'corpo':corpo} if corpo else {}),'fontes':s.F(f),**k})
    def regra(s,i,resposta,f=None,sistemas=(),**k):
        r={'id':i,'resposta':resposta,'fontes':s.F(f)}
        if sistemas: r['sistemas']=list(sistemas)
        r.update(k); s.d['regras'].append(r)
    def gravar(s,franquia):
        # arcos: eventos com arco entram na lista do arco
        for a in s.d['arcos']:
            for e in s.d['eventos']:
                if e.get('arco')==a['id'] and e['id'] not in a['eventos']: a['eventos'].append(e['id'])
        for p in s.d['personagens']:
            if 'genero' not in p: p['genero']='f' if p['id'] in s.fem else 'm'
        # regras do mundo (programa CB): canone/regras/<id>.json, com fontes próprias, entra no lote da franquia
        import os
        rp=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','regras',s.fid+'.json')
        if os.path.exists(rp):
            R=json.load(open(rp)); ids={f['id'] for f in s.fontes}
            s.fontes+= [f for f in R.get('fontes',[]) if f['id'] not in ids]; s.d['regras']+=R['regras']
        # mangá (CB-F03): canone/mangas/<id>.json acrescenta a continuidade do mangá, com obra, fontes e eventos próprios
        mp=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','mangas',s.fid+'.json')
        if os.path.exists(mp):
            Mg=json.load(open(mp)); ids={f['id'] for f in s.fontes}
            s.fontes+= [f for f in Mg.get('fontes',[]) if f['id'] not in ids]
            franquia.setdefault('obras',[]); franquia.setdefault('continuidades',[])
            franquia['obras']+= [o for o in Mg['obras'] if o['id'] not in {x['id'] for x in franquia['obras']}]
            franquia['continuidades']+= [c for c in Mg['continuidades'] if c['id'] not in {x['id'] for x in franquia['continuidades']}]
            s.d['eventos']+= Mg.get('eventos',[])
        lote={'franquia':franquia,'fontes':s.fontes,'cosmologia':s.cosmo,**s.d}
        json.dump(lote,open(sys.argv[1],'w'),ensure_ascii=False,indent=1); print(len(s.d['personagens']),len(s.d['eventos']),len(s.d['arcos']))
