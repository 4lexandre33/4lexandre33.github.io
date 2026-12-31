import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage(); const erros = [];
p.on('pageerror', (e) => erros.push(e.message));
await p.setViewport({ width: 1280, height: 900 });
await p.goto('file:///home/claude/motor-narrativo/site/index.html', { waitUntil: 'networkidle0' });
await p.evaluate(() => { document.getElementById('prRastro').checked = true; document.getElementById('prFanfic').checked = true; document.getElementById('prMemoria').checked = true; document.getElementById('prGo').click(); });
await new Promise((r) => setTimeout(r, 1500));
const res = await p.evaluate(() => [document.getElementById('prRes').textContent, document.querySelectorAll('#prOut p').length, document.querySelector('#prOut p.cenaEv')?.textContent, document.querySelectorAll('#prOut p')[1]?.textContent.slice(0, 120)]);
console.log(res, erros);
await p.evaluate(() => document.getElementById('procedural').scrollIntoView());
await p.screenshot({ path: '/tmp/ck/site-procedural.png' });
await b.close();
/* UC-E01: o mesmo painel com o universo de One Piece */
const b2 = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p2 = await b2.newPage(); const erros2 = []; p2.on('pageerror', (e) => erros2.push(e.message)); await p2.setViewport({ width: 1280, height: 900 });
await p2.goto('file:///home/claude/motor-narrativo/site/index.html', { waitUntil: 'networkidle0' });
await p2.evaluate(() => { const s = document.getElementById('prCanon'); s.value = 'one-piece'; s.dispatchEvent(new Event('change')); document.getElementById('prEntrada').value = 'irmao-de-dadan'; document.getElementById('prAlvo').value = 'saga-alabasta'; document.getElementById('prPoder').value = 'a Mera Mera no Mi'; document.getElementById('prOrigem').value = 'o Brasil de 2026'; document.getElementById('prRastro').checked = true; document.getElementById('prGo').click(); });
await new Promise((r) => setTimeout(r, 1500));
console.log(await p2.evaluate(() => [document.getElementById('prOut').innerText.slice(0, 200), document.getElementById('prRes').innerText, document.querySelectorAll('#prOut p').length, document.querySelectorAll('#prEntrada option').length, [...document.querySelectorAll('#prOut p.cenaEv')].slice(-2).map((x) => x.textContent.slice(0, 90))]), erros2);
await p2.evaluate(() => document.getElementById('procedural').scrollIntoView()); await p2.screenshot({ path: '/tmp/ck/site-procedural-universo.png' });
await b2.close();
/* EN-F01: o painel com entidades */
const b3 = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p3 = await b3.newPage(); const erros3 = []; p3.on('pageerror', (e) => erros3.push(e.message)); await p3.setViewport({ width: 1280, height: 900 });
await p3.goto('file:///home/claude/motor-narrativo/site/index.html', { waitUntil: 'networkidle0' });
await p3.evaluate(() => { document.getElementById('prEntidades').value = 'objeto: espada antiga @ vila\nnavio: Corvo Negro\ncriatura: lobo de prata @ floresta\ngrupo: Irmandade da Lua [líder: Ren]\norganização: Guarda Real\nentidade: Deus do Lago @ templo\nfestival: Festival das Lanternas\nrecurso: moedas de ouro'; document.getElementById('prRastro').checked = true; document.getElementById('prGo').click(); });
await new Promise((r) => setTimeout(r, 1500));
console.log(await p3.evaluate(() => [document.getElementById('prRes').innerText, [...document.querySelectorAll('#prOut p.cenaEv')].filter((x) => x.textContent.includes('entidades:')).length]), erros3);
await p3.evaluate(() => document.getElementById('procedural').scrollIntoView()); await p3.screenshot({ path: '/tmp/ck/site-procedural-entidades.png' }); await b3.close();
/* VA-E02: o painel com a ficha preenchida pela aplicação */
const b4 = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p4 = await b4.newPage(); const erros4 = []; p4.on('pageerror', (e) => erros4.push(e.message)); await p4.setViewport({ width: 1280, height: 900 });
await p4.goto('file:///home/claude/motor-narrativo/site/index.html', { waitUntil: 'networkidle0' });
await p4.evaluate(() => { document.getElementById('prAuto').checked = true; document.getElementById('prAmbientacao').value = 'ficcaoCientifica'; document.getElementById('prGo').click(); });
await new Promise((r) => setTimeout(r, 1500));
console.log(await p4.evaluate(() => [document.getElementById('prRes').innerText, document.querySelectorAll('#prOut p').length, document.querySelectorAll('#prOut p')[0]?.textContent.slice(0, 160)]), erros4);
await p4.evaluate(() => document.getElementById('procedural').scrollIntoView()); await p4.screenshot({ path: '/tmp/ck/site-procedural-auto.png' }); await b4.close();
