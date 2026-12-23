// v5.21 · P18-H-01 (seção 151): coletivos decidindo na geração
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('agentes coletivos motivados', () => {
  it('coletivos decidindo na geração', { timeout: 900000 }, () => {
    expect(M.REGRA_DO_TIPO).toMatchObject({ família: 'lider', escola: 'conselho', guilda: 'voto' });
    // num núcleo com agentes: as três regras, com votos pela avaliação de cada membro
    const N = M.criarNucleo({ universo: 'teste' }); N.definirInstante({ cap: 1 });
    const P = { G: { nome: 'G', papel: 'protagonista' }, A: { nome: 'Ana', papel: 'aliado' }, B: { nome: 'Bia', papel: 'aliado' }, C: { nome: 'Caio', papel: 'aliado' } };
    const AG = M.criarAgentes({ P, semente: 's', perfis: { A: { padroes: { cuidado: 9 }, desejos: {}, ser: {} }, B: { padroes: { cuidado: 9 }, desejos: {}, ser: {} }, C: { padroes: { cuidado: -9 }, desejos: {}, ser: {} } } });
    Object.assign(AG.A.C.tracos, { empatia: 0.05 });
    const decididas = [];
    const COL = M.criarColetivosNaObra(N, AG, [
      { id: 'g1', nome: 'a guilda', tipo: 'guilda', membros: ['A', 'B', 'C'], objetivo: 'proteger os pescadores' },
      { id: 'g2', nome: 'a família', tipo: 'família', membros: ['C', 'A'], objetivo: 'proteger a casa' },
      { id: 'g3', nome: 'o conselho', tipo: 'conselho', membros: ['A', 'C'], objetivo: 'proteger a ilha' },
    ], { aoDecidir: (o, r) => decididas.push(r.coletivo) });
    expect(COL.iniciar(1)).toBe(3); expect(COL.orgs.map((o) => [o.nome, o.regra, o.lider])).toEqual([['a guilda', 'voto', 'A'], ['a família', 'lider', 'C'], ['o conselho', 'conselho', 'A']]);
    expect(M.organizacao(N, 'a guilda').membros.map((m) => m.quem ?? m).length).toBe(3);
    const ds = COL.decidir(2, { presentes: ['G', 'A', 'B'] });
    const por = Object.fromEntries(ds.map((d) => [d.coletivo, d]));
    // voto: a maioria (Ana e Bia, que prezam o cuidado) decide contra Caio
    expect(por['a guilda']).toMatchObject({ regra: 'voto', proposta: 'proteger os próprios membros', resultado: 'sim', emCena: true }); expect(por['a guilda'].votos.map((v) => v.voto).sort()).toEqual(['nao', 'sim', 'sim']); expect(por['a guilda'].notas.Ana).toBeGreaterThan(por['a guilda'].notas.Caio);
    // líder: vale o voto de Caio, mesmo que Ana queira
    expect(por['a família']).toMatchObject({ regra: 'lider', resultado: 'nao', emCena: false }); expect(por['a família'].votos).toEqual([{ quem: 'C', voto: 'nao', peso: 1 }]);
    // conselho empatado: desempata o líder
    expect(por['o conselho'].regra).toBe('conselho'); expect(por['o conselho'].votos.some((v) => v.desempate)).toBe(true);
    // cada decisão é um evento do núcleo, com a causa (o objetivo do grupo, ou o acontecimento que a pediu)
    for (const d of ds) { expect(N.eventoPorId(d.evento).tipo).toBe('decisao_coletiva'); expect(d.causa).toMatch(/objetivo do grupo/); }
    const ev0 = N.emitir('mudar_estado', { agente: 'G', objeto: 'barco', estado: 'afundado' });
    const [p] = COL.decidir(3, { pressoes: { 'a guilda': { categoria: 'violencia', causa: 'afundaram o barco da guilda', evento: ev0 } } });
    expect(p).toMatchObject({ coletivo: 'a guilda', proposta: 'agir contra quem ameaça o grupo', causa: 'afundaram o barco da guilda' }); expect(N.eventoPorId(p.evento).causas).toEqual([ev0]);
    expect(decididas.length).toBe(6); expect(COL.contagem).toMatchObject({ decisoes: 6, porRegra: { voto: 2, lider: 2, conselho: 2 } });
    // na obra: as facções do universo viram coletivos e decidem a cada capítulo, em cena ou fora; votos registrados
    const o = M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1000 });
    expect(o.coletivos.orgs.map((x) => [x.nome, x.regra])).toEqual([['clã Gojo', 'lider'], ['colégio jujutsu', 'conselho'], ['seguidores do monge', 'lider']]);
    expect(o.coletivos.contagem.decisoes).toBe(12); expect(o.coletivos.contagem.emCena + o.coletivos.contagem.foraDeCena).toBe(12);
    for (const d of o.coletivos.decisoes) { expect(d.votos.length).toBeGreaterThan(0); expect(d.causa.length).toBeGreaterThan(5); }
    // padrão desde a v5.21 (o A/B melhorou a naturalidade): a decisão aceita vira objetivo do líder, com o dever como fonte
    expect(o.coletivos.experimento).toBe(true);
    const sim = o.coletivos.decisoes.find((d) => d.resultado === 'sim'); expect(sim).toBeTruthy();
    const lider = o.coletivos.orgs.find((x) => x.nome === sim.coletivo).lider; const nomeLider = { M: 'Yaga', G: 'Gojo', A: 'Geto' }[lider];
    expect(o.agentes.agentes.find((a) => a.nome === nomeLider).objetivos.some((x) => x.descricao.includes(`(pelo ${sim.coletivo})`))).toBe(true);
    const sem = M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1000, experimento: { coletivosNaTrama: false } });
    expect(sem.coletivos.experimento).toBe(false); expect(sem.coletivos.contagem.decisoes).toBe(12);
    expect(sem.agentes.agentes.find((a) => a.nome === nomeLider).objetivos.some((x) => x.descricao.includes('(pelo '))).toBe(false);
  });

  it('motivos coletivos e conflito membro × grupo', { timeout: 900000 }, () => {
    // missão, interesse e ideologia do grupo
    expect(M.IDEOLOGIA_DO_TIPO.clã).toMatchObject({ lealdade: 8, tradicao: 8 });
    const N = M.criarNucleo({ universo: 'teste' }); N.definirInstante({ cap: 1 });
    const P = { G: { nome: 'G', papel: 'protagonista' }, A: { nome: 'Ana', papel: 'aliado' }, B: { nome: 'Bia', papel: 'aliado' }, C: { nome: 'Caio', papel: 'aliado' }, D: { nome: 'Davi', papel: 'aliado' } };
    const AG = M.criarAgentes({ P, semente: 's', perfis: { A: { padroes: { cuidado: 9 }, desejos: {}, ser: {} }, B: { padroes: { cuidado: 9 }, desejos: {}, ser: {} }, C: { padroes: { cuidado: -9, lealdade: -8 }, desejos: {}, ser: {} }, D: { padroes: { cuidado: -9 }, desejos: {}, ser: {} } } });
    Object.assign(AG.A.C.tracos, { empatia: 0.05 }); Object.assign(AG.A.D.tracos, { empatia: 0.05 });
    // Davi deve lealdade a Ana (a líder): mesmo contra, cumpre; Caio não deve nada e despreza a lealdade do grupo: age contra
    AG.mudarRelacao('D', 'A', 'lealdade', 9, 'teste', 0, null, { transformador: true }); AG.mudarRelacao('D', 'A', 'afeto', 8, 'teste', 0, null, { transformador: true });
    const COL = M.criarColetivosNaObra(N, AG, [{ id: 'g', nome: 'a guilda', tipo: 'guilda', membros: ['A', 'B', 'C', 'D'], objetivo: 'proteger os pescadores', ideologia: { lealdade: 8, cuidado: 7 } }]);
    COL.iniciar(1); expect(COL.orgs[0].motivos).toEqual({ missao: 'proteger os pescadores', interesse: 'cuidado', ideologia: { lealdade: 8, cuidado: 7 } });
    const [d] = COL.decidir(2); expect(d).toMatchObject({ resultado: 'sim', proposta: 'proteger os próprios membros' }); expect(d.causa).toMatch(/proteger os pescadores/);
    const por = Object.fromEntries(COL.conflitos.map((c) => [c.membro, c]));
    expect(por.Davi).toMatchObject({ age: false }); expect(por.Davi.motivo).toMatch(/^cumpriu/); expect(por.Davi.forcaGrupo).toBeGreaterThan(por.Davi.forcaMembro); expect(por.Davi.partes.grupo.lealdade).toBeGreaterThan(0.2);
    expect(por.Caio).toMatchObject({ age: true }); expect(por.Caio.forcaMembro).toBeGreaterThan(por.Caio.forcaGrupo); expect(por.Caio.partes.membro.ideologia).toBeGreaterThan(0);
    // agir contra o grupo é um acontecimento com a decisão como causa: Caio forma uma facção
    expect(N.eventoPorId(por.Caio.evento)).toMatchObject({ tipo: 'formar_faccao' }); expect(N.eventoPorId(por.Caio.evento).causas).toEqual([d.evento]);
    expect(Object.keys(M.organizacao(N, 'a guilda').faccoes ?? {}).length + (M.organizacao(N, 'a guilda').faccoes?.length ?? 0)).toBeGreaterThan(0);
    expect(d.dissidencia.map((x) => [x.membro, x.age]).sort()).toEqual([['Caio', true], ['Davi', false]]); expect(COL.contagem).toMatchObject({ contra: 1, cumpriram: 1 });
    // a regra é a mesma para qualquer conta: só com motivo mais forte
    expect(M.membroContraGrupo({ desvantagem: 0.9, lealdade: 0 }).age).toBe(true); expect(M.membroContraGrupo({ desvantagem: 0.9, lealdade: 1, medoDoLider: 1, dever: 1 }).age).toBe(false);
    expect(M.membroContraGrupo({ desvantagem: 0.2, choqueIdeologico: 0.2 }).age).toBe(false);
    // na obra: os grupos têm missão, interesse e ideologia; o texto padrão não muda por isso
    const o = M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1000 }); for (const g of o.coletivos.orgs) { expect(g.motivos.missao.length).toBeGreaterThan(3); expect(Object.keys(g.motivos.ideologia).length).toBeGreaterThan(0); }
    expect(Array.isArray(o.coletivos.conflitos)).toBe(true);
  });
});

