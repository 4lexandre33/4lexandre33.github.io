#!/usr/bin/env node
/**
 * MN-J05 · leitura cega de trechos encadeados — material, formulário e análise. Não simula leitores: a análise só dá
 * veredito com respostas reais (arquivos exportados pela página, em docs/desenvolvimento/leitura-cega/respostas/).
 *
 * Comparação: a mesma obra (universo, semente) em duas versões — padrão e com a opção `dramaturgia` (MN-G09) —, dois
 * capítulos seguidos de cada versão, nas mesmas posições (o fim de um e o começo do outro, ~900 palavras por trecho). A página mostra os dois trechos como "Trecho 1" e "Trecho 2"
 * (a ordem é sorteada por par); a chave de qual é qual fica num arquivo separado, que não vai para quem lê.
 * Critérios (para cada par, escolher 1, 2 ou "iguais"): clareza, vontade de continuar, motivação dos personagens e
 * surpresa justa.
 *
 *   node tools/mn/leitura-cega.mjs gerar      grava pacote.json, chave.json e avaliar.html
 *   node tools/mn/leitura-cega.mjs analisar   lê respostas/*.json e grava resultado.json
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
export const CRITERIOS_LEITURA = Object.freeze([
  { id: 'clareza', pergunta: 'Qual trecho foi mais fácil de acompanhar (quem faz o quê, onde, por quê)?' },
  { id: 'continuar', pergunta: 'Depois de ler, qual dos dois você teria mais vontade de continuar lendo?' },
  { id: 'motivacao', pergunta: 'Em qual deles as ações dos personagens pareceram mais motivadas?' },
  { id: 'surpresa', pergunta: 'Em qual deles o que surpreende pareceu justo — preparado antes, sem sair do nada?' },
]);
export const MINIMOS_LEITURA = Object.freeze({ leitores: 5, comparacoesPorCriterio: 30 });

const rng = (s) => { let a = 0; for (const ch of String(s)) a = (a * 31 + ch.charCodeAt(0)) >>> 0; a = a || 1; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; };
const corpo = (t) => String(t).split('\n').filter((l) => { const x = l.trim(); return x && (/[.!?…»"”:)]$/.test(x) || x.split(/\s+/).length > 8); }).join('\n\n');

export function montarPacoteLeitura(M, { universos = ['jujutsu', 'ilhas-de-sal'], sementes = ['lc1', 'lc2', 'lc3'], janelas = [[14, 15], [27, 28]], capitulos = 30, palavras = 350, limite = 900, semente = 'leitura-cega-1' } = {}) {
  const r = rng(semente); const itens = []; const chave = {}; let n = 0;
  for (const u of universos) for (const s of sementes) {
    const A = M.escreverObra({ universo: u, semente: s, capitulos, palavras }); const B = M.escreverObra({ universo: u, semente: s, capitulos, palavras, dramaturgia: true });
    for (const [de, ate] of janelas) {
      /* trecho encadeado: o fim do primeiro capítulo e o começo do seguinte, em parágrafos inteiros, até ~limite palavras de cada lado */
      const pars = (c) => corpo(c.texto).split(/\n\n+/); const conta = (l) => l.reduce((t, x) => t + (x.match(/\S+/g) || []).length, 0);
      const trecho = (o) => { const [c1, c2] = [de, ate].map((k) => o.capitulos.find((c) => c.numero === k)); const fim = []; for (const x of pars(c1).reverse()) { if (fim.length && conta(fim) + (x.match(/\S+/g) || []).length > limite / 2) break; fim.unshift(x); }
        const ini = []; for (const x of pars(c2)) { if (ini.length && conta(ini) + (x.match(/\S+/g) || []).length > limite / 2) break; ini.push(x); } return [...fim, '* * *', ...ini].join('\n\n'); };
      const ta = trecho(A), tb = trecho(B); if (ta === tb) continue; /* versões iguais nesse ponto: não há o que comparar */
      const id = `p${String(++n).padStart(2, '0')}`; const trocar = r() < 0.5;
      itens.push({ id, trechos: trocar ? [tb, ta] : [ta, tb], palavras: [ta, tb].map((t) => (t.match(/\S+/g) || []).length) });
      chave[id] = { universo: u, semente: s, capitulos: [de, ate], trecho1: trocar ? 'dramaturgia' : 'padrao', trecho2: trocar ? 'padrao' : 'dramaturgia' };
    } }
  /* conjuntos de leitura: cada leitor lê metade dos pares, alternando, para não passar de ~6 pares por pessoa */
  const conjuntos = { A: itens.filter((_, i) => i % 2 === 0).map((x) => x.id), B: itens.filter((_, i) => i % 2 === 1).map((x) => x.id) };
  return { pacote: { versao: semente, criterios: CRITERIOS_LEITURA, conjuntos, itens }, chave };
}

/** p-valor bilateral do teste do sinal (empates fora). */
export function testeDoSinal(a, b) { const n = a + b; if (!n) return 1; const k = Math.min(a, b); let p = 0; let c = 1; for (let i = 0; i <= n; i++) { if (i > 0) c = (c * (n - i + 1)) / i; if (i <= k) p += c; } return Math.min(1, (2 * p) / 2 ** n); }

export function analisarLeitura(respostas, chave, { minimos = MINIMOS_LEITURA } = {}) {
  const validas = []; const recusadas = [];
  for (const r of respostas) { if (!r?.leitor || !Array.isArray(r.avaliacoes)) { recusadas.push({ motivo: 'arquivo sem leitor ou sem avaliações' }); continue; }
    for (const a of r.avaliacoes) { if (!chave[a.par]) { recusadas.push({ leitor: r.leitor, par: a.par, motivo: 'par desconhecido' }); continue; } validas.push({ leitor: String(r.leitor), ...a }); } }
  const leitores = new Set(validas.map((v) => v.leitor)).size;
  const porCriterio = Object.fromEntries(CRITERIOS_LEITURA.map(({ id }) => { let dram = 0, pad = 0, iguais = 0;
    for (const v of validas) { const e = v.escolhas?.[id]; if (e === 'iguais') iguais++; else if (e === 1 || e === 2 || e === '1' || e === '2') { (chave[v.par][`trecho${e}`] === 'dramaturgia' ? dram++ : pad++); } }
    const p = testeDoSinal(dram, pad); return [id, { dramaturgia: dram, padrao: pad, iguais, comparacoes: dram + pad + iguais, p: +p.toFixed(4), preferida: p < 0.05 ? (dram > pad ? 'dramaturgia' : 'padrao') : 'nenhuma' }]; }));
  const suficiente = leitores >= minimos.leitores && Object.values(porCriterio).every((c) => c.comparacoes >= minimos.comparacoesPorCriterio);
  const estado = !validas.length ? 'sem leitores' : suficiente ? 'concluida' : 'insuficiente';
  const decisao = estado !== 'concluida' ? 'aguardando leitores reais: nada é decidido' : Object.values(porCriterio).some((c) => c.preferida === 'padrao') ? 'manter a dramaturgia opcional (algum critério prefere o padrão)' : Object.values(porCriterio).some((c) => c.preferida === 'dramaturgia') ? 'a dramaturgia pode virar padrão (melhora sem piorar na leitura)' : 'sem diferença percebida: manter opcional';
  return { estado, leitores, respostas: validas.length, recusadas, porCriterio, minimos, decisao };
}

export function paginaLeitura(pacote) {
  const dados = JSON.stringify(pacote).replace(/</g, '\\u003c');
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Leitura cega · Motor narrativo</title>
<style>body{font:17px/1.6 Georgia,serif;max-width:48rem;margin:2rem auto;padding:0 1rem;color:#222;background:#fbfaf7}h1{font-size:1.4rem}h2{font-size:1.1rem;margin-top:2rem}.par{border-top:2px solid #ccc;margin-top:2rem;padding-top:1rem}.tr{display:grid;gap:1rem}@media(min-width:60rem){body{max-width:80rem}.tr{grid-template-columns:1fr 1fr}}.t{background:#fff;border:1px solid #e3e0d8;padding:1rem;white-space:pre-wrap;max-height:28rem;overflow:auto}fieldset{border:0;padding:.3rem 0}legend{font-weight:bold;font-size:.95rem}label{margin-right:1rem;font-family:system-ui,sans-serif;font-size:.95rem}button,select,input{font:inherit;padding:.4rem .7rem}.nota{font-family:system-ui,sans-serif;font-size:.9rem;color:#555}</style></head><body>
<h1>Leitura cega</h1><p class="nota">Cada par tem dois trechos da mesma história: o fim de um capítulo e o começo do seguinte (cerca de 900 palavras cada). Leia os dois e, para cada pergunta, escolha o trecho que se sai melhor, ou "iguais". Não há resposta certa. Os trechos não dizem de onde vêm.</p>
<p><label>Seu código de leitor (qualquer apelido) <input id="leitor" required></label> <label>Conjunto <select id="conj"></select></label> <button id="ir">Começar</button></p>
<div id="pares"></div><p><button id="exportar" hidden>Baixar minhas respostas</button></p><p class="nota" id="fim"></p>
<script>const P=${dados};const $=(s)=>document.querySelector(s);for(const k of Object.keys(P.conjuntos)){const o=document.createElement('option');o.value=k;o.textContent=k+' ('+P.conjuntos[k].length+' pares)';$('#conj').append(o);}
const esc=(t)=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
$('#ir').onclick=()=>{if(!$('#leitor').value.trim()){$('#leitor').focus();return;}const ids=P.conjuntos[$('#conj').value];$('#pares').innerHTML=ids.map((id,i)=>{const it=P.itens.find((x)=>x.id===id);return '<div class="par" data-id="'+id+'"><h2>Par '+(i+1)+' de '+ids.length+'</h2><div class="tr">'+it.trechos.map((t,j)=>'<div><b>Trecho '+(j+1)+'</b><div class="t">'+esc(t)+'</div></div>').join('')+'</div>'+P.criterios.map((c)=>'<fieldset><legend>'+c.pergunta+'</legend>'+['1','2','iguais'].map((v)=>'<label><input type="radio" name="'+id+'-'+c.id+'" value="'+v+'"> '+(v==='iguais'?'iguais':'Trecho '+v)+'</label>').join('')+'</fieldset>').join('')+'<label class="nota">Comentário (opcional) <input name="'+id+'-coment" style="width:100%"></label></div>';}).join('');$('#exportar').hidden=false;};
$('#exportar').onclick=()=>{const av=[];let falta=0;for(const d of document.querySelectorAll('.par')){const id=d.dataset.id;const escolhas={};for(const c of P.criterios){const x=d.querySelector('input[name="'+id+'-'+c.id+'"]:checked');if(!x)falta++;else escolhas[c.id]=x.value==='iguais'?'iguais':Number(x.value);}av.push({par:id,escolhas,comentario:d.querySelector('input[name="'+id+'-coment"]').value||null});}
if(falta&&!confirm('Faltam '+falta+' respostas. Baixar assim mesmo?'))return;const r={versao:P.versao,leitor:$('#leitor').value.trim(),conjunto:$('#conj').value,quando:new Date().toISOString(),avaliacoes:av};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,1)],{type:'application/json'}));a.download='leitura-'+r.leitor.replace(/[^\\w-]/g,'_')+'-'+r.conjunto+'.json';a.click();$('#fim').textContent='Obrigado! Envie o arquivo baixado para quem pediu a leitura.';};</script></body></html>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const fs = await import('node:fs'); const D = RAIZ + 'docs/desenvolvimento/leitura-cega/'; fs.mkdirSync(D + 'respostas', { recursive: true }); const modo = process.argv[2] || 'gerar';
  if (modo === 'gerar') { const M = await import(RAIZ + 'engine/src/index.js'); const { pacote, chave } = montarPacoteLeitura(M);
    fs.writeFileSync(D + 'pacote.json', JSON.stringify(pacote, null, 1)); fs.writeFileSync(D + 'chave.json', JSON.stringify(chave, null, 1)); fs.writeFileSync(D + 'avaliar.html', paginaLeitura(pacote));
    console.log(`${pacote.itens.length} pares; conjuntos ${Object.entries(pacote.conjuntos).map(([k, v]) => `${k}=${v.length}`).join(', ')}`); }
  else if (modo === 'analisar') { const chave = JSON.parse(fs.readFileSync(D + 'chave.json', 'utf8')); const resp = fs.readdirSync(D + 'respostas').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(D + 'respostas/' + f, 'utf8')));
    const r = analisarLeitura(resp, chave); fs.writeFileSync(D + 'resultado.json', JSON.stringify(r, null, 1)); console.log(r.estado, '·', r.leitores, 'leitores ·', r.decisao); }
}
