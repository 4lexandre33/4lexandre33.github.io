// v5.37 · P10-C-01: literal × intenção × emoção demonstrada; evasiva e ironia geradas pela teoria da mente.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

function cena() {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); N.definirInstante({ cap: 1, cena: 0 });
  const t = (...ks) => ks.map((k) => N.pers(k));
  N.emitir('contar', { agente: 'A', paciente: 'B', fato: 'o barco partiu' }, { testemunhas: t('A', 'B') }); // Ana e Bia sabem, e sabem que a outra sabe
  N.emitir('saber', { agente: 'A', fato: 'o mapa é falso' }); // só Ana sabe
  return M.criarTeoriaDaMente(N, { profundidade: 3 });
}

describe('subtexto', () => {
  it('literal × intenção × emoção demonstrada', () => {
    const tom = cena();
    // evasiva: Ana quer esconder o mapa falso e acredita que Bia não sabe
    const ev = M.subtextoDaFala({ tom, falante: 'A', ouvinte: 'B', fato: 'o mapa é falso', interesse: 'esconder', emocao: 'medo', autocontrole: 0.8 });
    expect(ev).toMatchObject({ estrategia: 'evasiva', literal: 'desviar', intencao: 'esconder', emocaoVerdadeira: 'medo', emocaoMostrada: 'calma', escondeEmocao: true, crenca: { outroSabe: false } });
    expect(ev.porque).toBe('quer esconder e acredita que o outro não sabe');
    // com autocontrole baixo, a emoção vaza: o literal desvia, mas o medo aparece
    expect(M.subtextoDaFala({ tom, falante: 'A', ouvinte: 'B', fato: 'o mapa é falso', interesse: 'esconder', emocao: 'medo', autocontrole: 0.2 })).toMatchObject({ estrategia: 'evasiva', emocaoMostrada: 'medo', escondeEmocao: false });
    // ironia: o barco partiu — as duas sabem, e cada uma sabe que a outra sabe; dizer o contrário vira cumplicidade
    const ir = M.subtextoDaFala({ tom, falante: 'A', ouvinte: 'B', fato: 'o barco partiu', interesse: 'comentar' });
    expect(ir).toMatchObject({ estrategia: 'ironia', literal: 'dizer o contrário', intencao: 'cumplicidade', emocaoMostrada: 'divertimento seco', crenca: { outroSabe: true, outroSabeQueSei: true } });
    expect(M.subtextoDaFala({ tom, falante: 'A', ouvinte: 'B', fato: 'o barco partiu', interesse: 'zombar' }).intencao).toBe('zombar');
    // a mesma fala para quem não sabe (Caio) não pode ser ironia: vira informação direta
    expect(M.subtextoDaFala({ tom, falante: 'A', ouvinte: 'C', fato: 'o barco partiu', interesse: 'comentar' })).toMatchObject({ estrategia: 'direta', intencao: 'revelar' });
    // querer esconder o que o outro já sabe não é evasiva: é admissão a contragosto
    expect(M.subtextoDaFala({ tom, falante: 'A', ouvinte: 'B', fato: 'o barco partiu', interesse: 'esconder', emocao: 'vergonha', autocontrole: 0.3 })).toMatchObject({ estrategia: 'admissao', literal: 'admitir', emocaoMostrada: 'vergonha' });
    // literal e intenção sempre separados; estratégias conhecidas
    for (const r of [ev, ir]) { expect(M.ESTRATEGIAS_SUBTEXTO).toContain(r.estrategia); expect(r.literal).not.toBe(r.intencao); }
  });
});
