/**
 * T23 · Ponto de entrada do userscript.
 * O motor vai embutido no arquivo final (tools/build.mjs), então não precisa de @require.
 */
import { criarApp } from './app.js';
import { carregarLexico, carregarAfixos, carregarRelacoes } from '../../engine/src/index.js';

// biblioteca grande (mais de 300 mil palavras), baixada pelo Tampermonkey uma vez com @resource
try {
  // eslint-disable-next-line no-undef
  const t = typeof GM_getResourceText === 'function' ? GM_getResourceText('lexico') : '';
  if (t && t.startsWith('#lexico-motor-narrativo')) {
    carregarLexico(t);
    // eslint-disable-next-line no-undef
    const af = GM_getResourceText('afixos'); if (af && af.startsWith('#afixos-motor-narrativo')) carregarAfixos(af);
    // eslint-disable-next-line no-undef
    const rl = GM_getResourceText('relacoes'); if (rl && rl.startsWith('#relacoes-motor-narrativo')) carregarRelacoes(rl);
  }
} catch { /* sem a biblioteca grande, segue com a curada */ }

function iniciar() {
  if (window.top !== window.self) return; // não roda dentro de iframes
  if (document.getElementById('mn-host')) return;
  window.MotorNarrativoApp = criarApp(window);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
else iniciar();
