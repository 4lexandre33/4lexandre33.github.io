// v5.31 · P09-B-01: realização pela gramática para os operadores da linguagem de ações: intenção (operador, papéis, tempo,
// número) → frame (lido do modelo do operador) → sintaxe (sujeito, SV, SP com contração) → morfologia (conjugação, concordância).
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { OPERADORES, realizar } from '../../engine/src/acoes.js';
import { conjugar } from '../../engine/src/morfologia.js';

const NOMES = { agente: 'Gojo', destino: 'o templo', paciente: 'Shoko', objeto: 'a espada', destinatario: 'Yaga', recipiente: 'a caixa', tema: 'o selo', fato: 'a barreira caiu', local: 'a vila', instrumento: 'o barco', alvo: 'Toji', lugar: 'o pátio', origem: 'a escola' };
const papeisDe = (o) => { const p = { agente: 'Gojo' }; for (const k of Object.keys(o.papeis)) p[k] = NOMES[k] || 'o caderno'; return p; };

describe('gramática', () => {
  it('realização intenção → frame → sintaxe → morfologia', () => {
    let iguais = 0; const melhores = [];
    for (const o of OPERADORES) {
      const p = papeisDe(o); const g = M.realizarPelaGramatica(o.id, p);
      expect(g, `sem frase para ${o.id}`).toBeTruthy(); expect(g.texto).toMatch(/^\p{Lu}.*\.$/u); expect(g.frame.lema).toBeTruthy();
      const modelo = realizar(o.id, p);
      if (g.texto === modelo) iguais++;
      else { melhores.push(o.id); expect(g.texto, o.id).toBe(modelo.replace(/\b(de|em|por) (o|a)\b/gi, (m) => { const r = ({ 'de o': 'do', 'de a': 'da', 'em o': 'no', 'em a': 'na', 'por o': 'pelo', 'por a': 'pela' })[m.toLowerCase()]; return /^\p{Lu}/u.test(m) ? r.charAt(0).toUpperCase() + r.slice(1) : r; })); } // a única diferença: a gramática contrai a preposição
      // morfologia: outro tempo e sujeito composto, que o modelo fixo não fazia — o verbo concorda e volta ao mesmo lema
      const g2 = M.realizarPelaGramatica(o.id, { ...p, agente: ['Gojo', 'Geto'] }, { tempo: 'imperfeito' });
      if (g.frame.sujeitoFixo) continue;
      expect(g2.arvore.O.SN, o.id).toMatch(/^Gojo(,| e) Geto/); const V = g2.arvore.O.SV.V; expect(V).toMatchObject({ tempo: 'imperfeito', pessoa: '3pl' });
      const lema = g.frame.perifrase?.aux ?? g.frame.lema; expect(V.forma.startsWith(conjugar(lema, 'imperfeito', 5)), `${o.id}: ${V.forma}`).toBe(true); expect(V.forma).not.toBe(g.arvore.O.SV.V.forma);
    }
    expect(iguais).toBeGreaterThanOrEqual(OPERADORES.length - 6); expect(melhores.length).toBeLessThanOrEqual(6);
    // exemplos: o frame mostra a análise, e cada camada aparece na árvore
    const c = M.realizarPelaGramatica('caminhar', { agente: 'Gojo', destino: 'o templo' }, { tempo: 'futuro' });
    expect(c.texto).toBe('Gojo caminhará até o templo.'); expect(c.arvore.O.SV.compl).toEqual([{ SP: { prep: 'até', SN: 'o templo', papel: 'destino' } }]);
    expect(M.realizarPelaGramatica('procurar', { agente: 'Shoko', objeto: 'a espada', local: 'a vila' }, { tempo: 'presente' }).texto).toBe('Shoko procura a espada pela vila.');
    expect(M.realizarPelaGramatica('suspeitar', { agente: ['Gojo', 'Geto'], paciente: 'o conselho' }, { tempo: 'imperfeito' })?.texto ?? M.realizarPelaGramatica(OPERADORES.find((o) => /passou a suspeitar/.test(o.realizacoes[0])).id, { agente: ['Gojo', 'Geto'], paciente: 'o conselho' }, { tempo: 'imperfeito' }).texto).toBe('Gojo e Geto passavam a suspeitar do conselho.');
    const ap = OPERADORES.find((o) => /se aproximou/.test(o.realizacoes[0])); expect(M.realizarPelaGramatica(ap.id, { agente: 'Gojo', paciente: 'Shoko' }, { tempo: 'presente' }).texto).toBe('Gojo se aproxima de Shoko.');
    const imp = OPERADORES.find((o) => /^As horas passaram/.test(o.realizacoes[0])); expect(M.realizarPelaGramatica(imp.id, { agente: 'Gojo' }, { tempo: 'imperfeito' }).texto).toBe('As horas passavam para Gojo.');
    // falta de papel obrigatório: nada é gerado; papel opcional some sem deixar preposição solta
    expect(M.realizarPelaGramatica('caminhar', { agente: 'Gojo' })).toBeNull();
    expect(M.realizarPelaGramatica('viajar', { agente: 'Gojo', destino: 'Quioto' }).texto).toBe('Gojo viajou até Quioto.');
    expect(M.realizarPelaGramatica('voar_sem_asas', { agente: 'Gojo' })).toBeNull();
  });

  it('subordinação, coordenação, elipse e voz passiva', () => {
    const { SX } = M; const N = (n, g = 'm', o = {}) => SX.SN({ nucleo: n, g, proprio: /^\p{Lu}/u.test(n), ...o });
    const O = (suj, lema, tempo, compl = {}) => SX.ORACAO({ sujeito: suj, sv: SX.sv({ lema, tempo, compl }) });
    const gojo = N('Gojo'), shoko = N('Shoko', 'f');
    // subordinação: cada conjunção com o modo que ela pede
    expect(SX.subordinar(O(gojo, 'abrir', 'perfeito', { obj: N('porta', 'f') }), O(shoko, 'chegar', 'perfeito'), 'temporal')).toBe('Gojo abriu a porta, quando Shoko chegou.');
    expect(SX.subordinar(O(gojo, 'sair', 'perfeito'), O(shoko, 'pedir', 'perfeito', { obj: N('calma', 'f', { det: 'nenhum' }) }), 'concessiva')).toBe('Gojo saiu, embora Shoko pedisse calma.'); // passado → subjuntivo imperfeito
    expect(SX.subordinar(O(gojo, 'sair', 'futuro'), O(shoko, 'pedir', 'presente', { obj: N('ajuda', 'f', { det: 'nenhum' }) }), 'condicional')).toBe('Gojo sairá, se Shoko pedir ajuda.'); // futuro → subjuntivo futuro
    expect(SX.subordinar(O(gojo, 'treinar', 'perfeito'), O(gojo, 'vencer', 'perfeito', { obj: N('Toji') }), 'final')).toBe('Gojo treinou para vencer Toji.'); // mesmo sujeito → infinitivo
    expect(SX.subordinar(O(gojo, 'treinar', 'perfeito'), O(shoko, 'dormir', 'perfeito'), 'causal', { antes: true })).toBe('Porque Shoko dormiu, Gojo treinou.');
    // coordenação: aditiva, adversativa, ternária — com elipse do sujeito repetido
    expect(SX.coordenar([O(gojo, 'abrir', 'perfeito', { obj: N('porta', 'f') }), O(gojo, 'sair', 'perfeito')])).toBe('Gojo abriu a porta e saiu.');
    expect(SX.coordenar([O(gojo, 'chamar', 'perfeito', { obj: shoko }), O(shoko, 'responder', 'perfeito')], 'mas')).toBe('Gojo chamou Shoko, mas Shoko respondeu.');
    expect(SX.coordenar([O(gojo, 'abrir', 'perfeito', { obj: N('porta', 'f') }), O(gojo, 'olhar', 'perfeito', { alvo: N('rua', 'f') }), O(gojo, 'sair', 'perfeito')])).toBe('Gojo abriu a porta, olhou para a rua e saiu.');
    // elipse do verbo (gapping): mesmo verbo e tempo, sujeitos diferentes
    expect(SX.coordenarComElipse(O(gojo, 'pegar', 'perfeito', { obj: N('espada', 'f') }), O(shoko, 'pegar', 'perfeito', { obj: N('arco') }))).toBe('Gojo pegou a espada, e Shoko, o arco.');
    expect(SX.coordenarComElipse(O(gojo, 'pegar', 'perfeito', { obj: N('espada', 'f') }), O(shoko, 'abrir', 'perfeito', { obj: N('porta', 'f') }))).toBe('Gojo pegou a espada e Shoko abriu a porta.'); // verbos diferentes: sem elipse
    // voz passiva: "ser" concorda com o paciente, o particípio em gênero e número, o agente com "por" contraído
    expect(SX.passiva({ paciente: N('porta', 'f'), lema: 'abrir', agente: N('mestre') }).texto()).toBe('a porta foi aberta pelo mestre');
    expect(SX.passiva({ paciente: N('selo', 'm', { pl: true }), lema: 'quebrar', tempo: 'imperfeito', agente: N('Toji') }).texto()).toBe('os selos eram quebrados por Toji');
    expect(SX.passiva({ paciente: N('carta', 'f', { pl: true }), lema: 'ver', tempo: 'futuro' }).texto()).toBe('as cartas serão vistas'); // sem agente
    expect(SX.passiva({ paciente: shoko, lema: 'ferir', agente: N('maldição', 'f') }).texto()).toBe('Shoko foi ferida pela maldição');
  });

  it('moldes só como fallback controlado', () => {
    // a proporção de ações ditas pela gramática é medida por capítulo; a linha de base registrada (v5.38) é o piso:
    // a proporção só pode crescer de versão para versão (Jujutsu r1: 0,678; Ilhas de Sal r2: 0,578)
    const BASE = { jujutsu: 0.678, 'ilhas-de-sal': 0.578 };
    for (const [u, s] of [['jujutsu', 'r1'], ['ilhas-de-sal', 'r2']]) {
      const g = M.escreverObra({ capitulos: 6, semente: s, universo: u, palavras: 900 }).linguagem.gramatica;
      expect(g.porCapitulo).toHaveLength(6); for (const x of g.porCapitulo) { expect(x.gramatica).toBeLessThanOrEqual(x.acoes); expect(Math.abs(x.proporcao - (x.acoes ? x.gramatica / x.acoes : 0))).toBeLessThanOrEqual(0.0006); }
      expect(g.acoes).toBe(g.porCapitulo.reduce((a, x) => a + x.acoes, 0)); expect(g.proporcao, u).toBeGreaterThanOrEqual(BASE[u]);
      // o molde não decide fato: nenhuma frase de molde criou um acontecimento por conta própria (todo fato vem do plano ou da cena)
      expect(g.moldesQueDecidemFato, u).toBe(0); expect(g.exemplosMoldesComFato).toEqual([]);
    }
  }, 600000);
});

