// v4.37 · P05-C: psicologia multicamadas — camadas com escalas de tempo próprias, traços que mudam decisão, fala e
// estratégia (explicadas), conflitos internos com resolução registrada e crítico psicológico que olha o contexto
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('P05-C', () => {
  it('camadas psicológicas separadas (temperamento a vieses)', () => {
    const P = M.criarPsique({ tracos: { prudencia: 0.7 } });
    for (const c of ['temperamento', 'personalidade', 'valores', 'moralidade', 'identidade', 'crencas', 'necessidades', 'desejos', 'emocoes', 'humor', 'estadoPsicologico', 'habitos', 'medos', 'traumas', 'vieses', 'autocontrole', 'memoriaEmocional', 'expectativas', 'adaptacao']) expect(P.estado(0)).toHaveProperty(c);
    // o mesmo estímulo, cada camada volta à base na sua escala
    P.estimular('emocoes', 'medo', 1, 10); P.estimular('humor', 'valencia', -1, 10); P.estimular('estadoPsicologico', 'estresse', 1, 10);
    const restante = (c, k, cap) => Math.abs(P.ler(c, k, cap) - P.ler(c, k, 10_000));
    expect(restante('emocoes', 'medo', 13)).toBeLessThan(0.05); // em três capítulos a emoção passou
    expect(restante('humor', 'valencia', 12)).toBeGreaterThan(0.1); expect(restante('humor', 'valencia', 40)).toBeLessThan(0.01); // o humor demora mais
    expect(restante('estadoPsicologico', 'estresse', 40)).toBeGreaterThan(0.1); // o estado psicológico, semanas
    // camadas lentas mal se movem: um estímulo inteiro na personalidade desloca pouco, e não volta sozinho
    const antes = P.traco('prudencia', 10); P.estimular('personalidade', 'prudencia', -1, 10, 'traição'); const depois = P.traco('prudencia', 500);
    expect(antes - depois).toBeCloseTo(0.05, 4);
    // estimular a emoção não mexe no traço; as ligações entre camadas são explícitas e ficam no registro
    const Q = M.criarPsique(); for (let c = 1; c <= 10; c++) Q.sentir('medo', 1, c, 'o naufrágio');
    expect(Q.traco('prudencia', 10)).toBe(0.5); expect(Q.ler('traumas', 'o naufrágio', 10)).toBeGreaterThan(0);
    expect(Q.registro.some((r) => r.camada === 'traumas' && r.motivo === 'estresse acumulado')).toBe(true);
    expect(Q.registro.some((r) => r.camada === 'temperamento' && r.motivo === 'trauma repetido')).toBe(true);
    expect(Q.ler('traumas', 'o naufrágio', 200)).toBeGreaterThan(Q.ler('traumas', 'o naufrágio', 10) * 0.85); // trauma quase não passa
  });
  it('traços influenciam decisão, fala e estratégia', () => {
    const ousada = M.criarPsique({ tracos: { agressividade: 0.9, orgulho: 0.8, risco: 0.9, prudencia: 0.2, paciencia: 0.2, sociabilidade: 0.4, empatia: 0.3 } });
    const cauta = M.criarPsique({ tracos: { agressividade: 0.1, orgulho: 0.3, risco: 0.1, prudencia: 0.9, paciencia: 0.9, sociabilidade: 0.6, empatia: 0.8 } });
    const a = M.estrategiaPsique(ousada), b = M.estrategiaPsique(cauta);
    expect(a.escolha).toBe('confrontar'); expect(b.escolha).not.toBe('confrontar'); expect(['esperar', 'negociar']).toContain(b.escolha);
    expect(a.porque[0][0]).toBe('traço agressividade'); // explicada
    const fa = M.estiloDeFala(ousada), fb = M.estiloDeFala(cauta); expect(fa.registro).toBe('ríspido'); expect(['cauteloso', 'acolhedor']).toContain(fb.registro); expect(fa.aspereza).toBeGreaterThan(fb.aspereza);
    // a mesma pessoa decide diferente depois de um medo novo (contexto) e com viés de aversão à perda
    const C = M.criarPsique({ tracos: { agressividade: 0.75, risco: 0.7 } }); expect(M.estrategiaPsique(C).escolha).toBe('confrontar');
    C.estimular('medos', 'o mar', 2, 1); expect(M.estrategiaPsique(C, 1, { medo: 'o mar' }).escolha).not.toBe('confrontar');
    // na obra: as psiques dos agentes (traços que eles já têm) decidem e explicam
    const o = M.escreverObra({ capitulos: 2, semente: 'psique', palavras: 700, leve: true }); const A = o.agentesAPI.A;
    const ids = Object.keys(A).filter((k) => A[k]?.tracos); expect(ids.length).toBeGreaterThan(2);
    const escolhas = new Set(ids.map((k) => M.estrategiaPsique(M.psiqueDoAgente(A[k])).escolha)); expect(escolhas.size).toBeGreaterThan(1);
  }, 240000);
  it('conflitos internos e dilemas com resolução registrada', () => {
    // mentir para proteger a amiga: lealdade contra honestidade
    const opcoes = [{ id: 'mentir para proteger', valores: { lealdade: 1, honestidade: -1 } }, { id: 'contar a verdade', valores: { honestidade: 1, lealdade: -0.2 } }];
    const prudente = M.criarPsique({ tracos: { prudencia: 0.9, paciencia: 0.8, impulsividade: 0.2 }, valores: { lealdade: 0.5, honestidade: 0.28 } });
    const r1 = M.conflitoInterno(prudente, { cap: 1, opcoes }); expect(r1).toMatchObject({ tipo: 'dilema', resolucao: 'hesitou' });
    const impulsiva = M.criarPsique({ tracos: { prudencia: 0.2, paciencia: 0.2, impulsividade: 0.9 }, valores: { lealdade: 0.5, honestidade: 0.28 } });
    const r2 = M.conflitoInterno(impulsiva, { cap: 1, opcoes }); expect(r2).toMatchObject({ tipo: 'dilema', resolucao: 'sacrificio', escolha: 'mentir para proteger', sacrificou: ['honestidade'], arrependimentoPossivel: true });
    expect(impulsiva.ler('estadoPsicologico', 'dissonancia', 1)).toBeGreaterThan(0); expect(impulsiva.registro.at(-1).motivo).toBe('sacrificou honestidade');
    // com motivação forte, até a prudente decide (e sacrifica)
    expect(M.conflitoInterno(prudente, { cap: 2, opcoes, motivacao: 'a amiga seria presa' }).resolucao).toBe('sacrificio');
    // valores bem diferentes: sem dilema
    expect(M.conflitoInterno(M.criarPsique({ valores: { lealdade: 0.9, honestidade: 0.1 } }), { opcoes }).tipo).toBe('sem conflito');
    // crítico psicológico: mentir sendo muito honesta só é "fora do personagem" sem motivo no contexto
    const honesta = M.criarPsique({ tracos: { honestidade: 0.95 } }); const mentira = { contra: { traco: 'honestidade', sentido: -1 } };
    expect(M.criticoPsicologico(honesta, mentira, {})).toMatchObject({ ok: false, codigo: 'PSI-FORA-DO-PERSONAGEM' });
    const ok = M.criticoPsicologico(honesta, mentira, { motivacao: 0.9 }); expect(ok.ok).toBe(true); expect(ok.motivo).toMatch(/motivação/);
    expect(M.criticoPsicologico(M.criarPsique({ tracos: { honestidade: 0.55 } }), mentira, {}).ok).toBe(true); // traço fraco: não é fora do personagem
  });
});
