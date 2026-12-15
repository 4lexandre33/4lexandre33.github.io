// v4.27 · P02-C: índices persistentes (entidade, tempo, causa, pendências) — o que a janela pagina continua consultável
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const J = (x) => JSON.parse(JSON.stringify(x));
/** Duas obras de núcleo idênticas, uma sem janela e outra com janela de 6 capítulos e frio; mesma sequência de eventos. */
function par(caps = 40) {
  const P = { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } };
  const frio = M.criarFrio(M.baseFrioMemoria(), { paginaIndice: 64 });
  const cheio = M.criarNucleo({ personagens: P }); const jan = M.criarNucleo({ personagens: P, frio });
  let s = 7; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 2 ** 32; };
  const ids = {}; const ultimos = [];
  for (let c = 1; c <= caps; c++) {
    for (const N of [cheio, jan]) N.definirInstante({ cap: c });
    const quem = ['A', 'B', 'C'].filter(() => rnd() < 0.6); const n = 1 + Math.floor(rnd() * 4); const causa = ultimos.length && rnd() < 0.5 ? ultimos[Math.floor(rnd() * ultimos.length)] : null;
    for (let k = 0; k < n; k++) { const p = quem[k % Math.max(1, quem.length)] || 'A'; const tipo = rnd() < 0.5 ? 'ferir' : 'curar';
      const r = [cheio, jan].map((N) => N.emitir(tipo, { paciente: p }, causa ? { causas: [causa] } : {})); if (r[0]) { ultimos.push(r[0]); if (ultimos.length > 30) ultimos.shift(); } }
    if (c > 6) jan.paginar(c - 6);
  }
  ids.A = cheio.pers('A'); ids.B = cheio.pers('B'); expect(jan.pers('A')).toBe(ids.A);
  return { cheio, jan, frio, ids };
}

describe('P02-C: índices persistentes', () => {
  const { cheio, jan, frio, ids } = par(40);
  it('índice persistente por entidade consultado sem carregar o histórico', () => {
    expect(jan.primeiroEmMemoria()).toBeGreaterThan(0); // houve paginação
    for (const id of [ids.A, ids.B]) {
      const esperado = J(cheio.eventosDaEntidade(id)); expect(esperado.length).toBeGreaterThan(20);
      const l0 = frio.estatisticas().lidos; const tudo = J(jan.historicoDaEntidade(id)); const leituras = frio.estatisticas().lidos - l0;
      expect(tudo).toEqual(esperado);
      expect(jan.eventosDaEntidade(id).length).toBeLessThan(esperado.length); // a janela sozinha não tem tudo
      // leitura proporcional ao resultado: um registro por evento fora da janela + um por capítulo da cadeia da entidade
      const fora = esperado.length - jan.eventosDaEntidade(id).length; expect(leituras).toBeLessThanOrEqual(fora + 40);
      const w = jan.eventosDaEntidade(id).length; expect(w).toBeGreaterThan(0); const l1 = frio.estatisticas().lidos; expect(J(jan.historicoDaEntidade(id, w))).toEqual(esperado.slice(-w)); expect(frio.estatisticas().lidos - l1).toBe(0); // na janela: sem ler o frio
      const l2 = frio.estatisticas().lidos; const ult = J(jan.historicoDaEntidade(id, jan.eventosDaEntidade(id).length + 2)); expect(ult).toEqual(esperado.slice(-ult.length)); expect(frio.estatisticas().lidos - l2).toBeLessThanOrEqual(2 + 2);
    }
  });
  it('índice temporal (capítulo, instante) persistente', () => {
    for (const [a, b] of [[1, 40], [3, 9], [30, 34], [12, 12]]) {
      const esperado = J(cheio.eventos.filter((e) => e.instante.cap >= a && e.instante.cap <= b)); expect(J(jan.eventosEntre(a, b))).toEqual(esperado);
    }
    const ev = cheio.eventos[2]; expect(J(jan.buscarEvento(ev.id))).toEqual(J(ev)); expect(jan.eventoPorId(ev.id)).toBeNull(); // eventoPorId continua só na janela
  });
  it('índice causal persistente (causa → efeitos)', () => {
    const causas = [...new Set(cheio.eventos.flatMap((e) => e.causas))]; expect(causas.length).toBeGreaterThan(5);
    let algumFora = false;
    for (const c of causas) {
      const esperado = J(cheio.eventos.filter((e) => e.causas.includes(c))); const l0 = frio.estatisticas().lidos; const r = J(jan.efeitosDe(c));
      expect(r).toEqual(esperado); expect(frio.estatisticas().lidos - l0).toBeLessThanOrEqual(1 + esperado.length); // sem varrer o histórico
      if (esperado.some((e) => !jan.eventoPorId(e.id))) algumFora = true;
    }
    expect(algumFora).toBe(true);
    expect(J(cheio.efeitosDe(causas[0]))).toEqual(J(cheio.eventos.filter((e) => e.causas.includes(causas[0])))); // sem frio e sem janela: o mesmo
  });
  it('índice de pendências (promessas, prazos, segredos) nunca paginado', () => {
    const frio2 = M.criarFrio(); const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } }, frio: frio2 });
    N.definirInstante({ cap: 1 });
    const objP = { id: 'p1', descricao: 'voltar ao farol', tipo: 'promessa', dono: 'A' }; N.emitir('objetivo', { agente: 'A', objetivo: objP, estado: 'ativo' });
    N.emitir('definir_prazo', { prazo: 'resgate', vence: 10 ** 9, descricao: 'resgatar o irmão', agente: 'A' });
    N.emitir('guardar_segredo', { agente: 'A', fato: 'Ana roubou o mapa' });
    N.emitir('guardar_segredo', { agente: 'B', fato: 'Bia viu o naufrágio' }); N.emitir('saber', { agente: 'A', fato: 'Bia viu o naufrágio' }); // revelado
    // canal obrigatório da memória: o episódio pendente do capítulo 1 entra na recuperação do capítulo 1000
    const MEM = M.criarMemoria({ frio: frio2 }); MEM.gravar('A', { cap: 1, oque: 'prometeu voltar ao farol', importancia: 0.2, emo: 0.1, pendente: true, tipo: 'promessa' });
    for (let c = 2; c <= 1000; c++) { N.definirInstante({ cap: c }); N.emitir(c % 2 ? 'ferir' : 'curar', { paciente: 'B' }); MEM.gravar('A', { cap: c, oque: 'treinou no campo', importancia: 0.3, emo: 0.2 }); if (c > 6) { N.paginar(c - 6); N.paginarRelacoes(c - 6); MEM.esfriar(c - 6); } }
    expect(N.primeiroEmMemoria()).toBeGreaterThan(900);
    const p = N.pendencias();
    expect(p.promessas.map((x) => x.nome)).toEqual(['voltar ao farol']);
    expect(p.prazos.map((x) => x.id)).toEqual(['resgate']);
    expect(p.segredos.map((x) => [x.fato, x.guardioes, x.desde])).toEqual([['Ana roubou o mapa', ['Ana'], 1]]);
    expect(MEM.recuperar('A', { cap: 1000, texto: 'treino no campo' }, { limite: 5 }).some((x) => x.ep.pendente && /farol/.test(x.ep.oque))).toBe(true);
    // cumprida, sai das pendências
    N.emitir('objetivo', { agente: 'A', objetivo: objP, estado: 'cumprido' }); N.emitir('cumprir_prazo', { prazo: 'resgate' }); expect(N.pendencias().promessas).toEqual([]); expect(N.pendencias().prazos).toEqual([]);
  }, 120000);
  it('índices entram no estado exportado e no checkpoint: retomado, o núcleo responde igual', () => {
    const ck = J(jan.exportarEstado()); const R = M.restaurarNucleo(ck, { frio });
    expect(J(R.historicoDaEntidade(ids.A))).toEqual(J(cheio.eventosDaEntidade(ids.A)));
    const c = cheio.eventos.find((e) => e.causas.length).causas[0]; expect(J(R.efeitosDe(c))).toEqual(J(cheio.efeitosDe(c)));
  });
});
