// v5.3 · P18-C-01 (seção 146): objetivos com durabilidade × mutabilidade
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('objetivos duráveis', () => {
  it('durabilidade e mutabilidade dos objetivos', { timeout: 900000 }, () => {
    expect(M.DURABILIDADES).toEqual(['momentaneo', 'temporario', 'duradouro', 'permanente']); expect(M.MUTABILIDADES).toEqual(['imutavel', 'revisavel', 'condicional']);
    // a classificação vem do que já existe (escala, tipo, condição); o declarado manda
    const c = (o) => M.classificarObjetivo(o);
    expect(c({ escala: 'longo' })).toEqual({ durabilidade: 'permanente', mutabilidade: 'imutavel' }); expect(c({ escala: 'medio' })).toEqual({ durabilidade: 'duradouro', mutabilidade: 'revisavel' });
    expect(c({ escala: 'curto' })).toEqual({ durabilidade: 'temporario', mutabilidade: 'revisavel' }); expect(c({ tipo: 'necessidade' }).durabilidade).toBe('momentaneo');
    expect(c({ escala: 'curto', validoEnquanto: () => true }).mutabilidade).toBe('condicional'); expect(c({ tipo: 'promessa' })).toEqual({ durabilidade: 'duradouro', mutabilidade: 'condicional' });
    expect(c({ escala: 'longo', mutabilidade: 'revisavel' })).toEqual({ durabilidade: 'permanente', mutabilidade: 'revisavel' }); expect(() => c({ durabilidade: 'eterno' })).toThrow(/durabilidade/);
    // as 4 × 3 combinações existem
    for (const d of M.DURABILIDADES) for (const m of M.MUTABILIDADES) expect(c({ durabilidade: d, mutabilidade: m })).toEqual({ durabilidade: d, mutabilidade: m });
    // permanente imutável: desistir, trocar ou mudar de forma é recusado sem acontecimento transformador…
    const O = new M.Objetivos(); const v = O.criar({ dono: 'G', escala: 'longo', descricao: 'vingar o irmão' }, 1);
    expect(O.transicao(v, 'abandonado', 2, 'cansou')).toBeNull(); expect(O.alterar(v, { descricao: 'esquecer o irmão' }, 2, 'mudou de ideia')).toBeNull(); expect(O.transicao(v, 'substituido', 2, 'outra coisa')).toBeNull();
    expect(v.estado).toBe('ativo'); expect(O.mudancas.recusadas).toBe(3); expect(O.mudancas.recusas[0]).toMatchObject({ id: v.id, para: 'abandonado', causa: 'cansou' });
    expect(O.transformar(v, null, 3, { causa: '' })).toBeNull(); expect(O.transformar(v, null, 3, null)).toBeNull(); // sem causa, nada
    // …mas fracassar ou ficar impossível não é mudar de vontade
    const v2 = O.criar({ dono: 'G', escala: 'longo', descricao: 'salvar a mãe' }, 1); expect(O.transicao(v2, 'impossivel', 4, 'ela morreu')).toBeTruthy();
    // com um acontecimento transformador (evento + causa), muda, e a causa fica na transição
    const n = O.transformar(v, { descricao: 'perdoar o assassino do irmão', escala: 'longo' }, 5, { evento: 'ev-12', causa: 'descobriu que o assassino salvou a filha dele' });
    expect(v.estado).toBe('alterado'); expect(n.substitui).toBe(v.id); expect(n.durabilidade).toBe('permanente'); expect(O.mudancas.transformadas).toBe(1);
    expect(O.log.find((t) => t.id === v.id && t.para === 'alterado')).toMatchObject({ causa: 'descobriu que o assassino salvou a filha dele', transformador: { evento: 'ev-12' } });
    // revisável muda sem transformador (a regra antiga continua valendo)
    const r = O.criar({ dono: 'G', escala: 'medio', descricao: 'ganhar o torneio' }, 1); expect(O.transicao(r, 'abandonado', 6, 'perdeu a graça')).toBeTruthy();
    // temporário condicional expira com a condição; momentâneo declarado expira quando a hora passa
    let chovendo = true; const t = O.criar({ dono: 'G', escala: 'curto', descricao: 'ficar em casa', validoEnquanto: () => chovendo, motivoValidade: 'parou de chover' }, 1);
    expect(O.atualizar({}, 2).find((x) => x.id === t.id)).toBeUndefined(); chovendo = false;
    const tr = O.atualizar({}, 3).find((x) => x.id === t.id); expect(tr).toMatchObject({ para: 'expirado', causa: 'parou de chover' }); expect(M.narrarTransicao(tr, { G: 'Gojo' })).toBe('A vontade de ficar em casa passou junto com o que a sustentava.');
    const mo = O.criar({ dono: 'G', tipo: 'necessidade', descricao: 'beber água', expiraEm: 4 }, 3); expect(O.atualizar({}, 4).find((x) => x.id === mo.id)).toBeUndefined(); expect(O.atualizar({}, 5).find((x) => x.id === mo.id).para).toBe('expirado');
    expect(O.mudancas.expirados).toBe(2); expect(M.ESTADOS.expirado).toBe('expirado');
    // expirar não é mudar de vontade: o permanente imutável condicional expira (a condição é dele)
    const pc = O.criar({ dono: 'G', escala: 'longo', descricao: 'servir ao clã', validoEnquanto: () => false }, 1); expect(pc.mutabilidade).toBe('condicional'); expect(O.atualizar({}, 6).find((x) => x.id === pc.id).para).toBe('expirado');
    // o peso pela durabilidade declarada (sem escala) segue os mesmos valores da escala
    expect(M.pesoObjetivo({ valor: 6, durabilidade: 'permanente' }, 1)).toBe(M.pesoObjetivo({ valor: 6, escala: 'longo' }, 1));
    // na obra: todo objetivo classificado, nenhum permanente mudou de vontade sem transformador (o texto não muda)
    for (const [semente, universo] of [['r1', 'jujutsu'], ['r2', 'ilhas-de-sal']]) {
      const o = M.escreverObra({ capitulos: 24, semente, universo, palavras: 1500 }); const d = o.continuidade.objetivosDuraveis;
      const tot = Object.values(d.porDurabilidade).reduce((a, b) => a + b, 0); expect(tot).toBeGreaterThan(50); expect(Object.values(d.porMutabilidade).reduce((a, b) => a + b, 0)).toBe(tot);
      expect(d.porDurabilidade.permanente).toBeGreaterThan(0); expect(d.porDurabilidade.temporario).toBeGreaterThan(0); expect(d.recusadas).toBe(0); expect(d.transformadas).toBe(0);
    }
  });
});
