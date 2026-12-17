/**
 * v4.64 · BUG-034: gera o pacote cego de avaliação humana e a página para avaliar.
 *   docs/avaliacao-humana/pacote-h1.json      trechos com ids anônimos (o que o avaliador vê)
 *   docs/avaliacao-humana/gabarito-h1.json    de onde veio cada trecho (original ou qual estrago) — NÃO mostrar a quem avalia
 *   docs/avaliacao-humana/automatico-h1.json  as notas do avaliador automático para os mesmos trechos
 *   docs/avaliacao-humana/avaliar.html        página autônoma: notas de 1 a 5 por dimensão, exporta respostas em JSON
 * Uso: node tools/avaliacao-humana/gerar-pagina.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { ESTRAGOS, pontuarCapitulo, PESOS_INICIAIS } from '../../engine/src/pontuacao.js';
import { montarPacote, PROTOCOLO_HUMANO } from '../../engine/src/avaliacao-humana.js';
const D = new URL('../../docs/avaliacao-humana/', import.meta.url); mkdirSync(D, { recursive: true });
let a = 20261217; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
const caps = [];
for (const s of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']) for (const u of ['jujutsu', 'ilhas-de-sal']) { const o = M.escreverObra({ capitulos: 4, semente: s, universo: u, palavras: 1000 }); caps.push(o.capitulos[1], o.capitulos[3]); }
const est = { embaralhar: ESTRAGOS.embaralhar, concordancia: ESTRAGOS.concordancia, duplicar: ESTRAGOS.duplicar, semResposta: ESTRAGOS.semResposta, vocabularioRaro: ESTRAGOS.vocabularioRaro };
const pac = montarPacote(caps, { estragos: est, rnd, semente: PROTOCOLO_HUMANO.versao });
const automatico = Object.fromEntries(Object.entries(pac._frases).map(([id, F]) => { const p = pontuarCapitulo({ numero: 0, titulo: '', frases: F, texto: F.map((f) => f.texto).join(' ') }, { pesos: PESOS_INICIAIS }); return [id, Object.fromEntries(Object.entries(p.dimensoes).map(([k, v]) => [k, v.nota]))]; }));
writeFileSync(new URL('pacote-h1.json', D), JSON.stringify({ protocolo: PROTOCOLO_HUMANO, itens: pac.itens }, null, 1));
writeFileSync(new URL('gabarito-h1.json', D), JSON.stringify(pac.gabarito, null, 1));
writeFileSync(new URL('automatico-h1.json', D), JSON.stringify(automatico, null, 1));
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Avaliação cega · Motor narrativo</title>
<style>body{font:17px/1.55 Georgia,serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#222;background:#fbfaf7}h1{font-size:1.4rem}.item{border-top:1px solid #ddd;padding:1.2rem 0}.t{margin:.4rem 0 1rem}.q{font:14px/1.4 system-ui,sans-serif;display:flex;justify-content:space-between;gap:1rem;margin:.35rem 0;align-items:center}.q span{flex:1}.q label{margin-left:.35rem}.barra{position:sticky;top:0;background:#fbfaf7;padding:.6rem 0;font:14px system-ui,sans-serif;border-bottom:1px solid #ddd;display:flex;gap:1rem;align-items:center}button{font:14px system-ui,sans-serif;padding:.4rem .8rem}.nota{color:#666;font:13px system-ui,sans-serif}</style></head><body>
<h1>Avaliação cega de trechos</h1><p class="nota">${esc(PROTOCOLO_HUMANO.instrucoes)} As respostas ficam só neste navegador até você exportar.</p>
<div class="barra"><label>Seu nome ou apelido: <input id="aval" size="14"></label><span id="prog"></span><button id="exp">Exportar respostas (JSON)</button></div>
${pac.itens.map((it, i) => `<div class="item" data-id="${it.id}"><div class="nota">Trecho ${i + 1} de ${pac.itens.length} · ${it.id}</div><div class="t">${esc(it.texto)}</div>${PROTOCOLO_HUMANO.dimensoes.map((d) => `<div class="q"><span>${esc(d.pergunta)}</span>${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="${it.id}|${d.id}" value="${v}">${v}</label>`).join('')}</div>`).join('')}</div>`).join('')}
<script>
const CH='avaliacao-h1';let R={};try{R=JSON.parse(localStorage.getItem(CH)||'{}')}catch(e){}
const prog=()=>{const n=Object.keys(R).filter(k=>Object.keys(R[k]).length===${PROTOCOLO_HUMANO.dimensoes.length}).length;document.getElementById('prog').textContent=n+' de ${pac.itens.length} trechos completos'};
for(const [it,ns] of Object.entries(R))for(const [d,v] of Object.entries(ns)){const el=document.querySelector('input[name="'+it+'|'+d+'"][value="'+v+'"]');if(el)el.checked=true}
document.addEventListener('change',e=>{const n=e.target.name;if(!n||!n.includes('|'))return;const [it,d]=n.split('|');(R[it]||={})[d]=+e.target.value;try{localStorage.setItem(CH,JSON.stringify(R))}catch(x){}prog()});
try{document.getElementById('aval').value=localStorage.getItem(CH+':nome')||''}catch(e){}
document.getElementById('aval').addEventListener('input',e=>{try{localStorage.setItem(CH+':nome',e.target.value)}catch(x){}});
document.getElementById('exp').onclick=()=>{const av=document.getElementById('aval').value.trim()||'anônimo';const out={protocolo:'h1',avaliador:av,data:new Date().toISOString(),respostas:Object.entries(R).map(([item,notas])=>({avaliador:av,item,notas}))};const b=new Blob([JSON.stringify(out,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='respostas-h1-'+av.replace(/[^\\w-]/g,'_')+'.json';a.click()};prog();
</script></body></html>`;
writeFileSync(new URL('avaliar.html', D), html);
console.log('pacote:', pac.itens.length, 'trechos;', Object.values(pac.gabarito).filter((g) => g.estrago).length, 'estragados (só no gabarito)');
