/**
 * T23 · Ponto de entrada do userscript.
 * O motor vai embutido no arquivo final (tools/build.mjs), então não precisa de @require.
 */
import { criarApp } from './app.js';

function iniciar() {
  if (window.top !== window.self) return; // não roda dentro de iframes
  if (document.getElementById('mn-host')) return;
  window.MotorNarrativoApp = criarApp(window);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
else iniciar();
