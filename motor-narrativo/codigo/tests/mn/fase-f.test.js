// Programa MN · fase F (planejamento e personagens)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-F', () => {
  it('MN-F01 Planejador explica quando metas são incompatíveis sem inventar saída', () => {
    // final do caso Lara: irmão encontrado, dívida do barco paga, Lara escolhe se revela a origem
    const F = (o) => M.criarFinalAutoral({ final: [{ sujeito: 'irmao', predicado: 'encontrado' }, { sujeito: 'barco', predicado: 'divida_paga' }], derrota: [{ sujeito: 'lara', predicado: 'vivo', valor: false }],
      limites: [{ sujeito: 'caetano', predicado: 'vivo', valor: false, motivo: 'o autor não quer a morte de Caetano' }], irreversiveis: [{ predicado: 'vivo', de: false, para: true, motivo: 'sem ressurreição neste universo' }], ...o });
    expect(F().compatibilidade()).toEqual({ compativel: true, conflitos: [] });
    // incompatível: final que exige o que o limite proíbe, final contraditório, final que é derrota — com a explicação, sem saída inventada
    const c1 = F({ final: [{ sujeito: 'caetano', predicado: 'vivo', valor: false }] }).compatibilidade(); expect(c1.compativel).toBe(false);
    expect(c1.conflitos[0]).toMatchObject({ tipo: 'final_proibido', explicacao: expect.stringMatching(/o autor não quer a morte de Caetano/) });
    const c2 = F({ final: [{ sujeito: 'irmao', predicado: 'encontrado' }, { sujeito: 'irmao', predicado: 'encontrado', valor: false }] }).compatibilidade(); expect(c2.conflitos[0].tipo).toBe('final_contraditorio');
    const c3 = F({ final: [{ sujeito: 'lara', predicado: 'vivo', valor: false }] }).compatibilidade(); expect(c3.conflitos.map((c) => c.tipo)).toEqual(expect.arrayContaining(['final_e_derrota']));
    // num estado do mundo: pendente enquanto possível; impossível quando exige desfazer o irreversível
    const estado = (mundo) => (s, p) => mundo[`${s}.${p}`];
    const vivo = F({ final: [{ sujeito: 'irmao', predicado: 'vivo' }] });
    expect(vivo.avaliar(estado({ 'irmao.vivo': true })).viavel).toBe(true);
    const r = vivo.avaliar(estado({ 'irmao.vivo': false, 'lara.vivo': true }));
    expect(r.viavel).toBe(false); expect(r.finais[0].situacao).toBe('impossivel'); expect(r.diagnostico[0]).toMatch(/sem ressurreição neste universo/);
    // derrota e limite violado entram no diagnóstico; nenhuma condição nova aparece como "solução"
    const r2 = F().avaliar(estado({ 'lara.vivo': false, 'caetano.vivo': false }));
    expect(r2.viavel).toBe(false); expect(r2.diagnostico).toEqual(expect.arrayContaining([expect.stringMatching(/derrota já aconteceu/), expect.stringMatching(/limite autoral violado/)]));
    expect(r2.finais.map((f) => f.condicao)).toEqual(F().final); // o plano não inventou metas
    // estado em que tudo vale: final cumprido
    expect(F().avaliar(estado({ 'irmao.encontrado': true, 'barco.divida_paga': true, 'lara.vivo': true })).finais.every((f) => f.situacao === 'cumprida')).toBe(true);
  });
});

describe('MN-F02', () => {
  it('MN-F02 Cada cena serve objetivo rastreável e horizonte distante aceita alternativas', () => {
    const finais = [{ id: 'irmao', descricao: 'encontrar o irmão' }, { id: 'divida', descricao: 'pagar a dívida do barco' }];
    const P = M.criarPlanoHierarquico({ capitulos: 1000, porVolume: 100, porArco: 20, condicoesFinais: finais, horizonte: 5 });
    expect(P.volumes).toHaveLength(10); expect(P.arcos).toHaveLength(50);
    // horizonte próximo: capítulos 1–5 detalhados, seis cenas cada, cada cena com a mudança dramática e a cadeia até o final
    for (let c = 1; c <= 5; c++) { const cap = P.capitulo(c); expect(cap.cenas).toHaveLength(6);
      for (const s of cap.cenas) { expect(s.mudanca).toBeTruthy(); const cad = P.cadeia(s.id); expect(cad[0]).toBe(s.id + ':obj'); expect(['irmao', 'divida']).toContain(cad.at(-1)); expect(cad).toHaveLength(5); } } /* cena → capítulo → arco → volume → condição final */
    expect(P.capitulo(6)).toBeNull(); // além do horizonte, nada de cena fixa
    // horizonte distante: cada arco com pelo menos dois caminhos e sem caminho escolhido
    const longe = P.distantes(); expect(longe.length).toBe(49); for (const a of longe) { expect(a.alternativas.length).toBeGreaterThanOrEqual(2); expect(new Set(a.alternativas).size).toBe(2); expect(a.detalhe).toBeNull(); }
    // avançar: os próximos capítulos ganham cenas; o arco que entra no horizonte escolhe um caminho; os de depois continuam abertos
    P.avancar(19); expect(P.capitulo(23)).not.toBeNull(); expect(P.arcos[1].detalhe).toMatchObject({ caminho: P.arcos[1].alternativas[0], escolhidoNoCapitulo: 21 }); expect(P.arcos[5].detalhe).toBeNull();
    expect(P.horizonte()).toEqual({ de: 19, ate: 23 });
    // cada volume serve a uma condição do final, alternando entre as duas
    expect(P.volumes.map((v) => v.objetivo.serve).slice(0, 4)).toEqual(['irmao', 'divida', 'irmao', 'divida']);
  });
});

describe('MN-F03', () => {
  it('MN-F03 Dois agentes com informação diferente escolhem planos explicáveis', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } }, epistemicaEstrita: true });
    for (const p of ['A', 'B']) N.emitir('mudar_estado', { objeto: N.pers(p), atributo: 'dinheiro', valor: 3 });
    const molde = M.criarClasseDePersonagem('ladra', { valores: { liberdade: 80, seguranca: 50 }, autocontrole: 50 });
    const fa = molde.instanciar('ana'); const fb = molde.instanciar('bia');
    // só Ana sabe da passagem secreta e do guarda corrupto; Bia não sabe de nada
    N.emitir('saber', { agente: 'A', fato: 'passagem_secreta_ate_mapa' }); N.emitir('saber', { agente: 'A', fato: 'guarda_de_mapa_aceita_suborno' });
    const obj = { tipo: 'obter', alvo: 'mapa' }; const a = M.gerarAlternativas(N, 'A', fa, obj); const b = M.gerarAlternativas(N, 'B', fb, obj);
    expect(a.geradas).toEqual(expect.arrayContaining(['pegar mapa pela passagem secreta', 'subornar o guarda de mapa'])); expect(a.naoConsiderou).toEqual([]);
    expect(b.geradas).not.toContain('pegar mapa pela passagem secreta'); expect(b.naoConsiderou.map((x) => [x.maneira, x.premissa])).toEqual([['subornar o guarda de mapa', 'guarda_de_mapa_aceita_suborno'], ['pegar mapa pela passagem secreta', 'passagem_secreta_ate_mapa']]);
    // planos diferentes e explicáveis: Ana usa o que sabe; Bia escolhe entre o que pode pensar
    expect(a.plano.maneira).toBe('pegar mapa pela passagem secreta'); expect(a.plano.sustentadaPor).toBe('passagem_secreta_ate_mapa'); expect(a.plano.conta.ganhos.length).toBeGreaterThan(0);
    expect(b.plano.maneira).not.toBe(a.plano.maneira); expect(b.plano.sustentadaPor).toBeNull(); expect(b.infactiveis.map((x) => x.acao)).toContain('comprar mapa'); // sem dinheiro: gerada, mas infactível
    // custo conta: com dinheiro suficiente Bia passa a poder comprar, e a conta explica por quê
    N.emitir('mudar_estado', { objeto: N.pers('B'), atributo: 'dinheiro', valor: 9 }); const b2 = M.gerarAlternativas(N, 'B', fb, obj); expect(b2.factiveis.map((x) => x.acao)).toContain('comprar mapa');
    // intenção assumida soma bônus declarado e pode decidir
    const fi = molde.instanciar('bia2', { intencoes: ['esperar'] }); const bi = M.gerarAlternativas(N, 'B', fi, obj, { bonusIntencao: 50 }); expect(bi.plano).toMatchObject({ maneira: 'esperar uma chance de ter mapa', intencao: true });
    // objetivo sem maneiras no catálogo: nenhum plano, sem inventar
    expect(M.gerarAlternativas(N, 'A', fa, { tipo: 'voar', alvo: 'lua' }).plano).toBeNull();
  });
});

describe('MN-F05', () => {
  it('MN-F05 Perder chave força plano alternativo sem recolocar chave por conveniência', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } });
    N.registrarAcao('ir_ao_cofre', { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] }); N.registrarAcao('destrancar', { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] }); N.registrarAcao('arrombar', { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] }); N.registrarAcao('buscar_ferramenta', { pre: [], efe: [] });
    for (const p of ['L', 'O']) N.emitir('mover', { agente: p, local: 'sala' }); N.emitir('pegar', { agente: 'L', objeto: { lugar: 'sala', nome: 'chave' } }); N.emitir('pegar', { agente: 'L', objeto: { lugar: 'sala', nome: 'pe_de_cabra' } });
    const chave = N.acharEntidade('chave') ?? Object.keys(N.estado.posse).find((k) => N.entidadePorId(k)?.nome === 'chave'); const pe = Object.keys(N.estado.posse).find((k) => N.entidadePorId(k)?.nome === 'pe_de_cabra');
    const caminhos = [{ nome: 'com a chave', custo: 1, requer: [{ tipo: 'possui', objeto: chave }], passos: [{ tipo: 'ir_ao_cofre', papeis: {} }, { tipo: 'destrancar', papeis: {} }] },
      { nome: 'arrombando', custo: 3, requer: [{ tipo: 'possui', objeto: pe }], passos: [{ tipo: 'ir_ao_cofre', papeis: {} }, { tipo: 'buscar_ferramenta', papeis: {} }, { tipo: 'arrombar', papeis: {} }] }];
    const P = M.criarPlanejadorCausal(N); expect(P.planejar('L', caminhos).caminho).toBe('com a chave');
    // no meio do plano, Orestes pega a chave (evento de outro personagem, não do plano)
    const r = P.executar('L', caminhos, { entrePassos: (plano, i) => { if (plano.caminho === 'com a chave' && i === 0) { N.emitir('largar', { agente: 'L', objeto: chave }); N.emitir('pegar', { agente: 'O', objeto: chave }); } } });
    expect(r.ok).toBe(true); expect(r.caminho).toBe('arrombando'); expect(r.tentados).toEqual(['com a chave', 'arrombando']);
    const am = r.log.find((x) => x.ameaca); expect(am.ameaca[0].motivo).toMatch(/já não está com L/);
    // a chave não volta por conveniência: continua com Orestes; o plano só emitiu eventos da própria Lara
    expect(N.estado.posse[chave]).toBe(N.pers('O')); expect(r.log.filter((x) => x.evento).every((x) => N.eventoPorId(x.evento).papeis.agente === N.pers('L'))).toBe(true);
    expect(r.log.filter((x) => x.evento).map((x) => x.passo)).toEqual(['ir_ao_cofre', 'ir_ao_cofre', 'buscar_ferramenta', 'arrombar']);
    // sem nenhum caminho viável, falha honesta
    N.emitir('largar', { agente: 'L', objeto: pe }); N.emitir('pegar', { agente: 'O', objeto: pe }); expect(P.executar('L', caminhos)).toMatchObject({ ok: false, motivo: 'nenhum caminho viável' });
  });
});

describe('MN-F04', () => {
  it('MN-F04 Duas facções disputam um recurso e resultado afeta ambas', () => {
    const N = M.criarNucleo({ personagens: { G: { nome: 'Guilda do Cais' }, P: { nome: 'Prefeitura' }, L: { nome: 'Lara' } } });
    N.emitir('mudar_estado', { objeto: N.pers('G'), atributo: 'forca', valor: 6 }); N.emitir('mudar_estado', { objeto: N.pers('P'), atributo: 'forca', valor: 4 });
    const planos = [{ id: 'p1', agente: 'G', recurso: 'farol', de: 3, ate: 6 }, { id: 'p2', agente: 'P', recurso: 'farol', de: 5, ate: 9 }, { id: 'p3', agente: 'L', recurso: 'barco', de: 1, ate: 9 }, { id: 'p4', agente: 'G', recurso: 'farol', de: 1, ate: 2 }];
    expect(M.detectarConflitosDePlanos(planos)).toEqual([{ recurso: 'farol', entre: ['G', 'P'], planos: ['p1', 'p2'] }]); // períodos sem sobreposição e recursos diferentes não conflitam
    const r = M.resolverDisputa(N, { recurso: 'farol', lados: ['G', 'P'] }); const est = (q, k) => N.estado.estado[N.pers(q)][k];
    expect(r).toMatchObject({ vencedor: 'G', perdedor: 'P', desempate: false });
    // o resultado afeta os dois: um ganha o farol e paga a luta, o outro perde força; a relação piora dos dois lados
    expect(est('G', 'farol')).toBe(1); expect(est('G', 'forca')).toBe(5); expect(est('P', 'forca')).toBe(2); expect(est('P', 'farol')).toBeUndefined();
    expect(N.relacaoDe('P', 'G', 'afeto')).toBe(-30); expect(N.relacaoDe('G', 'P', 'afeto')).toBe(-10); for (const e of r.efeitos) expect(N.eventoPorId(e).causas).toContain(r.confronto); expect(N.eventoPorId(r.confronto).tipo).toBe('agir_fora_de_cena');
    // empate: decidido por sorteio determinístico da semente (mesma semente, mesmo resultado)
    const empate = (sem) => { const K = M.criarNucleo({ personagens: { G: { nome: 'G' }, P: { nome: 'P' } } }); for (const q of ['G', 'P']) K.emitir('mudar_estado', { objeto: K.pers(q), atributo: 'forca', valor: 3 }); return M.resolverDisputa(K, { recurso: 'farol', lados: ['G', 'P'], semente: sem }); };
    expect(empate('a').desempate).toBe(true); expect(empate('a').vencedor).toBe(empate('a').vencedor); expect(new Set(['a', 'b', 'c', 'd', 'e', 'f'].map((s) => empate(s).vencedor)).size).toBe(2);
  });
});

describe('MN-F06', () => {
  it('MN-F06 Objetivo impossível produz falha dramática, adiamento justificado ou diagnóstico', () => {
    const base = () => { const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' } } }); N.emitir('mover', { agente: 'L', local: 'casa' });
      N.registrarAcao('trocar_por_mapa', { pre: [{ tipo: 'recurso', sujeito: '$agente', objeto: 'moedas', valor: 3 }], efe: [] }); N.registrarAcao('copiar_mapa', { pre: [{ tipo: 'recurso', sujeito: '$agente', objeto: 'tinta', valor: 1 }], efe: [] }); return N; };
    const metodos = { 'obter mapa': [{ nome: 'comprar', custo: 1, subtarefas: [{ op: 'mover', papeis: { local: 'feira' } }, { op: 'trocar_por_mapa', papeis: {} }] }, { nome: 'copiar', custo: 2, subtarefas: [{ op: 'copiar_mapa', papeis: {} }] }] };
    // falha dramática: foi à feira (aconteceu), mas sem moedas nem tinta nenhum método fecha → consequência ligada ao que aconteceu
    const N1 = base(); const f = M.tentarObjetivo(N1, M.criarHTN(N1, metodos), 'L', 'obter mapa', { custoDaFalha: 'o dia perdido' });
    expect(f.resultado).toBe('falha-dramatica'); expect(N1.eventoPorId(f.evento)).toMatchObject({ tipo: 'consequencia', intencao: 'falha dramática: obter mapa' }); expect(N1.eventoPorId(f.evento).causas).toEqual(f.passos); expect(f.passos.length).toBe(1);
    // adiamento: nada pode começar ainda (sem moedas nem tinta e o método de compra começa pelo trocar), mas a tinta chega no capítulo 5
    const N2 = base(); const m2 = { 'obter mapa': [{ nome: 'copiar', subtarefas: [{ op: 'copiar_mapa', papeis: {} }] }] };
    const a = M.tentarObjetivo(N2, M.criarHTN(N2, m2), 'L', 'obter mapa', { quandoPossivel: { quando: { cap: 5 }, porque: 'a tinta chega com o barco do capítulo 5' } });
    expect(a).toMatchObject({ resultado: 'adiado', ate: { cap: 5 } }); expect(a.motivo).toMatch(/tinta chega/); expect(N2.eventos.filter((e) => e.tipo === 'consequencia')).toEqual([]);
    // diagnóstico: objetivo sem método, ou busca estourada
    const N3 = base(); expect(M.tentarObjetivo(N3, M.criarHTN(N3, metodos), 'L', 'voar até a lua')).toMatchObject({ resultado: 'diagnostico', motivo: expect.stringMatching(/nenhum método/) });
    expect(M.tentarObjetivo(N3, M.criarHTN(N3, { a: [{ nome: 'x', subtarefas: ['a'] }] }, { limite: 10 }), 'L', 'a', { quandoPossivel: { quando: { cap: 9 }, porque: 'x' } }).resultado).toBe('diagnostico');
    // nada foi inventado: Lara continua sem moedas e sem tinta
    for (const N of [N1, N2, N3]) expect(N.estado.estado?.[N.pers('L')]?.moedas ?? 0).toBe(0);
    // com recurso, cumpre normalmente
    const N4 = base(); N4.emitir('mudar_estado', { objeto: N4.pers('L'), atributo: 'moedas', valor: 5 }); expect(M.tentarObjetivo(N4, M.criarHTN(N4, metodos), 'L', 'obter mapa').resultado).toBe('cumprido');
  });
});

describe('MN-F07', () => {
  it('MN-F07 Aquisição exige treino ou evento autorizado e mantém limitações anteriores', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, V: { nome: 'Velho' } } }); N.registrarAcao('pacto', { pre: [], efe: [] }); N.registrarAcao('cura_milagrosa', { pre: [], efe: [] });
    const P = M.criarProgressaoDePoder(N, { treinoNecessario: 100, eventosAutorizados: ['pacto'] });
    P.limitar('L', 'não enxerga no escuro', { cap: 1, removivelPor: 'cura_milagrosa' }); P.limitar('L', 'medo de altura', { cap: 1 });
    // do nada, não
    expect(P.adquirir('L', 'respirar debaixo d\'água', { via: 'sorte', cap: 2 }).ok).toBe(false);
    // treino insuficiente, depois suficiente
    P.treinar('L', 'nadar fundo', 60, 2); expect(P.adquirir('L', 'nadar fundo', { via: 'treino', cap: 3 })).toMatchObject({ ok: false, motivo: 'treino insuficiente: 60 de 100 horas' });
    P.treinar('L', 'nadar fundo', 50, 5); const t = P.adquirir('L', 'nadar fundo', { via: 'treino', cap: 6 }); expect(t.ok).toBe(true); expect(t.limitacoesMantidas).toEqual(['não enxerga no escuro', 'medo de altura']);
    // evento: só os autorizados dão poder
    const milagre = N.emitir('cura_milagrosa', { agente: 'V', paciente: 'L' }); expect(P.adquirir('L', 'voar', { via: 'evento', evento: milagre, cap: 7 }).motivo).toMatch(/não autorizado/);
    const pacto = N.emitir('pacto', { agente: 'L', paciente: 'V' }); expect(P.adquirir('L', 'ver espíritos', { via: 'evento', evento: pacto, cap: 8 }).ok).toBe(true);
    // limitações anteriores continuam; só saem pelo evento próprio; a permanente não sai
    expect(P.ver('L').limitacoes).toEqual(['não enxerga no escuro', 'medo de altura']);
    expect(P.removerLimitacao('L', 'medo de altura', { evento: pacto, cap: 9 }).motivo).toMatch(/nenhum \(permanente\)/);
    expect(P.removerLimitacao('L', 'não enxerga no escuro', { evento: pacto, cap: 9 }).ok).toBe(false); expect(P.removerLimitacao('L', 'não enxerga no escuro', { evento: milagre, cap: 9 }).ok).toBe(true);
    // consequência irreversível
    P.marcarIrreversivel('L', 'pacto com o Velho', { cap: 8, evento: pacto }); expect(P.desfazer('L', 'pacto com o Velho')).toEqual({ ok: false, motivo: 'pacto com o Velho é irreversível (capítulo 8)' });
    expect(P.ver('L').habilidades).toEqual(['nadar fundo', 'ver espíritos']); expect(P.ver('L').historico.map((h) => h.tipo)).toContain('irreversivel');
  });
});

describe('MN-F08', () => {
  it('MN-F08 Após 50 capítulos de ausência, retorno respeita agenda e idade', () => {
    const T = M.criarSubtramas(); T.subtrama('ilha', { elenco: ['caetano'] }); T.subtrama('cais', { elenco: ['lara'] });
    T.personagem('caetano', { idade: 30, local: 'porto', cap: 10, capitulosPorAno: 12, agenda: [{ o: 'casar com Rita', cap: 30, local: 'vila' }, { o: 'mudar para a ilha', cap: 45, local: 'ilha' }], efeitos: [{ atributo: 'casado', delta: 1, cap: 30 }, { atributo: 'filhos', delta: 1, cap: 52 }] });
    T.sair('caetano', 10); for (let c = 11; c <= 59; c++) T.avancarPrincipal(c); // a história segue com outros por 50 capítulos
    const v = T.voltar('caetano', 60); expect(v.ausente).toBe(50); expect(v.idade).toBe(+(30 + 50 / 12).toFixed(4)); expect(v.local).toBe('ilha'); expect(v.estado).toEqual({ casado: 1, filhos: 1 });
    expect(v.agenda.every((a) => a.feito)).toBe(true);
    // a subtrama da ilha, parada desde o 0, é sincronizada com o relógio principal ao ser retomada
    expect(T.retomarSubtrama('ilha')).toEqual({ id: 'ilha', sincronizada: true, avancouCapitulos: 60 });
    // cena de reencontro que o trate como antes é recusada; a que respeita a ausência passa
    expect(T.conferirReencontro('caetano', { idade: 30, local: 'porto', estado: { casado: 0 } })).toEqual(['idade: a cena diz 30, caetano tem 34', 'lugar: a cena diz porto, caetano está em ilha', 'casado: a cena diz 0, o estado é 1']);
    expect(T.conferirReencontro('caetano', { idade: 34, local: 'ilha', estado: { casado: 1, filhos: 1 } })).toEqual([]);
  });
});

describe('MN-F09', () => {
  it('MN-F09 Cada obrigação final foi paga, transferida ou abandonada com justificativa', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-f09-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' } } }); const I = M.criarInformacaoDoLeitor(N);
    for (const [id, dev] of [['barco', 'caetano'], ['moedas', 'orestes'], ['carta', 'rita'], ['segredo', 'nadia']]) await M.abrirObrigacao(D, 'o', 'principal', { id, devedor: dev, credor: 'lara', objeto: id, cap: 2 });
    I.abrirPergunta('quem-mandou', { cap: 3, respostas: ['o_prefeito_mandou'] });
    let r = await M.auditarEncerramento(D, 'o', 'principal', { cap: 30, leitor: I }); expect(r.aceito).toBe(false); expect(r.pendencias.map((p) => p.id)).toEqual(['barco', 'moedas', 'carta', 'segredo', 'quem-mandou']);
    // resolve: paga, transfere (e a nova obrigação também precisa ser resolvida), abandona com justificativa; sem justificativa não vale
    expect(await M.pagarObrigacao(D, 'o', 'principal', 'barco', { cap: 20 })).toMatchObject({ estado: 'paga' });
    const t = await M.transferirObrigacao(D, 'o', 'principal', 'moedas', { para: 'tome', cap: 21, motivo: 'Orestes morreu; o irmão herdou a dívida' }); expect(t.estado).toBe('transferida');
    expect(await M.abandonarObrigacao(D, 'o', 'principal', 'carta', { cap: 22, justificativa: '' })).toMatchObject({ estado: 'recusado' });
    expect((await M.abandonarObrigacao(D, 'o', 'principal', 'carta', { cap: 22, justificativa: 'Rita foi embora e Lara desistiu da carta' })).estado).toBe('abandonada');
    r = await M.auditarEncerramento(D, 'o', 'principal', { cap: 30, leitor: I }); expect(r.pendencias.map((p) => p.id)).toEqual(['segredo', t.nova, 'quem-mandou']); // a transferida gerou obrigação nova, ainda aberta
    await M.pagarObrigacao(D, 'o', 'principal', 'segredo', { cap: 25 }); await M.pagarObrigacao(D, 'o', 'principal', t.nova, { cap: 26 }); I.revelarAoLeitor('o_prefeito_mandou', { cap: 28 });
    r = await M.auditarEncerramento(D, 'o', 'principal', { cap: 30, leitor: I }); expect(r.aceito).toBe(true);
    expect(r.obrigacoes.map((o) => [o.id, o.situacao])).toEqual([['barco', 'paga'], ['moedas', 'transferida'], ['carta', 'abandonada'], ['segredo', 'paga'], [t.nova, 'paga']]);
    expect(r.obrigacoes.find((o) => o.id === 'carta').justificativa).toMatch(/desistiu/); expect(r.obrigacoes.find((o) => o.id === 'moedas').motivo).toMatch(/herdou/);
    // fechar só o volume 1 (até o capítulo 10): obrigações abertas depois não contam
    await M.abrirObrigacao(D, 'o', 'principal', { id: 'novo', devedor: 'x', credor: 'y', objeto: 'z', cap: 40 }); expect((await M.auditarEncerramento(D, 'o', 'principal', { cap: 41, ate: 10 })).aceito).toBe(true); await A.fechar();
  });
});
