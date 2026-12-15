// v4.31 · P04-B: recuperação associativa híbrida — léxica, expansão (OpenWordNet-PT), estrutura, causal e canais obrigatórios
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const LEX = new URL('../../lexico/', import.meta.url);
let W;
beforeAll(() => {
  M.carregarLexico(readFileSync(new URL('lexico.txt', LEX), 'utf8')); M.carregarRelacoes(readFileSync(new URL('relacoes.txt', LEX), 'utf8'));
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); const MEM = M.criarMemoria({ nucleo: N }); const G = M.criarGrafoCausal(N);
  const ev = {}; const ep = (cap, oque, evento, extra = {}) => MEM.gravar('A', { cap, oque, evento, importancia: 0.4, emo: 0.3, ...extra });
  N.definirInstante({ cap: 1, cena: 0 });
  ev.mentira = N.emitir('mentir', { agente: 'B', paciente: 'A', fato: 'o barco afundou', falso: 'o barco partiu' }); ep(1, 'Bia contou que o barco tinha partido cedo', ev.mentira);
  ev.briga = N.emitir('consequencia', { agente: 'C', papel: 'briga' }, { causas: [ev.mentira], intencao: 'discutiu com a irmã' }); ep(1, 'Caio discutiu com a irmã na varanda', ev.briga);
  N.definirInstante({ cap: 2, cena: 0 });
  ev.ferida = N.emitir('ferir', { agente: 'C', paciente: 'B' }, { causas: [ev.briga] }); ep(2, 'Caio machucou Bia perto do cais', ev.ferida);
  ev.espada = N.emitir('pegar', { agente: 'A', objeto: 'espada' }); ep(2, 'brandiu a espada velha no pátio', ev.espada);
  ev.lanterna = N.emitir('pegar', { agente: 'A', objeto: 'lanterna' }); ep(2, 'acendeu a lanterna no porão', ev.lanterna);
  N.definirInstante({ cap: 3, cena: 0 });
  ev.caderno = N.emitir('transferir_propriedade', { agente: 'A', objeto: 'caderno', paciente: 'C' }); ep(3, 'deixou o caderno nas mãos dele antes de sair', ev.caderno);
  ev.faca = N.emitir('pegar', { agente: 'B', objeto: 'faca' }); ep(3, 'Bia escondeu a faca de cozinha no avental', ev.faca);
  ev.casa = N.emitir('mover', { agente: 'A', local: 'casa' }); ep(3, 'voltou para a moradia da família ao anoitecer', ev.casa);
  ev.gato = N.emitir('pegar', { agente: 'A', objeto: 'gato' }); ep(3, 'segurou o felino arisco no colo', ev.gato);
  for (let c = 4; c <= 30; c++) { N.definirInstante({ cap: c, cena: 0 }); const e = N.emitir('mover', { agente: 'A', local: c % 2 ? 'campo' : 'refeitório' }); ep(c, c % 2 ? 'treinou no campo até cansar' : 'comeu no refeitório em silêncio', e); }
  // pendências: promessa, prazo, segredo, episódio pendente e intenção aberta
  N.emitir('objetivo', { agente: 'A', objetivo: { id: 'p1', descricao: 'voltar ao farol com Bia', tipo: 'promessa', dono: 'A' }, estado: 'ativo' });
  N.emitir('definir_prazo', { prazo: 'mare', vence: 10 ** 9, descricao: 'zarpar antes da maré' });
  N.emitir('guardar_segredo', { agente: 'A', fato: 'o mapa é falso' });
  ep(5, 'prometeu a Bia que voltaria', null, { pendente: true, importancia: 0.1, emo: 0.1 });
  MEM.pretender('A', 'devolver o caderno', { pessoa: 'C', prazo: 40 });
  W = { N, MEM, G, ev, H: M.criarRecuperacaoHibrida({ memoria: MEM, nucleo: N, grafo: G }) };
}, 120000);

const chaves = (r) => r.itens.map((x) => x.chave);

describe('P04-B', () => {
  it('expansão por sinônimos e hiperônimos do OpenWordNet-PT', () => {
    const { H, ev } = W;
    expect(chaves(H.buscar('A', { texto: 'arma', cap: 30 }, { canais: ['lexico'] }))).not.toContain('ev:' + ev.espada); // nenhuma palavra em comum
    const r = H.buscar('A', { texto: 'arma', cap: 30 });
    expect(chaves(r).slice(0, 3)).toContain('ev:' + ev.espada);
    expect(r.itens.find((x) => x.chave === 'ev:' + ev.espada).por).toContain('espada');
    // profundidade e orçamento limitados
    const e1 = H.expandir('arma', { profundidade: 1, orcamento: 10 }); expect(e1.size).toBeLessThanOrEqual(10); expect(e1.get('arma')).toBe(1);
    const e2 = H.expandir('arma', { profundidade: 2, orcamento: 40 }); expect(e2.size).toBeLessThanOrEqual(40); expect(e2.size).toBeGreaterThan(e1.size);
    expect(H.expandir('arma', { profundidade: 0 }).size).toBe(1);
    expect(chaves(H.buscar('A', { texto: 'felino', cap: 30 }, { canais: ['lexico'] }))).toContain('ev:' + ev.gato); // controle: termo literal
    expect(chaves(H.buscar('A', { texto: 'gato', cap: 30 }))).toContain('ev:' + ev.gato); // hiperônimo: gato → felino
  });
  it('recuperação por entidade, predicado e papel temático', () => {
    const { H, ev } = W;
    const q = { predicado: 'transferir_propriedade', papeis: { agente: 'A', paciente: 'C' } };
    expect(chaves(H.buscar('A', { texto: 'quem deu o quê a quem', cap: 30 }, { canais: ['lexico'] }))).not.toContain('ev:' + ev.caderno);
    const r = H.buscar('A', { ...q, cap: 30 }); expect(chaves(r)[0]).toBe('ev:' + ev.caderno);
    expect(H.buscar('A', { predicado: 'transferir_propriedade', papeis: { agente: 'B' } }).itens.filter((x) => x.canais.estrutura)).toEqual([]); // papel que não casa
    expect(chaves(H.buscar('A', { entidade: 'Bia', predicado: 'ferir' }))[0]).toBe('ev:' + ev.ferida); // por entidade (paciente) e predicado
    expect(W.N.acharEntidade('Zé')).toBeNull(); // procurar não cria entidade
  });
  it('propagação de ativação no grafo causal', () => {
    const { H, ev } = W;
    const r = H.buscar('A', { texto: 'machucou', cap: 30 }, { limite: 8, passos: 3 });
    expect(chaves(r)[0]).toBe('ev:' + ev.ferida);
    const mentira = r.itens.find((x) => x.chave === 'ev:' + ev.mentira); expect(mentira).toBeTruthy(); expect(mentira.passos).toBe(2); // causa distante (2 passos)
    expect(r.itens.find((x) => x.chave === 'ev:' + ev.briga).passos).toBe(1);
    const curto = H.buscar('A', { texto: 'machucou', cap: 30 }, { limite: 8, passos: 1 }); expect(chaves(curto)).not.toContain('ev:' + ev.mentira); // limite de passos
    expect(chaves(H.buscar('A', { texto: 'machucou', cap: 30 }, { limite: 8, canais: ['lexico'] }))).not.toContain('ev:' + ev.mentira);
  });
  it('canais obrigatórios: compromissos, prazos, promessas, segredos', () => {
    const { H } = W;
    for (const q of [{ texto: 'xyzzy qwerty', cap: 30 }, { texto: 'treinou no campo', cap: 30 }, { predicado: 'mover' }]) {
      const o = H.buscar('A', q, { limite: 3 }).obrigatorios;
      expect(o.promessas.map((x) => x.nome)).toEqual(['voltar ao farol com Bia']); expect(o.prazos.map((x) => x.id)).toEqual(['mare']);
      expect(o.segredos.map((x) => x.fato)).toEqual(['o mapa é falso']); expect(o.episodiosPendentes.map((x) => x.oque)).toEqual(['prometeu a Bia que voltaria']);
      expect(o.compromissos.map((x) => x.oque)).toEqual(['devolver o caderno']);
    }
    expect(H.buscar('A', { texto: 'xyzzy qwerty', cap: 30 }).itens).toEqual([]); // nota lexical zero: nada no ranking, obrigatórios mesmo assim
  });
  it('fusão híbrida calibrada', () => {
    const { H, ev } = W; const q = (consulta, alvo) => ({ dono: 'A', consulta: { cap: 30, ...consulta }, relevante: 'ev:' + ev[alvo] });
    const treino = [q({ texto: 'arma' }, 'espada'), q({ texto: 'machucou' }, 'ferida'), q({ predicado: 'transferir_propriedade', papeis: { agente: 'A', paciente: 'C' } }, 'caderno'), q({ texto: 'luz porão' }, 'lanterna'), q({ texto: 'gato' }, 'gato'), q({ texto: 'brigou irmã' }, 'briga')];
    const teste = [q({ texto: 'faca' }, 'faca'), q({ texto: 'lâmina' }, 'espada'), q({ texto: 'residência' }, 'casa'), q({ entidade: 'Bia', predicado: 'ferir' }, 'ferida'), q({ texto: 'barco partido' }, 'mentira'), q({ texto: 'cais' }, 'ferida')];
    const cal = M.calibrarPesos(H, treino);
    const soLex = M.mrrRecuperacao(H, teste, { canais: ['lexico'] }); const hib = M.mrrRecuperacao(H, teste, { pesos: cal.pesos });
    console.log('fusão híbrida:', { pesos: cal.pesos, mrrTreino: cal.mrr, mrrTesteSoLexico: soLex, mrrTesteHibrido: hib });
    expect(hib).toBeGreaterThan(soLex); expect(cal.mrr).toBeGreaterThanOrEqual(M.mrrRecuperacao(H, treino, { canais: ['lexico'] }));
    // pesos normalizados: cada canal entra dividido pelo seu máximo (nota de canal entre 0 e 1)
    for (const it of H.buscar('A', { texto: 'arma', cap: 30 }, { pesos: cal.pesos, limite: 10 }).itens) for (const v of Object.values(it.canais)) { expect(v).toBeGreaterThan(0); expect(v).toBeLessThanOrEqual(1); }
  });
});

describe('P04-B na obra', () => {
  it('a recuperação híbrida funciona sobre a memória, o núcleo e o grafo de uma obra gerada', () => {
    const o = M.escreverObra({ capitulos: 4, semente: 'hibrida', palavras: 800 });
    const H = M.criarRecuperacaoHibrida({ memoria: o.memoriaAPI, nucleo: o.nucleoAPI, grafo: o.grafoCausal });
    const r = H.buscar('G', { texto: 'treino infinito', cap: 4 }, { limite: 6 }); expect(r.itens.length).toBeGreaterThan(0);
    for (const x of r.itens.filter((y) => y.chave.startsWith('ev:'))) expect(o.nucleoAPI.buscarEvento(x.chave.slice(3))).toBeTruthy();
    expect(H.buscar('G', { entidade: 'G', predicado: 'iniciar_cena' }, { limite: 3 }).itens.length).toBe(3);
    expect(r.obrigatorios).toHaveProperty('promessas');
  }, 240000);
});
