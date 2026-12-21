// v4.99 · P18-B-01 (seção 145): toda intenção voluntária tem cadeia de motivos até uma raiz, sem ciclos
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('cadeias de porquês', () => {
  it('toda intenção voluntária com cadeia de motivos até a raiz', { timeout: 900000 }, () => {
    expect(M.RAIZES).toEqual(['valor', 'identidade', 'necessidade', 'instinto', 'pressao']);
    // toda fonte do catálogo tem raiz conhecida
    for (const f of Object.keys(M.FONTES)) expect(M.RAIZES, f).toContain(M.RAIZ_DA_FONTE[f]);
    // a cadeia de um projeto passa pela identidade (SER) e termina na raiz da fonte
    const yaga = { nome: 'Yaga', papel: 'mentor', ser: { formar: 'formar feiticeiros que sobrevivam' } };
    const c = M.construirCadeia({ acao: 'ensinar_alunos', objetivo: { id: 'Y:m0', descricao: 'formar feiticeiros', categoria: 'cuidado', origem: 'meta' }, fonte: { fonte: 'ideologia', gatilho: 'acredita em disciplina' }, agente: yaga });
    expect(c.map((n) => n.nivel)).toEqual(['acao', 'projeto', 'ser', 'raiz']); expect(c.at(-1)).toMatchObject({ tipo: 'valor', descricao: 'acredita em disciplina' });
    expect(M.lerCadeia(c)).toBe('ensinar alunos ← formar feiticeiros ← formar feiticeiros que sobrevivam ← valor: acredita em disciplina');
    expect(M.validarCadeia(c)).toEqual({ ok: true, erros: [] });
    // necessidade do momento: sem SER, raiz em necessidade básica; dever: pressão externa; impulso: instinto
    const n = M.construirCadeia({ acao: 'descansar', objetivo: { id: 'X:nec:fisica', descricao: 'recuperar as forças', categoria: 'descanso', origem: 'necessidade' }, fonte: { fonte: 'necessidade', gatilho: 'o corpo pede descanso' } });
    expect(n.map((x) => x.nivel)).toEqual(['acao', 'sequencia', 'raiz']); expect(n.at(-1).tipo).toBe('necessidade');
    expect(M.construirCadeia({ acao: 'proteger', objetivo: { descricao: 'guardar a vila' }, fonte: { fonte: 'dever', gatilho: 'deve algo a Tomé' } }).at(-1).tipo).toBe('pressao');
    const semFonte = M.construirCadeia({ acao: 'atacar', objetivo: { descricao: 'bater em alguém', categoria: 'violencia' } }); expect(semFonte.at(-1)).toMatchObject({ tipo: 'instinto', fonte: 'impulso' }); expect(M.validarCadeia(semFonte).ok).toBe(true);
    // a validação recusa: sem raiz, ciclo, curta, raiz no meio, nó sem texto
    expect(M.validarCadeia([{ nivel: 'acao', chave: 'a', descricao: 'x' }, { nivel: 'projeto', chave: 'p', descricao: 'y' }]).erros).toContain('não termina numa raiz conhecida');
    expect(M.validarCadeia([{ nivel: 'acao', chave: 'a', descricao: 'x' }, { nivel: 'projeto', chave: 'a', descricao: 'y' }, { nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).erros.some((e) => e.startsWith('ciclo'))).toBe(true);
    expect(M.validarCadeia([{ nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).ok).toBe(false);
    expect(M.validarCadeia([{ nivel: 'raiz', tipo: 'valor', chave: 'r0', descricao: 'z' }, { nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).erros).toContain('raiz no meio da cadeia');
    expect(M.validarCadeia([{ nivel: 'acao', chave: 'a', descricao: '' }, { nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).ok).toBe(false);
    // ligações do grafo causal, uma por degrau, do tipo motivação ("por que")
    const lg = M.ligacoesMotivacionais(c); expect(lg).toHaveLength(3); expect(lg[0]).toMatchObject({ de: 'acao:ensinar_alunos', para: 'obj:Y:m0', tipo: 'motivacao', le: 'por que' });
    // invariante na obra, em dois universos: zero ações e intenções sem cadeia, zero ciclos, cada raiz conhecida
    for (const [semente, universo] of [['r1', 'jujutsu'], ['r2', 'ilhas-de-sal']]) {
      const o = M.escreverObra({ capitulos: 12, semente, universo, palavras: 1500 }); const q = o.agentes.cadeiasDeMotivos;
      expect(q.verificadas).toBeGreaterThan(50); expect(q.semCadeia).toBe(0); expect(q.ciclos).toBe(0); expect(q.erros).toEqual([]);
      expect(q.profundidadeMedia).toBeGreaterThanOrEqual(2); expect(q.profundidadeMedia).toBeLessThanOrEqual(6);
      for (const r of Object.keys(q.porRaiz)) expect(M.RAIZES).toContain(r); expect(Object.keys(q.porRaiz).length).toBeGreaterThan(2);
      const total = Object.values(q.porRaiz).reduce((a, b) => a + b, 0); expect(total).toBe(q.verificadas);
      for (const a of o.agentes.ultimasAcoes) expect(a.porque, a.acao).toMatch(/ ← (valor|identidade|necessidade básica|instinto|pressão externa): ./);
      for (const u of o.agentes.criteriosDeAvaliacao.ultimas.filter((x) => x.escolha)) expect(u.porque).toMatch(/: ./);
    }
  });
});

// v5.0 · P18-B-02 (seção 145): níveis SER a AÇÃO para todos os agentes, de qualquer universo; perfis do universo ou gerados
describe('níveis SER a AÇÃO em qualquer universo', () => {
  it('níveis SER a AÇÃO para todos os agentes de qualquer universo', { timeout: 900000 }, async () => {
    // motivos.js sem perfis fixos: os do piloto moram nos dados do universo
    const fs = await import('node:fs'); const src = fs.readFileSync(new URL('../../engine/src/motivos.js', import.meta.url), 'utf8');
    expect(src).not.toMatch(/\bPERFIS\b/); expect(src).not.toMatch(/feiticeir|amaldiçoad/);
    expect(Object.keys(M.PACOTES.jujutsu.perfis)).toEqual(['G', 'M', 'B', 'B2', 'A', 'A2', 'X']); expect(M.PERFIS).toBe(M.PACOTES.jujutsu.perfis);
    // gerado da ficha (traços, metas, papel), determinístico, com SER a partir das metas
    const ilhas = M.PACOTES['ilhas-de-sal']; expect(ilhas.perfis).toBeUndefined();
    const P = Object.fromEntries(ilhas.personagens.map((p) => [p.id, p])); const pf = M.perfisDoElenco(P, ilhas);
    for (const [id, f] of Object.entries(pf)) { expect(f.gerado, id).toBe(true); expect(Object.keys(f.ser).length, id).toBeGreaterThan(0); expect(Object.keys(f.desejos).length).toBeGreaterThan(0); expect(['positivo', 'negativo', 'plano']).toContain(f.arco); expect(f.mentira && f.ferida && f.necessidade).toBeTruthy(); }
    expect(pf.M.ser).toEqual({ formar: 'deixar quem ensinou pronto para viver sem ele' }); expect(pf.M.serDaMeta).toEqual({ 'formar navegantes': 'formar' }); expect(pf.M.padroes.disciplina).toBe(8); expect(pf.B2.ser.proteger).toBe('proteger quem ama'); expect(pf.B2.desejos.familia).toBeGreaterThanOrEqual(8);
    expect(pf.A.arco).toBe('negativo'); expect(pf.X.ser.cla).toBe('manter a própria casa acima de qualquer pessoa'); expect(pf.X.desejos.poder).toBeGreaterThan(6);
    expect(M.perfisDoElenco(P, ilhas)).toEqual(pf);
    // o universo que declara perfis.json usa os seus; quem não está nele fica sem perfil (figurante)
    const comPerfis = { ...ilhas, perfis: { G: { desejos: { curiosidade: 9 }, ser: { mar: 'conhecer o mar inteiro' }, arco: 'positivo' } } };
    const pd = M.perfisDoElenco(P, comPerfis); expect(pd.G.ser.mar).toBe('conhecer o mar inteiro'); expect(pd.M).toBeUndefined();
    expect(M.validarPacote({ ...structuredClone(ilhas), perfis: { G: { ser: {} } } }).filter((e) => e.arquivo === 'perfis.json').length).toBe(2);
    expect(M.validarPacote({ ...structuredClone(ilhas), perfis: comPerfis.perfis })).toEqual([]);
    // na obra de um universo sem perfis declarados, todo agente com meta tem cadeia AÇÃO → PROJETO → SER → raiz, com os textos dele
    const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo: 'ilhas-de-sal', palavras: 1500 }); const q = o.agentes.cadeiasDeMotivos;
    expect(q.semCadeia).toBe(0); expect(q.ciclos).toBe(0); expect(q.perfisGerados.length).toBeGreaterThanOrEqual(6);
    for (const n of ['acao', 'sequencia', 'projeto', 'ser', 'raiz']) expect(q.porNivel[n], n).toBeGreaterThan(0);
    expect(q.agentesComSer.length).toBeGreaterThanOrEqual(3); expect(q.agentesComSer).toEqual(expect.arrayContaining(['Bento']));
    const txt = o.agentes.ultimasAcoes.map((a) => a.porque).join('\n'); expect(txt).not.toMatch(/feiticeir/);
    // o piloto continua com os perfis declarados (nenhum gerado)
    expect(M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1200 }).agentes.cadeiasDeMotivos.perfisGerados).toEqual([]);
  });
});

// v5.1 · P18-B-03 (seção 145): consultas por quê / para quê, ligadas ao grafo causal; o narrador só revela o motivo quando serve
describe('consultas por quê e para quê', () => {
  it('consultas por quê e para quê ligadas ao grafo causal', { timeout: 900000 }, () => {
    // índice: por quê (para cima, em níveis) e para quê (para baixo, o que um nó motiva)
    const I = M.criarIndiceDePorques(); const ag = { ser: { formar: 'formar feiticeiros que sobrevivam' } };
    const c1 = M.construirCadeia({ acao: 'ensinar_alunos', objetivo: { id: 'Y:m0', descricao: 'formar feiticeiros', categoria: 'cuidado', origem: 'meta' }, fonte: { fonte: 'ideologia', gatilho: 'acredita em disciplina' }, agente: ag });
    const c2 = M.construirCadeia({ acao: 'treinar_alunos', objetivo: { id: 'Y:m0', descricao: 'formar feiticeiros', categoria: 'cuidado', origem: 'meta' }, fonte: { fonte: 'ideologia', gatilho: 'acredita em disciplina' }, agente: ag });
    I.registrar('Y', c1); I.registrar('Y', c2); I.registrar('Y', c1);
    expect(I.porQue('Y', 'ensinar_alunos')).toEqual([{ nivel: 'acao', descricao: 'ensinar alunos' }, { nivel: 'projeto', descricao: 'formar feiticeiros' }, { nivel: 'ser', descricao: 'formar feiticeiros que sobrevivam' }, { nivel: 'raiz', descricao: 'acredita em disciplina', raiz: 'valor' }]);
    expect(I.porQue('Y', 'nada')).toBeNull(); expect(I.porQue('Z', 'ensinar_alunos')).toBeNull();
    const pq = I.paraQue('Y', 'obj:Y:m0'); expect(pq.motiva.map((x) => x.chave).sort()).toEqual(['acao:ensinar_alunos', 'acao:treinar_alunos']);
    expect(I.paraQue('Y', 'ser:formar').motiva[0].motiva.length).toBe(2); expect(I.estado().desce['Y|obj:Y:m0']).toHaveLength(2); // sem duplicar
    // ligado ao grafo causal: o porquê de dentro do agente aparece nas perguntas de um evento agir_fora_de_cena
    const P0 = { G: { id: 'G', nome: 'Gojo', tracos: [] }, S: { id: 'S', nome: 'Shoko', tracos: [], metas: ['curar quem chega ferido'], papel: 'aliado' }, X: { id: 'X', nome: 'Xis', tracos: ['ambicioso'], metas: ['controlar o herdeiro'], papel: 'figurante' } };
    const NUC = M.criarNucleo(); const AG = M.criarAgentes({ P: P0, semente: 't', nucleo: NUC }); const GC = M.criarGrafoCausal(NUC, { motivos: (e) => AG.porQueEvento(e) });
    for (let c = 1; c <= 10; c++) AG.simular(c, { relevantes: ['S', 'X'] });
    const ev = NUC.eventos.find((e) => e.tipo === 'agir_fora_de_cena'); expect(ev).toBeTruthy();
    const mot = GC.motivoDe(ev.id); expect(mot[0].nivel).toBe('acao'); expect(mot.at(-1).nivel).toBe('raiz'); expect(M.RAIZES).toContain(mot.at(-1).raiz);
    expect(GC.perguntas(ev.id).motivo).toEqual(mot); expect(GC.porQue(ev.id)).toBeTruthy();
    expect(M.criarGrafoCausal(NUC).perguntas(ev.id).motivo).toBeUndefined(); // sem ligação, nada inventado
    expect(AG.paraQue('S', 'obj:S:m0').motiva.length).toBeGreaterThan(0);
    // política do narrador: revela na primeira vez de cada motivo, cala o porquê na repetição (subtexto), respeita o limite
    const POL = M.criarPoliticaDeMotivo(undefined, { limite: 0.4 }); const seq = [];
    for (const [agente, motivo] of [['A', 'm1'], ['B', 'm2'], ['A', 'm1'], ['A', 'm1'], ['C', 'm3'], ['A', 'm1'], ['B', 'm2'], ['A', 'm1'], ['B', 'm2'], ['A', 'm1']]) { const r = POL.decidir({ agente, motivo }); POL.registrar({ agente, motivo, revelou: r }); seq.push(r); }
    expect(seq.slice(0, 2)).toEqual([true, true]); expect(seq[2]).toBe(false); // repetição: subtexto
    const rel = POL.relatorio(); expect(rel.narradas).toBe(10); expect(rel.proporcao).toBeLessThanOrEqual(0.4); expect(rel.explicadas + rel.subtexto).toBe(10);
    expect(POL.decidir({ agente: 'A', motivo: 'm1', importancia: 0.9 })).toBe(true); // cena importante pode repetir o porquê, dentro do limite
    // na obra: o padrão mede (o A/B não aprovou o subtexto como padrão); com o experimento, limita e o texto mostra o subtexto
    const base = M.escreverObra({ capitulos: 24, semente: 'r3', universo: 'jujutsu', palavras: 1500 }).continuidade.motivosNarrados;
    expect(base.narradas).toBeGreaterThan(2); expect(base.proporcao).toBe(1);
    const o = M.escreverObra({ capitulos: 24, semente: 'r3', universo: 'jujutsu', palavras: 1500, experimento: { subtextoDeMotivo: true } }); const r = o.continuidade.motivosNarrados;
    expect(r.narradas).toBeGreaterThan(2); expect(r.subtexto).toBeGreaterThan(0); expect(r.proporcao).toBeLessThanOrEqual(0.75); expect(r.proporcao).toBeLessThan(base.proporcao);
    const txt = o.capitulos.map((c) => c.texto).join('\n'); expect(txt).toMatch(/Um desconhecido trouxe um recado de Geto: queria conversar, sem pressa e sem testemunhas\.(?! Quem queria)/);
  });
});
