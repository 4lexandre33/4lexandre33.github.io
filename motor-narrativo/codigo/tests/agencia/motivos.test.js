import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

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
