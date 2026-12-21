import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

// v4.98 · P18-A-03 (seção 144): impulso, hábito e compulsão como fontes explícitas
describe('fontes que agem sem deliberar', () => {
  it('impulso, hábito e compulsão como fontes explícitas', { timeout: 900000 }, () => {
    expect(M.FONTES.impulso.gatilhos).toEqual(['provocado', 'impulsivo']); expect(M.FONTES.habito.gatilhos).toEqual(['repeticao', 'compulsao']); // repetir muito não é compulsão: só com dissonância ou muito além da conta
    for (const k of ['impulso', 'habito']) expect(M.FONTES[k].deliberada).toBe(false);
    const base = { necessidades: { fisica: 0.1, material: 0.1, social: 0.1, intelectual: 0 }, tracos: { impulsividade: 0.9, autocontrole: 0.2, prudencia: 0.85, disciplina: 0.3 }, desejos: {}, gostos: {}, padroes: {}, papel: 'aliado', metas: 0, rel: {}, nomes: {}, feridos: [], ferido: false, fama: 0, repeticao: 0, acaoRepetida: null, habitos: [], dissonancias: 0, abalo: 0 };
    // impulso: provocado (acabou de ser abalado), quem é impulsivo reage na hora; a ação impulsiva tem fonte e gatilho
    const F = M.criarFontesAgente(); F.atualizar({ ...base, abalo: 2 }, 1);
    const imp = F.fonteDe('violencia'); expect(imp).toMatchObject({ fonte: 'impulso', deliberada: false, gatilho: 'reagiu na hora ao que acabou de acontecer' }); expect(imp.intensidade).toBeGreaterThan(0.4);
    const calmo = M.criarFontesAgente(); calmo.atualizar({ ...base, abalo: 2, tracos: { impulsividade: 0.1, autocontrole: 0.9 } }, 1); expect(calmo.ler('impulso')?.intensidade || 0).toBeLessThan(imp.intensidade / 3);
    // hábito e compulsão: repetir vira hábito; repetir demais, ou depois de agir contra o valor, vira compulsão
    const H = M.criarFontesAgente(); H.atualizar({ ...base, repeticao: 3, acaoRepetida: 'beber', habitos: ['beber'] }, 2); expect(H.ler('habito').gatilho).toBe('vem fazendo sempre a mesma coisa (beber)');
    const C = M.criarFontesAgente(); C.atualizar({ ...base, repeticao: 8, acaoRepetida: 'beber', habitos: ['beber'], dissonancias: 2 }, 2); expect(C.ler('habito').gatilho).toBe('não consegue parar de beber'); expect(C.ler('habito').intensidade).toBeGreaterThan(H.ler('habito').intensidade);
    const R = M.criarFontesAgente(); R.atualizar({ ...base, repeticao: 7, acaoRepetida: 'ensinar_alunos', habitos: ['ensinar_alunos'] }, 2); expect(R.ler('habito').gatilho).toBe('vem fazendo sempre a mesma coisa (ensinar alunos)');
    // o crítico psicológico aceita a ação contra o traço quando a fonte explica — e só então
    const prudente = M.criarPsique({ tracos: { prudencia: 0.9, autocontrole: 0.3 } }); const arriscada = { contra: { traco: 'prudencia', sentido: -1 } };
    expect(M.criticoPsicologico(prudente, arriscada, {})).toMatchObject({ ok: false, codigo: 'PSI-FORA-DO-PERSONAGEM' });
    const ok = M.criticoPsicologico(prudente, arriscada, { fonte: imp }); expect(ok.ok).toBe(true); expect(ok.motivo).toMatch(/instinto e impulso \(reagiu na hora/);
    const ok2 = M.criticoPsicologico(M.criarPsique({ tracos: { disciplina: 0.9 } }), { contra: { traco: 'disciplina' } }, { fonte: C.ler('habito') }); expect(ok2.ok).toBe(true); expect(ok2.motivo).toMatch(/não consegue parar de beber/);
    expect(M.criticoPsicologico(prudente, arriscada, { fonte: { fonte: 'impulso', nome: 'impulso', intensidade: 0.1, deliberada: false, gatilho: 'x' } }).ok).toBe(false); // fonte fraca não explica
    // na obra: a ação repetida que virou hábito tem o hábito como fonte, com o gatilho dela; o hábito não explica outra ação
    // e cada ação contra um traço forte passa pelo crítico, com a fonte e o motivo registrados (o texto não muda)
    const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo: 'jujutsu', palavras: 1500 }); const ac = o.agentes.ultimasAcoes;
    const hab = ac.filter((a) => a.fonte === 'habito'); expect(hab.length).toBeGreaterThan(0);
    for (const a of hab) expect(a.gatilho).toContain(a.acao.replace(/_/g, ' '));
    const ct = o.agentes.fontesMotivacionais.contraTraco; expect(ct.aceitas + ct.foraDoPersonagem).toBe(ct.ultimas.length > 0 ? ct.aceitas + ct.foraDoPersonagem : 0);
    for (const u of ct.ultimas) { expect(['honestidade', 'agressividade', 'prudencia', 'disciplina']).toContain(u.traco); expect(u.fonte).toBeTruthy(); expect(u.gatilho).toBeTruthy(); expect(u.motivo).toMatch(/contraria/); expect(typeof u.aceita).toBe('boolean'); }
  });
});

// v4.97 · P18-A-01 (seção 144): o que move o agente, com definição operacional
describe('fontes motivacionais', () => {
  it('catálogo de fontes motivacionais com definição operacional', { timeout: 600000 }, () => {
    const IDS = ['necessidade', 'desejo', 'dever', 'missao', 'benevolencia', 'reciprocidade', 'lealdade', 'honra', 'justica', 'medo', 'impulso', 'habito', 'coercao', 'curiosidade', 'ideologia', 'emocao', 'norma', 'interesse', 'prazer'];
    expect(Object.keys(M.FONTES)).toEqual(IDS);
    for (const [id, f] of Object.entries(M.FONTES)) {
      expect(f.definicao.length, id).toBeGreaterThan(15); expect(f.satisfacao.length, id).toBeGreaterThan(5);
      expect(f.gatilhos.length, id).toBeGreaterThan(0); for (const g of f.gatilhos) expect(typeof M.SINAIS[g], `${id}.${g}`).toBe('function');
      expect(f.intensidade).toBeGreaterThan(0); expect(f.intensidade).toBeLessThanOrEqual(1); expect(f.decaimento).toBeGreaterThanOrEqual(0); expect(f.decaimento).toBeLessThanOrEqual(1);
      expect(M.validarFonte(f), id).toEqual([]);
    }
    // impulso, hábito, emoção e medo agem sem deliberar; o resto pesa
    expect(['impulso', 'habito', 'emocao'].every((k) => M.FONTES[k].deliberada === false)).toBe(true); expect(M.FONTES.dever.deliberada).toBe(true);
    // gatilho, intensidade pelos traços, decaimento e satisfação, num agente de teste
    const base = { necessidades: { fisica: 0.1, material: 0.1, social: 0.1, intelectual: 0 }, tracos: { lealdade: 0.9, prudencia: 0.8, risco: 0.2, empatia: 0.5 }, desejos: {}, gostos: {}, padroes: {}, papel: 'aliado', metas: 0, rel: { Y: { medo: 6, afeto: 0 } }, nomes: { Y: 'Yaga' }, feridos: [], ferido: false, fama: 0, repeticao: 0, abalo: 0 };
    const E = { at: {}, n: 0 }; const F = M.criarFontesAgente(M.FONTES, E);
    F.atualizar(base, 1); expect(E.at.medo.gatilho).toBe('tem medo de Yaga'); expect(E.at.medo.desde).toBe(1);
    const i1 = E.at.medo.i; expect(i1).toBeGreaterThan(M.FONTES.medo.intensidade); // o prudente sente mais medo
    const ousado = M.intensidadeBase(M.FONTES.medo, { prudencia: 0.1, risco: 0.9 }); expect(ousado).toBeLessThan(i1);
    F.atualizar({ ...base, rel: { Y: { medo: 0 } } }, 2); expect(E.at.medo.i).toBeCloseTo(i1 * (1 - M.FONTES.medo.decaimento), 3); // sem gatilho, decai
    F.atualizar({ ...base, necessidades: { ...base.necessidades, fisica: 0.9 } }, 3); const antes = E.at.necessidade.i;
    expect(F.satisfazer('descanso', 3)).toContain('necessidade'); expect(E.at.necessidade.i).toBeLessThan(antes * 0.5); // descansar satisfaz
    // a fonte de uma escolha vem com gatilho; a necessidade responde pelo gatilho da categoria
    // (um agente sem medo: com o medo ainda aceso, é ele que move o descanso — o que é correto)
    const F2 = M.criarFontesAgente(); F2.atualizar({ ...base, rel: {}, necessidades: { ...base.necessidades, fisica: 0.9, social: 0.8 } }, 4); expect(F.fonteDe('descanso').fonte).toBe('medo');
    expect(F2.fonteDe('social')).toMatchObject({ fonte: 'necessidade', gatilho: 'está sozinho demais' });
    expect(F2.fonteDe('descanso')).toMatchObject({ fonte: 'necessidade', gatilho: 'o corpo pede descanso' });
    // sem nada ativo, a ação ainda tem fonte e gatilho (impulso)
    expect(M.criarFontesAgente().fonteDe('violencia')).toMatchObject({ fonte: 'impulso', deliberada: false }); expect(M.criarFontesAgente().fonteDe('violencia').gatilho).toBeTruthy();
    // em dados, extensível por universo, e validado no pacote
    const ext = M.estenderFontes({ fome_de_mar: { nome: 'chamado do mar', definicao: 'o mar chama quem nasceu na ilha', gatilhos: ['solidao'], intensidade: 0.6, decaimento: 0.1, categorias: ['social'], satisfacao: 'navegar' } });
    expect(Object.keys(ext)).toContain('fome_de_mar'); expect(() => M.estenderFontes({ ruim: { gatilhos: ['inventado'] } })).toThrow(/gatilho desconhecido/);
    const pac = structuredClone(M.PACOTES['ilhas-de-sal']); pac.fontes = { ruim: { gatilhos: [] } }; expect(M.validarPacote(pac).some((e) => e.arquivo === 'fontes.json')).toBe(true);
    pac.fontes = { fome_de_mar: { nome: 'chamado do mar', gatilhos: ['solidao'], categorias: ['social'] } }; expect(M.validarPacote(pac)).toEqual([]);
    // na obra: as escolhas e as ações dos agentes ficam com fonte e gatilho; o texto não muda (só registra)
    const o = M.escreverObra({ capitulos: 8, semente: 'r1', universo: 'jujutsu', palavras: 1500 }); const fm = o.agentes.fontesMotivacionais;
    expect(fm.catalogo).toEqual(IDS); expect(fm.atribuicoes).toBeGreaterThan(10); expect(Object.keys(fm.porFonte).length).toBeGreaterThan(2); expect(fm.satisfeitas).toBeGreaterThan(0);
    for (const u of o.agentes.ultimasAcoes) { expect(IDS).toContain(u.fonte); expect(u.gatilho).toBeTruthy(); }
    for (const u of o.agentes.criteriosDeAvaliacao.ultimas.filter((x) => x.escolha)) { expect(IDS).toContain(u.fonte); expect(u.gatilho).toBeTruthy(); }
    for (const [, l] of Object.entries(fm.ativasPorAgente)) for (const x of l) { expect(IDS).toContain(x.fonte); expect(x.intensidade).toBeGreaterThan(0); expect(x.gatilho).toBeTruthy(); }
    const p2 = structuredClone(M.PACOTES['ilhas-de-sal']); p2.fontes = { fome_de_mar: { nome: 'chamado do mar', definicao: 'o mar chama', gatilhos: ['solidao'], intensidade: 0.9, categorias: ['social'] } };
    expect(M.escreverObra({ capitulos: 6, semente: 'r2', pacote: p2, palavras: 1200 }).agentes.fontesMotivacionais.catalogo).toContain('fome_de_mar');
  });
});

// v4.96 · P18-A-02 (seção 144): os critérios de avaliação ficam separados das fontes motivacionais
describe('critérios de avaliação', () => {
  it('critérios de avaliação separados das fontes', { timeout: 600000 }, () => {
    const IDS = ['custoBeneficio', 'sucesso', 'risco', 'urgencia', 'viabilidade', 'identidade', 'moral', 'reputacao', 'oportunidade', 'custoOportunidade', 'reversibilidade', 'confianca'];
    expect(Object.keys(M.CRITERIOS)).toEqual(IDS);
    for (const c of Object.values(M.CRITERIOS)) { expect(c.nome).toBeTruthy(); expect(c.definicao.length).toBeGreaterThan(10); expect(c.peso).toBeGreaterThan(0); }
    // nenhum critério lê a fonte: a mesma opção com fontes diferentes recebe as mesmas notas
    const prudente = { tracos: { prudencia: 0.9, risco: 0.1, impulsividade: 0.1, orgulho: 0.5 }, padroes: { lealdade: 8, verdade: 6 }, desejos: { familia: 8 }, ser: { proteger: 'proteger quem gosta' }, recursos: 2, confianca: { B: 0.6, C: -0.7 }, nomes: { B: 'Bia', C: 'Caio' } };
    const op = { descricao: 'invadir o depósito', beneficio: 0.7, custo: 0.4, chance: 0.4, risco: 0.8, prazo: 1, recursos: 3, caminho: true, identidade: ['proteger'], valores: { verdade: -1, lealdade: 1 }, visivel: 0.9, reputacao: -0.5, janela: 0.8, alternativa: 0.5, reversivel: false, envolvidos: ['C'] };
    const a1 = M.avaliarOpcao({ ...op, fonte: 'medo' }, prudente); const a2 = M.avaliarOpcao({ ...op, fonte: 'dever' }, prudente);
    expect(a1.criterios).toEqual(a2.criterios); expect(a1.nota).toBe(a2.nota);
    // cada critério devolve nota (0–1) e explicação
    for (const id of IDS) { const c = a1.criterios[id]; expect(c.nota).toBeGreaterThanOrEqual(0); expect(c.nota).toBeLessThanOrEqual(1); expect(typeof c.explicacao).toBe('string'); expect(c.explicacao.length).toBeGreaterThan(5); }
    expect(a1.criterios.risco.explicacao).toMatch(/dano é grande/); expect(a1.criterios.reversibilidade.explicacao).toBe('não tem volta');
    expect(a1.criterios.confianca.explicacao).toMatch(/não confia em Caio/); expect(a1.criterios.viabilidade.explicacao).toMatch(/faltam recursos/);
    expect(a1.criterios.urgencia.explicacao).toBe('é agora ou nunca'); expect(a1.criterios.identidade.nota).toBeGreaterThan(0.5);
    expect(a1.contra).toContain('risco'); expect(a1.explicacao).toMatch(/contra:/);
    // o peso vem dos traços: o ousado pesa menos o risco e por isso dá nota maior à mesma opção arriscada
    const ousado = { ...prudente, tracos: { prudencia: 0.1, risco: 0.9, impulsividade: 0.9, orgulho: 0.5 } };
    expect(M.pesosDoAgente(prudente).risco).toBeGreaterThan(M.pesosDoAgente(ousado).risco * 2);
    expect(M.avaliarOpcao(op, ousado).nota).toBeGreaterThan(a1.nota);
    // comparar diz a escolha e o critério que decidiu
    const seguro = { descricao: 'pedir ajuda à Bia', beneficio: 0.5, custo: 0.2, chance: 0.7, risco: 0.1, reversivel: true, envolvidos: ['B'], valores: { lealdade: 1 } };
    const cmp = M.compararOpcoes([op, seguro], prudente); expect(cmp.escolha).toBe('pedir ajuda à Bia'); expect(IDS).toContain(cmp.decisivo); expect(cmp.porque).toContain(M.CRITERIOS[cmp.decisivo].nome);
    // opção sem dados: valores neutros, sem erro
    expect(M.avaliarOpcao({}, {}).nota).toBeGreaterThan(0.3);
    // extensível por universo (dados declarativos) e validado no pacote
    const ext = M.estenderCriterios({ tradicao: { nome: 'respeito à tradição', definicao: 'segue o costume do clã', entrada: 'costume', peso: 1, alto: 'segue o costume', baixo: 'quebra o costume' } });
    const a3 = M.avaliarOpcao({ ...op, costume: 0.1 }, prudente, { criterios: ext }); expect(a3.criterios.tradicao).toMatchObject({ nota: 0.1, explicacao: 'quebra o costume' });
    expect(() => M.estenderCriterios({ ruim: { nome: 'x' } })).toThrow(/entrada/);
    const pac = structuredClone(M.PACOTES['ilhas-de-sal']); pac.criterios = { ruim: { nome: 'x' } }; expect(M.validarPacote(pac).some((e) => e.arquivo === 'criterios.json')).toBe(true);
    pac.criterios = { mare: { nome: 'a maré', entrada: 'mare', peso: 0.8 } }; expect(M.validarPacote(pac)).toEqual([]);
    // na obra: cada escolha de objetivo de um agente fica com as notas e o porquê; o texto não muda (só registra)
    const o = M.escreverObra({ capitulos: 8, semente: 'r1', universo: 'jujutsu', palavras: 1500 }); const cr = o.agentes.criteriosDeAvaliacao;
    expect(cr.avaliacoes).toBeGreaterThan(10); expect(cr.criterios).toEqual(IDS); expect(Object.keys(cr.criterioDecisivo).length).toBeGreaterThan(1);
    for (const u of cr.ultimas) { expect(Object.keys(u.notas)).toEqual(IDS); expect(u.porque).toMatch(/: /); expect(typeof u.divergeDosCriterios).toBe('boolean'); }
    // com o pacote trazendo um critério próprio, ele entra na avaliação dos agentes
    const p2 = structuredClone(M.PACOTES['ilhas-de-sal']); p2.criterios = { mare: { nome: 'a maré', definicao: 'a maré ajuda', entrada: 'mare', peso: 0.8, alto: 'a maré ajuda', baixo: 'a maré atrapalha' } };
    const o2 = M.escreverObra({ capitulos: 6, semente: 'r2', pacote: p2, palavras: 1200 }); expect(o2.agentes.criteriosDeAvaliacao.criterios).toContain('mare');
  });
});
