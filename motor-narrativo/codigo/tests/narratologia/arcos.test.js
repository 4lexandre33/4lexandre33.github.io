// v4.71 · P07-A-01: arcos narrativos simultâneos, de vários tipos e escalas, com identidade e estado (seções 62 e 63)
import { describe, it, expect, beforeAll } from 'vitest';
import * as M from '../../engine/src/index.js';

let obra, saga;
const op = { capitulos: 40, semente: 'arc', palavras: 1000, leve: true };
beforeAll(() => { obra = M.escreverObra(op); saga = M.escreverObra({ capitulos: 34, semente: 'arc-saga', palavras: 1000, leve: true, sagaDesde: 12 }); }, 600000);

describe('arcos hierárquicos e simultâneos', () => {
  it('arcos de vários tipos e escalas simultâneos', () => {
    const A = obra.arcosNarrativos;
    // pessoal, relacional, investigativo e político ativos ao mesmo tempo (e mais tipos)
    expect(A.simultaneidade.primeiroComPessoalRelacionalInvestigativoPolitico).toBeGreaterThan(0);
    expect(A.simultaneidade.maximo).toBeGreaterThanOrEqual(4); expect(A.simultaneidade.maxTipos).toBeGreaterThanOrEqual(4);
    for (const t of ['pessoal', 'relacional', 'investigativo', 'politico']) expect(A.simultaneidade.capitulosComTipo[t]).toBeGreaterThan(0);
    // escalas: subarco e arco na obra; volume (livro da saga) com arcos filhos
    expect(A.porNivel.subarco).toBeGreaterThan(0); expect(A.porNivel.arco).toBeGreaterThan(0);
    const S = saga.arcosNarrativos; const vol = S.arcos.filter((a) => a.nivel === 'volume'); expect(vol.length).toBeGreaterThan(0);
    expect(S.arcos.filter((a) => vol.some((v) => v.id === a.pai)).length).toBeGreaterThan(1);
    // identidade e estado: id estável, tipo, nível, estado, fase e histórico com causa
    const ids = new Set(); for (const a of A.arcos) { expect(a.id).toMatch(/^arco:o\d+$/); expect(ids.has(a.id)).toBe(false); ids.add(a.id);
      expect(M.TIPOS_ARCO).toContain(a.tipo); expect(M.NIVEIS_ARCO).toContain(a.nivel); expect(M.FASES_ARCO).toContain(a.fase);
      expect(a.historico.length).toBeGreaterThan(0); for (const h of a.historico) expect(typeof h.causa).toBe('string'); }
    const fechados = A.arcos.filter((a) => a.fechadoEm); expect(fechados.length).toBeGreaterThan(0); for (const a of fechados) { expect(a.estado).not.toBe('ativo'); if (['resolvido', 'frustrado', 'impossivel'].includes(a.estado)) expect(M.FASES_ARCO.indexOf(a.fase)).toBeGreaterThanOrEqual(M.FASES_ARCO.indexOf('climax')); else expect(a.eventos.interrupcao).toBe(1); }
  });

  it('o registro de arcos sobrevive à retomada e não muda o texto', () => {
    const o2 = { capitulos: 30, semente: 'arc-ck', palavras: 1000, leve: true };
    let ck = null; const it1 = M.gerarObra({ ...o2, checkpointACada: 15, aoCheckpoint: (c) => { if (c.meta.capitulo === 15) ck = JSON.parse(JSON.stringify(c)); } }); let r; while (!(r = it1.next()).done);
    const cont = JSON.stringify(r.value.arcosNarrativos);
    const it2 = M.gerarObra({ ...o2, retomar: ck }); while (!(r = it2.next()).done); expect(JSON.stringify(r.value.arcosNarrativos)).toBe(cont);
  }, 300000);

  it('o tipo do arco vem do que o objetivo diz, para qualquer universo', () => {
    const T = (descricao, extra = {}) => M.tipoDeArco({ descricao, tipo: 'objetivo', ...extra });
    expect(T('descobrir quem envenenou o capitão')).toBe('investigativo');
    expect(T('encontrar a passagem escondida sob o farol')).toBe('investigativo');
    expect(T('derrubar o conselho dos mercadores')).toBe('politico');
    expect(T('conquistar a confiança da irmã')).toBe('relacional');
    expect(T('dominar a navegação pelas estrelas')).toBe('progressao');
    expect(T('proteger a vila da maré negra')).toBe('acao');
    expect(T('aprender a perdoar o pai', { tipo: 'necessidade' })).toBe('pessoal');
    expect(T('cumprir a sentença', { tipo: 'ameaca' })).toBe('ameaca');
    expect(T('voltar para casa', { desejo: 'curiosidade' })).toBe('investigativo');
  });

  it('ciclo de vida por condições (não por capítulo fixo)', () => {
    // um arco sintético: cada fase só muda quando a condição vale, por mais capítulos que passem sem ela
    const O = new M.Objetivos(); const ARC = M.criarArcos({ limiteAdormecido: 99 }); const fases = () => ARC.arco(g.id).fase;
    const g = O.criar({ chave: 'x', dono: 'G', escala: 'medio', descricao: 'descobrir quem queimou o arquivo', valor: 6 }, 1);
    for (let c = 1; c <= 12; c++) ARC.observar(c, O); expect(fases()).toBe('estabelecimento'); // doze capítulos sem nada: nada muda
    O.tentativa(g, 'nao', 13); ARC.observar(13, O); expect(fases()).toBe('complicacao'); // incidente, comprometimento e complicação no mesmo capítulo, cada um com a sua causa
    expect(ARC.arco(g.id).historico.filter((h) => h.campo === 'fase').map((h) => h.para)).toEqual(['incidente', 'comprometimento', 'complicacao']);
    for (let c = 14; c <= 20; c++) ARC.observar(c, O); expect(fases()).toBe('complicacao');
    O.tentativa(g, 'naoEPior', 21); ARC.observar(21, O); expect(fases()).toBe('escalada');
    O.tentativa(g, 'naoEPior', 22); ARC.observar(22, O); expect(fases()).toBe('crise');
    O.tentativa(g, 'sim', 23); ARC.observar(23, O); expect(fases()).toBe('desenvolvimento'); expect(ARC.arco(g.id).eventos.reversao).toBe(1); // reversão
    O.tentativa(g, 'naoEPior', 24); ARC.observar(24, O); expect(fases()).toBe('escalada'); // depois da reversão, o novo revés passa de novo pela escalada
    ARC.observar(25, O); expect(fases()).toBe('escalada'); // sem nova condição, a crise não vem
    O.tentativa(g, 'nao', 26); ARC.observar(26, O); expect(fases()).toBe('crise'); expect(ARC.arco(g.id).eventos.crise).toBe(2); // crises múltiplas (quatro falhas)
    // resolução parcial: um arco filho resolvido
    const f = O.criar({ chave: 'y', dono: 'G', escala: 'medio', descricao: 'achar a testemunha', pai: g.id }, 27); ARC.observar(27, O);
    O.transicao(f, 'concluido', 28, 'achou'); ARC.observar(28, O); expect(ARC.arco(g.id).eventos.resolucaoParcial).toBe(1);
    // clímax e o que vem depois
    O.transicao(g, 'concluido', 29, 'o culpado confessou'); ARC.observar(29, O); expect(fases()).toBe('climax'); expect(ARC.arco(g.id).estado).toBe('resolvido');
    ARC.observar(30, O); expect(fases()).toBe('consequencia'); ARC.observar(31, O); expect(fases()).toBe('resolucao');
    O.criar({ chave: 'z', dono: 'G', escala: 'medio', descricao: 'proteger a testemunha' }, 32); ARC.observar(32, O); expect(fases()).toBe('novoEquilibrio');
    for (const h of ARC.arco(g.id).historico.filter((x) => x.campo === 'fase')) expect(h.causa.length).toBeGreaterThan(5);
    // interrupção: abandono não tem clímax
    const h2 = O.criar({ chave: 'w', dono: 'G', escala: 'medio', descricao: 'conquistar a confiança do irmão' }, 33); ARC.observar(33, O); O.transicao(h2, 'abandonado', 34, 'desistiu'); ARC.observar(34, O);
    expect(ARC.arco(h2.id).fase).toBe('estabelecimento'); expect(ARC.arco(h2.id).eventos.interrupcao).toBe(1);
    // na obra: transições a distâncias variadas (não blocos fixos), e o ritmo do diretor segue a fase do arco seguido
    const A = obra.arcosNarrativos; const dist = new Set();
    for (const a of A.arcos) { let prev = a.abertoEm; for (const x of a.historico.filter((y) => y.campo === 'fase')) { dist.add(x.cap - prev); prev = x.cap; expect(M.FASES_ARCO).toContain(x.para); } }
    expect(dist.size).toBeGreaterThan(5); expect((A.eventos.reversao || 0) + (A.eventos.crise || 0)).toBeGreaterThan(0);
    // o diretor já recebe a fase do arco seguido em cada capítulo (antes de escrevê-lo); usá-la no alvo é experimento até a P07-C-01
    const comFase = obra.narrativa.ritmo.filter((r) => r.fase); expect(comFase.length).toBeGreaterThan(obra.narrativa.ritmo.length / 2);
    expect(new Set(comFase.map((r) => r.fase)).size).toBeGreaterThan(3);
    for (const r of comFase) expect(r.alvo).toBeCloseTo(M.alvoTensao(r.cap, 40), 3); // padrão: o alvo continua o da onda
    expect(M.alvoTensao(20, 40, { fase: 'crise', nivel: 'arco', tensao: M.TENSAO_FASE.crise }, 1)).toBeGreaterThan(M.alvoTensao(20, 40, { fase: 'estabelecimento', nivel: 'arco', tensao: M.TENSAO_FASE.estabelecimento }, 1));
  });

  it('arcos adormecidos e retomados', () => {
    // sintético: o arco adormece com a sua pergunta, a pergunta não vence enquanto ele está aberto, e ele volta na mesma fase com ela
    const O = new M.Objetivos(); const ARC = M.criarArcos({ limiteAdormecido: 3 }); const Q = [];
    const g = O.criar({ chave: 'x', dono: 'G', escala: 'medio', descricao: 'descobrir quem queimou o arquivo', valor: 6 }, 1);
    const t = O.criar({ chave: 't', dono: 'G', escala: 'curto', descricao: 'interrogar o vigia' }, 2); // tarefa curta sem pai: a obra põe a pergunta no arco do foco do capítulo
    ARC.observar(1, O, { questoes: Q }); O.tentativa(g, 'nao', 2); Q.push({ id: 1, cap: 2, pergunta: 'interrogar o vigia', origem: 'pendência', desfecho: null, objetivo: t.id, arco: g.id });
    ARC.observar(2, O, { questoes: Q, focoId: g.id }); expect(ARC.arco(g.id).perguntas.map((q) => q.id)).toEqual([1]); expect(ARC.arco(g.id).fase).toBe('complicacao');
    for (let c = 3; c <= 5; c++) ARC.observar(c, O, { questoes: Q });
    const a = ARC.arco(g.id); expect(a.estado).toBe('adormecido'); expect(a.pausa).toMatchObject({ desde: 5, fase: 'complicacao', perguntas: [1], estadoObjetivo: 'andamento' });
    expect(a.pausa.ultimo.para).toBe('complicacao'); expect(ARC.preserva(Q[0], O)).toBe(true); // pergunta de arco aberto não vence por prazo
    for (let c = 6; c <= 12; c++) ARC.observar(c, O, { questoes: Q }); expect(ARC.arco(g.id).fase).toBe('complicacao'); // dormindo, nada muda
    ARC.observar(13, O, { questoes: Q, focoId: g.id }); // volta a ser perseguido
    const b = ARC.arco(g.id); expect(b.estado).toBe('ativo'); expect(b.pausa).toBeNull();
    expect(b.retomadas).toEqual([{ desde: 5, em: 13, duracao: 8, fase: 'complicacao', faseAoVoltar: 'complicacao', faseMantida: true, perguntas: 1, preservadas: 1, respondidas: 0, perdidas: 0, estadoObjetivo: 'andamento' }]);
    expect(b.perguntas.map((q) => q.id)).toEqual([1]);
    // o desfecho do arco responde as perguntas que ele levava; arco fechado não preserva mais
    O.transicao(g, 'concluido', 14, 'achou o culpado'); const r = ARC.observar(14, O, { questoes: Q }); expect(r.fechadas).toEqual([{ questao: 1, desfecho: 'resolvida', arco: 'arco:' + g.id }]);
    expect(ARC.preserva(Q[0], O)).toBe(false);
    // na obra: arcos pausam e voltam na mesma fase, sem perder pergunta; pendência de arco aberto é adiada, não desistida
    const A = obra.arcosNarrativos; const ret = A.arcos.flatMap((x) => x.retomadas);
    expect(ret.length).toBeGreaterThan(2); for (const x of ret) { expect(x.faseMantida).toBe(true); expect(x.perdidas).toBe(0); expect(x.preservadas + x.respondidas).toBe(x.perguntas); }
    expect(ret.some((x) => x.perguntas > 0)).toBe(true);
    const qs = obra.redeAPI.questoes; const desistidas = qs.filter((q) => q.desfecho === 'abandonada');
    expect(desistidas.filter((q) => qs.some((y) => y.cap > q.fechou && y.pergunta === q.pergunta)).length).toBe(0); // ninguém "desiste" e volta a perseguir a mesma coisa
    expect(obra.capitulos.some((c) => /deixou para depois a ideia de|ficou guardada para outra hora/.test(c.texto))).toBe(true);
  });
});
