// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { textoDoElemento, envolverFrases, desembrulhar } from '../src/mapa-dom.js';
import { encontrarAlvos, textoDoEditor, maiorBlocoDeTexto } from '../src/adaptadores.js';
import { analisar } from '../../engine/src/index.js';
import { criarApp } from '../src/app.js';

const CAPITULO = `
<div id="workskin"><div id="chapters"><div class="chapter">
 <div class="userstuff module" role="article">
  <h3 class="landmark heading">Chapter Text</h3>
  <p>POV Gojo</p>
  <p>Gojo olhou para o céu <em>vermelho</em>. Outro mundo. De novo?</p>
  <p>O ar era quente e cheirava a ferro, e a ponte se estendia sobre um rio escuro.</p>
  <p>— Sensei, você está bem? — perguntou Megumi.</p>
  <p>***</p>
  <p>Megumi observou o sensei parado como uma estátua. Ridículo, como sempre.</p>
 </div>
</div></div></div>`;

describe('T26 · mapa frase ↔ página', () => {
  beforeEach(() => { document.body.innerHTML = CAPITULO; });

  it('monta o texto com um parágrafo por <p> e pula o rótulo do AO3', () => {
    const raiz = document.querySelector('.userstuff');
    const { texto } = textoDoElemento(raiz, 'h3.landmark');
    expect(texto).not.toContain('Chapter Text');
    expect(texto.split('\n').filter((l) => l.trim())).toHaveLength(6);
  });

  it('embrulha frases sem perder o <em> nem o texto', () => {
    const raiz = document.querySelector('.userstuff');
    const antes = raiz.textContent;
    const mapa = textoDoElemento(raiz, 'h3.landmark');
    const r = analisar(mapa.texto, { personagens: ['Gojo', 'Megumi'] });
    const spans = envolverFrases(mapa, r.frases, document);
    expect(raiz.textContent).toBe(antes);
    expect(raiz.querySelector('em')).not.toBeNull();
    // a frase com <em> vira 3 spans com o mesmo índice
    const i = r.frases.find((f) => f.texto.startsWith('Gojo olhou')).indice;
    expect(spans.get(i).length).toBe(3);
    expect(raiz.querySelectorAll('span.mn-frase').length).toBeGreaterThanOrEqual(r.frases.length);
    desembrulhar(raiz);
    expect(raiz.querySelectorAll('span.mn-frase').length).toBe(0);
    expect(raiz.textContent).toBe(antes);
  });
});

describe('T24/T25 · adaptadores', () => {
  it('AO3: acha o capítulo publicado', () => {
    document.body.innerHTML = CAPITULO;
    const a = encontrarAlvos(document, location, {});
    expect(a.adaptador.nome).toBe('AO3');
    expect(a.leitura).toHaveLength(1);
  });
  it('AO3: acha o campo de postagem e tira o HTML do texto', () => {
    document.body.innerHTML = '<form><textarea id="content"><p>Gojo riu.</p><p>Megumi <em>suspirou</em>.</p></textarea></form>';
    const a = encontrarAlvos(document, location, {});
    expect(a.editor).toHaveLength(1);
    expect(textoDoEditor(a.editor[0]).trim().split('\n').filter(Boolean)).toEqual(['Gojo riu.', 'Megumi suspirou.']);
  });
  it('heurística acha o maior bloco de parágrafos', () => {
    document.body.innerHTML = `<nav><p>menu</p></nav><div id="x">${'<p>Uma frase bem comprida para encher o capítulo de texto.</p>'.repeat(10)}</div>`;
    expect(maiorBlocoDeTexto(document).id).toBe('x');
  });
  it('seletor personalizado tem prioridade', () => {
    document.body.innerHTML = '<div class="meu-texto"><p>Ela correu.</p></div>' + CAPITULO;
    const a = encontrarAlvos(document, location, { seletor: '.meu-texto' });
    expect(a.leitura[0].className).toBe('meu-texto');
  });
});

describe('T23 + T27–T30 · app completo', () => {
  beforeEach(() => {
    document.body.innerHTML = CAPITULO;
    document.getElementById('mn-host')?.remove();
    localStorage.clear();
  });

  it('analisa, grifa, abre o painel e desenha a partitura', () => {
    const app = criarApp(window);
    app.alternarPainel(true);
    const r = app.estado.resultado;
    expect(r.frases.length).toBeGreaterThan(5);
    const spans = document.querySelectorAll('.userstuff span.mn-frase');
    expect(spans.length).toBeGreaterThan(5);
    expect(spans[0].dataset.dom).toBeTruthy();
    expect(document.documentElement.classList.contains('mn-modo-dominante')).toBe(true);
    const painel = app.raiz.querySelector('.painel');
    expect(painel.hidden).toBe(false);
    expect(app.raiz.querySelector('canvas')).not.toBeNull();
    expect(app.raiz.textContent).toContain('mudanças de foco');
  });

  it('troca o modo de grifo', () => {
    const app = criarApp(window);
    app.alternarPainel(true);
    app.definirModo('foco');
    expect(document.documentElement.classList.contains('mn-modo-foco')).toBe(true);
    const megumi = [...document.querySelectorAll('span.mn-frase')].find((s) => s.textContent.startsWith('Megumi observou'));
    expect(megumi.dataset.tfoco).toBe('muda');
  });

  it('corrige uma frase, guarda a correção e exporta como gabarito', () => {
    const app = criarApp(window);
    app.alternarPainel(true);
    const i = app.estado.resultado.frases.find((f) => f.texto.startsWith('O ar era')).indice;
    app.selecionar(i);
    const form = app.raiz.querySelector('.correcao');
    form.querySelector('select').value = 'avaliar';
    form.querySelector('button.primario').click();
    expect(app.estado.resultado.frases[i].dominante).toBe('avaliar');
    expect(app.estado.resultado.frases[i].corrigida).toBe(true);

    // ao analisar de novo, a correção salva volta
    app.executar();
    expect(app.estado.resultado.frases[i].dominante).toBe('avaliar');

    URL.createObjectURL = () => 'blob:x';
    URL.revokeObjectURL = () => {};
    const g = app.exportar();
    expect(g.frases[i].corrigida).toBe(true);
    expect(g.frases[i].dominante).toBe('avaliar');
    expect(g.texto).toContain('O ar era quente');
  });

  it('tirar os grifos devolve o texto original', () => {
    const antes = document.querySelector('.userstuff').innerHTML;
    const app = criarApp(window);
    app.alternarPainel(true);
    app.limpar();
    expect(document.querySelector('.userstuff').innerHTML).toBe(antes);
  });

  it('no campo de escrita, não mexe no texto e mostra a pré-visualização', () => {
    document.body.innerHTML = '<textarea id="content">Gojo olhou para o céu. Outro mundo?\n\nMegumi viu o sensei.</textarea>';
    const app = criarApp(window);
    app.alternarPainel(true);
    expect(app.estado.modo).toBe('editor');
    expect(document.querySelector('textarea').value).toBe('Gojo olhou para o céu. Outro mundo?\n\nMegumi viu o sensei.');
    expect(app.raiz.querySelectorAll('.previa .mn-frase').length).toBe(3);
  });
});
