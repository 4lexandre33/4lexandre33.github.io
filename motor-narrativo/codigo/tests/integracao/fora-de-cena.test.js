// v4.42 · P05-H: simulação fora de cena — fila agendada, populações agregadas, reativação coerente
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const mundo = () => {
  const N = M.criarNucleo({ personagens: { P: { nome: 'Pedro' }, C: { nome: 'Caio' }, V: { nome: 'Vera' } } });
  N.definirInstante({ cap: 1, cena: 0 }); N.emitir('definir_lugar', { lugar: 'vila' }); N.emitir('definir_lugar', { lugar: 'porto' });
  N.emitir('mover', { agente: 'C', local: 'vila' }); N.emitir('mover', { agente: 'P', local: 'vila' });
  return N;
};

describe('P05-H', () => {
  it('fila de acontecimentos agendados fora de cena', () => {
    const N = mundo(); const F = M.criarForaDeCena(N, { protagonista: 'P' }); const V = N.pers('V'), C = N.pers('C');
    // agendados fora de ordem; saem por capítulo e, no mesmo capítulo, por ordem de chegada
    F.agendar(6, 'ferir', { agente: 'V', paciente: 'C' }, { testemunhas: ['V', 'C', 'P'], motivo: 'emboscada' });
    F.agendar(4, 'mover', { agente: 'C', local: 'porto' }, { motivo: 'viagem' });
    F.agendar(4, 'saber', { agente: 'V', fato: 'Caio partiu' });
    const ronda = F.agendar(3, 'agir_fora_de_cena', { agente: 'V' }, { aCada: 3, ate: 12, motivo: 'ronda' });
    const cancel = F.agendar(5, 'morrer', { paciente: 'C' }); F.cancelar(cancel);
    F.agendar(5, 'mover', { agente: 'P', local: 'porto' }); // o protagonista não age fora de cena
    expect(F.proximos(3).map((x) => [x.cap, x.tipo])).toEqual([[3, 'agir_fora_de_cena'], [4, 'mover'], [4, 'saber']]);
    // a simulação chega atrasada (pula do 1 ao 7) e mesmo assim cada evento acontece no instante agendado
    const r = F.avancar(7);
    expect(r.map((x) => [x.cap, x.tipo])).toEqual([[3, 'agir_fora_de_cena'], [4, 'mover'], [4, 'saber'], [5, 'mover'], [6, 'ferir'], [6, 'agir_fora_de_cena']]);
    for (const x of r.filter((y) => y.evento)) { const ev = N.buscarEvento(x.evento); expect(ev.instante.cap).toBe(x.cap); expect(ev.instante.cena).toBe(-1); expect(ev.fonte).toBe('fora de cena'); }
    // sem o protagonista: não age e não testemunha (Pedro sai da lista de testemunhas da emboscada)
    expect(r.find((x) => x.cap === 5).recusado).toBe('protagonista'); expect(N.retrato(['P']).personagens[0].lugar).toBe('vila');
    const emb = N.buscarEvento(r.find((x) => x.tipo === 'ferir').evento); expect(emb.testemunhas).toEqual([V, C]);
    expect(N.retrato(['C']).personagens[0]).toMatchObject({ lugar: 'porto', ferido: true, vivo: true }); // o cancelado não aconteceu
    // repetição até o limite; agendar no passado é erro; o núcleo recusa o impossível e o registro diz por quê
    F.avancar(20); expect(F.registro.filter((x) => x.agendamento === ronda).map((x) => x.cap)).toEqual([3, 6, 9, 12]);
    expect(() => F.agendar(10, 'ferir', { paciente: 'C' })).toThrow(/já passou/);
    F.agendar(21, 'morrer', { paciente: 'C' }); F.agendar(22, 'ferir', { agente: 'V', paciente: 'C' }); F.avancar(22);
    expect(F.registro.at(-1)).toMatchObject({ cap: 22, evento: null, recusado: 'vivo' }); expect(F.pendentes).toBe(0);
  });

  it('simulação agregada de populações', () => {
    const N = mundo(); const F = M.criarForaDeCena(N);
    const desenho = (total) => ({ total, grupos: { fieis: 0.8, descontentes: 0.15, rebeldes: 0.05 }, transicoes: { fieis: { descontentes: 0.02 }, descontentes: { rebeldes: 0.05, fieis: 0.03 } }, limiares: [{ grupo: 'rebeldes', valor: 0.2, atributo: 'regime', vira: 'em revolta' }] });
    F.criarPopulacao('Vila Baixa', desenho(120)); F.criarPopulacao('Império', desenho(30_000_000));
    F.agendar(10, 'agir_fora_de_cena', { agente: 'V' }); F.pressionar('Império', { de: 'fieis', para: 'descontentes', taxa: 0.1, ate: 15, motivo: 'fome' });
    F.avancar(1); const c1 = F.custo.ultimoCapitulo;
    F.avancar(60);
    // custo constante por capítulo, igual para 120 e para 30 milhões de habitantes (só grupos × grupos)
    expect(F.custo.ultimoCapitulo).toBe(c1); expect(c1).toBe(2 * 3 * 2); expect(F.custo.operacoesPopulacao).toBe(60 * c1);
    // conservação exata do total
    for (const n of ['Vila Baixa', 'Império']) { const p = F.populacao(n); expect(Object.values(p.agregado).reduce((s, x) => s + x, 0)).toBe(p.total); }
    // a pressão (fome) mudou a sociedade: o Império cruzou o limiar antes e a virada foi ao núcleo
    const imp = F.populacao('Império'), vila = F.populacao('Vila Baixa');
    expect(imp.viradas).toHaveLength(1); expect(imp.viradas[0].cap).toBeLessThan(vila.viradas[0]?.cap ?? Infinity);
    expect(N.estadoDe(N.acharEntidade('Império'), 'regime')).toBe('em revolta'); expect(N.buscarEvento(imp.viradas[0].evento).instante.cap).toBe(imp.viradas[0].cap);
    // determinístico: a mesma configuração dá a mesma série
    const F2 = M.criarForaDeCena(mundo()); F2.criarPopulacao('Império', desenho(30_000_000)); F2.pressionar('Império', { de: 'fieis', para: 'descontentes', taxa: 0.1, ate: 15 }); F2.avancar(60);
    expect(F2.populacao('Império').agregado).toEqual(imp.agregado);
  });

  it('reativação coerente de entidades', () => {
    const N = mundo(); const F = M.criarForaDeCena(N, { protagonista: 'P' });
    F.criarPopulacao('Vila', { total: 1000, grupos: { fieis: 0.7, rebeldes: 0.3 }, transicoes: { fieis: { rebeldes: 0.05 } }, limiares: [{ grupo: 'rebeldes', valor: 0.5, atributo: 'regime', vira: 'em revolta' }] });
    // agregado → detalhe: os habitantes criados seguem a proporção do agregado, e o total se conserva
    F.avancar(2); const fr = F.populacao('Vila').fracoes;
    const gente = F.individualizar('Vila', 10); const reb = gente.filter((x) => x.grupo === 'rebeldes').length;
    expect(reb).toBe(Math.round(10 * fr.rebeldes)); for (const x of gente) expect(N.estadoDe(x.id, 'grupo')).toBe(x.grupo);
    expect(F.coerencia('Vila')).toEqual({ conserva: true, divergentes: [] }); expect(F.populacao('Vila').individualizados).toBe(10);
    // Caio e um habitante saem de cena; o mundo segue
    const hab = gente.find((x) => x.grupo === 'fieis').id; F.sair('C'); F.sair(hab);
    F.agendar(4, 'mover', { agente: 'C', local: 'porto' }); F.agendar(6, 'ferir', { agente: 'V', paciente: 'C' }, { testemunhas: ['V'] });
    F.agendar(5, 'mudar_estado', { objeto: hab, atributo: 'grupo', valor: 'rebeldes' }, { motivo: 'aderiu à revolta' });
    F.avancar(15);
    // ao voltar, a entidade mostra o que aconteceu enquanto esteve fora
    const r = F.reativar('C');
    expect(r).toMatchObject({ nome: 'Caio', desde: 2, ate: 15, capitulosFora: 13 }); expect(r.eventos.map((e) => [e.tipo, e.cap])).toEqual([['mover', 4], ['ferir', 6]]);
    expect(r.mudancas).toMatchObject({ lugar: { antes: 'vila', agora: 'porto' }, ferido: { antes: false, agora: true } });
    expect(r.frases).toEqual(['Caio volta ferido.', 'Caio agora está em porto.']);
    const h = F.reativar(hab); expect(h.mudancas['estado.grupo']).toEqual({ antes: 'fieis', agora: 'rebeldes' });
    expect(h.populacoes[0].viradas.map((v) => v.valor)).toEqual(['em revolta']); expect(h.frases.at(-1)).toMatch(/^Em Vila, regime virou em revolta \(\d+% rebeldes\)\.$/);
    expect(F.reativar('C')).toBeNull(); // só reativa quem saiu
    // detalhe → agregado: quem mudou de grupo no detalhe volta ao agregado no grupo novo
    const antes = F.populacao('Vila').agregado.rebeldes; F.reagregar('Vila', hab);
    expect(F.populacao('Vila').agregado.rebeldes).toBe(antes + 1); expect(F.coerencia('Vila').conserva).toBe(true);
  });
});
