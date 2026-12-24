// Programa MN · fase G (tensão, emoção e interesse)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-G', () => {
  it('MN-G02 A mesma perda afeta aliados e adversários de modos explicáveis', () => {
    const N = M.criarNucleo({ personagens: { Ca: { nome: 'Caetano' }, An: { nome: 'Ana' }, Or: { nome: 'Orestes' }, Bi: { nome: 'Bia' } } });
    for (const p of ['Ca', 'An', 'Or']) N.emitir('saber', { agente: p, fato: 'barco_de_caetano_afundou' });
    const molde = M.criarClasseDePersonagem('gente');
    const fichas = { Ca: molde.instanciar('ca'), An: molde.instanciar('an', { relacionamentos: { Ca: { afeto: 80 } } }), Or: molde.instanciar('or', { relacionamentos: { Ca: { afeto: -70 } } }), Bi: molde.instanciar('bi', { relacionamentos: { Ca: { afeto: -70 } } }) };
    const perda = { fato: 'barco_de_caetano_afundou', vitima: 'Ca', valor: 0.9, causador: 'Or', controle: 0.9 };
    const r = M.avaliarPerdaParaTodos(N, perda, fichas); const nomes = (q) => r[q].emocoes.map((e) => e.emocao);
    // vítima: choque, tristeza e raiva contra quem podia ter evitado
    expect(nomes('Ca')).toEqual(expect.arrayContaining(['choque', 'tristeza', 'raiva'])); expect(r.Ca.fatores).toMatchObject({ relacao: 'vitima', responsavel: 'outro' });
    // aliada: pena e raiva de Orestes, mais fracas que as da vítima (o valor passa pelo afeto)
    expect(nomes('An')).toEqual(expect.arrayContaining(['pena', 'raiva'])); expect(r.An.emocoes.find((e) => e.emocao === 'raiva').intensidade).toBeLessThan(r.Ca.emocoes.find((e) => e.emocao === 'raiva').intensidade);
    // adversário e causador: o que para os outros é perda, para ele é ganho — regozijo e orgulho, nada de tristeza
    expect(nomes('Or')).toEqual(expect.arrayContaining(['regozijo', 'orgulho'])); expect(nomes('Or')).not.toContain('tristeza'); expect(r.Or.fatores).toMatchObject({ relacao: 'adversario', responsavel: 'eu' }); expect(r.Or.fatores.desejabilidade).toBeGreaterThan(0);
    // adversária que não sabe: nada, e registrado
    expect(r.Bi).toEqual({ sabe: false, emocoes: [], fatores: null });
    // expectativa muda a emoção: quem já esperava o naufrágio sente medo confirmado, não choque
    const fa = { An: molde.instanciar('an2', { relacionamentos: { Ca: { afeto: 80 } }, expectativas: ['barco_de_caetano_afundou'] }) }; const ra = M.avaliarPerdaParaTodos(N, perda, fa);
    expect(ra.An.emocoes.map((e) => e.emocao)).toContain('medo_confirmado'); expect(ra.An.emocoes.map((e) => e.emocao)).not.toContain('choque');
    // acaso e sem controle: vítima sente impotência, não raiva
    const rc = M.avaliarPerdaParaTodos(N, { ...perda, causador: null }, { Ca: fichas.Ca }); expect(rc.Ca.emocoes.map((e) => e.emocao)).toContain('impotencia'); expect(rc.Ca.emocoes.map((e) => e.emocao)).not.toContain('raiva');
    for (const q of ['Ca', 'An', 'Or']) for (const e of r[q].emocoes) expect(e.porque.length).toBeGreaterThan(3);
  });
});

describe('MN-G03', () => {
  it('MN-G03 Traição altera escolhas posteriores e uma fala casual não a desfaz', () => {
    const N = M.criarNucleo({ personagens: { An: { nome: 'Ana' }, Or: { nome: 'Orestes' } } }); const C = M.criarConfianca({ inicial: 70 });
    const ficha = M.criarClasseDePersonagem('gente').instanciar('ana', { valores: { seguranca: 60, liberdade: 60 } });
    const alts = [{ acao: 'dividir o plano com Orestes', requisitos: [{ tipo: 'confia', em: 'Or', minimo: 50 }], ganho: { seguranca: 6 } }, { acao: 'agir sozinha', ganho: { liberdade: 3 } }];
    const escolha = () => M.deliberarBDI(N, 'An', ficha, alts, { confianca: C }).escolhida;
    expect(escolha()).toBe('dividir o plano com Orestes');
    C.trair('An', 'Or', { fato: 'orestes_vendeu_ana', cap: 3 }); expect(C.de('An', 'Or')).toBe(10); expect(escolha()).toBe('agir sozinha'); // a traição muda a escolha
    // fala casual: +1 na primeira, nada na repetida; a escolha não volta
    expect(C.falar('An', 'Or', { cap: 4, texto: 'foi mal' }).delta).toBe(1); expect(C.falar('An', 'Or', { cap: 4, texto: 'desculpa, sério' }).delta).toBe(0); expect(escolha()).toBe('agir sozinha');
    // reparo custoso é gradual: teto por capítulo
    const r1 = C.reparar('An', 'Or', { custo: 5, cap: 5, ato: 'devolveu o dinheiro' }); expect(r1).toMatchObject({ delta: 10, limitado: 'teto do capítulo' }); expect(C.reparar('An', 'Or', { custo: 5, cap: 5, ato: 'pagou a fiança' }).delta).toBe(0);
    expect(C.feridas('An', 'Or')).toHaveLength(1); expect(escolha()).toBe('agir sozinha');
    // ao longo de capítulos, com atos custosos, volta a confiar e a ferida fecha
    let cap = 6; let fechou = null; while (cap < 20) { const r = C.reparar('An', 'Or', { custo: 3, cap, ato: 'arriscou-se por Ana' }); fechou ||= r.fechouFerida; cap++; }
    expect(fechou).toBe('orestes_vendeu_ana'); expect(C.feridas('An', 'Or')).toEqual([]); expect(C.de('An', 'Or')).toBeGreaterThanOrEqual(50); expect(escolha()).toBe('dividir o plano com Orestes');
    // persiste: exportar e importar mantém valor, feridas e histórico; não decai sozinha
    const C2 = M.criarConfianca({ estadoSalvo: JSON.parse(JSON.stringify(C.exportar())) }); expect(C2.de('An', 'Or')).toBe(C.de('An', 'Or')); expect(C2.historico('An', 'Or').map((h) => h.tipo)).toEqual(C.historico('An', 'Or').map((h) => h.tipo));
    expect(C.de('Or', 'An')).toBe(70); // direção importa: a confiança de Orestes em Ana não mudou
  });
});
