// v4.17 · P16-A — as 18 invariantes obrigatórias da seção 127, como testes baseados em propriedades: sequências aleatórias
// (com semente) de operadores da linguagem de ações sobre o núcleo, conferidas a cada passo; e, onde a invariante é da obra
// inteira, uma obra gerada. Invariante que o motor ainda não garante fica como it.fails ligada ao defeito aberto.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { gerarObra } from '../../engine/src/obra.js';
import { hashTexto } from '../../engine/src/memoria.js';

const rng = (s) => { let x = s >>> 0 || 1; return () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 2 ** 32); };
const PESSOAS = ['A', 'B', 'C'], LUGARES = ['praca', 'torre', 'porto'], COISAS = ['carta', 'chave', 'lanterna', 'bau'], FATOS = ['o segredo', 'a rota', 'o nome verdadeiro'];
const OPS = ['caminhar', 'pegar_coisa', 'dar', 'entregar', 'quebrar', 'explicar', 'transmitir', 'descobrir', 'suspeitar', 'estudar', 'ensinar', 'fugir', 'aproximar', 'reconciliar', 'guardar_coisa', 'comprar', 'vender', 'passar_tempo', 'dormir', 'comer', 'ferir_gravemente'];
const clone = (x) => JSON.parse(JSON.stringify(x));
function papeisAleatorios(r, op) {
  const p = (l) => l[Math.floor(r() * l.length)];
  return { agente: p(PESSOAS), paciente: p(PESSOAS), destinatario: p(PESSOAS), destino: p(LUGARES), objeto: p(COISAS), recipiente: 'bau', fato: p(FATOS), tema: 'esgrima', preco: 1 + Math.floor(r() * 3), horas: 6 + Math.floor(r() * 30), grau: 1 + Math.floor(r() * 2) };
}
/** Roda `passos` operações aleatórias e chama `conferir(N, info)` depois de cada uma. */
function simular(semente, passos, conferir) {
  const r = rng(semente); const N = M.criarNucleo({ personagens: Object.fromEntries(PESSOAS.map((p) => [p, { nome: p }])) }); M.instalarAcoes(N);
  for (const p of PESSOAS) { N.emitir('mover', { agente: p, local: LUGARES[0] }); N.emitir('mudar_estado', { objeto: N.entidade('pers:' + p), atributo: 'dinheiro', valor: 5 }); }
  N.emitir('saber', { agente: 'A', fato: 'o segredo' });
  for (let k = 0; k < passos; k++) {
    const op = OPS[Math.floor(r() * OPS.length)]; const papeis = papeisAleatorios(r, op); const antes = clone(N.estadoInterno);
    const res = M.executarAcao(N, op, papeis, { sorte: r() }); conferir(N, { op, papeis, res, antes, k });
  }
  return N;
}
const SEMENTES = [1, 7, 42, 99, 2026];

describe('invariantes obrigatórias (seção 127) — propriedades', () => {
  it('1 · evento rejeitado não modifica o estado confirmado', () => {
    for (const s of SEMENTES) simular(s, 80, (N, { k }) => {
      if (k % 7) return; const antes = clone(N.estadoInterno), n0 = N.exportar().eventos;
      N.emitir('pegar', { agente: 'B', objeto: 'chave' }, { transacional: true }); N.emitir('ferir', { paciente: 'C' }, { transacional: true }); N.descartar();
      expect(N.estadoInterno).toEqual(antes); expect(N.exportar().eventos).toBe(n0);
    });
  });
  it('2 · entidade possui identidade estável', () => {
    for (const s of SEMENTES) { const ids = {}; simular(s, 120, (N) => { for (const p of PESSOAS) { const id = N.entidade('pers:' + p); ids[p] ??= id; expect(id).toBe(ids[p]); } }); }
    // instância do mundo: descartar uma transação não faz outra instância herdar a entidade (BUG da v4.7)
    const N = M.criarNucleo({ personagens: { A: { nome: 'A' } } }); const a = {}, b = {};
    N.emitir('pegar', { agente: 'A', objeto: { lugar: 'x', nome: 'a', instancia: a } }, { transacional: true }); N.descartar();
    N.emitir('pegar', { agente: 'A', objeto: { lugar: 'x', nome: 'b', instancia: b } }); expect(N.entidadeDeInstancia(a)).toBe(null); expect(N.entidadeDeInstancia(b)).toBeTruthy();
  });
  it('3 · entidade destruída não reaparece sem causa válida', () => {
    for (const s of SEMENTES) { const destruidos = new Set(); simular(s, 150, (N, { op, papeis, res }) => {
      if (op === 'quebrar' && res.ok) destruidos.add(papeis.objeto);
      for (const o of destruidos) { expect(N.estadoInterno.estado[o]?.destruido ?? true).toBeTruthy(); if (op === 'pegar_coisa' && papeis.objeto === o) expect(res.ok).toBe(false); }
    }); }
  });
  it('4 · ação exige pré-condições satisfeitas', () => {
    for (const s of SEMENTES) simular(s, 150, (N, { res, antes, op }) => {
      for (const id of res.eventos) { const e = N.eventoPorId(id); if (!e) continue;
        if (e.violacoes?.length) { expect(e.estadoAcao).toBe('fracassada'); const efe = M.operador(op)?.efe?.map((x) => x.tipo) || []; expect(e.efeitos.filter((x) => efe.includes(x.tipo) && !(M.operador(op)?.falha || []).some((f) => f.tipo === x.tipo)).length).toBe(0); } }
      void antes;
    });
  });
  it('5 · personagens não utilizam conhecimentos não adquiridos', () => {
    for (const s of SEMENTES) simular(s, 150, (N, { op, papeis, res, antes }) => {
      if (!['explicar', 'transmitir'].includes(op)) return; const a = N.entidade('pers:' + papeis.agente), p = N.entidade('pers:' + papeis.paciente);
      const sabia = (antes.saber[papeis.fato] || []).includes(a);
      if (!sabia) { expect(res.ok).toBe(false); expect((N.estadoInterno.saber[papeis.fato] || []).includes(p)).toBe((antes.saber[papeis.fato] || []).includes(p)); }
    });
  });
  it('6 · o histórico reconstrói o estado autoritativo', () => {
    for (const s of SEMENTES) { const N = simular(s, 150, () => {}); expect(N.reconstruir()).toEqual(N.estadoInterno); }
  });
  it('7 · a retomada preserva o estado e os sorteios', () => {
    const op = { capitulos: 6, semente: 'inv7', palavras: 900, leve: true }; const K = 3; let ck = null; const hs = [];
    for (const c of gerarObra({ ...op, checkpointACada: K, aoCheckpoint: (x) => { if (x.meta.capitulo === K) ck = JSON.parse(JSON.stringify(x)); } })) hs.push(hashTexto(c.texto));
    const hr = []; for (const c of gerarObra({ ...op, retomar: ck })) hr.push(hashTexto(c.texto)); expect(hr).toEqual(hs.slice(K));
  }, 240000);
  it('8 · o modo leve preserva significado e estatísticas', () => {
    const op = { capitulos: 3, semente: 'inv8', palavras: 1000 }; const a = M.escreverObra(op), b = M.escreverObra({ ...op, leve: true });
    expect(b.capitulos.map((c) => c.texto)).toEqual(a.capitulos.map((c) => c.texto));
    expect(b.nucleoAPI.exportar().porTipo).toEqual(a.nucleoAPI.exportar().porTipo);
  }, 240000);
  it('9 · o texto não contradiz os acontecimentos', () => {
    const o = M.escreverObra({ capitulos: 4, semente: 'inv9', palavras: 1000, auditarFontes: true }); const F = o.observabilidade.fontes;
    for (const k of ['fisico', 'posse', 'local', 'relacao', 'saber', 'coisas']) expect(F[k].divergentes, k).toBe(0);
    expect(o.nucleoAPI.exportar().violacoesPorTipo.vivo || 0).toBe(0); // ninguém morto age
  }, 240000);
  it.fails('10 · uma revisão semântica atualiza dependências (BUG-020: a revisão do texto acontece depois de confirmar os eventos)', () => {
    const o = M.escreverObra({ capitulos: 2, semente: 'inv10', palavras: 1000 }); expect(o.observabilidade.revisaoAntesDeConfirmar).toBe(true);
  }, 240000);
  it('11 · promessas não desaparecem por envelhecimento', () => {
    const MEM = M.criarMemoria(); MEM.gravar('A', { cap: 1, oque: 'prometeu voltar ao farol', importancia: 0.9, pendente: true });
    for (let c = 2; c < 400; c++) MEM.gravar('A', { cap: c, oque: 'treino comum ' + c, importancia: 0.2 });
    const r = MEM.recuperar('A', { texto: 'chuva', cap: 400 }, { limite: 5 }); expect(r.some((x) => x.ep.oque.includes('farol'))).toBe(true);
  });
  it('12 · divergências canônicas alteram acontecimentos dependentes', () => { // v5.39 · P13-E-01: era it.fails
    // propriedade: para cadeias aleatórias, adiar a raiz nunca deixa um dependente antes (ou junto) da sua causa
    let x = 11; const r = () => ((x = (x * 48271) % 2147483647) / 2147483647);
    for (let k = 0; k < 40; k++) {
      const n = 3 + Math.floor(r() * 6); const E = []; let cap = 1;
      for (let i = 0; i < n; i++) { cap += 1 + Math.floor(r() * 3); E.push({ id: 'e' + i, cap, depende: i ? ['e' + Math.floor(r() * i)] : [] }); }
      const novo = E[0].cap + Math.floor(r() * 20); const R = M.alterarCanone(E, 'e0', { cap: novo }); expect(R.ok).toBe(true);
      for (const e of R.eventos) for (const d of e.depende) expect(e.cap).toBeGreaterThan(R.eventos.find((y) => y.id === d).cap);
      const rem = M.alterarCanone(E, 'e0', { removido: true }, { fidelidade: 0 }); expect(rem.eventos.filter((e) => e.removido).length).toBeGreaterThanOrEqual(2); // a raiz e ao menos um dependente
    }
  });
  it('13 · entidades não são confundidas por nomes iguais', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'A' } } }); const x = {}, y = {};
    N.emitir('pegar', { agente: 'A', objeto: { lugar: 'sala', nome: 'chave', instancia: x } }); N.emitir('pegar', { agente: 'A', objeto: { lugar: 'porao', nome: 'chave', instancia: y } });
    expect(N.entidadeDeInstancia(x)).not.toBe(N.entidadeDeInstancia(y));
    N.emitir('largar', { agente: 'A', objeto: { lugar: 'sala', nome: 'chave', instancia: x } }); expect(N.posseDeInstancia(x)).toBe(null); expect(N.posseDeInstancia(y)).toBe('A');
  });
  it('14 · crenças falsas não alteram automaticamente a verdade', () => {
    for (const s of SEMENTES) simular(s, 150, (N, { op, antes }) => {
      if (op !== 'suspeitar') return; const E = N.estadoInterno;
      for (const k of ['saber', 'posse', 'local', 'fisico', 'lugarDe']) expect(E[k]).toEqual(antes[k]);
    });
  });
  it('15 · objetos transportados mantêm relações apropriadas', () => {
    for (const s of SEMENTES) simular(s, 150, (N) => {
      const E = N.estadoInterno;
      for (const [obj, dono] of Object.entries(E.posse)) if (E.local[dono] && !E.estado[obj]?.destruido) expect(E.lugarDe[obj], `${obj} com ${dono}`).toBe(E.local[dono]);
      for (const [obj, rec] of Object.entries(E.contido)) if (rec && E.lugarDe[rec]) expect(E.lugarDe[obj], `${obj} dentro de ${rec}`).toBe(E.lugarDe[rec]);
    });
  });
  it('16 · informações desconhecidas não recebem validação máxima', () => {
    // contradição de continuidade sem metadados (não dá para conferir) não pode dar nota máxima
    const fs = [{ texto: 'Ana morreu.', tipo: 'acao' }, { texto: 'Ana sorriu para o irmão.', tipo: 'acao' }];
    expect(M.pontuarCapitulo({ frases: fs, texto: fs.map((f) => f.texto).join(' ') }, {}).dimensoes.continuidade.nota).toBeLessThan(100);
    // inferência: o que se conclui de uma hipótese nunca vira fato
    const I = M.criarInferencia({ regras: [{ id: 'r', se: [{ s: '?a', p: 'p', o: '?b' }], entao: { s: '?a', p: 'q', o: '?b' } }] }); I.afirmar({ s: 'x', p: 'p', o: 'y' }, 'hipotese'); I.inferir();
    expect(I.justificativa({ s: 'x', p: 'q', o: 'y' }).estatuto).toBe('hipotese');
  });
  it('17 · uma alteração linguística não corrompe o mundo', () => {
    for (const s of SEMENTES) simular(s, 60, (N, { op, papeis }) => {
      const antes = clone(N.estadoInterno), n0 = N.exportar().eventos;
      for (let v = 0; v < 3; v++) M.realizarAcao(op, papeis, { variante: v }); // escrever a mesma ação de outras formas
      expect(N.estadoInterno).toEqual(antes); expect(N.exportar().eventos).toBe(n0);
    });
  });
  it('18 · planos impossíveis são rejeitados ou recalculados', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'A' } } }); M.instalarAcoes(N); const a = N.entidade('pers:A'); const E = clone(N.estadoInterno);
    expect(M.planejarAcoes(E, (X) => X.estado[a]?.domina === 'voo', { candidatos: { agente: [a], tema: ['voo'] }, profundidade: 3 })).toBe(null); // precisa de domínio 5: inalcançável em 3 passos
    // plano cujo passo ficou impossível no meio: a execução não aplica o efeito
    N.emitir('mudar_estado', { objeto: a, atributo: 'sono', valor: 30 }); const r = M.executarAcao(N, 'praticar', { agente: 'A', tema: 'x' });
    expect(r.ok).toBe(false); expect(N.estadoDe('A', 'dominio') ?? 0).toBe(0);
  });
});

describe('fuzzing do núcleo e da linguagem de ações (P16-A-02)', () => {
  const TODOS = (Array.isArray(M.OPERADORES) ? M.OPERADORES : Object.values(M.OPERADORES)).map((o) => o.id);
  it('sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro', () => {
    for (const s of [3, 11, 123, 777, 31337, 4242]) {
      const r = rng(s); const N = M.criarNucleo({ personagens: Object.fromEntries(PESSOAS.map((p) => [p, { nome: p }])) }); M.instalarAcoes(N);
      for (const p of PESSOAS) N.emitir('mover', { agente: p, local: LUGARES[0] });
      const ids = Object.fromEntries(PESSOAS.map((p) => [p, N.entidade('pers:' + p)]));
      for (let k = 0; k < 400; k++) {
        const op = TODOS[Math.floor(r() * TODOS.length)]; const papeis = papeisAleatorios(r, op);
        let res; expect(() => { res = M.executarAcao(N, op, papeis, { sorte: r() }); }, `${s}/${k} ${op}`).not.toThrow();
        if (k % 25 === 0) { // rejeitado não muda nada
          const antes = clone(N.estadoInterno); N.emitir('ferir', { paciente: 'A' }, { transacional: true }); N.descartar(); expect(N.estadoInterno).toEqual(antes);
        }
        const E = N.estadoInterno;
        for (const [o, rec] of Object.entries(E.contido)) { expect(rec, `${o} dentro de si`).not.toBe(o); if (rec && E.lugarDe[rec]) expect(E.lugarDe[o], `${s}/${k} ${op}: ${o} em ${rec}`).toBe(E.lugarDe[rec]); }
        for (const [obj, dono] of Object.entries(E.posse)) if (E.local[dono]) expect(E.lugarDe[obj], `${s}/${k} ${op}: ${obj} com ${dono}`).toBe(E.local[dono]);
        void res;
      }
      for (const p of PESSOAS) expect(N.entidade('pers:' + p)).toBe(ids[p]);
      expect(N.reconstruir()).toEqual(N.estadoInterno);
    }
  });
});
