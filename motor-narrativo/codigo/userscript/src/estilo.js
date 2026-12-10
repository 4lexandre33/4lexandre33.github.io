/**
 * Cores e CSS. Cada função tem um tom claro (grifo no texto) e um forte (partitura).
 */
import { FUNCOES } from '../../engine/src/index.js';

export const CORES = {
  representar: { nome: 'Representar', claro: '#ffe3c2', forte: '#e8590c' },
  expor: { nome: 'Expor', claro: '#d0ebff', forte: '#1971c2' },
  enunciar: { nome: 'Enunciar', claro: '#e5dbff', forte: '#6741d9' },
  descrever: { nome: 'Descrever', claro: '#d3f9d8', forte: '#2f9e44' },
  interiorizar: { nome: 'Interiorizar', claro: '#ffdeeb', forte: '#c2255c' },
  estruturar: { nome: 'Estruturar', claro: '#e9ecef', forte: '#495057' },
  focalizar: { nome: 'Focalizar', claro: '#fff3bf', forte: '#e0a800' },
  avaliar: { nome: 'Avaliar', claro: '#ffc9c9', forte: '#c92a2a' },
};

/** Cores para personagens (foco e mente). */
export const CORES_PERSONAGENS = ['#1c7ed6', '#d6336c', '#2b8a3e', '#f08c00', '#7048e8', '#0c8599', '#a61e4d', '#5c940d'];
export const corPersonagem = (i) => CORES_PERSONAGENS[i % CORES_PERSONAGENS.length];

/** CSS dos grifos: vale na página e na pré-visualização do painel. */
export function cssDosGrifos(nPersonagens = 8) {
  const r = [];
  r.push('.mn-frase{border-radius:2px;transition:background-color .15s,outline-color .15s;cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone}');
  r.push('.mn-frase:hover{outline:1px solid rgba(0,0,0,.35)}');
  r.push('.mn-frase.mn-sel{outline:2px solid #212529!important;outline-offset:1px}');
  for (const f of FUNCOES) {
    const c = CORES[f];
    r.push(`.mn-modo-dominante .mn-frase[data-dom="${f}"]{background-color:${c.claro}}`);
    r.push(`.mn-modo-f-${f} .mn-frase[data-ativas~="${f}"]{background-color:${c.claro};box-shadow:inset 0 -2px 0 ${c.forte}}`);
  }
  for (let i = 0; i < nPersonagens; i++) {
    r.push(`.mn-modo-foco .mn-frase[data-foco="${i}"]{background-color:${corPersonagem(i)}22;box-shadow:inset 0 -2px 0 ${corPersonagem(i)}}`);
    r.push(`.mn-modo-mente .mn-frase[data-mente="${i}"]{background-color:${corPersonagem(i)}2e}`);
  }
  // marca de transição de foco no começo da frase
  r.push('.mn-modo-foco .mn-frase[data-primeiro][data-tfoco="muda"]::before{content:"⟶ ";font:700 11px/1 system-ui,sans-serif;color:#c92a2a}');
  r.push('.mn-modo-foco .mn-frase[data-primeiro][data-tfoco="alterna"]::before{content:"↻ ";font:700 11px/1 system-ui,sans-serif;color:#6741d9}');
  r.push('.mn-modo-mente .mn-frase[data-primeiro][data-modo]::before{content:attr(data-modo) " ";font:700 10px/1 system-ui,sans-serif;color:#c2255c;vertical-align:super}');
  return r.join('\n');
}

export const CSS_PAINEL = `
:host{all:initial}
*{box-sizing:border-box}
.raiz{font:13px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#212529}
.lancador{position:fixed;right:18px;bottom:18px;z-index:2147483000;border:0;border-radius:999px;padding:10px 16px;
  background:#212529;color:#fff;font:600 13px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}
.lancador:hover{background:#343a40}
.painel{position:fixed;top:0;right:0;width:400px;max-width:100vw;height:100vh;z-index:2147483001;background:#fff;
  border-left:1px solid #dee2e6;box-shadow:-6px 0 24px rgba(0,0,0,.12);display:flex;flex-direction:column}
.painel[hidden]{display:none}
.topo{display:flex;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid #e9ecef}
.topo h1{font:700 14px system-ui,sans-serif;margin:0;flex:1}
.botao{border:1px solid #ced4da;background:#fff;border-radius:6px;padding:4px 8px;font:12px system-ui,sans-serif;cursor:pointer;color:#212529}
.botao:hover{background:#f1f3f5}
.botao.primario{background:#212529;color:#fff;border-color:#212529}
.botao.primario:hover{background:#343a40}
.corpo{flex:1;overflow:auto;padding:10px 12px 24px}
.secao{margin:0 0 14px}
.secao h2{font:700 11px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#868e96;margin:0 0 6px}
.linha{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
select,input[type=text],input[type=password],input[type=number],textarea{font:12px system-ui,sans-serif;border:1px solid #ced4da;border-radius:6px;padding:4px 6px;background:#fff;color:#212529}
textarea{width:100%;min-height:70px;resize:vertical}
.legenda{display:grid;grid-template-columns:1fr 1fr;gap:3px 10px}
.chip{display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer;user-select:none;border-radius:4px;padding:1px 3px}
.chip:hover{background:#f1f3f5}
.chip .cor{width:12px;height:12px;border-radius:3px;flex:none}
.numeros{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.numero{background:#f8f9fa;border-radius:8px;padding:6px 8px}
.numero b{display:block;font:700 18px system-ui,sans-serif}
.numero span{font-size:11px;color:#868e96}
.barra{display:flex;height:10px;border-radius:5px;overflow:hidden;background:#f1f3f5}
.barra i{display:block;height:100%}
.partitura{display:flex;border:1px solid #e9ecef;border-radius:8px;overflow:hidden}
.rotulos{flex:none;width:86px;border-right:1px solid #e9ecef;background:#fafafa}
.rotulos div{height:16px;font:11px/16px system-ui,sans-serif;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rotulos div.sep{border-top:1px solid #dee2e6}
.pista{overflow-x:auto;overflow-y:hidden;flex:1}
canvas{display:block;cursor:crosshair}
.detalhe{background:#f8f9fa;border-radius:8px;padding:8px 10px}
.detalhe .texto{font:italic 13px/1.45 Georgia,serif;margin:0 0 6px;max-height:110px;overflow:auto}
.detalhe table{width:100%;border-collapse:collapse;font-size:12px}
.detalhe td{padding:2px 4px;border-top:1px solid #e9ecef;vertical-align:top}
.detalhe td:first-child{width:92px;color:#495057}
.ativo{font-weight:600}
.pistas{color:#868e96;font-size:11px}
.correcao{margin-top:8px;border-top:1px dashed #ced4da;padding-top:8px}
.correcao .grade{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;margin:4px 0}
.correcao label{font-size:12px}
.aviso{background:#fff9db;border:1px solid #ffe066;border-radius:8px;padding:8px;font-size:12px}
.previa{font:15px/1.7 Georgia,serif;border:1px solid #e9ecef;border-radius:8px;padding:10px;max-height:50vh;overflow:auto}
.previa p{margin:0 0 .8em}
.dica{position:fixed;z-index:2147483002;max-width:300px;background:#212529;color:#f8f9fa;border-radius:8px;padding:8px 10px;
  font:12px/1.45 system-ui,sans-serif;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.dica[hidden]{display:none}
.dica b{color:#fff}
.dica .p{color:#adb5bd}
.modal{position:fixed;inset:0;z-index:2147483003;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}
.modal[hidden]{display:none}
.caixa{background:#fff;border-radius:12px;width:min(520px,94vw);max-height:90vh;overflow:auto;padding:16px 18px}
.caixa h2{font:700 15px system-ui,sans-serif;margin:0 0 10px;text-transform:none;letter-spacing:0;color:#212529}
.caixa label.campo{display:block;margin:10px 0 3px;font-weight:600;font-size:12px}
.caixa .ajuda{color:#868e96;font-size:11px;margin:2px 0 0}
.caixa input[type=text],.caixa input[type=password]{width:100%}
.rodape{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}
`;
