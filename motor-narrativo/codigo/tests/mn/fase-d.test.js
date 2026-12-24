// Programa MN · fase D (estado e causalidade)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-D', () => {
  it('MN-D01 Uma mudança de dono tem um evento e todas as projeções concordam', () => {
    // a tabela declara a autoridade de cada campo; só o roteiro não é núcleo nem agentes, e ele só propõe
    for (const [c, a] of Object.entries(M.AUTORIDADE_CAMPOS)) { expect(['nucleo', 'mundo', 'agentes', 'roteiro'], c).toContain(a.autoridade); if (a.autoridade !== 'roteiro') expect(a.efeito, c).toBeTruthy(); }
    for (const op of [{ semente: 'mn-d01', capitulos: 6, palavras: 800 }, { semente: 'mn-d01', capitulos: 6, palavras: 800, universo: 'ilhas-de-sal' }]) {
      const o = M.escreverObra({ ...op, auditarFontes: true }); const p = M.conferirPosse(o.nucleoAPI);
      expect(p.mudancas).toBeGreaterThan(5); expect(p.divergentes).toEqual([]); expect(p.semEvento).toEqual([]); // replay dos eventos "dono" = posse do núcleo
      const A = M.conferirAutoridade(o); for (const c of ['posse', 'local', 'fisico', 'relacao', 'saber']) { expect(A[c].verificados, c).toBeGreaterThan(0); expect(A[c].divergentes, c).toBe(0); }
      // negativo: mudar o dono sem evento é apanhado
      const N = o.nucleoAPI; const [obj] = Object.keys(N.estadoInterno.posse); N.estadoInterno.posse[obj] = 'ent_intruso';
      expect(M.conferirPosse(N).divergentes).toEqual([expect.objectContaining({ entidade: obj, nucleo: 'ent_intruso' })]);
    }
    // universo livre: a posse também só muda por evento
    const g = M.escreverObra({ semente: 'mn-d01', capitulos: 4, palavras: 600, pacote: pacoteMaresDeVidro(M) }); expect(M.conferirPosse(g.nucleoAPI).divergentes).toEqual([]);
  }, 240000);
});

describe('MN-D02', () => {
  it('MN-D02 Mentira muda crença de quem acredita, sem alterar verdade do mundo', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' }, C: { nome: 'Caio' }, P: { nome: 'Pedro' }, J: { nome: 'João' }, Ma: { nome: 'Maria' } } });
    const material = () => JSON.stringify({ f: N.estado.fisico, p: N.estado.posse, l: N.estado.local, s: N.estado.saber });
    const antes = material(); const vivoJ = N.estado.fisico[N.pers('J')]?.vivo;
    // mentira: Caio diz a Ana que João morreu; Ana crê, a verdade e o corpo de João não mudam, Beto não é afetado
    N.emitir('mentir', { agente: 'C', paciente: 'A', fato: 'joao_vivo', falso: 'joao_morto' });
    expect(M.estatutoEpistemico(N, 'A', 'joao_morto')).toMatchObject({ verdadeNoMundo: false, sabe: false, registro: { tipo: 'mentira', fonte: N.pers('C') } });
    expect(M.estatutoEpistemico(N, 'B', 'joao_morto').registro).toBeNull(); expect(N.estado.fisico[N.pers('J')]?.vivo).toBe(vivoJ);
    // as outras categorias: cada uma é registro de alguém, distinto, e nenhuma vira verdade nem muda o estado material
    N.emitir('relatar', { agente: 'Ma', paciente: 'B', fato: 'pedro_matou_joao' }); // relato de terceiro
    N.emitir('supor', { agente: 'B', fato: 'pedro_tem_cumplice' }); // hipótese
    N.emitir('pretender', { agente: 'P', fato: 'pedro_mata_joao' }); // intenção
    N.emitir('prever', { agente: 'A', fato: 'joao_foge' }); // previsão
    N.emitir('negar', { agente: 'P', paciente: 'A', fato: 'nao:pedro_matou_joao' }); // negação: não deduz que João vive
    N.emitir('rumor', { agente: 'Ma', paciente: 'C', fato: 'joao_sumiu' }); // crença de boca em boca
    const tipos = { B: ['pedro_matou_joao', 'relato'], Bh: ['pedro_tem_cumplice', 'hipotese'], P: ['pedro_mata_joao', 'intencao'], A: ['joao_foge', 'previsao'], An: ['nao:pedro_matou_joao', 'negacao'], C: ['joao_sumiu', 'rumor'] };
    for (const [k, [fato, tipo]] of Object.entries(tipos)) { const e = M.estatutoEpistemico(N, k.slice(0, k === 'An' ? 1 : k === 'Bh' ? 1 : k.length), fato); expect(e.registro?.tipo, fato).toBe(tipo); expect(e.verdadeNoMundo, fato).toBe(false); }
    expect(material()).toBe(antes); // nada disso tocou o mundo
    expect(M.estatutoEpistemico(N, 'A', 'joao_vivo').verdadeNoMundo).toBe(false); // negar não cria o fato contrário
    // fato: só um evento de saber torna verdade conhecida; aí quem soube sabe, e o registro falso continua como crença dele
    N.emitir('saber', { agente: 'B', fato: 'joao_vivo' }); expect(M.estatutoEpistemico(N, 'B', 'joao_vivo')).toMatchObject({ verdadeNoMundo: true, sabe: true });
    expect(M.estatutoEpistemico(N, 'A', 'joao_vivo').sabe).toBe(false); // Ana não soube só porque Beto soube
    expect(M.CATEGORIAS_EPISTEMICAS).toEqual(['fato', 'relato', 'crenca', 'hipotese', 'intencao', 'previsao', 'negacao']);
    for (const op of Object.values(M.OPERADOR_DA_CATEGORIA)) expect(M.ACOES[op], op).toBeTruthy();
  });
});

describe('MN-D03', () => {
  it('MN-D03 Toda mudança material tem origem consultável e efeitos de falha explícitos', () => {
    const MAT = new Set(M.EFEITOS_MATERIAIS);
    for (const op of [{ semente: 'mn-d03', capitulos: 4, palavras: 800 }, { semente: 'mn-d03', capitulos: 4, palavras: 600, pacote: pacoteMaresDeVidro(M) }]) {
      const o = M.escreverObra(op); const N = o.nucleoAPI; const mats = N.eventos.filter((e) => (e.efeitos || []).some((f) => MAT.has(f.tipo)));
      expect(mats.length).toBeGreaterThan(op.pacote ? 0 : 5); /* o genérico gera poucos eventos materiais (MN-D08) */
      for (const e of mats) { expect(e.id).toMatch(/^ev_\d{6}$/); expect(Array.isArray(e.precondicoes), e.id).toBe(true); expect(e.estadoAcao, e.id).toBeTruthy(); const or = M.origemDe(N, e.id); expect(or, e.id).not.toBeNull(); expect(['agente', 'evento', 'regra']).toContain(or.tipo); }
    }
    // falha explícita: ação impossível é recusada com o motivo, sem efeito no mundo
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); N.emitir('morrer', { paciente: 'A' }); const antes = JSON.stringify(N.estado);
    expect(N.emitir('abrir', { agente: 'A', objeto: { lugar: 'casa', nome: 'porta' } })).toBeNull();
    const v = N.violacoes.at(-1); expect(v).toMatchObject({ tipo: 'abrir', recusado: true }); expect(v.falhas.length).toBeGreaterThan(0); expect(JSON.stringify(N.estado)).toBe(antes);
    // IDs estáveis: depois de retomar do checkpoint, os eventos têm os mesmos IDs, tipos e efeitos da geração contínua
    const op = { semente: 'mn-d03', capitulos: 4, palavras: 600 }; let ck; const a = M.escreverObra({ ...op, checkpointACada: 2, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
    const b = M.escreverObra({ ...op, retomar: ck }); const sig = (o, n) => o.nucleoAPI.eventosDoCapitulo(n).map((e) => [e.id, e.tipo, JSON.stringify(e.efeitos)].join('|'));
    for (const n of [3, 4]) expect(sig(b, n)).toEqual(sig(a, n));
  }, 240000);
});
