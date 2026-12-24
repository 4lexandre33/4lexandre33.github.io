// v5.47 · P15-A: refatoração arquitetural — obra.js dividido por responsabilidade com contratos; tipos formais validados.
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const SRC = new URL('../../engine/src/', import.meta.url);
const todos = (u) => readdirSync(u, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? (d.name === 'node_modules' ? [] : todos(new URL(d.name + '/', u))) : d.name.endsWith('.js') ? [new URL(d.name, u)] : []));

describe('arquitetura', () => {
  it('obra.js dividido por responsabilidade com contratos', async () => {
    // nenhum arquivo do motor acima de 60 KB (engine/src, com os dados gerados)
    const grandes = todos(SRC).map((u) => [u.pathname.split('/engine/src/')[1], statSync(u).size]).filter(([, t]) => t > 60 * 1024); expect(grandes).toEqual([]);
    // obra.js ficou fino: gerarObra chama os módulos pela ordem, com o contexto da obra e o do capítulo
    const obra = readFileSync(new URL('obra.js', SRC), 'utf8'); expect(obra.length).toBeLessThan(15000); expect(obra).toMatch(/const __ob = \{ opcoes/); expect(obra).toMatch(/const __cap = \{ c \}/);
    // cada módulo dividido declara o contrato: a responsabilidade, as funções e os campos do contexto que lê/escreve
    const partes = readdirSync(SRC).filter((f) => /^(obra-(preparo|capitulo|fecho|funcoes|capitulo-funcoes)|agentes-fabrica)/.test(f)); expect(partes.length).toBeGreaterThanOrEqual(12);
    for (const f of partes) {
      const mod = await import(new URL(f, SRC).href); const C = mod.CONTRATO; expect(C, f).toBeTruthy(); expect(C.responsabilidade.length, f).toBeGreaterThan(5);
      for (const fn of C.funcoes) expect(typeof mod[fn], `${f}:${fn}`).toBe('function');
      // o contrato confere com o código: todo campo de contexto usado no módulo está declarado
      const src = readFileSync(new URL(f, SRC), 'utf8').replace(/export const CONTRATO[^\n]*\n/, ''); const ctx = /^agentes/.test(f) ? '__ag' : null;
      const usados = new Set([...src.matchAll(ctx ? /__ag\.([A-Za-z_$][\w$]*)/g : /__ob\.([A-Za-z_$][\w$]*)/g)].map((m) => m[1])); for (const u of usados) expect(C.obra, `${f}: ${u}`).toContain(u);
      if (!ctx) { const usadosCap = new Set([...src.matchAll(/__cap\.([A-Za-z_$][\w$]*)/g)].map((m) => m[1])); for (const u of usadosCap) expect(C.capitulo, `${f}: ${u}`).toContain(u); }
      // módulo de parte não importa obra.js (sem ciclo): só a base
      expect(src).not.toMatch(/from '\.\/obra\.js'|from '\.\/agentes\.js'/);
    }
    // as tabelas separadas (camadas, prosa, núcleo, escritor) são importadas de volta sem ciclo
    for (const b of ['camadas', 'prosa', 'nucleo', 'escritor']) { const t = readFileSync(new URL(`${b}-tabelas.js`, SRC), 'utf8'); expect(t).not.toMatch(new RegExp(`from '\\./${b}\\.js'`)); expect(readFileSync(new URL(`${b}.js`, SRC), 'utf8')).toMatch(new RegExp(`from '\\./${b}-tabelas\\.js'`)); }
    // e o texto não mudou: o mesmo hash de antes da divisão (piloto e Ilhas de Sal, 2 capítulos)
    const t = (u, s) => M.hashTexto(M.escreverObra({ capitulos: 2, semente: s, universo: u, palavras: 800 }).capitulos.map((c) => c.texto).join());
    expect([t('jujutsu', 'arq'), t('ilhas-de-sal', 'arq')]).toEqual(['42679861', 'e5e3447f']); // calculados com o motor de antes da divisão (v5.46)
  }, 300000);

  it('tipos formais (seção 120) em JSDoc com validação', () => {
    expect(M.TIPOS_FORMAIS).toHaveLength(21);
    const jsdoc = readFileSync(new URL('tipos.js', SRC), 'utf8'); for (const t of M.TIPOS_FORMAIS) expect(jsdoc, t).toMatch(new RegExp(`@typedef \\{.*\\}\\} ${t}\\b`));
    // objetos reais do motor passam pelos esquemas
    let ck = null; const caps = []; for (const c of M.gerarObra({ capitulos: 3, semente: 'tp', palavras: 800, checkpointACada: 2, aoCheckpoint: (x) => { ck ||= x; } })) caps.push(c);
    const o = M.escreverObra({ capitulos: 3, semente: 'tp', palavras: 800 }); const N = o.nucleoAPI; const ev = N.eventos.find((e) => e.efeitos.length);
    const Nn = M.criarNucleo({ personagens: { A: { nome: 'A' } } }); Nn.definirInstante({ cap: 1, cena: 0 }); Nn.emitir('saber', { agente: 'A', fato: 'a ponte caiu' }, { intencao: 'viu' }); const evSaber = Nn.eventosDoCapitulo(1).at(-1);
    const MEM = M.criarMemoria(); MEM.gravar('A', { cap: 1, oque: 'prometeu voltar ao farol', importancia: 0.6, emo: 0.2 }); const q = { dono: 'A', contexto: { cap: 5, texto: 'farol' } };
    const P = { G: { nome: 'Gojo', genero: 'm' }, S: { nome: 'Shoko', genero: 'f' } };
    const amostras = {
      WorldState: N.retrato(['G']), WorldSnapshot: o.nucleo, NarrativeEvent: ev, EventDelta: ev.efeitos[0], SemanticFrame: M.frameDoModelo('{agente} pegou {objeto} com cuidado.'),
      Proposition: M.proposicaoDe(evSaber), AgentState: o.agentes.agentes[0], AgentBelief: { fato: 'a ponte caiu', confianca: 0.8 }, AgentGoal: o.objetivos.lista[0],
      ActionPlan: M.planejarGOAP({ tem: false }, { tem: true }, [{ nome: 'pegar', pre: {}, efe: { tem: true } }], () => 1), NarrativePlan: o.narrativa,
      ArcState: o.arcosNarrativos.arcos[0], ScenePlan: caps[0].roteiro[0], BeatPlan: Object.values(M.BEATS)[0],
      DiscoursePlan: M.reordenarParagrafo(['Gojo entrou.', 'Shoko olhou Gojo.'], { P }), DialogueState: M.estadoDeConversaVazio(), LinguisticCandidate: caps[0].frases[3],
      ValidationResult: M.validarCadeia(M.construirCadeia({ acao: 'descansar', objetivo: { descricao: 'recuperar as forças', categoria: 'descanso', origem: 'necessidade' }, fonte: { fonte: 'necessidade', gatilho: 'cansaço' } })),
      MemoryRecord: MEM.recuperar(q.dono, q.contexto)[0], MemoryQuery: q, StoryCheckpoint: ck,
    };
    for (const t of M.TIPOS_FORMAIS) expect(M.validarTipo(t, amostras[t]), t).toEqual({ ok: true, erros: [] });
    // e o validador recusa o que não bate
    expect(M.validarTipo('NarrativeEvent', { ...ev, efeitos: 'x' }).erros).toEqual(['NarrativeEvent.efeitos: esperado array, veio string']);
    expect(M.validarTipo('AgentGoal', { id: 'o1' }).ok).toBe(false); expect(M.validarTipo('Nada', {}).erros).toEqual(['tipo desconhecido: Nada']);
  }, 300000);
});
