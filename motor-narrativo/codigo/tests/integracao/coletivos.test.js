// v4.36 · P05-G: agentes coletivos — liderança, membros e hierarquia; recursos, territórios e reputação; facção e golpe
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P = { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' }, D: { nome: 'Davi' }, E: { nome: 'Eva' } };
function clã(regra) {
  const N = M.criarNucleo({ personagens: P }); N.definirInstante({ cap: 1 });
  N.emitir('fundar_organizacao', { agente: 'A', organizacao: 'Clã do Farol', regra });
  for (const k of ['B', 'C', 'D', 'E']) N.emitir('admitir_membro', { agente: 'A', paciente: k, organizacao: 'Clã do Farol' });
  N.emitir('nomear_conselheiro', { paciente: 'B', organizacao: 'Clã do Farol' }); N.emitir('nomear_conselheiro', { paciente: 'C', organizacao: 'Clã do Farol' });
  return N;
}
const opinioes = { A: 'nao', B: 'sim', C: 'sim', D: 'nao', E: 'nao' }; // líder contra; conselho a favor; base dividida

describe('P05-G', () => {
  it('agente coletivo com liderança, membros e hierarquia', () => {
    const N = clã('voto'); const o = M.organizacao(N, 'Clã do Farol');
    expect(o.lider).toBe('Ana'); expect(o.conselho).toEqual(['Bia', 'Caio']);
    expect(o.membros.map((m) => [m.nome, m.posto, m.peso])).toEqual([['Ana', 'lider', 2], ['Bia', 'conselheiro', 1.5], ['Caio', 'conselheiro', 1.5], ['Davi', 'membro', 1], ['Eva', 'membro', 1]]);
    // a mesma proposta e as mesmas opiniões dão decisões diferentes conforme a regra da organização
    const porVoto = M.decidirColetivo(N, 'Clã do Farol', 'aliar-se ao porto', opinioes); expect(porVoto).toMatchObject({ regra: 'voto', resultado: 'nao', placar: { sim: 3, nao: 4 } });
    const porLider = M.decidirColetivo(clã('lider'), 'Clã do Farol', 'aliar-se ao porto', opinioes); expect(porLider).toMatchObject({ regra: 'lider', resultado: 'nao' });
    const N3 = clã('conselho'); const porConselho = M.decidirColetivo(N3, 'Clã do Farol', 'aliar-se ao porto', opinioes); expect(porConselho).toMatchObject({ regra: 'conselho', resultado: 'sim', placar: { sim: 2, nao: 0 } });
    // empate no conselho: decide o líder, e isso fica registrado
    const emp = M.decidirColetivo(N3, 'Clã do Farol', 'mudar a sede', { A: 'sim', B: 'sim', C: 'nao' }); expect(emp.resultado).toBe('sim'); expect(emp.votos.at(-1)).toMatchObject({ quem: 'Ana', desempate: true });
    // a decisão é um evento com os votos, e o histórico reconstrói a organização
    expect(N3.buscarEvento(porConselho.evento)).toMatchObject({ tipo: 'decisao_coletiva', papeis: { organizacao: 'Clã do Farol', resultado: 'sim', regra: 'conselho' } });
    expect(M.organizacao(N3, 'Clã do Farol').decisoes).toBe(2);
    const R = M.criarNucleo({ personagens: P }); for (const e of N3.eventos) { R.definirInstante(e.instante); const p = Object.fromEntries(Object.entries(e.papeis).map(([k, v]) => [k, typeof v === 'string' && v.startsWith('ent_') ? N3.entidadePorId(v).chave.replace('pers:', '') : v])); R.emitir(e.tipo, p); }
    expect(M.organizacao(R, 'Clã do Farol')).toEqual(M.organizacao(N3, 'Clã do Farol'));
    expect(M.validarHistorico(N3).erros).toEqual([]);
  });
  it('recursos, territórios e reputação do coletivo', () => {
    const N = clã('voto');
    for (const [k, v] of [['B', 50], ['C', 30], ['D', 20]]) N.emitir('receber_renda', { paciente: k, valor: v });
    const total0 = ['A', 'B', 'C', 'D', 'E'].reduce((s, k) => s + (N.estadoDe(k, 'dinheiro') || 0), 0) + M.organizacao(N, 'Clã do Farol').recursos;
    N.emitir('contribuir', { agente: 'B', organizacao: 'Clã do Farol', valor: 40 }); N.emitir('contribuir', { agente: 'C', organizacao: 'Clã do Farol', valor: 30 });
    expect(N.emitir('contribuir', { agente: 'D', organizacao: 'Clã do Farol', valor: 999 })).toBeNull(); // sem saldo: recusado
    expect(N.emitir('contribuir', { agente: 'D', organizacao: 'Clube do Porto', valor: 5 })).toBeNull(); // não é membro: recusado
    const o = M.organizacao(N, 'Clã do Farol'); expect(o.recursos).toBe(70); expect(N.estadoDe('B', 'dinheiro')).toBe(10);
    const total1 = ['A', 'B', 'C', 'D', 'E'].reduce((s, k) => s + (N.estadoDe(k, 'dinheiro') || 0), 0) + o.recursos; expect(total1).toBe(total0); // soma coerente com os membros
    N.emitir('gastar_recurso', { organizacao: 'Clã do Farol', valor: 25, motivo: 'barcos' }); expect(N.emitir('gastar_recurso', { organizacao: 'Clã do Farol', valor: 500 })).toBeNull();
    N.emitir('conquistar_territorio', { organizacao: 'Clã do Farol', local: 'enseada' }); N.emitir('conquistar_territorio', { organizacao: 'Clã do Farol', local: 'ilha baixa' }); N.emitir('perder_territorio', { organizacao: 'Clã do Farol', local: 'enseada' });
    N.emitir('reputacao_organizacao', { organizacao: 'Clã do Farol', valor: 2 }); N.emitir('reputacao_organizacao', { organizacao: 'Clã do Farol', valor: -0.5 });
    expect(M.organizacao(N, 'Clã do Farol')).toMatchObject({ recursos: 45, territorios: ['ilha baixa'], reputacao: 1.5 });
    // cada mudança é um evento: o caixa é a soma das contribuições menos os gastos
    const ops = N.eventos.filter((e) => e.papeis.organizacao === 'Clã do Farol' && ['contribuir', 'gastar_recurso'].includes(e.tipo));
    expect(ops.reduce((s, e) => s + (e.tipo === 'contribuir' ? 1 : -1) * e.papeis.valor, 0)).toBe(45);
  });
  it('divergência interna e troca de liderança', () => {
    const N = clã('conselho');
    const derrota = N.emitir('perder_territorio', { organizacao: 'Clã do Farol', local: 'enseada' }, { intencao: 'o porto tomou a enseada' });
    N.definirInstante({ cap: 2 });
    N.emitir('formar_faccao', { agente: 'B', organizacao: 'Clã do Farol', motivo: 'Ana perdeu a enseada' }, { causas: [derrota] });
    N.emitir('aderir_faccao', { agente: 'B', paciente: 'D', organizacao: 'Clã do Farol' });
    // sem a maioria do peso, o golpe é recusado e registrado
    expect(M.apoioDaFaccao(N.estadoInterno, 'Clã do Farol', N.pers('B'))).toBeCloseTo(2.5 / 5, 4);
    expect(N.emitir('derrubar_lider', { agente: 'B', organizacao: 'Clã do Farol' })).toBeNull(); expect(M.organizacao(N, 'Clã do Farol').lider).toBe('Ana');
    expect(N.exportarEstado().rejeitados.at(-1)).toMatchObject({ tipo: 'derrubar_lider', falhas: ['apoio_faccao'] });
    // com Eva, passa da metade: Bia derruba Ana, e a troca guarda a causa (a perda da enseada) e o motivo da facção
    N.definirInstante({ cap: 3 }); N.emitir('aderir_faccao', { agente: 'B', paciente: 'E', organizacao: 'Clã do Farol' });
    const golpe = N.emitir('derrubar_lider', { agente: 'B', organizacao: 'Clã do Farol' }); expect(golpe).toBeTruthy();
    const o = M.organizacao(N, 'Clã do Farol'); expect(o.lider).toBe('Bia'); expect(o.membros.find((m) => m.nome === 'Ana').posto).toBe('membro');
    const troca = o.lideres.at(-1); expect(troca).toMatchObject({ lider: 'Bia', derrubado: 'Ana', como: 'derrubada', motivo: 'Ana perdeu a enseada', desde: 3, evento: golpe });
    expect(troca.causas).toContain(derrota); expect(o.faccoes).toEqual([]);
    // depois do golpe, quem decide o desempate do conselho é a nova líder
    expect(M.decidirColetivo(N, 'Clã do Farol', 'retomar a enseada', { B: 'sim', C: 'nao' }).resultado).toBe('sim');
    // e o grafo causal liga o golpe à derrota pela facção
    const G = M.criarGrafoCausal(N); G.atualizar(); const fac = N.eventos.find((e) => e.tipo === 'formar_faccao').id; expect(G.caminho(derrota, fac)).toBe(true);
  });
});
