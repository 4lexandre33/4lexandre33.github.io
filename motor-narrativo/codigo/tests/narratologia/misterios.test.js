// v4.81 · P07-E-01 (seção 67): perguntas narrativas persistentes, em várias escalas, sem acumulação sem evolução
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarNarrativa } from '../../engine/src/narrativa.js';

const arco = (o) => ({ id: 'arco:' + o.obj, objetivo: o.obj, tipo: o.tipo || 'investigativo', nivel: o.nivel || 'arco', titulo: o.titulo || 'descobrir quem queimou o arquivo', dono: o.dono || 'G', pai: o.pai || null, estado: o.estado || 'ativo', fase: o.fase || 'complicacao', abertoEm: 1, fechadoEm: o.fechadoEm ?? null, historico: [{ cap: 1, campo: 'fase', para: 'estabelecimento' }], perguntas: [] });

describe('perguntas narrativas', () => {
  it('perguntas narrativas com todos os campos da seção 67', () => {
    // pergunta de arco parada além do limite da escala → escalada (prioridade + cena que a persegue); andou → volta a progredir
    const PN = M.criarPerguntasNarrativas(); const g = { id: 'o1', dono: 'G', estado: 'andamento', valor: 5, tentativas: [{ cap: 2, resultado: 'nao' }] };
    const passo = (cap, extra = {}) => PN.observar(cap, { arcos: [arco({ obj: 'o1' })], objetivo: (id) => (id === 'o1' ? g : null), previsao: () => M.preverLeitor('complicacao'), ...extra });
    let r; for (let c = 2; c <= 11; c++) { r = passo(c); expect(r.acoes).toEqual([]); }
    r = passo(12); expect(r.acoes).toEqual([{ tipo: 'escalar', pergunta: 'pn:arco:o1', objetivo: 'o1', dono: 'G', cena: 'investigacao', motivo: 'parada há 10 capítulos' }]);
    let q = PN.exportar().perguntas[0]; expect(q.estado).toBe('escalada'); expect(q.escaladas).toBe(1);
    for (const k of M.CAMPOS_PERGUNTA) expect(q[k], k).not.toBeUndefined();
    expect(q.idade).toBe(11); expect(q.ultimaProgressao).toBe(2); expect(q.condicoesResolucao.join(' ')).toMatch(/concluído/); expect(q.evidencias[0]).toEqual({ cap: 2, tipo: 'tentativa', texto: 'falhou' });
    expect(q.expectativa.pSucesso).toBeCloseTo(0.5, 2); expect(q.hipoteses).toHaveLength(4); expect(q.arcos).toEqual(['arco:o1']);
    expect(passo(13).acoes).toEqual([]); // espera o efeito da escalada (4 capítulos)
    g.tentativas.push({ cap: 14, resultado: 'sim' }); passo(14); q = PN.exportar().perguntas[0]; expect(q.estado).toBe('progredindo'); expect(q.escaladas).toBe(0);

    // subarco que nem escalado anda → resolvido (encerrado); o do antagonista anda quando ele age e, parado, ganha uma conversa
    const S = M.criarPerguntasNarrativas(); const h = { id: 'o2', dono: 'G', estado: 'andamento', valor: 2, tentativas: [] }; const dec = [];
    for (let c = 2; c <= 30; c++) dec.push(...S.observar(c, { arcos: [arco({ obj: 'o2', nivel: 'subarco' })], objetivo: () => h }).acoes.map((a) => `${c}:${a.tipo}`));
    expect(dec).toEqual(['9:escalar', '13:escalar', '17:resolver']);
    const A = M.criarPerguntasNarrativas(); const k = { id: 'o3', dono: 'X', estado: 'andamento', valor: 4, tentativas: [] }; let acA = [];
    for (let c = 2; c <= 11; c++) acA.push(...A.observar(c, { arcos: [arco({ obj: 'o3', dono: 'X', titulo: 'controlar o clã', tipo: 'politico' })], objetivo: () => k, atores: c === 5 ? ['X'] : [] }).acoes);
    expect(acA).toEqual([]); // agiu no capítulo 5: ainda não passou do limite
    acA = A.observar(15, { arcos: [arco({ obj: 'o3', dono: 'X', titulo: 'controlar o clã', tipo: 'politico' })], objetivo: () => k }).acoes;
    expect(acA).toEqual([{ tipo: 'escalar', pergunta: 'pn:arco:o3', objetivo: null, dono: 'X', cena: 'conversa', motivo: 'parada há 10 capítulos' }]);

    // mistério: hipóteses com o que o leitor pensa, evidências = pistas narradas; revelado → resolvida
    const Mi = M.criarPerguntasNarrativas(); const mist = { id: 'm', pergunta: 'quem pagou o assassino', suspeitos: { X: 3, A: 1 }, pistasVerdadeiras: [{ narrada: 3, texto: 'um selo de cera' }], consequencias: [] };
    Mi.observar(4, { misterios: [mist], nomeDe: (x) => ({ X: 'Kiyoshi', A: 'Geto' })[x] || x }); let qm = Mi.exportar().perguntas[0];
    for (const kk of M.CAMPOS_PERGUNTA) expect(qm[kk], kk).not.toBeUndefined();
    expect(qm.hipoteses).toEqual([{ h: 'Kiyoshi', p: 0.75 }, { h: 'Geto', p: 0.25 }]); expect(qm.expectativa.favorita).toBe('Kiyoshi'); expect(qm.evidencias).toEqual([{ cap: 3, tipo: 'pista', texto: 'um selo de cera' }]);
    mist.revelacaoFinal = { cap: 6, revelado: 'X' }; Mi.observar(6, { misterios: [mist] }); expect(Mi.exportar().perguntas[0].estado).toBe('resolvida');

    // na obra: várias escalas ao mesmo tempo, todos os campos, e nenhuma pergunta parada muito além do limite sem ser escalada
    const o = M.escreverObra({ capitulos: 30, semente: 'perg', palavras: 1200, leve: true }); const Q = o.perguntasNarrativas;
    expect(new Set(Q.perguntas.map((x) => x.escala)).size).toBeGreaterThanOrEqual(3); expect(Q.abertas).toBeLessThan(20);
    for (const x of Q.perguntas) for (const kk of M.CAMPOS_PERGUNTA) expect(x[kk], `${x.id}.${kk}`).not.toBeUndefined();
    const fim = (x) => ['resolvida', 'perdida', 'abandonada'].includes(x.estado);
    for (const x of Q.perguntas) if (!fim(x) && x.tipo !== 'pendencia') { const lim = M.LIMITE_ESTAGNACAO[x.escala] ?? 10; if (30 - x.ultimaProgressao >= lim + 4) expect(x.escaladas, x.id).toBeGreaterThan(0); }
    expect(Q.decisoes.length).toBeGreaterThan(0);
  }, 300000);

  it('mistério com verdade oculta, pistas e falsas pistas justificáveis', () => {
    const NI = criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    const m = NI.criarMisterio({ id: 'mapa', pergunta: 'quem roubou o mapa', verdade: 'X', pistas: [['tinta azul na moldura', 'foi alguém do escritório'], ['um recibo com outro nome', 'quem roubou escondeu o nome']], suspeitos: ['X', 'A', 'B'] });
    // verdade oculta: o leitor só tem suspeitas
    expect(m.revelacaoFinal).toBeNull(); expect(NI.leitor.revelacoes.length).toBe(0);
    // falsa pista: aponta para um inocente e nasce com a explicação verdadeira (o que ele estava de fato fazendo)
    NI.evidencia('mapa', 'A', 3, 2, 'A foi visto saindo do escritório à noite', 'A só queria devolver o livro que tinha pegado emprestado');
    NI.evidencia('mapa', 'B', 1.5, 3, 'B mentiu sobre onde estava'); // falsa pista sem explicação: fica contada
    expect(m.hipotese).toBe('A'); expect(m.falsasInterpretacoes.some((f) => f.suspeito === 'A')).toBe(true); // o leitor foi enganado, de forma justa
    // revelação só depois de pistas suficientes: com uma pista de duas, é recusada (e registrada)
    NI.pista('mapa', 0, 4); expect(NI.revelar('mapa', 'X', 5)).toBeNull(); expect(m.revelacoesRecusadas).toEqual([{ cap: 5, revelado: 'X', faltam: 1 }]); expect(m.revelacaoFinal).toBeNull();
    // com todas as pistas narradas antes, revela; as falsas pistas vêm com a explicação
    NI.pista('mapa', 1, 6); const r = NI.revelar('mapa', 'X', 7);
    expect(r).toBe(m); expect(m.consistente).toBe(true); expect(m.pistasFaltando).toBe(0);
    expect(m.explicacoes).toEqual([{ suspeito: 'A', evidencias: 1, desde: 2, explicacao: 'A só queria devolver o livro que tinha pegado emprestado' }, { suspeito: 'B', evidencias: 1, desde: 3, explicacao: null }]);
    expect(m.semExplicacao).toBe(1); expect(NI.revelar('mapa', 'X', 8)).toBeNull(); // não revela duas vezes
    // na obra: o mandante só é revelado com todas as pistas; cada falsa pista do mandante tem explicação, e a revelação a conta
    let explicadas = 0;
    for (const [s, u] of [['m1', 'jujutsu'], ['m2', 'ilhas-de-sal'], ['m3', 'jujutsu']]) {
      const o = M.escreverObra({ capitulos: 30, semente: s, universo: u, palavras: 1200, leve: true }); const mm = o.narrativaAPI.NI.misterios.find((x) => x.id === 'mandante');
      expect(mm.revelacaoFinal).not.toBeNull(); expect(mm.consistente).toBe(true); for (const p of mm.pistasVerdadeiras) expect(p.narrada).toBeLessThanOrEqual(mm.revelacaoFinal.cap);
      for (const e of mm.evidenciasAmbiguas.filter((x) => x.falsa)) expect(e.explicacao).toBeTruthy();
      for (const ex of mm.explicacoes) if (ex.narrada) { explicadas++; const c = o.capitulos[ex.narrada - 1].texto; expect(c).toMatch(/nunca tiveram|nunca teve|se explicava/); /* v5.2: o singular ("nunca teve") também é forma do motor */ }
      for (const x of o.narrativaAPI.NI.misterios) if (x.revelacaoFinal) expect(x.consistente).toBe(true);
    }
    expect(explicadas).toBeGreaterThan(0);
    // sem a explicação (experimento), a revelação não conta o porquê das falsas pistas
    const sem = M.escreverObra({ capitulos: 30, semente: 'm1', palavras: 1200, leve: true, experimento: { semExplicarFalsas: true } });
    expect(sem.capitulos.some((c) => /nunca tive|se explicava/.test(c.texto))).toBe(false);
  }, 600000);
});
