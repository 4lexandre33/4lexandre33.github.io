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

describe('MN-D04', () => {
  it('MN-D04 Rejeitar presença impossível e distinguir lembrança de ação no presente', () => {
    // obras reais (piloto, Ilhas de Sal e universo livre) não disparam nada
    for (const op of [{ semente: 'mn-d04', capitulos: 6, palavras: 800 }, { semente: 'mn-d04', capitulos: 6, palavras: 800, universo: 'ilhas-de-sal' }, { semente: 'mn-d04', capitulos: 4, palavras: 600, pacote: pacoteMaresDeVidro(M) }])
      expect(M.validarLinhaDoTempo([...M.escreverObra(op).nucleoAPI.eventos]).falhas).toEqual([]);
    const ev = (id, tipo, dia, m, extra = {}) => ({ id, tipo, agente: 'ana', instante: { dia, m }, efeitos: [], papeis: {}, ...extra });
    const rotas = { 'casa>porto': 60, 'porto>casa': 60 }; const V = () => M.criarValidadorTemporal({ tempoViagem: (a, b) => rotas[a + '>' + b] ?? null, idadeInicial: { ana: 5 } });
    // presença impossível: agir no porto estando em casa, sem mover
    let v = V(); expect(v.conferir(ev('e1', 'pegar', 1, 0, { local: 'casa' }))).toEqual([]);
    expect(v.conferir(ev('e2', 'abrir', 1, 5, { local: 'porto' }))[0]).toMatch(/presença impossível/);
    // viagem mais rápida que a rota é recusada; respeitando o tempo, passa e a ação no porto fica possível
    expect(v.conferir(ev('e3', 'mover', 1, 10, { local: 'porto' }))[0]).toMatch(/viagem impossível: casa → porto em 10, mínimo 60/);
    expect(v.conferir(ev('e4', 'mover', 1, 70, { local: 'porto' }))).toEqual([]); expect(v.conferir(ev('e5', 'abrir', 1, 75, { local: 'porto' }))).toEqual([]);
    // simultaneidade: mesma pessoa, mesmo instante, outro lugar
    v = V(); v.conferir(ev('s1', 'pegar', 2, 0, { local: 'casa' })); expect(v.verificar(ev('s2', 'abrir', 2, 0, { local: 'porto' })).join()).toMatch(/simultaneidade|presença impossível/);
    // relógio do presente não volta; a lembrança pode ter instante anterior, mas não muda o mundo
    v = V(); v.conferir(ev('r1', 'pegar', 5, 0, { local: 'casa' })); expect(v.conferir(ev('r2', 'abrir', 3, 0, { local: 'casa' }))[0]).toMatch(/relógio voltou/);
    expect(v.conferir(ev('r3', 'pegar', 1, 0, { local: 'porto', relato: 'lembranca' }))).toEqual([]); // lembrar do porto não é estar no porto
    expect(v.conferir(ev('r4', 'abrir', 5, 1, { local: 'casa' }))).toEqual([]); // e o presente continua em casa
    expect(v.conferir(ev('r5', 'morrer', 1, 0, { relato: 'flashback', efeitos: [{ tipo: 'fisico', sujeito: 'ana', objeto: 'vivo', valor: false }] }))[0]).toMatch(/flashback com efeito material/);
    // lesão e recuperação: cura no mesmo dia, sem meio, é rápida demais; com técnica declarada ou depois do prazo, passa
    v = V(); v.conferir(ev('f1', 'ferir', 1, 0, { agente: null, efeitos: [{ tipo: 'fisico', sujeito: 'bia', objeto: 'ferido', valor: true }] }));
    expect(v.verificar(ev('f2', 'curar', 1, 30, { papeis: { paciente: 'bia' } }))[0]).toMatch(/recuperação rápida/);
    expect(v.verificar(ev('f3', 'curar', 1, 30, { papeis: { paciente: 'bia', tecnica: 'reversa' } }))).toEqual([]); expect(v.verificar(ev('f4', 'curar', 3, 0, { papeis: { paciente: 'bia' } }))).toEqual([]);
    // idade física: criança de cinco anos (mesmo com vida anterior) não cumpre exigência de adulto
    v = V(); expect(v.conferir(ev('i1', 'assinar', 10, 0, { papeis: { idadeMinima: 18 } }))[0]).toMatch(/idade física 5\.0 abaixo da exigida \(18\)/); expect(v.idadeEm('ana', { dia: 365 * 13 })).toBe(18);
  }, 240000);
});

describe('MN-D05', () => {
  it('MN-D05 Item único não aparece duas vezes e técnica esgotada falha com motivo', () => {
    // obras reais conservam itens e recursos
    for (const op of [{ semente: 'mn-d05', capitulos: 6, palavras: 800 }, { semente: 'mn-d05', capitulos: 6, palavras: 800, universo: 'ilhas-de-sal' }]) { const c = M.conferirConservacao(M.escreverObra(op).nucleoAPI); expect(c.itens).toBeGreaterThan(3); expect(c.problemas).toEqual([]); }
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' } } }); const a = N.pers('A');
    // técnica com custo: paga enquanto há recurso; esgotada, é recusada com o motivo e o recurso não fica negativo
    N.emitir('mudar_estado', { objeto: a, atributo: 'energia', valor: 10 });
    expect(N.emitir('usar_tecnica', { agente: 'A', recurso: 'energia', custo: 6 })).toMatch(/^ev_/); expect(N.estado.estado[a].energia).toBe(4);
    expect(N.emitir('usar_tecnica', { agente: 'A', recurso: 'energia', custo: 6 })).toBeNull();
    expect(N.violacoes.at(-1)).toMatchObject({ tipo: 'usar_tecnica', falhas: ['recurso'], recusado: true }); expect(N.estado.estado[a].energia).toBe(4);
    // item único: uma moeda só tem um dono por vez; destruída, não pode ser pega de novo nem reaparecer
    const moeda = N.criarEntidade({ classe: 'objeto', nome: 'moeda', lugar: 'mesa' }); N.emitir('pegar', { agente: 'A', objeto: moeda }); expect(N.estado.posse[moeda]).toBe(a);
    N.emitir('pegar', { agente: 'B', objeto: moeda }); expect(Object.values(N.estado.posse).filter((x, i) => Object.keys(N.estado.posse)[i] === moeda)).toHaveLength(1); // passou de mão, não duplicou
    N.emitir('destruir', { agente: 'B', objeto: moeda }); expect(N.estado.estado[moeda]?.destruido).toBe(true);
    expect(N.emitir('pegar', { agente: 'A', objeto: moeda })).toBeNull(); expect(M.conferirConservacao(N).problemas).toEqual([]);
    // adulterar (devolver dono ao item destruído, recurso negativo) é apanhado
    N.estadoInterno.posse[moeda] = a; N.estadoInterno.estado[a].energia = -1;
    expect(M.conferirConservacao(N).problemas.map((p) => p.tipo).sort()).toEqual(['destruido_com_dono', 'recurso_negativo']);
  }, 240000);
});

describe('MN-D06', () => {
  it('MN-D06 Consequência vence uma vez mesmo depois de salvar ou repetir o lote', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' } } }); const emitir = (ev) => N.emitir(ev.tipo, ev.papeis);
    const causa = N.emitir('ferir', { paciente: 'B' }); const G = M.criarAgendaDiferida({ profundidadeMaxima: 1, porCausaMaxima: 3 });
    expect(G.agendar({ causa, chave: 'vinganca', vence: 5, evento: { tipo: 'mudar_relacao', papeis: { agente: 'B', paciente: 'A', delta: -3 } } }).estado).toBe('pendente');
    expect(G.agendar({ causa, chave: 'vinganca', vence: 9, evento: { tipo: 'mudar_relacao', papeis: {} } }).estado).toBe('ja_agendado'); // mesma causa e chave: um só
    expect(G.vencer(4, emitir)).toEqual([]); // antes do prazo nada acontece
    const salvo = JSON.parse(JSON.stringify(G.exportar())); // salvar antes do vencimento
    const venc = G.vencer(5, emitir); expect(venc).toEqual([`${causa}#vinganca`]); const n1 = N.eventos.filter((e) => e.papeis?.diferido).length; expect(n1).toBe(1);
    expect(G.vencer(5, emitir)).toEqual([]); expect(G.vencer(30, emitir)).toEqual([]); // repetir o lote ou avançar não emite de novo
    const salvo2 = JSON.parse(JSON.stringify(G.exportar())); const G2 = M.importarAgendaDiferida(salvo2); expect(G2.vencer(30, emitir)).toEqual([]); // retomado depois do vencimento
    expect(N.eventos.filter((e) => e.papeis?.diferido).length).toBe(1);
    // retomar do salvo de antes do vencimento num núcleo novo (outra sessão): vence uma vez lá
    const N2 = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' } } }); const G3 = M.importarAgendaDiferida(salvo);
    expect(G3.vencer(5, (ev) => N2.emitir(ev.tipo, ev.papeis))).toHaveLength(1); expect(G3.vencer(5, (ev) => N2.emitir(ev.tipo, ev.papeis))).toHaveLength(0);
    // cascata limitada por profundidade e por causa, com o motivo
    const id1 = `${causa}#vinganca`; expect(G.agendar({ causa: 'evx', chave: 'eco', vence: 6, evento: { tipo: 'pressao', papeis: {} }, de: id1 }).estado).toBe('pendente');
    expect(G.agendar({ causa: 'evy', chave: 'eco2', vence: 7, evento: { tipo: 'pressao', papeis: {} }, de: 'evx#eco' })).toMatchObject({ estado: 'recusado', motivo: expect.stringMatching(/profundidade 1/) });
    expect(G.agendar({ causa, chave: 'c3', vence: 8, evento: { tipo: 'pressao', papeis: {} } }).estado).toBe('pendente');
    expect(G.agendar({ causa, chave: 'c4', vence: 8, evento: { tipo: 'pressao', papeis: {} } })).toMatchObject({ estado: 'recusado', motivo: expect.stringMatching(/já gerou 3/) });
    // consequência impossível na hora do prazo fica frustrada, com registro, sem tentar de novo
    const Nm = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); Nm.emitir('morrer', { paciente: 'A' }); const Gm = M.criarAgendaDiferida();
    Gm.agendar({ causa: 'ev_m', chave: 'fuga', vence: 1, evento: { tipo: 'mover', papeis: { agente: 'A', local: 'porto' } } }); expect(Gm.vencer(1, (ev) => Nm.emitir(ev.tipo, ev.papeis))).toEqual([]);
    expect(Gm.item('ev_m#fuga').estado).toBe('frustrado'); expect(Gm.vencer(9, (ev) => Nm.emitir(ev.tipo, ev.papeis))).toEqual([]);
  });
});

describe('MN-D07', () => {
  it('MN-D07 Rejeição ou exceção restaura estado e RNG, revisão que muda ação recalcula efeitos', () => {
    // a transação por cena não muda a obra quando nada falha
    const op = { semente: 'mn-d07', capitulos: 3, palavras: 800 }; const ref = M.escreverObra(op);
    expect(M.escreverObra({ ...op, transacaoCena: true }).observabilidade.hashes).toEqual(ref.observabilidade.hashes);
    // exceção no meio da cena 1 do capítulo 2: o estado de todos os subsistemas e sorteios volta ao marco da cena
    for (const alvo of [{ cap: 2, cena: 1 }, { cap: 3, cena: 0 }]) {
      let e = null; try { M.escreverObra({ ...op, transacaoCena: true, _falharNaCena: alvo }); } catch (x) { e = x; }
      expect(e?.simulada, JSON.stringify(alvo)).toBe(true); expect(e.restaurado).toMatchObject(alvo);
      expect(e.restaurado.hashNaFalha).not.toBe(e.restaurado.hashMarco); // a cena mexeu no estado antes de cair
      expect(e.restaurado.hashDepois).toBe(e.restaurado.hashMarco); // e tudo voltou, inclusive os sorteios (estão no estado exportado)
    }
    // rejeição de candidato já não deixa rastro (núcleo transacional): descartar devolve o estado
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); const antes = JSON.stringify(N.estado); N.emitir('ferir', { paciente: 'A' }, { transacional: true }); N.descartar(); expect(JSON.stringify(N.estado)).toBe(antes);
    // revisão que muda a ação: o evento pendente antigo é descartado e o novo é emitido e confirmado (efeitos recalculados)
    const Nr = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); const faca = Nr.criarEntidade({ classe: 'objeto', nome: 'faca', lugar: 'casa' }); const chave = Nr.criarEntidade({ classe: 'objeto', nome: 'chave', lugar: 'casa' });
    const rasc = (obj, texto) => ({ texto, eventos: [['pegar', { agente: 'A', objeto: obj }]] }); const emitirEventos = (n, r) => { for (const [t, p] of r.eventos) n.emitir(t, p, { transacional: true }); };
    const validar = (t) => ({ contradicoes: /faca/.test(t) ? ['a faca não podia estar ali'] : [] });
    const r = M.revisarEConfirmar({ nucleo: Nr, rascunho: rasc(faca, 'Ana pegou a faca.'), emitirEventos, validar, revisar: () => ({ rascunho: rasc(chave, 'Ana pegou a chave.') }) });
    expect(r.estado).toBe('confirmado'); expect(r.texto).toBe('Ana pegou a chave.'); expect(r.rodadas.some((x) => x.acaoMudou)).toBe(true);
    expect(Nr.estado.posse[chave]).toBe(Nr.pers('A')); expect(Nr.estado.posse[faca]).toBeUndefined();
  }, 240000);
});

describe('MN-D08', () => {
  it('MN-D08 Mares de Vidro retoma no capítulo seguinte com hashes e eventos iguais', async () => {
    const op = { semente: 'mn-d08', capitulos: 6, palavras: 1200, pacote: pacoteMaresDeVidro(M) };
    const sig = (evs) => evs.map((e) => [e.id, e.tipo, JSON.stringify(e.efeitos)].join('|'));
    for (const K of [1, 3, 5]) {
      let ck; const evA = []; const a = M.escreverObra({ ...op, checkpointACada: K, aoCheckpoint: (c) => { if (c.meta.capitulo === K) ck = JSON.parse(JSON.stringify(c)); }, aoEventosDoCapitulo: (n, e) => { if (n > K) evA.push(...e); } });
      const evB = []; const b = M.escreverObra({ ...op, retomar: ck, aoEventosDoCapitulo: (n, e) => evB.push(...e) });
      expect(b.observabilidade.retomadaEm).toBe(K); expect(b.capitulos).toHaveLength(6); // a obra inteira, como no piloto
      expect(b.capitulos.map((c) => M.hashTexto(c.texto))).toEqual(a.capitulos.map((c) => M.hashTexto(c.texto)));
      expect(sig(evB)).toEqual(sig(evA)); expect(evB.length).toBeGreaterThan(0); // mesmos eventos depois da retomada
    }
    // a mesma recusa do piloto para outra configuração, e ramo novo aceito
    let ck; M.escreverObra({ ...op, checkpointACada: 2, aoCheckpoint: (c) => { if (c.meta.capitulo === 2) ck = JSON.parse(JSON.stringify(c)); } });
    expect(() => M.escreverObra({ ...op, semente: 'outra', retomar: ck })).toThrow(/retomada recusada: semente/); expect(M.escreverObra({ ...op, semente: 'outra', ramo: 'b', retomar: ck }).observabilidade.ramificadoDe).toMatchObject({ campos: ['semente'] });
    // a execução durável vale para o genérico: lote com processo morto retoma igual (mesmo caminho do piloto)
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { gerarObra } = await import('../../engine/src/obra.js');
    const dir = mkdtempSync(join(tmpdir(), 'mn-d08-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite'));
    await expect(M.gerarLoteDuravel(op, { A, dir, obra: 'm', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo, aoEtapa: (e) => { if (e === 'eventos') throw new Error('queda'); } })).rejects.toThrow('queda');
    let r; do { r = await M.gerarLoteDuravel(op, { A, dir, obra: 'm', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo }); } while (!r.fim);
    const ref = M.escreverObra(op); for (let n = 1; n <= 6; n++) expect(M.hashTexto((await A.get('capitulos', `m@principal:${String(n).padStart(9, '0')}`)).texto)).toBe(M.hashTexto(ref.capitulos[n - 1].texto));
    await A.fechar();
  }, 300000);
});

describe('MN-D09', () => {
  it('MN-D09 Mudança no capítulo 3 aponta primeira cena afetada e preserva ramo anterior', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-d09-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, tipo, cap, cena, quem, causas = [], efeitos = []) => ({ id, tipo, instante: { cap, cena }, participantes: quem.map((q) => ({ id: q })), causas, efeitos });
    await D.anexar('o', 'principal', [ev('e1', 'chegar', 1, 0, ['lara']), ev('e2', 'conhecer', 2, 1, ['lara', 'rui'], ['e1']),
      ev('e3', 'resgatar', 3, 2, ['ana', 'rui'], ['e2'], [{ tipo: 'estado', sujeito: 'rui', objeto: 'salvo', valor: true }]), ev('e4', 'viver', 3, 3, ['lara']),
      ev('e5', 'agradecer', 4, 0, ['rui', 'ana'], [{ id: 'e3', tipo: 'efeito' }]), ev('e6', 'casar', 6, 1, ['rui', 'ana'], ['e5'])]);
    // cânone validado no registro confirmado (diário), não em memória
    const marcos = [{ id: 'resgate', tipo: 'resgatar', participantes: ['ana', 'rui'], resultadoEsperado: { sujeito: 'rui', atributo: 'salvo', valor: true }, janela: { cap: 2, ate: 4 } }, { id: 'duelo', tipo: 'lutar', participantes: ['ana'], janela: { cap: 5, ate: 5 } }];
    expect(await M.validarCanoneNoDiario(D, 'o', 'principal', marcos, { capAtual: 6 })).toEqual([{ id: 'resgate', estado: 'confirmado', evidencia: 'e3', pos: 3 }, { id: 'duelo', estado: 'nao-aconteceu', evidencia: null, pos: null }]);
    // retcon no capítulo 3: o resgate muda; a primeira cena afetada é a do próprio resgate (cap 3, cena 2), e os dependentes são e5 e e6 — e4 não depende
    const imp = await M.impactoDeRetcon(D, 'o', 'principal', 'e3'); expect(imp.primeiraCenaAfetada).toEqual({ evento: 'e3', cap: 3, cena: 2 }); expect(imp.afetados.map((x) => x.id)).toEqual(['e3', 'e5', 'e6']); expect(imp.dependentes).toBe(2);
    // aplicar: novo ramo diverge antes do evento mudado; o ramo anterior fica igual
    const antes = (await D.eventos('o', 'principal')).map((e) => e.id); const r = await M.aplicarRetcon(D, 'o', 'principal', 'e3', ev(undefined, 'resgatar', 3, 2, ['ana', 'rui'], ['e2'], [{ tipo: 'estado', sujeito: 'rui', objeto: 'salvo', valor: false }]), { novoRamo: 'sem-resgate' });
    expect(r).toMatchObject({ novoRamo: 'sem-resgate', preservado: 'principal' }); expect((await D.eventos('o', 'principal')).map((e) => e.id)).toEqual(antes);
    expect((await D.eventos('o', 'sem-resgate')).map((e) => e.id)).toEqual(['e1', 'e2', 'e3~retcon']);
    expect((await M.validarCanoneNoDiario(D, 'o', 'sem-resgate', marcos, { capAtual: 6 }))[0].estado).toBe('tipo-sem-resultado'); // no ramo novo o resgate falhou
    await expect(M.impactoDeRetcon(D, 'o', 'principal', 'nao-existe')).rejects.toMatchObject({ codigo: 'ORFA' }); await A.fechar();
  });
});
