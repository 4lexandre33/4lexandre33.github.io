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

  it('silêncio e comunicação não verbal com significado', () => {
    const tom = cena();
    // recusa muda: Bia pergunta do mapa, Ana quer esconder e se cala — a pergunta continua aberta e Bia (empática) passa a suspeitar
    let e = M.aplicarAto(M.estadoDeConversaVazio(), 'perguntar', { falante: 'B', ouvinte: 'A', conteudo: 'o mapa é verdadeiro?', cap: 3 }).estado;
    const r = M.silenciar({ tom, estado: e, falante: 'A', ouvinte: 'B', fato: 'o mapa é falso', interesse: 'esconder', empatiaDoOuvinte: 0.8, cap: 3 });
    expect(r).toMatchObject({ ato: 'silenciar', significado: 'recusa', gesto: 'desviou os olhos e não respondeu', percebido: true });
    expect(r.estado.perguntas[0]).toMatchObject({ estado: 'aberta', silencio: 3 }); expect(r.estado.relacoes.B.A.suspeita).toBe(1);
    expect(r.estado.historico.at(-1)).toMatchObject({ ato: 'silenciar', falante: 'A', intencao: 'recusa' }); expect(r.estado.crencas.at(-1)).toMatchObject({ quem: 'B', fato: 'A ficou calado por recusa', naoVerbal: true });
    // o mesmo silêncio diante de quem não tem empatia: vê o gesto, não entende, e não suspeita
    const r2 = M.silenciar({ tom, estado: e, falante: 'A', ouvinte: 'B', fato: 'o mapa é falso', interesse: 'esconder', empatiaDoOuvinte: 0.2, cap: 3 });
    expect(r2.percebido).toBe(false); expect(r2.estado.relacoes.B?.A?.suspeita).toBeUndefined(); expect(r2.estado.crencas.at(-1).fato).toBe('A ficou calado (não entendeu por quê)');
    // ressentimento: calar com mágoa esfria a relação
    expect(M.silenciar({ falante: 'A', ouvinte: 'C', emocao: 'magoa', empatiaDoOuvinte: 0.9 })).toMatchObject({ significado: 'ressentimento', gesto: 'apertou a mandíbula e ficou quieto' });
    // cumplicidade: os dois sabem que o barco partiu e sabem que o outro sabe — o silêncio aproxima
    const c = M.silenciar({ tom, falante: 'A', ouvinte: 'B', fato: 'o barco partiu' }); expect(c.significado).toBe('cumplicidade'); expect(c.estado.relacoes.B.A.afeto).toBe(1);
    // consentimento tácito: a pergunta sem motivo para esconder é respondida pelo silêncio
    let e2 = M.aplicarAto(M.estadoDeConversaVazio(), 'perguntar', { falante: 'C', ouvinte: 'A', conteudo: 'posso ir junto?', cap: 4 }).estado;
    const s = M.silenciar({ estado: e2, falante: 'A', ouvinte: 'C', cap: 4 }); expect(s.significado).toBe('consentimento'); expect(s.estado.perguntas[0].estado).toBe('respondida'); expect(s.efeitos).toContain('o silêncio respondeu como sim');
  });
});

