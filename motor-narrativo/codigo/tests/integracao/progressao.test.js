// v4.34 · P05-I: progressão universal — habilidade com cadeia de aquisição, ensino, prática, esquecimento e
// transferência; dinheiro, posto e influência só mudam por evento
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const novo = () => M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } });

describe('P05-I', () => {
  it('cadeia de aquisição rastreável por habilidade', () => {
    const N = novo(); const ids = [];
    for (let c = 1; c <= 10; c++) { N.definirInstante({ cap: c }); ids.push(N.emitir('praticar_habilidade', { agente: 'A', habilidade: 'espada', intensidade: 1 })); }
    const h = N.habilidade('A', 'espada'); expect(h.pontos).toBe(10); expect(h.nivel).toBe('mestre');
    // cada nível aponta o evento que o fez subir; e cada evento que contribuiu está nas fontes
    expect(h.niveis.map((n) => [n.nivel, n.evento])).toEqual([['aprendiz', ids[0]], ['competente', ids[2]], ['experiente', ids[5]], ['mestre', ids[9]]]);
    for (const n of h.niveis) { const e = N.buscarEvento(n.evento); expect(e.tipo).toBe('praticar_habilidade'); expect(e.papeis.habilidade).toBe('espada'); }
    expect(h.fontes.map((f) => f.evento)).toEqual(ids);
    // reconstruir só com os eventos dá o mesmo domínio (o estado é a soma do histórico)
    const R = novo(); for (const e of N.eventos) { R.definirInstante(e.instante); R.emitir(e.tipo, { agente: 'A', habilidade: e.papeis.habilidade, intensidade: e.papeis.intensidade }); }
    expect(R.habilidade('A', 'espada').pontos).toBe(10);
    expect(M.validarHistorico(N).erros).toEqual([]);
  });
  it('ensino, prática, esquecimento e transferência', () => {
    const N = novo(); N.definirInstante({ cap: 1 });
    for (let i = 0; i < 8; i++) N.emitir('praticar_habilidade', { agente: 'A', habilidade: 'espada', intensidade: 1 });
    // esquecimento: sem prática por mais de 3 capítulos, o domínio cai; praticar volta a subir
    expect(N.habilidade('A', 'espada', 4).pontos).toBe(8);
    const tarde = N.habilidade('A', 'espada', 30); expect(tarde.pontos).toBeLessThan(3); expect(tarde.nivel).not.toBe('experiente');
    N.definirInstante({ cap: 30 }); const volta = N.emitir('praticar_habilidade', { agente: 'A', habilidade: 'espada', intensidade: 1 });
    const h = N.habilidade('A', 'espada'); expect(h.niveis.some((n) => n.como === 'esquecimento' && n.cap === 30)).toBe(true); expect(h.fontes.at(-1).evento).toBe(volta);
    // ensino: a aluna ganha uma parte do domínio de quem ensina, e a fonte diz quem ensinou
    const M2 = novo(); M2.definirInstante({ cap: 1 }); for (let i = 0; i < 10; i++) M2.emitir('praticar_habilidade', { agente: 'A', habilidade: 'cura', intensidade: 1 });
    const aula = M2.emitir('ensinar_habilidade', { agente: 'A', paciente: 'B', habilidade: 'cura' });
    const b = M2.habilidade('B', 'cura'); expect(b.pontos).toBe(3); expect(b.fontes[0]).toMatchObject({ evento: aula, como: 'ensino de ' + M2.pers('A') }); expect(b.niveis).toEqual([expect.objectContaining({ nivel: 'competente', evento: aula })]); // de novato direto a competente
    const C2 = novo(); C2.definirInstante({ cap: 1 }); C2.emitir('ensinar_habilidade', { agente: 'A', paciente: 'B', habilidade: 'cura' }); expect(C2.habilidade('B', 'cura').pontos).toBe(0); // quem não sabe não ensina
    // transferência: praticar espada ajuda um pouco a faca (mesma família), não o arco
    const T = novo(); T.definirInstante({ cap: 1 }); T.emitir('praticar_habilidade', { agente: 'A', habilidade: 'faca', intensidade: 0.5 }); T.emitir('praticar_habilidade', { agente: 'A', habilidade: 'arco', intensidade: 0.5 });
    const ev = T.emitir('praticar_habilidade', { agente: 'A', habilidade: 'espada', intensidade: 4 });
    expect(T.habilidade('A', 'faca').pontos).toBe(1.5); expect(T.habilidade('A', 'faca').fontes.at(-1)).toMatchObject({ evento: ev, como: 'transferência de espada' }); expect(T.habilidade('A', 'arco').pontos).toBe(0.5);
  });
  it('progressão econômica, social e política', () => {
    const N = novo(); N.definirInstante({ cap: 1 });
    N.emitir('receber_renda', { paciente: 'A', valor: 100 }); N.definirInstante({ cap: 2 }); N.emitir('pagar', { agente: 'A', paciente: 'B', valor: 30 });
    N.emitir('mudar_posto', { paciente: 'B', posto: 'capitã da guarda' }); N.definirInstante({ cap: 3 }); N.emitir('ganhar_influencia', { paciente: 'B', valor: 2 }); N.emitir('ganhar_influencia', { paciente: 'B', valor: -1 });
    expect(N.estadoDe('A', 'dinheiro')).toBe(70); expect(N.estadoDe('B', 'dinheiro')).toBe(30); expect(N.estadoDe('B', 'posto')).toBe('capitã da guarda'); expect(N.estadoDe('B', 'influencia')).toBe(1);
    // só por evento: o valor é a soma do que os eventos fizeram, e cada mudança aponta o evento
    for (const [p, a] of [['A', 'dinheiro'], ['B', 'dinheiro'], ['B', 'influencia']]) expect(N.progressaoDe(p, a).reduce((s, x) => s + x.valor, 0)).toBe(N.estadoDe(p, a));
    expect(N.progressaoDe('B', 'posto').map((x) => [x.tipo, x.valor])).toEqual([['mudar_posto', 'capitã da guarda']]);
    // o estado não aceita mudança direta
    expect(() => { N.estado.estado[N.pers('A')].dinheiro = 1e6; }).toThrow(); expect(N.estadoDe('A', 'dinheiro')).toBe(70);
    // na obra: a energia de cada personagem (recurso que gasta e recupera) é exatamente o que os eventos fizeram
    const o = M.escreverObra({ capitulos: 6, semente: 'progressao', palavras: 800, leve: true }); const NU = o.nucleoAPI; let conferidos = 0;
    for (const k of Object.keys(o.personagens || {}).concat(['G', 'B2', 'A', 'X'])) { const v = NU.estadoDe(k, 'energia'); if (v === undefined) continue; conferidos++; let soma; for (const x of NU.progressaoDe(k, 'energia')) soma = x.efeito === 'estado' ? Number(x.valor) : (soma || 0) + x.valor; expect(+soma.toFixed(6)).toBe(+Number(v).toFixed(6)); }
    expect(conferidos).toBeGreaterThan(2); console.log('energia conferida na obra para', conferidos, 'personagens');
  }, 240000);
});
