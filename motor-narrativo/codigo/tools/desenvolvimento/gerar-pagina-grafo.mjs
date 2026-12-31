/** Gera docs/desenvolvimento/GRAFO_TAREFAS.html: página única e interativa do grafo de tarefas (filtros, prontas,
 * caminho crítico, vizinhança de dependências e todos os campos da seção 6). Lê só os JSON do grafo. */
import { writeFileSync } from 'node:fs';
import { carregar, D, prontas, caminhoCritico, FEITOS } from './lib-grafo.mjs';
const { G, R, porId } = carregar();
const req = Object.fromEntries(R.map((r) => [r.id, r.titulo]));
const pr = new Set(prontas(porId).map((t) => t.id));
let cc = []; try { cc = caminhoCritico(porId)?.c || caminhoCritico(porId) || []; } catch { cc = []; }
const campos = ['id', 'programa', 'refPrompt', 'origem', 'onda', 'legado', 'fase', 'titulo', 'descricao', 'categoria', 'tipo', 'prioridade', 'estado', 'pai', 'dependencias', 'subtarefas', 'requisitos', 'invariantes', 'criteriosAceitacao', 'testesObrigatorios', 'evidencias', 'riscos', 'migracao', 'rollback', 'estimativaComplexidade', 'arquivosAfetados', 'classificacaoAuditoria', 'notas'];
const T = G.tarefas.map((t) => Object.fromEntries(campos.filter((c) => t[c] !== undefined).map((c) => [c, t[c]])));
const satisf = R.filter((r) => r.tarefas.every((x) => FEITOS.has(porId.get(x)?.estado))).length;
const reqPorProg = {}; for (const prog of [...new Set(G.tarefas.map((t) => t.programa || 'V6'))]) { const ids = new Set(G.tarefas.filter((t) => (t.programa || 'V6') === prog).map((t) => t.id)); const rs = R.filter((r) => r.tarefas.some((x) => ids.has(x))); reqPorProg[prog] = [rs.filter((r) => r.tarefas.every((x) => FEITOS.has(porId.get(x)?.estado))).length, rs.length]; }
const dados = { reqPorProg, gerado: new Date().toISOString().slice(0, 10), tarefas: T, req, prontas: [...pr], critico: Array.isArray(cc) ? cc : [], requisitos: R.length, satisfeitos: satisf };
const json = JSON.stringify(dados).replace(/</g, '\\u003c');

const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Grafo de tarefas — Motor narrativo</title>
<style>
:root{--bg:#f6f4ef;--pa:#fffdf8;--tx:#24211c;--mu:#6d665b;--li:#e2ddd2;--ac:#7a4b1f;--ok:#2f7d4a;--imp:#2b5fa8;--and:#a86d00;--pen:#8a8478;--blq:#b23a3a;--sel:#f1e6d4}
@media (prefers-color-scheme:dark){:root{--bg:#16150f;--pa:#1f1d17;--tx:#ece6da;--mu:#a59d8e;--li:#38342b;--ac:#e0a86a;--ok:#5fc283;--imp:#7aa7ef;--and:#e6b04a;--pen:#9a9384;--blq:#ef7b7b;--sel:#3a3123}}
*{box-sizing:border-box}body{margin:0;font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--tx)}
header{padding:18px 22px 10px;border-bottom:1px solid var(--li)}h1{font:600 21px/1.2 Georgia,serif;margin:0 0 4px}.sub{color:var(--mu);font-size:13px}
.kpis{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.kpi{background:var(--pa);border:1px solid var(--li);border-radius:8px;padding:8px 12px;min-width:120px}.kpi b{display:block;font-size:19px}.kpi span{color:var(--mu);font-size:12px}
.bar{height:6px;background:var(--li);border-radius:3px;overflow:hidden;margin-top:6px}.bar i{display:block;height:100%;background:var(--ok)}
.ctl{display:flex;gap:8px;flex-wrap:wrap;padding:10px 22px;border-bottom:1px solid var(--li);align-items:center;position:sticky;top:0;background:var(--bg);z-index:2}
input,select,button{font:inherit;color:inherit;background:var(--pa);border:1px solid var(--li);border-radius:6px;padding:6px 9px}button{cursor:pointer}button.on{background:var(--sel);border-color:var(--ac)}
main{display:grid;grid-template-columns:minmax(320px,1fr) minmax(360px,1.15fr);gap:0;height:calc(100vh - 205px)}@media (max-width:860px){main{grid-template-columns:1fr;height:auto}}
#lista{overflow:auto;padding:8px 14px 40px;border-right:1px solid var(--li)}#det{overflow:auto;padding:16px 22px 40px}
.fase{margin:14px 0 4px;font:600 13px system-ui;color:var(--mu);text-transform:uppercase;letter-spacing:.05em;display:flex;justify-content:space-between}
.t{display:flex;gap:8px;align-items:baseline;padding:5px 8px;border-radius:6px;cursor:pointer}.t:hover{background:var(--sel)}.t.sel{background:var(--sel);outline:1px solid var(--ac)}
.t.sub{margin-left:18px;font-size:13px}.t.cor{margin-left:18px;font-size:13px;font-style:italic}
.id{font:12px ui-monospace,Menlo,monospace;color:var(--mu);white-space:nowrap}.dot{width:9px;height:9px;border-radius:50%;flex:none;transform:translateY(1px)}
.st-concluida{background:var(--ok)}.st-implementada,.st-integrada,.st-validada,.st-em_validacao{background:var(--imp)}.st-em_implementacao{background:var(--and)}.st-pendente,.st-pronta{background:var(--pen)}.st-bloqueada,.st-reaberta,.st-regressao_detectada,.st-falhou{background:var(--blq)}
.tag{font-size:11px;border:1px solid var(--li);border-radius:10px;padding:0 6px;color:var(--mu);white-space:nowrap}.tag.pr{border-color:var(--ok);color:var(--ok)}.tag.cc{border-color:var(--blq);color:var(--blq)}
#det h2{font:600 19px/1.25 Georgia,serif;margin:4px 0 6px}#det h3{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--mu);margin:16px 0 5px}
#det ul{margin:0;padding-left:18px}#det li{margin:2px 0}.lk{color:var(--ac);cursor:pointer;text-decoration:underline dotted}
.meta{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}code{font:12px ui-monospace,Menlo,monospace;background:var(--pa);border:1px solid var(--li);border-radius:4px;padding:1px 4px}
svg text{font:11px system-ui;fill:var(--tx)}.vazio{color:var(--mu);padding:30px 0}
.leg{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--mu)}.leg span{display:flex;gap:5px;align-items:center}
</style></head><body>
<header><h1 id="tit">Grafo de tarefas</h1><div class="sub">Motor narrativo · gerado em <span id="ger"></span> a partir de GRAFO_TAREFAS.json. Progresso contado por requisito satisfeito, não por tarefa marcada.</div>
<div class="kpis" id="kpis"></div></header>
<div class="ctl"><select id="fg"><option value="VA">programa VA · variáveis automáticas</option><option value="EN">programa EN · entidades narrativas</option><option value="UC">programa UC · universo coerente</option><option value="BP">programa BP · blocos procedurais</option><option value="BL">programa BL · motor de blocos</option><option value="CE">programa CE · segunda lista de animes</option><option value="CD">programa CD · lista de 38 animes</option><option value="CC">programa CC · jogos de luta e artes marciais</option><option value="CB">programa CB · expansão da base canônica e regras do mundo</option><option value="CA">programa CA · base canônica de animes</option><option value="MN">programa MN · motor procedural local</option><option value="V6">especificação mestra v6 (legado)</option><option value="">os dois programas</option></select><input id="q" placeholder="buscar id ou título…" size="22"><select id="fe"><option value="">todos os estados</option></select><select id="fp"><option value="">toda prioridade</option><option>P0</option><option>P1</option><option>P2</option></select><select id="ft"><option value="">todos os tipos</option><option value="macrotarefa">macrotarefas</option><option value="subtarefa">subtarefas</option><option value="correcao">correções</option></select>
<button id="bp">só prontas</button><button id="bc">caminho crítico</button><button id="ba">esconder concluídas</button>
<div class="leg"><span><i class="dot st-concluida"></i>concluída</span><span><i class="dot st-validada"></i>implementada/validada</span><span><i class="dot st-em_implementacao"></i>em implementação</span><span><i class="dot st-pendente"></i>pendente</span></div></div>
<main><div id="lista"></div><div id="det"><div class="vazio">Escolha uma tarefa para ver dependências, critérios de aceitação, testes, riscos e evidências.</div></div></main>
<script id="dados" type="application/json">${json}</script>
<script>
const D=JSON.parse(document.getElementById('dados').textContent),TT=D.tarefas;let T=TT.filter(t=>t.programa==='VA');const P=new Map(TT.map(t=>[t.id,t])),PR=new Set(D.prontas),CC=new Set(D.critico);
const dependentes=new Map();for(const t of TT)for(const d of t.dependencias||[])(dependentes.get(d)||dependentes.set(d,[]).get(d)).push(t.id);
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#ger').textContent=D.gerado;const pct=x=>Math.round(x*1000)/10;
const TIT={CA:'Programa CA · base canônica de animes, gatilhos e cadeia causal',MN:'Programa MN · motor procedural local (concluído)',V6:'Especificação mestra v6 (legado, concluída)','':'Todos os programas'};
function kpis(){const g=$('#fg').value;T=g?TT.filter(t=>(t.programa||'V6')===g):TT;$('#tit').textContent='Grafo de tarefas · '+TIT[g];const est={};for(const t of T)est[t.estado]=(est[t.estado]||0)+1;
 $('#fe').innerHTML='<option value="">todos os estados</option>'+Object.keys(est).sort().map(e=>'<option value="'+e+'">'+e.replace(/_/g,' ')+' ('+est[e]+')</option>').join('');F.e='';
 const conc=est.concluida||0;const rq=g?D.reqPorProg[g]:[D.satisfeitos,D.requisitos];const ids=new Set(T.map(t=>t.id));const pr=[...PR].filter(i=>ids.has(i)).length,cc=[...CC].filter(i=>ids.has(i)).length;
 $('#kpis').innerHTML=[['Requisitos satisfeitos',rq[0]+' / '+rq[1],pct(rq[0]/rq[1])],['Tarefas concluídas',conc+' / '+T.length,pct(conc/T.length)],['Prontas para começar',pr,null],[g==='V6'?'Subtarefas':'Ondas',g==='V6'?T.filter(t=>t.tipo==='subtarefa').length:Math.max(0,...T.map(t=>t.onda||0)),null],['Caminho crítico',cc+' tarefas',null]]
 .map(([n,v,p])=>'<div class="kpi"><b>'+v+'</b><span>'+n+(p!=null?' · '+p+'%':'')+'</span>'+(p!=null?'<div class="bar"><i style="width:'+p+'%"></i></div>':'')+'</div>').join('')}
const F={q:'',e:'',p:'',t:'',pr:false,cc:false,ac:false};let sel=null;kpis();
const passa=t=>(!F.q||(t.id+' '+t.titulo).toLowerCase().includes(F.q))&&(!F.e||t.estado===F.e)&&(!F.p||t.prioridade===F.p)&&(!F.t||t.tipo===F.t)&&(!F.pr||PR.has(t.id))&&(!F.cc||CC.has(t.id))&&(!F.ac||t.estado!=='concluida');
function linha(t,cls){return '<div class="t '+cls+(sel===t.id?' sel':'')+'" data-id="'+t.id+'"><i class="dot st-'+t.estado+'"></i><span class="id">'+t.id+'</span><span>'+esc(t.titulo)+'</span>'+(PR.has(t.id)?' <span class="tag pr">pronta</span>':'')+(CC.has(t.id)?' <span class="tag cc">crítico</span>':'')+'</div>'}
function lista(){const fases=[...new Set(T.map(t=>t.fase))];let h='';const filtrando=F.q||F.e||F.p||F.t||F.pr||F.cc;
 for(const f of fases){const doF=T.filter(t=>t.fase===f),feitas=doF.filter(t=>t.estado==='concluida').length;let corpo='';
  for(const m of doF.filter(t=>t.tipo==='macrotarefa')){const filhos=T.filter(t=>t.pai===m.id);const vf=filhos.filter(passa);if(!passa(m)&&!vf.length)continue;corpo+=linha(m,'');for(const c of (filtrando?vf:filhos.filter(x=>!F.ac||x.estado!=='concluida')))corpo+=linha(c,c.tipo==='correcao'?'cor':'sub')}
  if(corpo)h+='<div class="fase"><span>'+f+(doF[0].programa!=='V6'?' · '+esc(doF[0].categoria):'')+'</span><span>'+feitas+'/'+doF.length+'</span></div>'+corpo}
 $('#lista').innerHTML=h||'<div class="vazio">Nenhuma tarefa com esses filtros.</div>'}
function li(ids){return ids&&ids.length?'<ul>'+ids.map(i=>'<li><span class="lk" data-id="'+i+'">'+i+'</span> '+esc(P.get(i)?.titulo||'')+' <i class="dot st-'+(P.get(i)?.estado||'pendente')+'" style="display:inline-block"></i></li>').join('')+'</ul>':'<div class="sub">—</div>'}
function bloco(n,a){return a&&a.length?'<h3>'+n+'</h3><ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':''}
const cor=e=>({concluida:'var(--ok)',em_implementacao:'var(--and)',implementada:'var(--imp)',integrada:'var(--imp)',validada:'var(--imp)',em_validacao:'var(--imp)',bloqueada:'var(--blq)',reaberta:'var(--blq)',falhou:'var(--blq)',regressao_detectada:'var(--blq)'}[e]||'var(--pen)');
function viz(t){const esq=(t.dependencias||[]).slice(0,14),dir=(dependentes.get(t.id)||[]).slice(0,14),n=Math.max(esq.length,dir.length,1),H=Math.max(70,n*26+20),W=620;
 const nodo=(id,x,y,c)=>{const tt=P.get(id);return '<g class="lk" data-id="'+id+'" style="cursor:pointer"><rect x="'+(x-80)+'" y="'+(y-10)+'" width="160" height="20" rx="5" fill="var(--pa)" stroke="'+(c||'var(--li)')+'"/><circle cx="'+(x-70)+'" cy="'+y+'" r="4" fill="'+cor(tt?.estado)+'"/><text x="'+(x-61)+'" y="'+(y+4)+'">'+esc(id)+'</text></g>'};
 const ys=(k,m)=>H/2+(k-(m-1)/2)*26;let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="dependências diretas">';
 esq.forEach((d,k)=>{const y=ys(k,esq.length);s+='<path d="M170 '+y+' C240 '+y+' 240 '+H/2+' 230 '+H/2+'" stroke="var(--li)" fill="none"/>'+nodo(d,90,y)});
 dir.forEach((d,k)=>{const y=ys(k,dir.length);s+='<path d="M390 '+H/2+' C380 '+H/2+' 380 '+y+' 450 '+y+'" stroke="var(--li)" fill="none"/>'+nodo(d,530,y)});
 s+=nodo(t.id,310,H/2,'var(--ac)')+'</svg>';return s}
function detalhe(id){const t=P.get(id);if(!t)return;sel=id;const d=$('#det');
 const st=document.createElement('i');d.innerHTML='<div class="id">'+t.id+' · '+t.tipo+(t.pai?' de <span class="lk" data-id="'+t.pai+'">'+t.pai+'</span>':'')+'</div><h2>'+esc(t.titulo)+'</h2>'
 +'<div class="meta"><span class="tag"><i class="dot st-'+t.estado+'" style="display:inline-block"></i> '+t.estado.replace(/_/g,' ')+'</span><span class="tag">prioridade '+(t.prioridade||'—')+'</span><span class="tag">complexidade '+(t.estimativaComplexidade??'—')+'</span>'+(t.classificacaoAuditoria?'<span class="tag">auditoria: '+t.classificacaoAuditoria+'</span>':'')+(PR.has(t.id)?'<span class="tag pr">pronta</span>':'')+(CC.has(t.id)?'<span class="tag cc">caminho crítico</span>':'')+'</div>'
 +(t.descricao&&t.descricao!==t.titulo?'<p>'+esc(t.descricao)+'</p>':'')+(t.programa==='MN'?'<div class="meta"><span class="tag">prompt: '+esc(t.refPrompt)+'</span><span class="tag">onda '+t.onda+'</span>'+(t.origem==='reconciliacao'?'<span class="tag cc">acrescentada na reconciliação</span>':'')+'</div>':'')+(t.notas?'<p style="border-left:3px solid var(--and);padding-left:10px"><b>Situação:</b> '+esc(t.notas)+'</p>':'')
 +'<h3>Dependências e quem depende desta</h3>'+viz(t)
 +bloco('Critérios de aceitação',t.criteriosAceitacao)+'<h3>Testes obrigatórios</h3>'+((t.testesObrigatorios||[]).length?'<ul>'+t.testesObrigatorios.slice(0,12).map(x=>'<li><code>'+esc(x)+'</code></li>').join('')+(t.testesObrigatorios.length>12?'<li>… mais '+(t.testesObrigatorios.length-12)+'</li>':'')+'</ul>':'<div class="sub">—</div>')
 +'<h3>Evidências registradas</h3>'+((t.evidencias||[]).length?'<ul>'+t.evidencias.map(e=>'<li><code>'+esc(e.ref||e)+'</code></li>').join('')+'</ul>':'<div class="sub">nenhuma ainda</div>')
 +((t.subtarefas||[]).length?'<h3>Subtarefas e correções</h3>'+li(t.subtarefas):'')
 +'<h3>Depende de</h3>'+li(t.dependencias)+(t.programa==='MN'?'<h3>Base no grafo legado</h3>'+((t.legado||[]).length?li(t.legado):'<div class="sub">sem equivalente</div>'):'')+'<h3>Requisitos</h3><ul>'+(t.requisitos||[]).map(r=>'<li><code>'+r+'</code> '+esc(D.req[r]||'')+'</li>').join('')+'</ul>'
 +bloco('Invariantes',t.invariantes)+bloco('Riscos',t.riscos)+(t.migracao?'<h3>Migração</h3><p>'+esc(t.migracao)+'</p>':'')+(t.rollback?'<h3>Rollback</h3><p>'+esc(t.rollback)+'</p>':'')
 +((t.arquivosAfetados||[]).length?'<h3>Arquivos afetados</h3><ul>'+t.arquivosAfetados.map(a=>'<li><code>'+esc(a)+'</code></li>').join('')+'</ul>':'');
 d.scrollTop=0;lista()}
document.addEventListener('click',e=>{const el=e.target.closest('[data-id]');if(el)detalhe(el.dataset.id)});
$('#fg').onchange=()=>{kpis();lista()};$('#q').oninput=e=>{F.q=e.target.value.trim().toLowerCase();lista()};$('#fe').onchange=e=>{F.e=e.target.value;lista()};$('#fp').onchange=e=>{F.p=e.target.value;lista()};$('#ft').onchange=e=>{F.t=e.target.value;lista()};
for(const[b,k]of[['#bp','pr'],['#bc','cc'],['#ba','ac']])$(b).onclick=e=>{F[k]=!F[k];e.target.classList.toggle('on',F[k]);lista()};
lista();const primeira=D.prontas.find(i=>i.startsWith('VA-'))||D.prontas[0];if(primeira)detalhe(primeira);
</script></body></html>`;
writeFileSync(D + 'GRAFO_TAREFAS.html', html); console.log(`GRAFO_TAREFAS.html · ${T.length} tarefas · ${pr.size} prontas · caminho crítico ${dados.critico.length}`);
