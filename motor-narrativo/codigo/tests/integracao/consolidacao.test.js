// v4.30 · P04-C: consolidação em níveis — cena e capítulo (do histórico), arco, saga e obra (só dos de baixo)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const J = (x) => JSON.parse(JSON.stringify(x));
const o = M.escreverObra({ capitulos: 10, semente: 'consolida', palavras: 800, plano: [], limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} });
const N = o.nucleoAPI;
const refsDe = (r) => [...r.acontecimentos, ...r.mudancas, ...r.conhecimentos, ...r.pendencias.abertas, ...r.pendencias.fechadas].map((x) => x.evento);

describe('P04-C-01', () => {
  it('resumo estruturado por cena e capítulo', () => {
    for (const n of [1, 5, 10]) { // o capítulo 1 já foi paginado: o resumo lê pelo índice do frio
      const r = o.resumir(n); expect(r.nivel).toBe('capitulo'); expect(r.cenas.length).toBeGreaterThan(1);
      for (const c of r.cenas) { expect(c.nivel).toBe('cena'); for (const k of ['acontecimentos', 'mudancas', 'conhecimentos', 'pendencias']) expect(c).toHaveProperty(k); }
      expect(r.acontecimentos.length + r.mudancas.length + r.conhecimentos.length).toBeGreaterThan(5);
      // cada item aponta um evento que existe e é daquele capítulo
      for (const id of refsDe(r)) { const e = N.buscarEvento(id); expect(e, id).toBeTruthy(); expect(e.instante.cap).toBe(n); }
      expect(r.eventos).toBe(N.eventosEntre(n, n).length);
    }
    expect(N.eventoPorId(o.resumir(1).cenas[0].refs[0])).toBeNull(); // confirma que o capítulo 1 saiu da memória
    // pendências: promessa, prazo e segredo abertos e fechados aparecem com o evento
    const N2 = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); N2.definirInstante({ cap: 1, cena: 0 });
    const p = { id: 'p1', descricao: 'voltar ao farol', tipo: 'promessa', dono: 'A' }; N2.emitir('objetivo', { agente: 'A', objetivo: p, estado: 'ativo' });
    N2.emitir('definir_prazo', { prazo: 'maré', vence: 600, descricao: 'antes da maré' }); N2.emitir('guardar_segredo', { agente: 'A', fato: 'o mapa é falso' });
    N2.definirInstante({ cap: 1, cena: 1 }); N2.emitir('saber', { agente: 'B', fato: 'o mapa é falso' }); N2.emitir('cumprir_prazo', { prazo: 'maré' });
    const r2 = M.resumirCapitulo(N2, 1);
    expect(r2.cenas[0].pendencias.abertas.map((x) => x.tipo)).toEqual(['promessa', 'prazo', 'segredo']);
    expect(r2.cenas[1].pendencias.fechadas.map((x) => [x.tipo, x.estado])).toEqual([['segredo', 'revelado'], ['prazo', 'cumprido']]);
    expect(r2.pendencias.abertas.map((x) => x.descricao)).toEqual(['voltar ao farol']); // no capítulo, só a promessa segue aberta
    expect(r2.cenas[1].conhecimentos).toContainEqual(expect.objectContaining({ quem: 'Bia', fato: 'o mapa é falso', modo: 'sabe' }));
  }, 240000);
});

describe('P04-C-02', () => {
  it('consolidação em arco, saga e obra', () => {
    const C = o.consolidar();
    expect(C.capitulos.length).toBe(10); expect(C.arcos.length).toBeGreaterThan(1); expect(C.saga.length).toBeGreaterThanOrEqual(1);
    // cada nível é feito só dos resumos de baixo: refazer com consolidar() a partir dos filhos dá o mesmo
    for (const a of C.arcos) { const filhos = C.capitulos.filter((c) => c.cap >= a.caps[0] && c.cap <= a.caps[1]); expect(J(M.consolidar('arco', a.rotulo, filhos, { arco: a.arco }))).toEqual(J(a)); }
    expect(J(M.consolidar('obra', 'obra', C.saga))).toEqual(J(C.obra));
    // referências preservadas: todo item de cima está num resumo de baixo, com o mesmo evento
    const baixo = new Set(C.capitulos.flatMap(refsDe));
    for (const nivel of [...C.arcos, ...C.saga, C.obra]) for (const id of refsDe(nivel)) expect(baixo.has(id), id).toBe(true);
    expect(C.obra.de).toEqual(C.saga.map((s) => s.rotulo)); expect(C.obra.caps).toEqual([1, 10]);
    expect(C.obra.totalAcontecimentos).toBe(C.capitulos.reduce((s, c) => s + c.totalAcontecimentos, 0));
    expect(C.obra.eventos).toBe(C.capitulos.reduce((s, c) => s + c.eventos, 0));
    // mudança líquida: a última de cada sujeito/atributo
    const ult = C.obra.mudancas.find((m) => m.sujeito === 'Gojo' && m.tipo === 'esta_em'); const todas = C.capitulos.flatMap((c) => c.cenas.flatMap((x) => x.mudancas)).filter((m) => m.sujeito === 'Gojo' && m.tipo === 'esta_em');
    expect(ult.evento).toBe(todas[todas.length - 1].evento);
  }, 240000);
});

describe('P04-C-03', () => {
  it('resumo não substitui fato necessário à continuidade', () => {
    const MEM = o.memoriaAPI; const C = N.consultas;
    const fatos = [...new Set(o.consolidar().obra.conhecimentos.map((k) => k.fato))].slice(0, 30);
    const objetos = [...new Set(o.consolidar().obra.mudancas.filter((m) => m.tipo === 'dono' && m.valor).map((m) => m.sujeito))].slice(0, 15);
    const continuidade = () => J({ onde: ['Gojo', 'Megumi', 'Yaga'].flatMap((p) => [1, 4, 7, 10].map((c) => C.ondeEstava(p, c))), sabe: fatos.map((f) => C.quemSabe(f)), posse: objetos.map((x) => C.quemPossui(x)),
      objetivos: C.objetivosAtivos(), promessas: C.promessasPendentes(), pendencias: N.pendencias(), relacao: N.relacaoDe('G', 'B2'), resumos: o.consolidar().obra });
    const antes = continuidade(); expect(fatos.length).toBeGreaterThan(3);
    const n = MEM.descartarConsolidados(10); expect(n).toBeGreaterThan(20); // episódios consolidados apagados da recuperação
    MEM.resumos.splice(0, MEM.resumos.length); // e os resumos da memória também
    expect(continuidade()).toEqual(antes);
    // a recuperação muda (prova que algo foi de fato apagado), mas o pendente continua no canal obrigatório
    const r = MEM.recuperar('G', { cap: 10, texto: 'treino' }, { limite: 5 }); for (const x of r) expect(x.ep.pendente || x.ep.cap > 10).toBe(true);
  }, 240000);
});
