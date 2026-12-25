// Teste de ponta a ponta do site no Chrome. Requer: npm i -D puppeteer-core e o Chrome instalado (CHROME=/caminho).
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'], protocolTimeout: 900000 });
const p = await b.newPage();
const erros = [];
p.on('pageerror', (e) => erros.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') erros.push('console: ' + m.text()); });
await p.setViewport({ width: 1280, height: 900 });
await p.goto(new URL('../site/index.html', import.meta.url).href, { waitUntil: 'networkidle0' });
const ev = (f) => p.evaluate(f);
const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
console.log('avisos exemplo:', await ev(() => [...document.querySelectorAll('#avisos b')].map((x) => x.textContent)));
await p.screenshot({ path: '/tmp/v2-1.png' });
// digitar -> cria capítulo (worker)
await ev(() => { const ta = document.getElementById('texto'); ta.value = 'POV Lia\nLia empurrou a porta do sótão. O lugar cheirava a mofo.\nOnde o avô teria escondido a caixa?\nTeo ouviu os passos da irmã e largou o controle.'; ta.dispatchEvent(new Event('input')); });
await dorme(1800);
console.log('estado após digitar:', await ev(() => document.getElementById('estado').textContent), '| caps:', await ev(() => document.getElementById('capitulos').options.length));
console.log('sugestões:', await ev(() => [...document.querySelectorAll('#sugestoes button')].map((x) => x.textContent)));
// corrigir frase 2 (desmarcar descrever)
await ev(() => { document.getElementById('cv').dispatchEvent(new MouseEvent('click', { bubbles: true })); });
await ev(() => { const ta = document.getElementById('texto'); const i = ta.value.indexOf('O lugar'); ta.setSelectionRange(i + 2, i + 2); ta.dispatchEvent(new Event('click')); });
await dorme(200);
await ev(() => { document.querySelector('#det input[value=descrever]').checked = false; document.getElementById('cDom').value = 'interiorizar'; document.querySelector('#fcorr button[type=submit]').click(); });
await dorme(400);
console.log('corrigida:', await ev(() => document.querySelector('#det h2').textContent));
// editar a frase corrigida levemente: correção deve migrar
await ev(() => { const ta = document.getElementById('texto'); ta.value = ta.value.replace('cheirava a mofo.', 'cheirava a mofo antigo.'); ta.dispatchEvent(new Event('input')); });
await dorme(1500);
console.log('correção migrou:', await ev(() => Object.keys(JSON.parse(localStorage.getItem('mesa-narrador:v1')) ).length), await ev(() => { const o = JSON.parse(localStorage.getItem('mesa-narrador:v1')); return Object.keys(Object.values(o)[0].correcoes); }));
// desfazer
await p.keyboard.down('Alt'); await p.keyboard.press('z'); await p.keyboard.up('Alt');
await dorme(600);
console.log('após desfazer, correções:', await ev(() => document.getElementById('json').textContent.includes('"corrigida": true')));
// novo capítulo e comparar
await ev(() => document.getElementById('novo').click());
await ev(() => { const ta = document.getElementById('texto'); ta.value = 'Gojo riu. Megumi suspirou. Era tarde.'; ta.dispatchEvent(new Event('input')); });
await dorme(1800);
const op = await ev(() => [...document.getElementById('compSel').options].map((o) => o.value));
await ev(() => { const s = document.getElementById('compSel'); s.value = s.options[1].value; s.dispatchEvent(new Event('change')); });
await dorme(300);
console.log('comparação:', await ev(() => document.getElementById('compTxt').textContent));
await p.screenshot({ path: '/tmp/v2-2.png' });
// dica
const pos = await ev(() => { const s = document.querySelector('#fundo s'); const r = s.getBoundingClientRect(); return { x: r.left + 10, y: r.top + 8 }; });
await p.mouse.move(pos.x, pos.y); await dorme(200);
console.log('dica:', await ev(() => !document.getElementById('dica').hidden && document.getElementById('dica').textContent));
// zen
await ev(() => document.getElementById('zen').click()); await dorme(200);
await p.screenshot({ path: '/tmp/v2-zen.png' });
await p.keyboard.press('Escape');
// excluir
await ev(() => document.getElementById('excluir').click());
await ev(() => document.getElementById('confirmaSim').click()); await dorme(500);
console.log('após excluir, capítulos salvos:', await ev(() => Object.keys(JSON.parse(localStorage.getItem('mesa-narrador:v1'))).length), '| título:', await ev(() => document.getElementById('titulo').value));
// exportar md (sem claude: copia ou mostra)
await ev(() => document.querySelector('[data-exp=md]').click()); await dorme(300);
console.log('estado exportar:', await ev(() => document.getElementById('estado').textContent));
// texto grande: desempenho
const t0 = await ev(() => { const ta = document.getElementById('texto'); const base = ta.value; ta.value = Array(400).fill('Gojo olhou para o céu vermelho. Outro mundo? Ele sabia que o Infinito funcionava pela metade ali.').join('\n'); const t = performance.now(); ta.dispatchEvent(new Event('input')); return performance.now() - t; });
await dorme(2500);
console.log('input em texto grande (ms bloqueado):', Math.round(t0), '| frases:', await ev(() => document.getElementById('nums').textContent.slice(0, 20)));
// v0.3: sugestões, elenco e subtipos
const p2 = await b.newPage();
p2.on('pageerror', (e) => erros.push('p2: ' + e.message));
await p2.setViewport({ width: 1280, height: 900 });
await p2.goto(new URL('../site/index.html', import.meta.url).href, { waitUntil: 'networkidle0' });
await p2.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'POV Lia\nLia entrou no sótão. Ela percebeu que a porta estava aberta.\nTeo, o irmão caçula, deu de ombros.\n— Lia, desce daí! — gritou Teo.\nLia sentia uma raiva antiga.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 1500));
console.log('sugestões:', await p2.evaluate(() => [...document.querySelectorAll('#sugs b')].map((x) => x.textContent)));
console.log('elenco:', await p2.evaluate(() => [...document.querySelectorAll('#elenco .pessoa')].map((x) => x.textContent.replace(/\s+/g, ' ').slice(0, 60))));
await p2.evaluate(() => document.querySelector('#sugs [data-aplicar]').click());
await new Promise((r) => setTimeout(r, 600));
console.log('texto após aplicar:', await p2.evaluate(() => document.getElementById('texto').value.split('\n')[1]));
await p2.evaluate(() => { const ta = document.getElementById('texto'); const i = ta.value.indexOf('Lia sentia'); ta.setSelectionRange(i + 2, i + 2); ta.dispatchEvent(new Event('click')); });
await new Promise((r) => setTimeout(r, 300));
console.log('detalhe com subtipo:', await p2.evaluate(() => [...document.querySelectorAll('#det .pistas')].map((x) => x.textContent).filter((t) => t.includes('subtipo'))));
await p2.screenshot({ path: '/tmp/v3.png', fullPage: false });
await p2.evaluate(() => document.getElementById('desfazTexto').click());
await new Promise((r) => setTimeout(r, 400));
console.log('desfazer texto:', await p2.evaluate(() => document.getElementById('texto').value.includes('percebeu que')));
// v0.4: mundo, anatomia, termos pessoais, dica no cursor
const p3 = await b.newPage();
p3.on('pageerror', (e) => erros.push('p3: ' + e.message));
await p3.setViewport({ width: 1280, height: 900 });
await p3.goto(new URL('../site/index.html', import.meta.url).href, { waitUntil: 'networkidle0' });
await p3.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'POV Lia\nLia empurrou a porta do sótão. Uma espada enferrujada pendia da parede.\nO velho sorriu. O dragão Ignis sobrevoava o reino de Aldoria.\nEla percebeu que a porta estava aberta.\n— Desce daí! — gritou Teo.\n— Já vou! — respondeu Lia.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 1500));
console.log('mundo:', await p3.evaluate(() => [...document.querySelectorAll('#mundoCats .chip')].map((x) => x.textContent)));
await p3.evaluate(() => document.querySelector('#mundo .ent').click());
await new Promise((r) => setTimeout(r, 300));
console.log('modo mundo, marcas no texto:', await p3.evaluate(() => document.querySelectorAll('#fundo s s').length));
await p3.evaluate(() => { const ta = document.getElementById('texto'); const i = ta.value.indexOf('Uma espada'); ta.focus(); ta.setSelectionRange(i + 3, i + 3); ta.dispatchEvent(new Event('click')); });
await new Promise((r) => setTimeout(r, 300));
await p3.evaluate(() => { document.getElementById('anatDet').open = true; });
console.log('anatomia:', await p3.evaluate(() => [...document.querySelectorAll('.anat span')].map((x) => x.textContent).join(' | ')));
await p3.evaluate(() => { document.getElementById('termoNovo').value = 'pendia da parede'; document.getElementById('termoAlvo').value = 'descrever.objeto'; document.getElementById('termoAdd').click(); });
await new Promise((r) => setTimeout(r, 500));
console.log('termos pessoais:', await p3.evaluate(() => localStorage.getItem('mesa-narrador:termos')));
await p3.evaluate(() => { const ta = document.getElementById('texto'); const i = ta.value.indexOf('Ela percebeu'); ta.focus(); ta.setSelectionRange(i + 3, i + 3); ta.dispatchEvent(new Event('keyup')); });
await new Promise((r) => setTimeout(r, 1000));
console.log('dica no cursor:', await p3.evaluate(() => !document.getElementById('dicaCursor').hidden && document.getElementById('dicaCursor').textContent));
await p3.evaluate(() => window.scrollTo(0, 0));
await p3.screenshot({ path: '/tmp/v4.png' });
console.log('elenco:', await p3.evaluate(() => [...document.querySelectorAll('#elenco .pessoa')].map((x) => x.textContent.replace(/\s+/g, ' ').slice(0, 90))));
// v0.5: acontecimentos
const p4 = await b.newPage();
p4.on('pageerror', (e) => erros.push('p4: ' + e.message));
await p4.setViewport({ width: 1280, height: 1000 });
await p4.goto(new URL('../site/index.html', import.meta.url).href, { waitUntil: 'networkidle0' });
await p4.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'Naquela noite, Lia entrou no sótão com a lanterna. O velho tinha morrido anos atrás, e ninguém abria aquela porta desde o funeral. Ela abriu o baú e encontrou a espada do avô.\n— Você não devia estar aqui — disse Teo.\nLia não respondeu. Por isso Teo agarrou o braço dela.\nSe o dragão acordasse, todos morreriam. De repente, o chão tremeu.\n\n***\n\nTodas as manhãs, Teo corria até o rio.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 1500));
console.log('acontecimentos:', await p4.evaluate(() => document.getElementById('evRes').textContent));
console.log('lista:', await p4.evaluate(() => [...document.querySelectorAll('#eventos .ent b')].map((x) => x.textContent)));
await p4.evaluate(() => document.querySelector('#evVista [data-vista="tempo"]').click());
await new Promise((r) => setTimeout(r, 200));
console.log('ordem da história:', await p4.evaluate(() => [...document.querySelectorAll('#eventos .ent b')].map((x) => x.textContent)));
await p4.evaluate(() => document.querySelector('#evVista [data-vista="cenas"]').click());
await p4.evaluate(() => document.querySelector('#eventos .ent').click());
await new Promise((r) => setTimeout(r, 300));
console.log('marcas no texto:', await p4.evaluate(() => document.querySelectorAll('#fundo s s').length), '| na frase:', await p4.evaluate(() => document.querySelectorAll('.evfr .ent').length));
await p4.evaluate(() => document.querySelector('#eventos').scrollIntoView());
await p4.screenshot({ path: '/tmp/v5.png' });
// v0.6: biblioteca grande servida por http
const http = await import('node:http');
const fsp = await import('node:fs');
const raizSite = new URL('../site/', import.meta.url);
const srv = http.createServer((q, r) => { try { const f = new URL('.' + decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'), raizSite); r.end(fsp.readFileSync(f)); } catch { r.statusCode = 404; r.end(); } }).listen(8765);
// v5.21: as páginas anteriores não são mais usadas; fechá-las evita estourar a memória do ambiente no passo da saga
await Promise.all([p, p2, p3, p4].map((x) => x.close()));
const p5 = await b.newPage();
p5.on('pageerror', (e) => erros.push('p5: ' + e.message));
await p5.setViewport({ width: 1280, height: 1000 });
await p5.goto('http://localhost:8765/index.html', { waitUntil: 'networkidle0' });
await p5.waitForFunction(() => document.getElementById('lexEstado').textContent.includes('palavras distintas'), { timeout: 30000 });
console.log('biblioteca:', await p5.evaluate(() => document.getElementById('lexEstado').textContent));
await p5.evaluate(() => { document.getElementById('lexBusca').value = 'cambaleou'; document.getElementById('lexForm').requestSubmit(); });
console.log('consulta:', await p5.evaluate(() => document.getElementById('lexRes').textContent.replace(/\s+/g, ' ')));
await p5.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'O ferreiro cambaleou até a taverna, empunhando um machado enferrujado. As corujas piavam sobre os carvalhos.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 2000));
console.log('mundo com léxico:', await p5.evaluate(() => [...document.querySelectorAll('#mundo .ent b')].map((x) => x.textContent).join(', ')));
console.log('acontecimentos com léxico:', await p5.evaluate(() => document.getElementById('evRes').textContent));
await p5.evaluate(() => { document.getElementById('lexBusca').value = 'andou'; document.getElementById('lexForm').requestSubmit(); });
console.log('relações de andou:', await p5.evaluate(() => [...document.querySelectorAll('#lexRes p')].map((x) => x.textContent).join(' / ').slice(0, 300)));
console.log('conjugação:', await p5.evaluate(() => document.querySelector('#lexRes .conj') ? document.querySelector('#lexRes .conj').textContent.slice(0, 160) : 'sem tabela'));
await p5.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'Lia andou até a janela. Ela estava muito cansada.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 2000));
console.log('sugestões:', await p5.evaluate(() => [...document.querySelectorAll('#sugs li b')].map((x) => x.textContent).join(' | ')));
await p5.evaluate(() => document.querySelector('#sugs [data-op]').click());
await new Promise((r) => setTimeout(r, 1200));
console.log('texto depois de trocar:', await p5.evaluate(() => document.getElementById('texto').value));
await p5.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'Lia subiu a escada escura. Ela viu a porta vermelha e olhou para a luz que brilhava na janela. Ela estava apavorada. O corredor parecia sombrio e a parede tinha manchas escuras. Lia avistou uma sombra no canto. A espada estava no chão. Ela pegou a espada. A espada pesava.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 2000));
console.log('sugestões v0.8:', await p5.evaluate(() => [...document.querySelectorAll('#sugs li b')].map((x) => x.textContent).join(' | ')));
const iRep = await p5.evaluate(() => [...document.querySelectorAll('#sugs li')].findIndex((li) => li.textContent.includes('3 frases seguidas')));
if (iRep >= 0) { await p5.evaluate((k) => document.querySelectorAll('#sugs li')[k].querySelector('[data-op]').click(), iRep); await new Promise((r) => setTimeout(r, 1200)); }
console.log('troca com concordância:', await p5.evaluate(() => document.getElementById('texto').value.split('.').slice(-3).join('.')));
await p5.evaluate(() => { document.getElementById('lexBusca').value = 'apavorada'; document.getElementById('lexForm').requestSubmit(); });
console.log('consulta v0.8:', await p5.evaluate(() => document.getElementById('lexRes').textContent.replace(/\s+/g, ' ').slice(0, 300)));
await p5.evaluate(() => document.querySelector('#lexEstado').scrollIntoView());
await p5.screenshot({ path: '/tmp/v7.png' });

// p6 · Norma C: as 5 camadas
await p5.evaluate(() => { const ta = document.getElementById('texto'); ta.value = 'A Cripta das Três Chaves mantinha-se selada sob o altar. João e Maria eram irmãos. Naquela noite, a comporta cedeu e a água inundou o recinto. João correu pelo corredor para alcançar o selo. A trava de ferro impediu que ele erguesse a comporta. Maria descobriu que a urna estava vazia. João escolheu a adaga, deixando a espada sobre o altar. Ele conseguiu estancar o vazamento. Por isso, a basílica foi fechada.'; ta.dispatchEvent(new Event('input')); });
await new Promise((r) => setTimeout(r, 1500));
console.log('camadas:', await p5.evaluate(() => document.getElementById('camN').textContent + ' | ' + document.getElementById('camRes').textContent + ' | ' + document.getElementById('camFases').textContent));
console.log('curva pontos:', await p5.evaluate(() => document.querySelectorAll('#curva circle').length));
console.log('C1 lista:', await p5.evaluate(() => [...document.querySelectorAll('#camLista .ent b')].map((x) => x.textContent).join(' | ')));
for (const aba of ['est', 'cont', 'cenas', 'act', 'q', 'c2', 'c3', 'c4', 'c5', 'arcos', 'coer']) {
  await p5.evaluate((a) => document.querySelector(`#camAbas [data-aba="${a}"]`).click(), aba);
  console.log(`aba ${aba}:`, await p5.evaluate(() => document.getElementById('camLista').textContent.replace(/\s+/g, ' ').slice(0, 220)));
}
await p5.evaluate(() => document.querySelector('#camAbas [data-aba="c1"]').click());
await p5.evaluate(() => document.querySelector('#camLista [data-camf="4"]').click());
console.log('frase em 5 camadas:', await p5.evaluate(() => document.querySelector('#det .cam').textContent.replace(/\s+/g, ' ')));
await p5.evaluate(() => { document.getElementById('camPapel').value = 'N5.pista'; document.getElementById('camIns').click(); });
console.log('modelos:', await p5.evaluate(() => [...document.querySelectorAll('#camOut .modelo')].map((x) => x.textContent).join(' | ')));
await p5.evaluate(() => document.querySelector('#camOut [data-ins]').click());
await new Promise((r) => setTimeout(r, 1200));
console.log('depois de inserir:', await p5.evaluate(() => document.getElementById('texto').value.split('. ').slice(4, 6).join('. ')));
await p5.evaluate(() => document.querySelector('#camLista [data-camf="8"]')?.click() || window.scrollTo(0, 0));
await p5.evaluate(() => document.getElementById('camRem').click());
console.log('impacto:', await p5.evaluate(() => document.getElementById('camOut').textContent.replace(/\s+/g, ' ').slice(0, 300)));
await p5.evaluate(() => document.querySelector('#camLista [data-camf="7"]').click());
await p5.evaluate(() => document.getElementById('camTrans')?.click());
console.log('transformar:', await p5.evaluate(() => [...document.querySelectorAll('#camOut .modelo')].map((x) => x.textContent.replace(/Trocar a fraseInserir depois/, '')).join(' | ').slice(0, 400)));
await p5.evaluate(() => document.querySelector('#modos [data-m="c1"]').click());
await p5.evaluate(() => document.getElementById('curva').scrollIntoView());
await p5.screenshot({ path: '/tmp/v10.png' });

// p7 · escrever a história
await p5.evaluate(() => document.getElementById('escGo').click());
await new Promise((r) => setTimeout(r, 800));
console.log('escrever:', await p5.evaluate(() => document.getElementById('escOut').textContent.replace(/\s+/g, ' ').slice(0, 400)));
console.log('biblioteca:', await p5.evaluate(() => document.getElementById('escBib').textContent));
await p5.evaluate(() => document.getElementById('escVer').click());
console.log('frase nº:', await p5.evaluate(() => document.getElementById('escFrase').textContent));
await p5.evaluate(() => document.getElementById('escEditor').click());
await new Promise((r) => setTimeout(r, 1200));
console.log('no editor:', await p5.evaluate(() => document.getElementById('texto').value.slice(0, 120)));
await p5.evaluate(() => document.getElementById('escOut').scrollIntoView());
await p5.screenshot({ path: '/tmp/v13.png' });
// p8 · história longa em arcos + estrutura lida
await p5.evaluate(() => { document.getElementById('escArcos').value = '3'; document.getElementById('escSeq').value = '3'; document.getElementById('escGo').click(); });
await new Promise((r) => setTimeout(r, 6000));
console.log('longa:', await p5.evaluate(() => document.getElementById('escOut').querySelector('p').textContent));
await p5.evaluate(() => document.getElementById('escEditor').click());
await new Promise((r) => setTimeout(r, 4000));
await p5.evaluate(() => document.querySelector('#camAbas [data-aba="cont"]').click());
console.log('mundo da longa:', await p5.evaluate(() => document.getElementById('camLista').textContent.replace(/\s+/g, ' ').slice(0, 400)));
await p5.screenshot({ path: '/tmp/v15.png' });
await p5.evaluate(() => document.querySelector('#camAbas [data-aba="est"]').click());
console.log('estrutura lida:', await p5.evaluate(() => document.getElementById('camLista').textContent.replace(/\s+/g, ' ').slice(0, 300)));
await p5.evaluate(() => document.getElementById('camAbas').scrollIntoView());
await p5.screenshot({ path: '/tmp/v14.png' });
await p5.evaluate(() => document.getElementById('escCat').click());
console.log('catálogo:', await p5.evaluate(() => document.getElementById('escCatOut').textContent.slice(0, 200)));
// p9 · obra longa (v1.6)
await p5.evaluate(() => { document.getElementById('obCap').value = '3'; document.getElementById('obGo').click(); });
await p5.waitForFunction(() => !document.getElementById('obGo').disabled && document.getElementById('obSel'), { timeout: 240000 });
console.log('obra:', await p5.evaluate(() => document.getElementById('obOut').querySelector('p').textContent));
await p5.evaluate(() => { document.getElementById('obProx').click(); document.getElementById('obReler').click(); });
await new Promise((r) => setTimeout(r, 3000));
console.log('capítulo 2:', await p5.evaluate(() => document.getElementById('obMed').textContent.slice(0, 400)));
console.log('objetivos:', await p5.evaluate(() => [...document.querySelectorAll('#obOut details')].find((d) => /Objetivos/.test(d.querySelector('summary')?.textContent || ''))?.textContent.replace(/\s+/g, ' ').slice(0, 300)));
console.log('coração:', await p5.evaluate(() => [...document.querySelectorAll('#obOut details')].find((d) => /Coração/.test(d.querySelector('summary')?.textContent || ''))?.textContent.replace(/\s+/g, ' ').slice(0, 260)), '· svg:', await p5.evaluate(() => document.querySelectorAll('#obOut svg').length));
// MN-L06: o painel de diagnóstico mostra as cinco respostas (disco, último checkpoint, estimativa, gargalo, retomada)
await new Promise((r) => setTimeout(r, 300));
console.log('MN-L06 diagnóstico:', await p5.evaluate(() => { const li = [...document.querySelectorAll('#diagLinhas li')].map((x) => x.textContent); const ok = li.length === 5 && /^Disco:/.test(li[0]) && /^Último commit:/.test(li[1]) && /^Estimativa:/.test(li[2]) && /^Gargalo:/.test(li[3]) && /^Retomada:/.test(li[4]); return (ok ? 'OK ' : 'FALHOU ') + li.join(' | '); }));
// MN-N06: inspetor na tela — visão do autor e de outro personagem sobre o protagonista
console.log('MN-N06 inspetor:', await p5.evaluate(() => { const T = document.getElementById('inspTipo'), A = document.getElementById('inspAlvo'), V = document.getElementById('inspVisao'), P = document.getElementById('inspPers'); if (!T || !A.options.length) return 'FALHOU sem controles';
  T.value = 'personagem'; T.onchange(); A.selectedIndex = 0; V.value = 'autor'; document.getElementById('inspIr').click(); const autor = [...document.querySelectorAll('#inspOut li')].map((x) => x.textContent);
  V.value = 'personagem'; V.onchange(); P.selectedIndex = Math.min(1, P.options.length - 1); document.getElementById('inspIr').click(); const outro = [...document.querySelectorAll('#inspOut li')].map((x) => x.textContent);
  const ok = autor.length === 6 && ['Origem:', 'Motivação:', 'Desfecho:', 'Efeitos:', 'Pendências:'].every((r, i) => autor[i + 1].startsWith(r)) && /visão de /.test(outro[0]);
  return (ok ? 'OK ' : 'FALHOU ') + autor[0] + ' || ' + outro[0]; }));
await p5.evaluate(() => { document.getElementById('catSel').value = 'motivos'; document.getElementById('catGo').click(); });
console.log('catálogos:', await p5.evaluate(() => document.getElementById('catOut').textContent.replace(/\s+/g, ' ').slice(0, 260)));
await p5.evaluate(() => { document.getElementById('catSel').value = 'conflitos'; document.getElementById('catSel').dispatchEvent(new Event('change')); });
console.log('conflitos:', await p5.evaluate(() => document.querySelectorAll('#catOut li').length), 'itens');
console.log('saga:', await p5.evaluate(() => { const o = window.MotorNarrativo.escreverObra({ capitulos: 7, semente: 's', sagaDesde: 3 }); montarObra(o, 1); const d = [...document.querySelectorAll('#obOut details')].find((x) => /Saga/.test(x.querySelector('summary')?.textContent || '')); return d ? d.textContent.replace(/\s+/g, ' ').slice(0, 320) : 'SEM PAINEL'; }));
console.log('v2.1:', await p5.evaluate(() => { const o = window.MotorNarrativo.escreverObra({ capitulos: 6, semente: 's21', arco: 'icaro' }); montarObra(o, 1); const ds = [...document.querySelectorAll('#obOut details')].map((x) => x.querySelector('summary')?.textContent || ''); document.getElementById('mundoQ').value = 'o que tem no jardim?'; document.getElementById('mundoGo').click(); const q = document.getElementById('mundoOut').textContent.slice(0, 80); document.getElementById('obMarcar').checked = true; document.getElementById('obMarcar').dispatchEvent(new Event('change')); const marc = document.querySelectorAll('#obTexto span[title]').length; return JSON.stringify({ arco: ds.find((x) => /Arco/.test(x)), funcoes: !!ds.find((x) => /Funções/.test(x)), mundo: !!ds.find((x) => /Mundo/.test(x)), consulta: q, frasesMarcadas: marc }); }));
console.log('v2.2:', await p5.evaluate(() => { const ds = [...document.querySelectorAll('#obOut details')].map((x) => x.querySelector('summary')?.textContent || ''); const r = window.MotorNarrativo.verificarComportamentos('O banco de madeira sorriu. Ele apagou a vela. A vela tremia.'); return JSON.stringify({ seres: !!ds.find((x) => /Seres e coisas/.test(x)), leitor: r.porTipo }); }));
console.log('v2.3:', await p5.evaluate(() => { const o = window.MotorNarrativo.escreverObra({ capitulos: 5, semente: 's23', narrador: 'onisciente', genero: 'fantasia' }); montarObra(o, 1); const d = [...document.querySelectorAll('#obOut details')].find((x) => /Continuidade/.test(x.querySelector('summary')?.textContent || '')); return d ? d.textContent.replace(/\s+/g, ' ').slice(0, 300) : 'SEM PAINEL'; }));
console.log('v2.4:', await p5.evaluate(() => { const o = window.MotorNarrativo.escreverObra({ capitulos: 4, semente: 's24' }); montarObra(o, 1); const d = [...document.querySelectorAll('#obOut details')].find((x) => /Rede narrativa/.test(x.querySelector('summary')?.textContent || '')); return d ? d.textContent.replace(/\s+/g, ' ').slice(0, 300) : 'SEM PAINEL'; }));
console.log('v2.5:', await p5.evaluate(async () => { const o = window.MotorNarrativo.escreverObra({ capitulos: 3, semente: 's25' }); montarObra(o, 1); const d = [...document.querySelectorAll('#obOut details')].find((x) => /Objetivos, oposição/.test(x.querySelector('summary')?.textContent || '')); const g = (x) => document.getElementById(x); g('lexBusca').value = 'andava'; g('lexForm').requestSubmit(); for (let i = 0; i < 60 && !/Combinações de|não carregaram|ainda não carregou/.test((g('lexComb') || g('lexRes'))?.textContent || ''); i++) await new Promise((r) => setTimeout(r, 500)); return { painel: !!d, comb: ((g('lexComb') || g('lexRes'))?.textContent || '').replace(/\s+/g, ' ').slice(0, 160) }; }));
console.log('v3.0:', await p5.evaluate(() => { const o = window.MotorNarrativo.escreverObra({ capitulos: 2, semente: 's30' }); montarObra(o, 1); const g = (x) => document.getElementById(x); if (!g('nucQ')) return 'SEM PAINEL'; g('nucQ').value = 'onde estava Gojo no capítulo 1?'; g('nucForm').requestSubmit(); return g('nucR').textContent; }));
console.log('v3.1 memória:', await p5.evaluate(() => { const g = (x) => document.getElementById(x); if (!g('memQ')) return 'SEM PAINEL'; g('memQ').value = 'Infinito'; g('memForm').requestSubmit(); return g('memR').textContent.slice(0, 160); }));
console.log('v3.4 linguagem:', await p5.evaluate(() => { const g = (x) => document.getElementById(x); if (!g('cjForm')) return 'SEM PAINEL'; g('cjQ').value = 'pôr'; g('cjForm').requestSubmit(); return g('cjR').textContent.slice(0, 160); }));
console.log('v4.0 universos:', await p5.evaluate(() => { const M = window.MotorNarrativo; const sel = document.getElementById('obUni'); const ops = [...sel.options].map((o) => o.value).join(','); const ruim = M.validarPacote({ manifesto: { id: 'X' } }).length; const o = M.escreverObra({ capitulos: 1, semente: 's40', universo: 'ilhas-de-sal' }); const vaz = (o.capitulos[0].texto.match(/Gojo|clã|maldiç/g) || []).length; montarObra(o, 1); const sums = [...document.querySelectorAll('#obOut details summary')].map((x) => x.textContent); const tem = ['Observabilidade', 'Universo, multiverso', 'Aprendizado'].every((k) => sums.some((t) => t.includes(k))); document.getElementById('rtI').value = 5; document.getElementById('rtForm').requestSubmit(); const rt = document.getElementById('rtR').textContent.split('\n').slice(0, 2).join(' | '); document.getElementById('inC').value = 1; document.getElementById('inForm').requestSubmit(); const insp = `inspetor: ${document.querySelectorAll('#inMundo tr').length - 1} personagens, ${document.querySelectorAll('#inAgentes li').length} agentes, recusas ${document.querySelectorAll('#inRecusas li').length}`; return `opções ${ops} · pacote ruim ${ruim} erros · vazamento ${vaz} · painéis ${tem} · rastreio ${rt.slice(0, 160)} · ${insp}`; }));
console.log('v4.0 worker:', await p5.evaluate(() => new Promise((ok) => { const M = window.MotorNarrativo; const op = { capitulos: 1, semente: 'w40' }; const ref = M.escreverObra(op).capitulos[0].texto; const w = new Worker(URL.createObjectURL(new Blob([document.getElementById('motor').textContent + '\nself.onmessage=function(e){var o=MotorNarrativo.escreverObra(e.data);postMessage(o.capitulos[0].texto)}'], { type: 'text/javascript' }))); const t = setTimeout(() => ok('sem resposta do worker'), 120000); w.onmessage = (e) => { clearTimeout(t); ok(e.data === ref ? 'texto idêntico ao da página' : 'DIFERENTE'); }; w.postMessage(op); })));
console.log('v4.2 IndexedDB:', await p5.evaluate(async () => { const M = window.MotorNarrativo; const A = M.criarCacheLRU(M.armazenamentoIndexedDB('teste-v42-' + Date.now()), 4); await A.put('capitulos', '001', { t: 'a' }); await A.lote([{ colecao: 'capitulos', chave: '002', valor: { t: 'b' } }, { colecao: 'nucleo', chave: '001', valor: { x: 1 } }]); const l = await A.listar('capitulos'); const v = await A.get('nucleo', '001'); const e = await A.estatisticas(); return `chaves ${l.join(',')} · nucleo ${JSON.stringify(v)} · tipo ${e.tipo}`; }));
console.log('v3.5 crítica:', await p5.evaluate(() => { const o = window.MotorNarrativo.escreverObra({ capitulos: 2, semente: 's35' }); montarObra(o, 1); const g = (x) => document.getElementById(x); const d = [...document.querySelectorAll('#obOut details')].find((x) => /Crítica e revisão/.test(x.querySelector('summary')?.textContent || '')); if (!d || !g('crForm')) return 'SEM PAINEL'; g('crQ').value = 'A espada era pesado. As portas estava fechadas.'; g('crForm').requestSubmit(); return g('crR').textContent.replace(/\n/g, ' | ').slice(0, 220); }));
console.log('v3.3 narrativa:', await p5.evaluate(() => { const g = (x) => document.getElementById(x); if (!g('nqForm')) return 'SEM PAINEL'; g('nqForm').requestSubmit(); return g('nqR').textContent.slice(0, 200).replace(/\n/g, ' | '); }));
console.log('v3.2 agentes:', await p5.evaluate(() => { const g = (x) => document.getElementById(x); if (!g('agQ')) return 'SEM PAINEL'; g('agQ').value = 'A2'; g('agForm').requestSubmit(); return g('agR').textContent.slice(0, 200); }));
const salvoInfo = await p5.evaluate(async () => { const M = window.MotorNarrativo; const op = { capitulos: 3, semente: 's31' }; const it = M.gerarObra(op); const caps = [it.next().value]; it.return();
  const s = await salvarNoNavegador({ capitulos: caps }, op); const lista = await IDB.listar(); window.__ultimaObra = null; retomarSalvo(lista.find((x) => x.id === s.id)); return `salvos=${lista.length} válido=${M.validarSalvo(s).ok}`; });
await p5.waitForFunction(() => (window.__ultimaObra && window.__ultimaObra.capitulos.length === 3) || /Erro|inválid/.test(document.getElementById('obProg')?.textContent || ''), { timeout: 600000, polling: 1000 });
console.log('v3.1 salvar/retomar:', salvoInfo, await p5.evaluate(() => { const inteira = window.MotorNarrativo.escreverObra({ capitulos: 3, semente: 's31' }); const u = window.__ultimaObra; if (!u) return 'FALHOU: ' + document.getElementById('obProg').textContent; return inteira.capitulos.every((c, i) => c.texto === u.capitulos[i].texto) ? 'retomada: 3 capítulos idênticos à geração contínua' : 'retomada DIFERENTE da geração contínua'; }));
console.log('v4.3 checkpoint:', await p5.evaluate(async () => { const M = window.MotorNarrativo; const op = { capitulos: 3, semente: 's43' }; const CTL = { checkpoint: false, parar: false }; let CK = null;
  const it = M.gerarObra({ ...op, controle: CTL, aoCheckpoint: (c) => { CK = c; } }); const c1 = it.next().value; CTL.checkpoint = CTL.parar = true; const fim = it.next();
  const s = await salvarNoNavegador({ capitulos: [c1] }, op, CK); const s2 = await completarSalvo((await IDB.listar()).find((x) => x.id === s.id)); const t = performance.now(); const resto = [...M.retomarObra(s2, M.gerarObra)]; const ms = Math.round(performance.now() - t);
  const ref = M.escreverObra(op).capitulos.map((c) => M.hashTexto(c.texto)); const ok = resto.length === 2 && resto.every((c, i) => M.hashTexto(c.texto) === ref[i + 1]);
  return `parou=${fim.done} ck=${s2.checkpoint?.meta.capitulo} (${(JSON.stringify(s2.checkpoint).length / 1e6).toFixed(2)} MB) retomada=${resto.map((c) => c.numero)} ${ok ? 'IDÊNTICA' : 'DIFERENTE'} ${ms} ms`; }));
console.log('v4.4 janela de memória:', await p5.evaluate(async () => { const M = window.MotorNarrativo; const op = { capitulos: 8, semente: 's44', palavras: 900, leve: true };
  const ref = M.escreverObra(op); const A = M.armazenamentoIndexedDB('teste-v44-' + Date.now()); const o = M.escreverObra({ ...op, limites: { historicoEmMemoria: 2 }, armazenamento: A }); await o.persistir();
  const ig = o.capitulos.every((c, i) => c.hash ? c.hash === M.hashTexto(ref.capitulos[i].texto) : M.hashTexto(c.texto) === M.hashTexto(ref.capitulos[i].texto));
  const h = await A.listar('historico'); const pg = await A.get('historico', h[0]); const cap = await A.lerCapitulo?.(1);
  return `textos ${ig ? 'idênticos' : 'DIFERENTES'} · páginas de histórico no IndexedDB ${h.length} (1ª com ${pg?.eventos?.length} eventos) · eventos na memória ${o.nucleo.eventosEmMemoria}/${o.nucleo.eventos} · capítulo 1 lido de volta ${(await o.lerCapitulo(1))?.texto?.length > 100}`; }));
console.log('v4.6 frio OPFS no worker:', await p5.evaluate(() => new Promise((ok) => { const M = window.MotorNarrativo; const op = { capitulos: 8, semente: 's46', palavras: 900, leve: true };
  const ref = M.escreverObra(op).capitulos.map((c) => M.hashTexto(c.texto));
  const w = new Worker(URL.createObjectURL(new Blob([document.getElementById('motor').textContent + '\n' + window.__trabalhoObra.toString() + '\nself.onmessage=function(e){trabalhoObra(e.data.op)}'], { type: 'text/javascript' })));
  const t = setTimeout(() => ok('sem resposta do worker'), 300000);
  w.onmessage = (e) => { if (e.data.progresso) return; clearTimeout(t); if (e.data.erro) return ok('ERRO ' + e.data.erro); const o = e.data.fim; const ig = o.capitulos.every((c, i) => (c.hash || M.hashTexto(c.texto)) === ref[i]); ok(`textos ${ig ? 'idênticos' : 'DIFERENTES'} · frio ${e.data.frio?.tipo} com ${e.data.frio?.registros} registros (${e.data.frio?.bytes} bytes) · episódios no frio ${o.observabilidade.episodiosNoFrio}`); };
  w.postMessage({ op: { ...op, limites: { historicoEmMemoria: 2 } } }); })));
console.log('nota do capítulo:', await p5.evaluate(() => document.getElementById('obQual').querySelector('summary')?.textContent));
await p5.evaluate(() => document.getElementById('obAnalise').click());
await p5.waitForFunction(() => document.querySelector('#obAnaliseOut table'), { timeout: 120000 });
console.log('análise da obra:', await p5.evaluate(() => document.getElementById('obAnaliseOut').textContent.replace(/\s+/g, ' ').slice(0, 400)));
await p5.evaluate(() => document.getElementById('obra').scrollIntoView());
await p5.screenshot({ path: '/tmp/v16.png' });
await p5.evaluate(() => document.getElementById('obEditor').click());
await new Promise((r) => setTimeout(r, 6000));
console.log('obra no editor:', await p5.evaluate(() => document.getElementById('texto').value.slice(0, 100)));
await p5.evaluate(() => document.getElementById('qualGo').click());
console.log('intenções no editor:', await p5.evaluate(() => [...document.querySelectorAll('#qualOut summary')].map((x) => x.textContent).join(' | ').slice(0, 200)));
console.log('qualidade do editor:', await p5.evaluate(() => document.getElementById('qualOut').textContent.replace(/\s+/g, ' ').slice(0, 160)));
// v4.10 · P02-B-03: checkpoint no OPFS (quando há) e no IndexedDB (sem OPFS); parar, recarregar a página e retomar com cada base
{ const ids = {};
  for (const base of ['opfs', 'indexeddb']) ids[base] = await p5.evaluate(async (base) => { window.__semOPFS = base !== 'opfs'; const M = window.MotorNarrativo; const op = { capitulos: 3, semente: 's410' }; const CTL = { checkpoint: false, parar: false }; let CK = null;
    const it = M.gerarObra({ ...op, controle: CTL, aoCheckpoint: (c) => { CK = c; } }); const c1 = it.next().value; CTL.checkpoint = CTL.parar = true; it.next(); const s = await salvarNoNavegador({ capitulos: [c1] }, op, CK); return s.id; }, base);
  await p5.reload({ waitUntil: 'domcontentloaded' }); await p5.waitForFunction(() => window.MotorNarrativo && window.completarSalvo, { timeout: 120000 });
  for (const base of ['opfs', 'indexeddb']) console.log(`v4.10 checkpoint (${base}) depois de recarregar:`, await p5.evaluate(async (id) => { const M = window.MotorNarrativo; const bruto = (await IDB.listar()).find((x) => x.id === id); if (!bruto) return 'SALVO NÃO ENCONTRADO';
    const onde = bruto.checkpointEm === 'opfs' ? 'OPFS' : bruto.checkpoint ? 'IndexedDB' : 'NENHUM'; const s = await completarSalvo(bruto); const resto = [...M.retomarObra(s, M.gerarObra)];
    const ref = M.escreverObra({ capitulos: 3, semente: 's410' }).capitulos.map((c) => M.hashTexto(c.texto)); const ok = resto.length === 2 && resto.every((c, i) => M.hashTexto(c.texto) === ref[i + 1]);
    return `checkpoint em ${onde} · retomada ${ok ? 'IDÊNTICA' : 'DIFERENTE'} à obra contínua`; }, ids[base])); }
srv.close();
console.log('erros:', erros);
await b.close();
