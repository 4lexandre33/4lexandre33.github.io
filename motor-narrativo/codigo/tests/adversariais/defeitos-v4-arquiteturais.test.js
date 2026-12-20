// P00-D · reprodução dos defeitos arquiteturais BUG-020…036. `it.fails` = defeito ainda presente (o teste afirma o
// comportamento correto e falha hoje). Quando um defeito for corrigido, troque `it.fails` por `it` e registre a evidência.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
const obra = M.escreverObra({ capitulos: 2, semente: 'arq', palavras: 1000 });
describe('defeitos arquiteturais v4.0', () => {
  it('BUG-020 revisão reconcilia eventos das frases que corta ou troca', async () => {
    // v4.58: a revisão corre depois de confirmar os eventos; ela não apaga a última frase que conta um acontecimento e
    // desfaz a troca de texto que contradiga o evento da frase
    expect(obra.critica.revisao.reconciliados).toBeDefined(); expect(obra.critica.revisao.reconciliados.perdidos).toBe(0);
    const { revisarCapitulo } = await import('../../engine/src/revisao.js'); const montar = (fs) => fs.map((f) => f.texto).join(' ');
    const enche = (n, d = 0) => Array.from({ length: n }, (_, i) => ({ texto: `A frase de enchimento número ${i + d} fala de coisas variadas ${'abcdefghij'[i % 10]}${i + d}.`, tipo: 'descricao' }));
    // 1. frase repetida (redundância) que é a única a contar o evento e1: na v4.57 era apagada e e1 ficava sem frase
    const dup = 'O vento passou devagar pela varanda vazia da casa.';
    const f1 = [...enche(30), { texto: dup, tipo: 'acao', quem: 'G' }, ...enche(2, 30), { texto: dup, tipo: 'acao', quem: 'G', ev: ['e1'], evOrigem: 'plano' }, ...enche(28, 32)];
    const r1 = revisarCapitulo({ numero: 1, titulo: 'T', frases: f1, texto: '' }, { montar, eventoDe: () => ({ tipo: 'pegar', objetoNome: 'copo' }) });
    expect(r1.frases.some((f) => (f.ev || []).includes('e1'))).toBe(true); expect(r1.eventosPerdidos).toEqual([]);
    expect(r1.reconciliados).toContainEqual(expect.objectContaining({ op: 'remover', eventos: ['e1'], acao: 'mantida' }));
    // 2. troca de texto (correferência na abertura de cena) que contradiz o evento da frase: desfeita
    const f2 = [...enche(10), { texto: '◇◇◇', tipo: 'quebra' }, { texto: 'Ele largou o copo de barro no chão.', tipo: 'acao', quem: 'G', cena: 'treino', ev: ['e2'], evOrigem: 'plano' }, ...enche(10, 10)];
    const r2 = revisarCapitulo({ numero: 1, titulo: 'T', frases: f2, texto: '' }, { montar, P: { G: { nome: 'Gojo' } }, eventoDe: () => ({ tipo: 'pegar', objetoNome: 'copo de barro' }) });
    expect(r2.reconciliados).toContainEqual(expect.objectContaining({ op: 'substituir', eventos: ['e2'], acao: 'desfeita' }));
    expect(r2.frases.find((f) => f.ev)?.texto).toBe('Ele largou o copo de barro no chão.');
  });
  it('BUG-021 estar presente não basta para saber (percepção efetiva)', () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); N.definirInstante({ cap: 1 }); N.emitir('saber', { agente: 'A', fato: 'segredo' }, { testemunhas: ['B'] }); expect(N.estado.saber.segredo).not.toContain(N.pers('B')); });
  it('BUG-022 inventário do viajante aparece nas cenas', () => { const v = M.escreverObra({ capitulos: 1, semente: 'v22' }).viajante(); v.inventario = ['relógio de bolso']; const va = M.adaptarViajante(v, M.UNIVERSOS['ilhas-de-sal']); const o = M.escreverObra({ capitulos: 1, semente: 'v22b', universo: 'ilhas-de-sal', viajante: va, palavras: 1000 }); expect(o.capitulos[0].texto).toMatch(/relógio de bolso/); }, 60000);
  it('BUG-022 inventário do viajante influencia a geração: chegada, posse no núcleo, gestos nas cenas, próxima travessia', () => {
    // v4.59: o que funciona é guardado ao chegar (evento de posse), volta em gestos decididos pela cena e segue na próxima
    // travessia; o que depende de tecnologia ausente é dito como sem uso e não vira posse
    const v = M.escreverObra({ capitulos: 1, semente: 'v22' }).viajante(); v.inventario = ['relógio de bolso', 'celular', 'caderno de capa preta'];
    const va = M.adaptarViajante(v, M.UNIVERSOS['ilhas-de-sal']); expect(va.inventario.find((x) => x.nome === 'celular').funciona).toBe(false);
    const o = M.escreverObra({ capitulos: 6, semente: 'v22b', universo: 'ilhas-de-sal', viajante: va, palavras: 1000 }); const t = o.capitulos[0].texto;
    expect(t).toMatch(/o relógio de bolso e o caderno de capa preta, trazidos de/); expect(t).toMatch(/O celular não dava sinal de vida/);
    const N = o.nucleoAPI; const posse = N.eventosDoCapitulo(1).filter((e) => e.tipo === 'pegar' && e.instante.cena === 0).map((e) => N.entidadePorId(e.papeis.objeto)?.nome);
    expect(posse).toEqual(expect.arrayContaining(['relógio de bolso', 'caderno de capa preta'])); expect(posse).not.toContain('celular');
    const gestos = o.capitulos.flatMap((c) => c.frases).filter((f) => f.fonte === 'pertence do viajante'); expect(gestos.length).toBeGreaterThan(1);
    expect(o.viajante().inventario).toEqual(expect.arrayContaining(['relógio de bolso', 'caderno de capa preta']));
  }, 120000);
  it('BUG-023 decisões do protagonista passam pelo planejador do agente', () => { expect(obra.agentes.decisoesDoProtagonista ?? 0).toBeGreaterThan(0); }); // v4.23: o arco de cada capítulo sai de AG.decidirArco('G')
  it('BUG-024 pacote com enredo próprio (sem esqueleto do piloto) é aceito', () => { const p = structuredClone(M.PACOTES['ilhas-de-sal']); p.manifesto.enredo = 'generico'; expect(M.validarPacote(p)).toEqual([]); /* v4.45: e gera a obra pelo enredo genérico, sem o esqueleto do piloto */ const o = M.escreverObra({ pacote: p, capitulos: 2, semente: 'bug24', palavras: 500 }); expect(o.generico).toBe(true); expect(o.capitulos).toHaveLength(2); expect(o.capitulos.every((c) => c.palavras > 100)).toBe(true); for (const t of ['Gojo', 'Satoru', 'Infinito', 'jujutsu']) expect(o.capitulos.map((c) => c.texto).join(' ')).not.toContain(t); });
  it('BUG-025 toda descrição tem finalidade narrativa registrada', () => { const d = obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'descricao'); expect(d.length).toBeGreaterThan(5); expect(d.every((f) => f.finalidade)).toBe(true); });
  it('BUG-025 a finalidade é decidida antes e escolhe o detalhe (objeto plantado, primeira da cena, emoção)', () => {
    // v4.60: a primeira descrição de cada cena é de atmosfera; a de importância fala do objeto que a história marcou; as
    // finalidades vêm da lista da seção 78
    const o = M.escreverObra({ capitulos: 8, semente: 'fin25', palavras: 1000 }); const FIN = ['atmosfera', 'percepção', 'focalização', 'estado emocional', 'importância', 'pista', 'mudança ambiental', 'caracterização', 'ação', 'contraste', 'tema'];
    const fs = o.capitulos.flatMap((c) => c.frases); const d = fs.filter((f) => f.tipo === 'descricao');
    expect(d.every((f) => FIN.includes(f.finalidade))).toBe(true);
    for (const c of o.capitulos) { let nova = true; for (const f of c.frases) { if (f.tipo === 'quebra' || f.tipo === 'transicao') nova = true; else if (f.tipo === 'descricao') { if (nova) expect(['atmosfera', 'percepção'], f.texto).toContain(f.finalidade); nova = false; } } }
    expect(new Set(d.map((f) => f.finalidade)).size).toBeGreaterThan(3);
    const sem = M.escreverObra({ capitulos: 2, semente: 'fin25', palavras: 1000, experimento: { descricaoLivre: true } }); expect(sem.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'descricao').some((f) => !f.finalidade)).toBe(true); // o modo anterior não registrava
  }, 120000);
  it('BUG-026 resposta de diálogo carrega a proposição que responde', () => { const f = obra.capitulos.flatMap((c) => c.frases).filter((x) => x.tipo === 'fala' && /^(responder|admitir|recusar)/.test(x.ato || '')); expect(f.length && f.every((x) => x.responde)).toBeTruthy(); });
  it('BUG-027 retórica de importância tem pré-condições declaradas', () => {
    expect(M.RETORICA_PRECONDICOES).toBeDefined();
    // as sete da seção 77, cada uma com requisito e verificação
    // v4.92 · P08-C-04: + a forma relativa de "pela primeira vez" (em dias/semanas/…), conferida na janela que declara
    expect(M.RETORICA_PRECONDICOES.map((r) => r.expressao)).toEqual(['Então tudo mudou', 'O que ninguém esperava', 'Pela primeira vez', 'Pela primeira vez em dias', 'Finalmente', 'Nunca mais seria o mesmo', 'Naquele instante compreendeu', 'O pior ainda estava por vir']);
    const nada = { eventos: [], resultado: 'nao', tipoFrase: 'acao', jaAconteceu: () => true, objetivoVelho: false, pendenteFuturo: false };
    // sem fundamento: a destacável sai, a outra recusa a frase
    expect(M.fundamentar('Finalmente, Gojo abriu a porta.', nada)).toMatchObject({ texto: 'Gojo abriu a porta.', ok: true, removidas: ['finalmente'] });
    expect(M.fundamentar('Pela primeira vez, ele riu.', nada)).toMatchObject({ texto: 'Ele riu.', ok: true });
    expect(M.fundamentar('Então aconteceu o que ninguém esperava.', nada).ok).toBe(false);
    expect(M.fundamentar('O pior ainda estava por vir.', nada).ok).toBe(false);
    // com fundamento, fica
    expect(M.fundamentar('Finalmente, Gojo abriu a porta.', { ...nada, resultado: 'sim', objetivoVelho: true }).texto).toBe('Finalmente, Gojo abriu a porta.');
    expect(M.fundamentar('Então aconteceu o que ninguém esperava.', { ...nada, resultado: 'naoEPior' }).ok).toBe(true);
    expect(M.fundamentar('Foi aí que alguma coisa mudou.', { ...nada, resultado: 'naoEPior', eventos: [{ tipo: 'ferir', papeis: {} }] }).ok).toBe(true);
    expect(M.fundamentar('Ele sentiu o rosto quente e entendeu tudo.', { ...nada, tipoFrase: 'acao', eventos: [{ tipo: 'saber', papeis: { agente: 'G' } }] }).ok).toBe(true);
    expect(M.fundamentar('Pela primeira vez em dias, ele respirou.', nada).ok).toBe(true); // relativo: não afirma ineditismo
    expect(M.fundamentar('Sacudiu o espelho como quem faz isso pela primeira vez.', nada).ok).toBe(true); // comparação
    // na obra: a avaliação dita antes do desfecho é conferida depois dele; a que prometia demais sai do texto
    const o = M.escreverObra({ capitulos: 6, semente: 'ret27', palavras: 1000 }); const R = o.continuidade.retorica;
    expect(R.avaliacoesRetiradas + R.avaliacoesMantidas).toBeGreaterThan(0);
    const livre = M.escreverObra({ capitulos: 6, semente: 'ret27', palavras: 1000, experimento: { retoricaLivre: true } }); expect(livre.continuidade.retorica.avaliacoesRetiradas).toBe(0);
  }, 120000);
  it('BUG-028 memória de saturação: nenhuma frase aparece mais de duas vezes dentro da janela de capítulos', () => {
    // v4.62 (seção 103): a obra lembra as sentenças dos últimos 10 capítulos (janela móvel, no checkpoint) e recusa a frase
    // que seria a terceira ocorrência de uma delas; só o núcleo com evento (o desfecho, que precisa ser contado) passa
    const N = 24, J = 10;
    const conta = (o) => { const usos = new Map(); let excesso = 0; o.capitulos.forEach((c, i) => { for (const f of c.frases || []) { if (!f.texto || f.tipo === 'quebra' || f.central || f.evento) continue; for (const x of f.texto.split(/(?<=[.!?])\s+/).filter((y) => y.length > 20)) { const l = (usos.get(x) || []).filter((cx) => i - cx < J); if (l.length >= 2) excesso++; l.push(i); usos.set(x, l); } } }); return excesso; };
    const o = M.escreverObra({ capitulos: N, semente: 'sat28', palavras: 1000 }); expect(o.continuidade.saturacao.recusadas).toBeGreaterThan(5); // 12 nesta semente
    expect(conta(o)).toBe(0);
    const sem = M.escreverObra({ capitulos: N, semente: 'sat28', palavras: 1000, experimento: { semSaturacao: true } }); expect(conta(sem)).toBeGreaterThan(0);
  }, 300000);
  it('BUG-028 a memória de saturação vai no checkpoint e esquece o que sai da janela', () => {
    const it0 = M.gerarObra({ capitulos: 14, semente: 'sat28b', palavras: 900, leve: true, checkpointACada: 12, aoCheckpoint: (x) => { if (x.meta.capitulo === 12) ck = JSON.parse(JSON.stringify(x)); } }); let ck = null; const hs = []; let r; while (!(r = it0.next()).done) hs.push(M.hashTexto(r.value.texto));
    expect(JSON.stringify(ck.dados)).toContain('SATURACAO');
    const it1 = M.gerarObra({ capitulos: 14, semente: 'sat28b', palavras: 900, leve: true, retomar: ck }); const h2 = []; while (!(r = it1.next()).done) h2.push(M.hashTexto(r.value.texto));
    expect(h2).toEqual(hs.slice(12));
  }, 300000);
  it('BUG-029 recuperação usa Top-K e canal de pendências (corrigido em P01)', () => { expect(typeof M.topK).toBe('function'); });
  it('BUG-030 retomada sem regenerar capítulos anteriores', () => {
    // o primeiro capítulo devolvido na retomada é o seguinte ao checkpoint, idêntico ao da geração direta
    const op = { capitulos: 3, semente: 'b30', palavras: 800 }; let ck = null; const caps = [];
    for (const c of M.gerarObra({ ...op, checkpointACada: 2, aoCheckpoint: (x) => { ck = JSON.parse(JSON.stringify(x)); } })) caps.push(M.hashTexto(c.texto));
    const it = M.gerarObra({ ...op, retomar: ck }); const r = it.next();
    expect(r.value.numero).toBe(3); expect(M.hashTexto(r.value.texto)).toBe(caps[2]); expect(it.next().done).toBe(true);
  }, 120000);
  // v4.21 · critério trocado com o autor da especificação: a razão entre os checkpoints 12 e 6 media o aquecimento do começo
  // da obra (inventários na primeira visita, elenco entrando no núcleo); o defeito é o crescimento contínuo, medido de 150 a 300
  it('BUG-031 estado da obra não cresce linearmente com capítulos: (ck[300] − ck[150]) / 150 < 3 KB, frio em arquivo', async () => {
    const { criarFrio, baseArquivo } = await import('../../engine/src/frio.js'); const fs = await import('node:fs'); const os = await import('node:os'); const path = await import('node:path');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'b31-')); const tam = {};
    try { const frio = criarFrio(await baseArquivo(path.join(dir, 'obra.frio')));
      for (const _ of M.gerarObra({ capitulos: 301, semente: 'b31b', palavras: 800, leve: true, frio, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {}, checkpointACada: 150, aoCheckpoint: (c) => { tam[c.meta.capitulo] = JSON.stringify(c).length; } }));
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
    expect((tam[300] - tam[150]) / 150 / 1000).toBeLessThan(3);
  }, 900000);
  it('P02-B parcial: janela de memória — histórico, relações, grafo causal, capítulos, crítica e contratos saem da RAM; obra e resumo idênticos', () => {
    const op = { capitulos: 16, semente: 'b31', palavras: 900, leve: true };
    const corre = (o) => { const it = M.gerarObra(o); const hs = []; let r; while (!(r = it.next()).done) hs.push(M.hashTexto(r.value.texto)); return { hs, fim: r.value }; };
    const a = corre(op); const paginas = []; const b = corre({ ...op, limites: { historicoEmMemoria: 2 }, arquivarHistorico: (p) => paginas.push(p) });
    expect(b.hs).toEqual(a.hs); // a janela não muda a obra
    const evs = paginas.filter((p) => p.colecao === 'historico'); expect(evs.length).toBe(16 - 5 + 1); // janela efetiva: maior atraso de cascata (2) + 3; +1: a página do capítulo 0 (v4.10: o estado inicial — energia — é acontecimento no núcleo)
    expect(paginas.some((p) => p.colecao === 'relacoes') && paginas.some((p) => p.colecao === 'cenas')).toBe(true);
    expect(b.fim.narrativa.causal.causasAlemDaJanela).toBe(0);
    expect(b.fim.nucleo.eventos).toBe(a.fim.nucleo.eventos); expect(b.fim.nucleo.eventosEmMemoria).toBeLessThan(a.fim.nucleo.eventos / 2);
    expect(b.fim.nucleo.relacoesEmMemoria).toBeLessThan(a.fim.nucleo.relacoesEmMemoria / 2);
    // o resumo da obra é o mesmo (fora o que é lista de história: registro, log de objetivos, exemplos de consulta ao passado)
    for (const k of ['critica', 'rede', 'narrador', 'arco', 'metas']) expect(JSON.stringify(b.fim[k])).toBe(JSON.stringify(a.fim[k]));
    expect(JSON.stringify(b.fim.narrativa.causal)).toBe(JSON.stringify({ ...a.fim.narrativa.causal, causasAlemDaJanela: 0 }));
    expect(b.fim.narrativa.contratos).toEqual(a.fim.narrativa.contratos); expect(b.fim.linguagem.dialogo).toEqual(a.fim.linguagem.dialogo);
    expect(b.fim.capitulos.filter((c) => c.compacto).length).toBe(16 - 5);
    expect(M.validarLimites({ historicoEmMemoria: 1 }).erros.length).toBe(1);
  }, 240000);
  it('BUG-032 uma só fonte autoritativa do mundo (físico, relações, posse, local, conhecimento e coisas conferidos contra o núcleo)', () => {
    // físico, relações e posse são vistas do núcleo; a auditoria confere cada fato a cada capítulo
    const it = M.gerarObra({ capitulos: 10, semente: 'b32', palavras: 900, leve: true, auditarFontes: true }); let r; while (!(r = it.next()).done);
    const F = r.value.observabilidade.fontes; for (const k of ['fisico', 'posse', 'local', 'relacao', 'saber', 'fichas', 'coisas']) { expect(F[k].verificados, k).toBeGreaterThan(0); expect(F[k].divergentes, k).toBe(0); } // v4.10: conhecimento e estado das coisas também
  }, 120000);
  it('BUG-033 ritmo não é uma curva global periódica', () => { const a = [1, 2, 3, 4, 5, 6, 7, 8].map((c) => M.alvoTensao(c, 100)); expect(a[4] - a[0]).not.toBeCloseTo(0.38 * 4 / 99, 5); });
  it('BUG-033 cada arco tem dinâmica própria; nada cresce uniformemente até o fim; o controlador realimenta', () => {
    // v4.63 (seções 61 e 65): arcos de 4 a 8 capítulos, cada um sobe até o clímax e desce na resolução
    const N = 100000; const arcos = new Map();
    for (let c = 1; c <= 480; c++) { const a = M.arcoDoCapitulo(c); expect(a.tamanho).toBeGreaterThanOrEqual(4); expect(a.tamanho).toBeLessThanOrEqual(8); (arcos.get(a.indice) || arcos.set(a.indice, []).get(a.indice)).push(M.alvoTensao(c, N)); }
    expect(new Set([...arcos.values()].map((v) => v.length)).size).toBeGreaterThan(2); // tamanhos variados, sem período fixo
    for (const v of arcos.values()) { const pico = v.indexOf(Math.max(...v)); expect(pico).toBeGreaterThan(0); expect(v[v.length - 1]).toBeLessThan(v[pico]); } // sobe e resolve
    // sem tendência global: a média de cada trecho de 2.000 capítulos fica no mesmo nível ao longo de 100 mil
    const media = (de) => { let s = 0; for (let c = de; c < de + 2000; c++) s += M.alvoTensao(c, N); return s / 2000; };
    const ms = [1, 20001, 50001, 80001].map(media); expect(Math.max(...ms) - Math.min(...ms)).toBeLessThan(0.03);
    // O(1): o capítulo 99.999 sai tão rápido quanto o 1
    const t0 = performance.now(); for (let i = 0; i < 2000; i++) M.alvoTensao(99000 + i, N); expect(performance.now() - t0).toBeLessThan(200);
    // na obra: o controlador decide subir, baixar, manter ou descansar (histerese), e o planejador compõe por ele
    const o = M.escreverObra({ capitulos: 40, semente: 'rt33', palavras: 900, leve: true }); const C = o.narrativa.controleRitmo;
    expect(Object.keys(C.modos).length).toBeGreaterThanOrEqual(3); expect(C.decisoes.every((d) => d.quer >= 0.1 && d.quer <= 0.95)).toBe(true);
    expect(Object.keys(o.narrativa.metodos).some((m) => /ritmo/.test(m))).toBe(true);
    const ant = M.escreverObra({ capitulos: 12, semente: 'rt33', palavras: 900, leve: true, experimento: { ritmoAntigo: true } }); expect(ant.narrativa.ritmo[11].alvo).toBeCloseTo(M.alvoTensaoAntigo(12, 12), 3);
  }, 300000);
  it('BUG-034 avaliação com humanos na calibração', () => {
    expect(M.VALIDACAO_CALIBRACAO?.humana).toBeDefined();
    // v4.64: sem respostas humanas, o estado diz isso, e a nota do motor carrega o aviso
    expect(M.VALIDACAO_CALIBRACAO.humana.estado).toBe(M.VALIDACAO_HUMANA.respostas ? M.VALIDACAO_HUMANA.estado : 'sem avaliações humanas');
    const o = M.escreverObra({ capitulos: 1, semente: 'h34', palavras: 800 }); expect(M.pontuarCapitulo(o.capitulos[0], { pesos: M.PESOS_INICIAIS }).validacaoHumana).toBe(M.VALIDACAO_HUMANA.estado);
  });
  it('BUG-034 o pacote é cego e a análise só declara validação com dados humanos suficientes', async () => {
    const { readFileSync } = await import('node:fs');
    let a = 5; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    // pacote: ids anônimos, metade estragada, gabarito separado, nada do gabarito no que o avaliador vê
    const caps = []; for (const s of ['p1', 'p2', 'p3']) caps.push(...M.escreverObra({ capitulos: 4, semente: s, palavras: 900 }).capitulos);
    const { ESTRAGOS } = await import('../../engine/src/pontuacao.js');
    const pac = M.montarPacote(caps, { estragos: ESTRAGOS, rnd, semente: 'teste' });
    expect(pac.itens.length).toBe(caps.length); expect(Object.values(pac.gabarito).filter((g) => g.estrago).length).toBe(Math.floor(caps.length / 2));
    expect(pac.itens.every((x) => /^T[0-9A-Z]{7}$/.test(x.id) && !('estrago' in x))).toBe(true);
    const html = readFileSync(new URL('../../docs/avaliacao-humana/avaliar.html', import.meta.url), 'utf8');
    for (const nome of Object.keys(ESTRAGOS)) expect(html).not.toContain(nome); expect(html).not.toContain('gabarito');
    // estatística: alfa = 1 com concordância perfeita; Spearman = 1 em ordem igual
    expect(M.alfaKrippendorff({ a: [1, 1], b: [3, 3], c: [5, 5] })).toBeCloseTo(1, 6); expect(M.spearman([1, 2, 3, 4], [10, 20, 30, 40])).toBeCloseTo(1, 6);
    // avaliadores SIMULADOS (só para conferir a matemática): a "qualidade verdadeira" de cada item é a nota automática mais ruído
    const itens = Array.from({ length: 30 }, (_, i) => 'T' + String(i).padStart(7, '0')); const auto = {}, gab = {};
    for (const [i, k] of itens.entries()) { const q = 40 + 50 * rnd(); auto[k] = Object.fromEntries(M.PROTOCOLO_HUMANO.dimensoes.map((d) => [d.automatica, q])); gab[k] = { estrago: i % 2 ? 'x' : null }; }
    const nota = (q) => Math.max(1, Math.min(5, Math.round(1 + (q - 40) / 12.5 + (rnd() - 0.5))));
    const sim = []; for (const av of ['s1', 's2', 's3', 's4']) for (const k of itens) sim.push({ avaliador: av, item: k, notas: Object.fromEntries(M.PROTOCOLO_HUMANO.dimensoes.map((d) => [d.id, nota(auto[k][d.automatica])])) });
    const r = M.analisarAvaliacoes(sim, { gabarito: gab, automatico: auto, rnd, simuladas: true });
    expect(r.estado).toBe('simulação (não é validação humana)'); // simulado nunca vira validação
    for (const d of Object.values(r.porDimensao)) { expect(d.alfa).toBeGreaterThan(0.6); expect(d.spearmanValidacao).toBeGreaterThan(0.6); expect(d.intervaloValidacao[0]).toBeGreaterThan(0); }
    // as mesmas contas, tratadas como reais, passam no critério; avaliadores que chutam, não
    expect(M.estadoValidacao({ ...r, simuladas: false })).toBe('validado');
    const chute = sim.map((x) => ({ ...x, notas: Object.fromEntries(Object.keys(x.notas).map((d) => [d, 1 + Math.floor(rnd() * 5)])) }));
    expect(M.analisarAvaliacoes(chute, { gabarito: gab, automatico: auto, rnd }).estado).toBe('concordância insuficiente entre avaliadores');
    expect(M.analisarAvaliacoes(sim.slice(0, 20), { gabarito: gab, automatico: auto, rnd }).estado).toBe('amostra insuficiente');
  }, 120000);
  it('BUG-035 maioria das ações sai da gramática composicional', () => { const fs = obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'acao'); expect(fs.filter((f) => f.sintaxe).length / fs.length).toBeGreaterThan(0.5); });
  it('BUG-035 a ação composicional é estrutura: sujeito com traços, regência, elipse e construção registrada', async () => {
    const { criarProsa, GESTOS } = await import('../../engine/src/prosa.js');
    const SX = await import('../../engine/src/sintaxe.js');
    // várias construções diferentes aparecem, cada frase marcada com a que a gerou
    const tipos = new Set(obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'acao' && f.sintaxe).map((f) => f.sintaxe));
    expect(tipos.size).toBeGreaterThanOrEqual(6);
    // a prosa devolve a construção da última ação; frase curta fixa não leva construção
    let a = 3; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; const esc = (l) => l[Math.floor(rnd() * l.length)];
    const G = criarProsa(rnd, esc, {}); const vistas = new Set(); let fixas = 0;
    for (let k = 0; k < 300; k++) { const t = G.agir('ela', ['casa'], null); const c = G.ultimaConstrucao(); if (c) vistas.add(c); else fixas++; expect(t).not.toMatch(/\bEle\b/); }
    expect(vistas.size).toBeGreaterThanOrEqual(12); expect(fixas).toBeLessThan(150);
    // pronome feminino com traço de gênero; elipse do sujeito na coordenação; perífrase com auxiliar e infinitivo
    const ela = SX.PRON(3, { g: 'f' }); const o1 = SX.ORACAO({ sujeito: ela, sv: SX.sv({ lema: 'pegar', compl: { obj: 'a lanterna' } }) }); const o2 = SX.ORACAO({ sujeito: ela, sv: SX.sv({ lema: 'ficar', predicativo: 'cansado' }), antes: 'depois' });
    expect(SX.coordenar([o1, o2])).toBe('Ela pegou a lanterna e depois ficou cansada.');
    expect(SX.ORACAO({ sujeito: ela, sv: SX.sv({ lema: 'olhar', tempo: 'imperfeito', aux: 'ir', compl: { obj: 'a porta' } }) }).texto()).toBe('ela ia olhar a porta');
    expect(SX.subordinar(o1, SX.oracaoPronta('o vento soprava', 'imperfeito'), 'simultanea', { antes: true })).toBe('Enquanto o vento soprava, ela pegou a lanterna.');
    // o léxico decide o clítico ("sentou no degrau" fica), mas o frame continua valendo quando pedido
    expect(SX.ORACAO({ sujeito: ela, sv: SX.sv({ lema: 'sentar', compl: { obj: 'no degrau' }, pronominal: false }) }).texto()).toBe('ela sentou no degrau');
    expect(SX.ORACAO({ sujeito: ela, sv: SX.sv({ lema: 'sentar', compl: { obj: 'no degrau' } }) }).texto()).toBe('ela se sentou no degrau');
    // gesto pronominal do léxico ("se balançar nos calcanhares") sai conjugado, não no infinitivo
    expect(GESTOS.some((g) => g.inf === 'se')).toBe(true);
    for (let k = 0; k < 400; k++) expect(G.agir('Shoko', ['casa'], null) || '').not.toMatch(/\bse balançar nos/);
  });
  it('BUG-036 maioria das frases nasce de um evento', () => { const fs = obra.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo !== 'quebra'); expect(fs.filter((f) => f.ev).length / fs.length).toBeGreaterThan(0.5); });
});
