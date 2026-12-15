// v4.35 · P16-F-01 — teste de memória longínqua (seção 129): promessa no cap. 1, artefato no 100, segredo no 500, perda de
// habilidade no 1.000, reencontro no 10.000, promessa cumprida no 50.000, decisão no 99.999 que depende dos fatos antigos
// e consequências do 100.001 em diante. Núcleo, memória e frio com janela de 6 capítulos (páginas a cada 10).
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

function cenario({ semSegredo = false, praticaSempre = false } = {}) {
  const frio = M.criarFrio(); const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } }, frio });
  const MEM = M.criarMemoria({ nucleo: N, frio }); const ev = {}; let decisao = null;
  const CAS = M.criarCascata({ nucleo: N, rnd: () => 0, ctx: { N, ehPersonagem: (i) => ['A', 'B', 'C'].includes(i) }, regras: [
    { id: 'denuncia', dimensao: 'social', atraso: 2, quando: (e) => (e.tipo === 'escolher' && e.intencao === 'denunciar Caio ao conselho' ? 'C' : null),
      efeito: (ctx) => ({ descricao: 'o conselho afastou Caio', agente: 'C', emitir: [{ tipo: 'mudar_relacao', papeis: { agente: 'C', paciente: 'A', delta: -5 } }, { tipo: 'mudar_estado', papeis: { objeto: ctx.N.pers('C'), atributo: 'reputacao', valor: -2 } }] }) }] });
  const decidir = () => { // a decisão do cap. 99.999 lê só o núcleo: o que Ana sabe, o que prometeu e cumpriu, o quanto ainda luta
    const sabe = (N.consultas.quemSabe('Caio roubou o amuleto')[0]?.sabem || []).includes('Ana');
    const cumpriu = !N.pendencias().promessas.some((p) => /amuleto/.test(p.nome)) && N.historicoDaEntidade(ev.promessaObj).filter((e) => e.tipo === 'objetivo').at(-1)?.papeis.estado === 'cumprido'; // objetivo encerrado sai da projeção: lido do histórico
    const luta = N.habilidade('A', 'espada')?.nivel;
    return !sabe ? 'calar' : ['experiente', 'mestre'].includes(luta) ? 'confrontar Caio' : cumpriu ? 'denunciar Caio ao conselho' : 'calar';
  };
  for (let c = 1; c <= 100010; c++) {
    N.definirInstante({ cap: c, cena: 0 });
    if (c === 1) { ev.promessa = N.emitir('objetivo', { agente: 'A', objetivo: { id: 'p1', descricao: 'devolver a Bia o amuleto da avó', tipo: 'promessa', dono: 'A' }, estado: 'ativo' }); ev.promessaObj = N.eventoPorId(ev.promessa).papeis.objetivo;
      MEM.gravar('A', { cap: 1, oque: 'prometeu a Bia devolver o amuleto da avó', evento: ev.promessa, pendente: true, importancia: 0.3, emo: 0.3 }); }
    if (c <= 10 || (praticaSempre && c % 2 === 0)) N.emitir('praticar_habilidade', { agente: 'A', habilidade: 'espada', intensidade: 1 });
    if (c === 100) { ev.amuleto = N.entidade('obj:amuleto da avó', { classe: 'objeto', nome: 'amuleto da avó' }); ev.aquisicao = N.emitir('pegar', { agente: 'A', objeto: ev.amuleto }); }
    if (c === 450) N.emitir('guardar_segredo', { agente: 'C', fato: 'Caio roubou o amuleto da avó' });
    if (c === 500 && !semSegredo) ev.segredo = N.emitir('saber', { agente: 'A', fato: 'Caio roubou o amuleto da avó' });
    if (c === 1000) ev.perda = N.emitir('praticar_habilidade', { agente: 'A', habilidade: 'espada', intensidade: 0.1 }); // volta a treinar e percebe o quanto perdeu
    if (c === 2000) ev.guardou = N.emitir('guardar', { agente: 'A', objeto: ev.amuleto, recipiente: 'baú do farol' });
    if (c === 10000) ev.reencontro = N.emitir('retirar', { agente: 'A', objeto: ev.amuleto });
    if (c === 50000) {
      const H = M.criarRecuperacaoHibrida({ memoria: MEM, nucleo: N }); ev.recuperacao = H.buscar('A', { texto: 'amuleto', cap: c });
      ev.lembranca = MEM.recuperar('A', { cap: c, texto: 'amuleto avó' }, { limite: 3 });
      ev.entrega = N.emitir('transferir_propriedade', { agente: 'A', objeto: ev.amuleto, paciente: 'B' }, { causas: [ev.promessa, ev.reencontro] });
      ev.cumprida = N.emitir('objetivo', { agente: 'A', objetivo: { id: 'p1', descricao: 'devolver a Bia o amuleto da avó', tipo: 'promessa', dono: 'A' }, estado: 'cumprido' }, { causas: [ev.promessa, ev.entrega] });
    }
    if (c === 99999) { decisao = decidir(); ev.decisao = N.emitir('escolher', { agente: 'A' }, { intencao: decisao, causas: [ev.segredo, ev.cumprida].filter(Boolean) }); }
    const e = N.emitir('mover', { agente: c % 3 ? 'A' : 'B', local: c % 2 ? 'campo' : 'porto' });
    if (c % 10 === 0) MEM.gravar('A', { cap: c, oque: 'treinou no campo', evento: e, importancia: 0.2, emo: 0.1 });
    CAS.aplicar(c); MEM.definirTrabalho({ cap: c });
    if (c > 6 && c % 10 === 0) { N.paginar(c - 6); N.paginarRelacoes(c - 6); MEM.esfriar(c - 6); }
  }
  return { N, MEM, CAS, frio, ev, decisao };
}

describe('P16-F-01', () => {
  it('cenário da seção 129 (promessa no cap. 1 paga no 50.000)', () => {
    const t0 = Date.now(); const R = cenario(); const { N, ev } = R; const seg = (Date.now() - t0) / 1000;
    expect(N.primeiroEmMemoria()).toBeGreaterThan(99900); // quase tudo saiu da memória para o frio
    // identidades: os mesmos IDs e nomes do começo ao fim
    expect(N.entidadePorId(N.pers('A')).nome).toBe('Ana'); expect(N.buscarEvento(ev.promessa).agente).toBe(N.pers('A'));
    // inventário: o amuleto adquirido no 100, guardado no 2.000, reencontrado no 10.000 e entregue a Bia no 50.000
    expect(N.estado.posse[ev.amuleto]).toBe(N.pers('B'));
    const histAmuleto = N.historicoDaEntidade(ev.amuleto).map((e) => [e.tipo, e.instante.cap]);
    expect(histAmuleto).toEqual([['pegar', 100], ['guardar', 2000], ['retirar', 10000], ['transferir_propriedade', 50000]]);
    // conhecimentos: o segredo descoberto no 500 continua sabido; promessas: aberta até o 50.000, depois cumprida
    expect(N.consultas.quemSabe('Caio roubou o amuleto')[0].sabem).toContain('Ana');
    expect(N.pendencias().promessas).toEqual([]); expect(N.historicoDaEntidade(ev.promessaObj).map((e) => [e.papeis.estado, e.instante.cap])).toEqual([['ativo', 1], ['cumprido', 50000]]);
    expect(R.ev.recuperacao.obrigatorios.promessas.map((p) => p.nome)).toEqual(['devolver a Bia o amuleto da avó']); // no 50.000, pelo canal obrigatório
    expect(R.ev.lembranca.some((x) => x.ep.cap === 1 && x.ep.pendente)).toBe(true); // e a lembrança do cap. 1 volta do frio
    // habilidades: mestre no 10, perdida até o 1.000 (registrada quando voltou a treinar)
    const h = N.habilidade('A', 'espada', 1000); expect(h.niveis.find((n) => n.nivel === 'mestre').cap).toBe(10);
    expect(h.niveis.some((n) => n.como === 'esquecimento' && n.cap === 1000)).toBe(true); expect(['novato', 'aprendiz']).toContain(h.nivel);
    // dependências e causas: a entrega depende da promessa (cap. 1) e do reencontro (cap. 10.000), lidos pelo índice causal
    expect(N.efeitosDe(ev.promessa).map((e) => e.id)).toEqual(expect.arrayContaining([ev.entrega, ev.cumprida]));
    expect(N.efeitosDe(ev.reencontro).map((e) => e.id)).toContain(ev.entrega);
    // decisão no 99.999 depende dos fatos antigos
    expect(R.decisao).toBe('denunciar Caio ao conselho'); expect(N.buscarEvento(ev.decisao).causas).toEqual([ev.segredo, ev.cumprida]);
    // consequências persistentes: aplicadas no 100.001 e ainda valendo no 100.010
    const cq = N.efeitosDe(ev.decisao).find((e) => e.tipo === 'consequencia'); expect(cq.instante.cap).toBe(100001);
    expect(N.relacaoDe('C', 'A', 'afeto')).toBe(-5); expect(N.estadoDe('C', 'reputacao')).toBe(-2);
    // continuidade: o que vale no fim é o que os eventos fizeram, e o histórico atravessa os 100 mil capítulos
    expect(N.totalEventos()).toBeGreaterThan(100010); expect(N.eventosEntre(1, 1).map((e) => e.id)).toContain(ev.promessa);
    console.log('memória longínqua:', { capitulos: 100010, eventos: N.totalEventos(), emMemoria: N.totalEventos() - N.primeiroEmMemoria(), frio: R.frio.estatisticas(), segundos: seg, heapMB: Math.round(process.memoryUsage().heapUsed / 1e6) });
    // verificado: sem o segredo do cap. 500, a decisão muda; treinando sempre (sem a perda do 1.000), também
    expect(cenario({ semSegredo: true }).decisao).toBe('calar');
    expect(cenario({ praticaSempre: true }).decisao).toBe('confrontar Caio');
  }, 600000);
});
