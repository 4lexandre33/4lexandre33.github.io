/**
 * T23 + T27–T30 · O app do userscript: grifo por cores, dica, partitura, correção e exportação.
 */
import { analisar, FUNCOES, paraGabarito, calcularTransicoes, calcularEstatisticas, refinarComIA, TAXONOMIA } from '../../engine/src/index.js';
import { encontrarAlvos, textoDoEditor } from './adaptadores.js';
import { textoDoElemento, envolverFrases, desembrulhar } from './mapa-dom.js';
import { CORES, corPersonagem, cssDosGrifos, CSS_PAINEL } from './estilo.js';
import { lerConfig, salvarConfig, lerCorrecoes, salvarCorrecoes, PADRAO } from './config.js';
import { criarChamadaClaude } from './ia.js';

const MODOS = [
  ['dominante', 'Função dominante'],
  ['foco', 'Foco (quem vê)'],
  ['mente', 'Mente (quem pensa)'],
  ...FUNCOES.map((f) => [`f-${f}`, `Só ${CORES[f].nome.toLowerCase()}`]),
];

function h(tag, attrs = {}, ...filhos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const f of filhos.flat()) if (f != null && f !== false) el.append(f instanceof Node ? f : String(f));
  return el;
}

/** Junta vários blocos (capítulos) num só texto, mantendo o mapa de nós. */
function textoDeVarios(raizes, ignorar) {
  const mapa = { texto: '', pedacos: [], italicos: [] };
  raizes.forEach((r, i) => {
    if (i) mapa.texto += '\n\n';
    const m = textoDoElemento(r, ignorar);
    const off = mapa.texto.length;
    for (const p of m.pedacos) mapa.pedacos.push({ ...p, inicio: p.inicio + off, fim: p.fim + off });
    for (const [a, b] of m.italicos) mapa.italicos.push([a + off, b + off]);
    mapa.texto += m.texto;
  });
  return mapa;
}

const chaveDaPagina = () => location.host + location.pathname;
const chaveDaFrase = (t) => t.replace(/\s+/g, ' ').trim().slice(0, 120);

export function criarApp(win = window) {
  const doc = win.document;
  const estado = {
    config: lerConfig(),
    resultado: null,
    alvos: null,
    modo: 'leitura',          // 'leitura' (grifa a página) ou 'editor' (pré-visualização no painel)
    spans: new Map(),
    raizes: [],
    selecionada: null,
    modoGrifo: 'dominante',
    personagens: [],          // ordem de cor
  };

  /* ---------- montagem ---------- */
  const estiloPagina = doc.createElement('style');
  estiloPagina.id = 'mn-estilo';
  estiloPagina.textContent = cssDosGrifos();
  (doc.head || doc.documentElement).appendChild(estiloPagina);

  const host = h('div', { class: 'mn-ui', id: 'mn-host' });
  doc.documentElement.appendChild(host);
  const raiz = host.attachShadow({ mode: 'open' });
  raiz.append(h('style', {}, CSS_PAINEL + '\n' + cssDosGrifos()));
  const app = h('div', { class: 'raiz' });
  raiz.append(app);

  const lancador = h('button', { class: 'lancador', type: 'button', onclick: () => alternarPainel(true) }, '◐ Analisar narração');
  const dica = h('div', { class: 'dica', hidden: true });
  const corpo = h('div', { class: 'corpo' });
  const seletorModo = h('select', { onchange: (e) => definirModo(e.target.value) },
    MODOS.map(([v, n]) => h('option', { value: v }, n)));
  const painel = h('aside', { class: 'painel', hidden: true },
    h('div', { class: 'topo' },
      h('h1', {}, 'Motor narrativo'),
      h('button', { class: 'botao', type: 'button', title: 'Analisar de novo', onclick: () => executar() }, '↻'),
      h('button', { class: 'botao', type: 'button', title: 'Configurações', onclick: abrirConfig }, '⚙'),
      h('button', { class: 'botao', type: 'button', title: 'Fechar', onclick: () => alternarPainel(false) }, '✕')),
    corpo);
  const modal = h('div', { class: 'modal', hidden: true, onclick: (e) => { if (e.target === modal) modal.hidden = true; } });
  app.append(lancador, painel, dica, modal);

  /* ---------- análise ---------- */
  function limpar() {
    for (const r of estado.raizes) desembrulhar(r);
    estado.raizes = [];
    estado.spans = new Map();
    estado.resultado = null;
    estado.selecionada = null;
    doc.documentElement.classList.remove(...[...doc.documentElement.classList].filter((c) => c.startsWith('mn-modo-')));
  }

  function opcoesDoMotor() {
    const c = estado.config;
    return { personagens: c.personagens, limiar: c.limiar, funcoes: c.funcoes };
  }

  function executar() {
    limpar();
    estado.semGrifos = false;
    estado.alvos = encontrarAlvos(doc, win.location, estado.config);
    const { leitura, editor } = estado.alvos;
    if (leitura.length) {
      estado.modo = 'leitura';
      const mapa = textoDeVarios(leitura, estado.alvos.adaptador.ignorar);
      estado.resultado = analisar(mapa.texto, { ...opcoesDoMotor(), italicos: mapa.italicos });
      aplicarCorrecoesSalvas();
      estado.spans = envolverFrases(mapa, estado.resultado.frases, doc);
      estado.raizes = leitura;
    } else if (editor.length) {
      estado.modo = 'editor';
      estado.resultado = analisar(textoDoEditor(editor[0]), opcoesDoMotor());
      aplicarCorrecoesSalvas();
    }
    if (estado.resultado) {
      ordenarPersonagens();
      marcarSpans();
      definirModo(estado.modoGrifo);
    }
    desenhar();
    return estado.resultado;
  }

  function ordenarPersonagens() {
    const st = estado.resultado.estatisticas.focalizadores;
    const nomes = new Set(Object.keys(st).sort((a, b) => st[b] - st[a]));
    for (const f of estado.resultado.frases) if (f.funcoes.interiorizar.quem) nomes.add(f.funcoes.interiorizar.quem);
    estado.personagens = [...nomes];
  }

  function marcarSpans() {
    const idx = (n) => (n ? estado.personagens.indexOf(n) : -1);
    for (const f of estado.resultado.frases) {
      const spans = estado.spans.get(f.indice) || [];
      const ativas = FUNCOES.filter((n) => f.funcoes[n].ativo).join(' ');
      spans.forEach((s, k) => {
        s.dataset.dom = f.dominante;
        s.dataset.ativas = ativas;
        const iF = idx(f.funcoes.focalizar.quem);
        if (iF >= 0) s.dataset.foco = String(iF); else delete s.dataset.foco;
        const iM = idx(f.funcoes.interiorizar.quem);
        if (iM >= 0) s.dataset.mente = String(iM); else delete s.dataset.mente;
        if (f.funcoes.interiorizar.modo) s.dataset.modo = String(f.funcoes.interiorizar.modo); else delete s.dataset.modo;
        s.dataset.tfoco = f.transicoes.focalizar;
        if (k === 0) s.dataset.primeiro = ''; else delete s.dataset.primeiro;
      });
    }
  }

  function definirModo(m) {
    estado.modoGrifo = m;
    seletorModo.value = m;
    const alvos = [doc.documentElement, raiz.querySelector('.previa')].filter(Boolean);
    for (const el of alvos) {
      el.classList.remove(...[...el.classList].filter((c) => c.startsWith('mn-modo-')));
      if (estado.resultado) el.classList.add(`mn-modo-${m}`);
    }
  }

  /* ---------- correções (T30) ---------- */
  function aplicarCorrecoesSalvas() {
    const corr = lerCorrecoes(chaveDaPagina());
    let n = 0;
    for (const f of estado.resultado.frases) {
      const c = corr[chaveDaFrase(f.texto)];
      if (c) {
        aplicarCorrecao(f, c);
        n++;
      }
    }
    if (n) recalcular();
  }

  function aplicarCorrecao(f, c) {
    for (const n of FUNCOES) {
      f.funcoes[n].ativo = c.funcoes.includes(n);
      if (f.funcoes[n].ativo) f.funcoes[n].score = Math.max(f.funcoes[n].score, 0.6);
    }
    f.dominante = c.dominante;
    f.funcoes.focalizar.quem = c.focalizador || null;
    f.funcoes.interiorizar.quem = c.interiorizado || null;
    f.funcoes.interiorizar.modo = c.modo || null;
    f.corrigida = true;
  }

  function recalcular() {
    const r = estado.resultado;
    r.transicoes = calcularTransicoes(r.frases);
    r.estatisticas = calcularEstatisticas(r.frases, r.transicoes);
  }

  function salvarCorrecao(f, c) {
    aplicarCorrecao(f, c);
    recalcular();
    const todas = lerCorrecoes(chaveDaPagina());
    todas[chaveDaFrase(f.texto)] = c;
    salvarCorrecoes(chaveDaPagina(), todas);
    ordenarPersonagens();
    marcarSpans();
    desenhar();
  }

  function exportar() {
    const r = estado.resultado;
    const g = paraGabarito(r, win.location.href);
    g.texto = r.frases.map((f) => f.texto).join('\n');
    g.personagens = estado.config.personagens;
    g.anotador = 'userscript Motor narrativo (frases com "corrigida": true foram revisadas à mão)';
    const nome = `anotacao-${(win.location.pathname.split('/').filter(Boolean).join('-') || 'pagina').slice(0, 60)}.json`;
    const blob = new Blob([JSON.stringify(g, null, 1)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: nome });
    doc.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    return g;
  }

  async function revisarComIA(botao) {
    const c = estado.config.ia;
    botao.disabled = true;
    botao.textContent = 'Revisando…';
    try {
      const { revisadas } = await refinarComIA(estado.resultado, criarChamadaClaude(c), { limiar: c.limiar });
      ordenarPersonagens();
      marcarSpans();
      desenhar();
      botao.textContent = `${revisadas} frases revisadas`;
    } catch (e) {
      botao.textContent = `Erro: ${e.message}`;
    } finally {
      botao.disabled = false;
    }
  }

  /* ---------- seleção, dica e rolagem ---------- */
  function selecionar(i, rolar = false) {
    for (const s of doc.querySelectorAll('.mn-frase.mn-sel')) s.classList.remove('mn-sel');
    for (const s of raiz.querySelectorAll('.mn-frase.mn-sel')) s.classList.remove('mn-sel');
    estado.selecionada = i;
    const spans = estado.modo === 'leitura' ? estado.spans.get(i) || [] : [...raiz.querySelectorAll(`.previa .mn-frase[data-i="${i}"]`)];
    spans.forEach((s) => s.classList.add('mn-sel'));
    if (rolar && spans[0]) spans[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
    desenharDetalhe();
    desenharPartitura();
  }

  function textoDaDica(f) {
    const linhas = [];
    linhas.push(`${CORES[f.dominante].nome}${f.corrigida ? ' · corrigida' : ''}${f.fonte === 'ia' ? ' · IA' : ''}`);
    const ativas = FUNCOES.filter((n) => f.funcoes[n].ativo).map((n) => `${CORES[n].nome}${f.funcoes[n].subtipo && TAXONOMIA[n]?.subtipos[f.funcoes[n].subtipo] ? ' (' + TAXONOMIA[n].subtipos[f.funcoes[n].subtipo].nome.toLowerCase() + ')' : ''} ${Math.round(f.funcoes[n].score * 100)}%`);
    if (ativas.length) linhas.push(ativas.join(' · '));
    const foc = f.funcoes.focalizar;
    if (foc.quem) linhas.push(`Foco: ${foc.quem}${foc.marcado ? ' (marcado)' : ''}${f.transicoes.focalizar !== 'mantem' ? ` — ${f.transicoes.focalizar}` : ''}`);
    const m = f.funcoes.interiorizar;
    if (m.quem || m.modo) linhas.push(`Mente: ${m.quem || '?'} · modo ${m.modo}`);
    return linhas;
  }

  function mostrarDica(alvo, x, y) {
    const f = estado.resultado?.frases[Number(alvo.dataset.i)];
    if (!f) return;
    dica.replaceChildren(...textoDaDica(f).map((l, k) => {
      const d = h('div', { class: k ? 'p' : '' });
      if (k === 0) d.append(h('b', {}, l));
      else d.textContent = l;
      return d;
    }));
    dica.hidden = false;
    const w = 300;
    dica.style.left = `${Math.min(x + 14, win.innerWidth - w - 10)}px`;
    dica.style.top = `${Math.min(y + 16, win.innerHeight - 120)}px`;
  }

  const aoPassar = (e) => {
    const alvo = e.composedPath ? e.composedPath().find((n) => n.classList?.contains?.('mn-frase')) : e.target.closest?.('.mn-frase');
    if (alvo) mostrarDica(alvo, e.clientX, e.clientY);
    else dica.hidden = true;
  };
  const aoClicar = (e) => {
    const alvo = e.composedPath ? e.composedPath().find((n) => n.classList?.contains?.('mn-frase')) : e.target.closest?.('.mn-frase');
    if (!alvo || !estado.resultado) return;
    alternarPainel(true);
    selecionar(Number(alvo.dataset.i));
  };
  doc.addEventListener('mouseover', aoPassar);
  doc.addEventListener('click', aoClicar);
  raiz.addEventListener('mouseover', aoPassar);
  raiz.addEventListener('click', aoClicar);

  /* ---------- painel ---------- */
  function alternarPainel(abrir) {
    painel.hidden = !abrir;
    lancador.hidden = abrir;
    if (abrir && !estado.resultado) executar();
    else if (abrir) desenhar();
    if (!abrir) dica.hidden = true;
  }

  let refsPartitura = null;
  let refDetalhe = null;

  function desenhar() {
    corpo.replaceChildren();
    const r = estado.resultado;
    if (estado.semGrifos) {
      corpo.append(h('div', { class: 'aviso' }, 'Grifos removidos. Clique em ↻ para analisar de novo.'));
      return;
    }
    if (!r || !r.frases.length) {
      corpo.append(h('div', { class: 'aviso' },
        'Não achei o texto do capítulo nesta página. Abra um capítulo, ou informe um seletor CSS em ⚙ Configurações.',
        estado.alvos ? h('div', { class: 'pistas' }, `Adaptador: ${estado.alvos.adaptador.nome}`) : null));
      return;
    }
    const st = r.estatisticas;

    corpo.append(h('div', { class: 'secao' },
      h('div', { class: 'linha' }, h('span', {}, 'Grifo:'), seletorModo),
      h('div', { class: 'pistas', style: { marginTop: '4px' } },
        `${estado.alvos.adaptador.nome} · ${estado.modo === 'leitura' ? 'grifando a página' : 'campo de escrita (pré-visualização abaixo)'} · narrador em ${r.narrador.pessoa}ª pessoa`)));

    // legenda: clicar numa função mostra só ela
    corpo.append(h('div', { class: 'secao' }, h('h2', {}, 'Funções'),
      h('div', { class: 'legenda' }, FUNCOES.map((f) => h('span', {
        class: 'chip', title: `Mostrar só ${CORES[f].nome.toLowerCase()}`,
        onclick: () => definirModo(estado.modoGrifo === `f-${f}` ? 'dominante' : `f-${f}`),
      }, h('i', { class: 'cor', style: { background: CORES[f].forte } }), `${CORES[f].nome} · ${st.ativas[f]}`)))));

    corpo.append(h('div', { class: 'secao' }, h('h2', {}, 'Resumo'),
      h('div', { class: 'numeros' },
        h('div', { class: 'numero' }, h('b', {}, String(st.totalFrases)), h('span', {}, 'frases')),
        h('div', { class: 'numero' }, h('b', {}, String(st.mudancasDeFoco)), h('span', {}, 'mudanças de foco')),
        h('div', { class: 'numero' }, h('b', {}, String(st.alternanciasDeFoco)), h('span', {}, 'alternâncias A→B→A'))),
      h('div', { style: { margin: '8px 0 3px', fontSize: '11px', color: '#868e96' } }, 'Função dominante ao longo do texto'),
      h('div', { class: 'barra' }, FUNCOES.filter((f) => st.dominantes[f]).map((f) => h('i', {
        title: `${CORES[f].nome}: ${st.dominantes[f]}`, style: { width: `${(100 * st.dominantes[f]) / st.totalFrases}%`, background: CORES[f].forte },
      }))),
      estado.personagens.length ? h('div', { class: 'linha', style: { marginTop: '8px' } },
        estado.personagens.map((p, i) => h('span', { class: 'chip', onclick: () => definirModo('foco') },
          h('i', { class: 'cor', style: { background: corPersonagem(i) } }),
          `${p} · ${st.focalizadores[p] || 0}`))) : null,
      h('div', { class: 'pistas', style: { marginTop: '6px' } },
        `Interiorização: modo 1 (psiconarração) ${st.modosInteriorizacao[1]} · modo 2 (indireto livre) ${st.modosInteriorizacao[2]} · modo 3 (citado) ${st.modosInteriorizacao[3]}`)));

    // partitura
    const canvas = h('canvas', {});
    const pista = h('div', { class: 'pista' }, canvas);
    const linhas = [...FUNCOES.map((f) => CORES[f].nome), 'Foco', 'Mente'];
    corpo.append(h('div', { class: 'secao' }, h('h2', {}, 'Partitura'),
      h('div', { class: 'partitura' },
        h('div', { class: 'rotulos' }, linhas.map((l, k) => h('div', { class: k === 8 ? 'sep' : '' }, l))),
        pista),
      h('div', { class: 'pistas', style: { marginTop: '4px' } }, 'Cada coluna é uma frase. Linha vermelha: o foco muda. Roxa: alterna de volta. Clique para ir até a frase.')));
    refsPartitura = { canvas, pista };
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const i = Math.floor((e.clientX - rect.left) / refsPartitura.larg);
      if (i >= 0 && i < r.frases.length) selecionar(i, true);
    });
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const i = Math.floor((e.clientX - rect.left) / refsPartitura.larg);
      canvas.title = r.frases[i] ? `#${i + 1}: ${r.frases[i].texto.slice(0, 90)}` : '';
    });

    refDetalhe = h('div', { class: 'secao' });
    corpo.append(refDetalhe);

    if (estado.modo === 'editor') {
      const previa = h('div', { class: 'previa' });
      let par = -1;
      let p = null;
      for (const f of r.frases) {
        if (f.paragrafo !== par) {
          p = h('p');
          previa.append(p);
          par = f.paragrafo;
        }
        const s = h('span', { class: 'mn-frase' });
        s.dataset.i = String(f.indice);
        s.textContent = f.texto;
        p.append(s, ' ');
        estado.spans.set(f.indice, [s]);
      }
      corpo.append(h('div', { class: 'secao' }, h('h2', {}, 'Pré-visualização do campo de escrita'), previa));
      marcarSpans();
    }

    const botaoIA = h('button', { class: 'botao', type: 'button', onclick: (e) => revisarComIA(e.currentTarget) }, 'Revisar incertas com IA');
    corpo.append(h('div', { class: 'secao' }, h('h2', {}, 'Anotação'),
      h('div', { class: 'linha' },
        h('button', { class: 'botao primario', type: 'button', onclick: exportar }, 'Exportar anotação (JSON)'),
        estado.modo === 'leitura' ? h('button', { class: 'botao', type: 'button', onclick: () => { limpar(); estado.semGrifos = true; desenhar(); } }, 'Tirar grifos') : null,
        estado.config.ia.ligada ? botaoIA : null),
      h('div', { class: 'pistas', style: { marginTop: '4px' } },
        'Clique numa frase para ver os detalhes e corrigir. As correções ficam salvas e saem no JSON, que serve de gabarito para o avaliador.')));

    definirModo(estado.modoGrifo);
    desenharPartitura();
    desenharDetalhe();
  }

  function desenharPartitura() {
    if (!refsPartitura || !estado.resultado) return;
    const { canvas, pista } = refsPartitura;
    const fr = estado.resultado.frases;
    const larguraVisivel = Math.max(200, (pista.clientWidth || 290));
    const larg = Math.max(3, Math.floor(larguraVisivel / Math.max(1, fr.length)));
    refsPartitura.larg = larg;
    const alt = 16;
    const nLinhas = 10;
    const dpr = win.devicePixelRatio || 1;
    canvas.width = fr.length * larg * dpr;
    canvas.height = nLinhas * alt * dpr;
    canvas.style.width = `${fr.length * larg}px`;
    canvas.style.height = `${nLinhas * alt}px`;
    let c = null;
    try { c = canvas.getContext('2d'); } catch { c = null; }
    if (!c) return;
    c.scale(dpr, dpr);
    c.clearRect(0, 0, fr.length * larg, nLinhas * alt);
    // linhas de transição de foco atravessando tudo (por trás)
    fr.forEach((f, i) => {
      const t = f.transicoes.focalizar;
      if (t === 'muda' && i > 0 && fr[i - 1].funcoes.focalizar.quem) {
        c.fillStyle = 'rgba(201,42,42,.28)';
        c.fillRect(i * larg, 0, Math.max(1, larg / 3), nLinhas * alt);
      } else if (t === 'alterna') {
        c.fillStyle = 'rgba(103,65,217,.28)';
        c.fillRect(i * larg, 0, Math.max(1, larg / 3), nLinhas * alt);
      }
    });
    FUNCOES.forEach((n, linha) => {
      const cor = CORES[n].forte;
      fr.forEach((f, i) => {
        const fn = f.funcoes[n];
        if (!fn.ativo) return;
        c.globalAlpha = f.dominante === n ? 1 : 0.35 + 0.4 * fn.score;
        c.fillStyle = cor;
        c.fillRect(i * larg + 0.5, linha * alt + 3, Math.max(1, larg - 1), alt - 6);
      });
    });
    c.globalAlpha = 1;
    const idx = (q) => estado.personagens.indexOf(q);
    fr.forEach((f, i) => {
      const q = f.funcoes.focalizar.quem;
      if (q) {
        c.fillStyle = corPersonagem(idx(q));
        c.globalAlpha = f.funcoes.focalizar.marcado ? 1 : 0.45;
        c.fillRect(i * larg, 8 * alt + 3, larg, alt - 6);
      }
      const m = f.funcoes.interiorizar;
      if (m.quem && m.modo) {
        c.globalAlpha = 1;
        c.fillStyle = corPersonagem(Math.max(0, idx(m.quem)));
        const hM = ((alt - 6) * m.modo) / 3;
        c.fillRect(i * larg + 0.5, 9 * alt + 3 + (alt - 6 - hM), Math.max(1, larg - 1), hM);
      }
    });
    c.globalAlpha = 1;
    if (estado.selecionada != null) {
      c.strokeStyle = '#212529';
      c.lineWidth = 1.5;
      c.strokeRect(estado.selecionada * larg + 0.75, 0.75, larg - 1.5, nLinhas * alt - 1.5);
    }
  }

  function desenharDetalhe() {
    if (!refDetalhe) return;
    refDetalhe.replaceChildren();
    const r = estado.resultado;
    const i = estado.selecionada;
    if (!r || i == null) {
      refDetalhe.append(h('h2', {}, 'Frase'), h('div', { class: 'pistas' }, 'Passe o mouse sobre o texto para ver as etiquetas; clique para abrir aqui.'));
      return;
    }
    const f = r.frases[i];
    const tabela = h('table', {}, FUNCOES.map((n) => {
      const fn = f.funcoes[n];
      const extra = n === 'focalizar' && fn.quem ? ` · ${fn.quem}${fn.marcado ? ' (marcado)' : ' (herdado)'}`
        : n === 'interiorizar' && fn.modo ? ` · ${fn.quem || '?'} · modo ${fn.modo}` : '';
      const tr = f.transicoes[n] !== 'mantem' ? ` · ${f.transicoes[n]}` : '';
      return h('tr', {},
        h('td', { class: fn.ativo ? 'ativo' : '' }, h('i', { class: 'cor', style: { display: 'inline-block', width: '9px', height: '9px', borderRadius: '2px', marginRight: '4px', background: fn.ativo ? CORES[n].forte : '#dee2e6' } }), CORES[n].nome),
        h('td', {}, `${Math.round(fn.score * 100)}%${extra}${tr}`, fn.pistas?.length ? h('div', { class: 'pistas' }, fn.pistas.join(', ')) : null));
    }));

    // formulário de correção
    function camadasDaFrase(res, k) {
      const cam = res.camadas; const p = cam && cam.porFrase[k];
      if (!p) return null;
      const ops = [p.c1.principal, ...p.c1.secundarias].filter((x) => x != null).map((id) => cam.c1.operacoes[id]);
      const sits = p.c4.map((id) => cam.c4.situacoes[id]);
      const linha = (rot, txt) => h('tr', {}, h('td', {}, rot), h('td', {}, txt));
      return h('table', { style: { marginTop: '6px' } },
        linha('C5', `${p.c5.sub || p.c5.d}${p.c5.subNome ? ' ' + p.c5.subNome : ''} · ${p.c5.tempo.ritmo}`),
        linha('C4', sits.length ? sits.map((x) => `${x.tipo} ${x.descricao}`).join(' · ') : '—'),
        linha('C2', ops.length ? ops.map((o) => o.papelNome).join(' · ') : '—'),
        linha('C1', ops.length ? ops.map((o) => `${o.n} ${o.nome}`).join(' · ') + ` · tensão ${Math.round(p.tensao * 100)}%` : '∅'));
    }
    const sel = h('select', {}, FUNCOES.map((n) => h('option', { value: n, selected: n === f.dominante }, CORES[n].nome)));
    const caixas = FUNCOES.map((n) => {
      const cb = h('input', { type: 'checkbox', checked: f.funcoes[n].ativo });
      return [n, cb, h('label', {}, cb, ` ${CORES[n].nome}`)];
    });
    const lista = `mn-pers-${Math.random().toString(36).slice(2)}`;
    const dl = h('datalist', { id: lista }, [...estado.personagens, 'narrador'].map((p) => h('option', { value: p })));
    const foco = h('input', { type: 'text', value: f.funcoes.focalizar.quem || '', placeholder: 'ninguém', list: lista, style: { width: '120px' } });
    const mente = h('input', { type: 'text', value: f.funcoes.interiorizar.quem || '', placeholder: 'ninguém', list: lista, style: { width: '120px' } });
    const modo = h('select', {}, [['', '—'], ['1', '1 psiconarração'], ['2', '2 indireto livre'], ['3', '3 citado']].map(([v, t]) => h('option', { value: v, selected: String(f.funcoes.interiorizar.modo || '') === v }, t)));
    const salvar = h('button', { class: 'botao primario', type: 'button', onclick: () => {
      salvarCorrecao(f, {
        funcoes: caixas.filter(([, cb]) => cb.checked).map(([n]) => n),
        dominante: sel.value,
        focalizador: foco.value.trim() || null,
        interiorizado: mente.value.trim() || null,
        modo: modo.value ? Number(modo.value) : null,
      });
      selecionar(i);
    } }, 'Salvar correção');

    refDetalhe.append(h('h2', {}, `Frase ${i + 1} de ${r.frases.length}${f.corrigida ? ' · corrigida' : ''}`),
      h('div', { class: 'detalhe' },
        h('p', { class: 'texto' }, f.texto),
        tabela,
        camadasDaFrase(r, i),
        h('div', { class: 'correcao' },
          h('div', { class: 'linha' }, 'Dominante:', sel),
          h('div', { class: 'grade' }, caixas.map(([, , l]) => l)),
          h('div', { class: 'linha' }, 'Foco:', foco, 'Mente:', mente), dl,
          h('div', { class: 'linha', style: { marginTop: '4px' } }, 'Modo:', modo, salvar)),
        h('div', { class: 'linha', style: { marginTop: '6px' } },
          h('button', { class: 'botao', type: 'button', disabled: i === 0, onclick: () => selecionar(i - 1, true) }, '← anterior'),
          h('button', { class: 'botao', type: 'button', disabled: i === r.frases.length - 1, onclick: () => selecionar(i + 1, true) }, 'próxima →'))));
  }

  /* ---------- configurações (T29) ---------- */
  function abrirConfig() {
    const c = estado.config;
    const pers = h('textarea', { placeholder: 'Um por linha. Apelidos do mesmo personagem com |\nGojo|Satoru\nMegumi|Fushiguro' });
    pers.value = c.personagens.join('\n');
    const limiar = h('input', { type: 'number', min: '0.1', max: '0.9', step: '0.05', value: String(c.limiar), style: { width: '80px' } });
    const caixas = FUNCOES.map((n) => {
      const cb = h('input', { type: 'checkbox', checked: c.funcoes.includes(n) });
      return [n, cb, h('label', { style: { display: 'block' } }, cb, ` ${CORES[n].nome}`)];
    });
    const seletor = h('input', { type: 'text', value: c.seletor, placeholder: 'ex.: .texto-capitulo' });
    const auto = h('input', { type: 'checkbox', checked: c.autoAnalisar });
    const iaLig = h('input', { type: 'checkbox', checked: c.ia.ligada });
    const iaChave = h('input', { type: 'password', value: c.ia.chave, placeholder: 'sk-ant-…', autocomplete: 'off' });
    const iaModelo = h('input', { type: 'text', value: c.ia.modelo });
    const salvar = () => {
      estado.config = {
        ...c,
        personagens: pers.value.split('\n').map((s) => s.trim()).filter(Boolean),
        limiar: Math.min(0.9, Math.max(0.1, Number(limiar.value) || PADRAO.limiar)),
        funcoes: caixas.filter(([, cb]) => cb.checked).map(([n]) => n),
        seletor: seletor.value.trim(),
        autoAnalisar: auto.checked,
        ia: { ...c.ia, ligada: iaLig.checked, chave: iaChave.value.trim(), modelo: iaModelo.value.trim() || PADRAO.ia.modelo },
      };
      salvarConfig(estado.config);
      modal.hidden = true;
      executar();
    };
    modal.replaceChildren(h('div', { class: 'caixa', role: 'dialog' },
      h('h2', {}, 'Configurações'),
      h('label', { class: 'campo' }, 'Personagens'), pers,
      h('p', { class: 'ajuda' }, 'Ajuda o motor a saber quem vê e quem pensa. Nomes que aparecem 2+ vezes são achados sozinhos.'),
      h('label', { class: 'campo' }, 'Funções ligadas'),
      h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr' } }, caixas.map(([, , l]) => l)),
      h('label', { class: 'campo' }, 'Sensibilidade (limiar de 0,1 a 0,9)'), limiar,
      h('p', { class: 'ajuda' }, 'Menor = marca mais funções por frase. Padrão 0,35.'),
      h('label', { class: 'campo' }, 'Seletor personalizado do texto'), seletor,
      h('p', { class: 'ajuda' }, 'Use se o motor não achar o capítulo. Funciona com campo de escrita também.'),
      h('label', { class: 'campo' }, h('span', {}, auto, ' Analisar sozinho ao abrir um capítulo')),
      h('label', { class: 'campo' }, h('span', {}, iaLig, ' Revisar frases incertas com IA (Claude)')),
      h('p', { class: 'ajuda' }, 'O texto das frases incertas é enviado à API da Anthropic com a sua chave. Use só em textos seus ou com permissão do autor.'),
      h('label', { class: 'campo' }, 'Chave da API'), iaChave,
      h('label', { class: 'campo' }, 'Modelo'), iaModelo,
      h('div', { class: 'rodape' },
        h('button', { class: 'botao', type: 'button', onclick: () => { modal.hidden = true; } }, 'Cancelar'),
        h('button', { class: 'botao primario', type: 'button', onclick: salvar }, 'Salvar e analisar'))));
    modal.hidden = false;
  }

  win.addEventListener('resize', () => desenharPartitura());

  const api = { executar, exportar, limpar, selecionar, definirModo, alternarPainel, estado, raiz };
  if (estado.config.autoAnalisar) {
    const alvos = encontrarAlvos(doc, win.location, estado.config);
    if (alvos.leitura.length) {
      executar();
    }
  }
  return api;
}
