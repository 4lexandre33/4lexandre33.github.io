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
});
