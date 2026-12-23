// v5.18 · P18-G-01 (seção 150): o narrador como diretor dramático
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const op = (descricao, v = {}, extra = {}) => ({ descricao, clareza: 0.5, tensao: 0.5, curiosidade: 0.5, empatia: 0.5, surpresa: 0.5, pagamento: 0.5, tema: 0.5, ritmo: 0.5, voz: 0.5, ...v, ...extra });

describe('o narrador como agente', () => {
  it('objetivos do diretor dramático sobre a experiência do leitor', () => {
    // nove objetivos, em ordem de prioridade; duas restrições
    expect(M.OBJETIVOS_DIRETOR.map((o) => o.id)).toEqual(['clareza', 'tensao', 'curiosidade', 'empatia', 'surpresaJusta', 'pagamento', 'tema', 'ritmo', 'voz']);
    expect([...M.RESTRICOES_DIRETOR]).toEqual(['coerencia_mundo', 'coerencia_personagens']);
    const pesos = M.OBJETIVOS_DIRETOR.map((o, i) => M.pesoDaPrioridade(i)); expect(pesos[0]).toBe(1.4); expect(pesos.at(-1)).toBe(0.6); for (let i = 1; i < pesos.length; i++) expect(pesos[i]).toBeLessThan(pesos[i - 1]);
    // prioridade: o mesmo ganho em clareza vale mais que em voz
    const D = M.criarDiretor();
    const r1 = D.decidir([op('cena explicada', { clareza: 0.9 }), op('cena com estilo', { voz: 0.9 })]);
    expect(r1).toMatchObject({ escolha: 'cena explicada', objetivo: 'clareza' });
    // conflito entre objetivos resolvido pelo deliberador, com o que decidiu e o que foi sacrificado
    const surpresa = op('revelar o traidor agora', { surpresa: 0.95, tensao: 0.8, clareza: 0.3 }); const explicar = op('preparar mais uma cena', { clareza: 0.8, surpresa: 0.4, tensao: 0.5 });
    const r2 = D.decidir([surpresa, explicar]); expect(r2.escolha).toBe('revelar o traidor agora'); expect(r2.sacrificado).toBe('clareza'); expect(r2.motivo).toMatch(/sacrificando a clareza/);
    // o estado do leitor muda as urgências: o leitor confuso pede clareza, e a mesma escolha se inverte
    const r3 = D.decidir([surpresa, explicar], { leitor: { confusao: 0.9 } }); expect(r3).toMatchObject({ escolha: 'preparar mais uma cena', objetivo: 'clareza' }); expect(r3.urgencias[0]).toMatch(/clareza ×2.35: o leitor pode estar perdido/);
    const r4 = D.decidir([op('mais uma conversa', { tensao: 0.3, ritmo: 0.2 }), op('o ataque vem', { tensao: 0.9, clareza: 0.45 })], { leitor: { tensaoParadaHa: 4, repeticao: 0.8 } }); expect(r4.escolha).toBe('o ataque vem');
    expect(M.urgenciasDoDiretor({ promessasVelhas: 3 }).urgencias.pagamento).toBeGreaterThan(1); expect(M.urgenciasDoDiretor({ surpresasSemPreparo: 2 }).urgencias.surpresaJusta).toBeLessThan(1);
    // restrição de coerência nunca quebrada: a opção que fere perde por mais pontos que tenha
    const morto = op('o morto volta a falar', { tensao: 1, surpresa: 1, curiosidade: 1, empatia: 1 }, { viola: ['coerencia_mundo'] });
    const r5 = D.decidir([morto, op('o silêncio no velório', { empatia: 0.7 })]); expect(r5.escolha).toBe('o silêncio no velório'); expect(r5.recusadas[0]).toMatchObject({ descricao: 'o morto volta a falar', viola: ['coerencia_mundo'] }); expect(r5.pontos[1][1]).toBeGreaterThan(r5.pontos[0][1]);
    // com um conferente do mundo, a incoerência é achada sozinha; se todas ferem, o diretor não escolhe nenhuma
    const Dc = M.criarDiretor({ coerencia: (o) => (o.ator === 'Kenji' ? ['coerencia_mundo'] : o.contraTraco && !o.motivo ? ['coerencia_personagens'] : []) });
    const r6 = Dc.decidir([op('Kenji ataca', { tensao: 1 }, { ator: 'Kenji' }), op('Lia trai sem motivo', { surpresa: 1 }, { contraTraco: true }), op('Lia hesita', { empatia: 0.6 })]);
    expect(r6.escolha).toBe('Lia hesita'); expect(r6.recusadas.map((x) => x.viola[0]).sort()).toEqual(['coerencia_mundo', 'coerencia_personagens']);
    const r7 = Dc.decidir([op('Kenji ataca', {}, { ator: 'Kenji' }), op('Lia trai sem motivo', {}, { contraTraco: true })]); expect(r7).toMatchObject({ escolha: null, recusa: 'todas as opções ferem a coerência' });
    expect(Dc.contagem).toMatchObject({ semOpcaoCoerente: 1, recusadasPorCoerencia: 4 });
    // o gênero pode mudar a ordem das prioridades (um suspense põe tensão na frente)
    const Ds = M.criarDiretor({ prioridades: ['tensao', 'curiosidade', 'clareza', 'surpresaJusta', 'empatia', 'pagamento', 'tema', 'ritmo', 'voz'] });
    expect(Ds.decidir([op('explicar o plano', { clareza: 0.85 }), op('cortar no grito', { tensao: 0.85 })]).escolha).toBe('cortar no grito');
    expect(D.decidir([op('explicar o plano', { clareza: 0.85 }), op('cortar no grito', { tensao: 0.85 })]).escolha).toBe('explicar o plano');
    // o narrador não é personagem: não tem valores nem traços na decisão
    expect(D.registro.length).toBe(6); expect(D.contagem.decisoes).toBe(6); expect(D.contagem.porObjetivo.clareza).toBeGreaterThan(0);
  });
});
