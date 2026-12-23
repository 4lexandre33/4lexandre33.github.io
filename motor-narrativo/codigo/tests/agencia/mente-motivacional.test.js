// v5.15 · P18-F-01 (seção 149): crença sobre desejos e motivos alheios, até a 3ª ordem
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('teoria da mente motivacional', () => {
  it('crença sobre desejos e motivos alheios', () => {
    const rel = { 'Rui>Lia': { confianca: -5 }, 'Ana>Lia': { afeto: 8 } };
    const nomes = { Rui: 'Rui', Lia: 'Lia', Ana: 'Ana', Caio: 'Caio' };
    const mk = (profundidade) => M.criarMenteMotivacional({ profundidade, relacaoDe: (a, b) => rel[a + '>' + b] || {}, nomeDe: (x) => nomes[x] ?? x });
    expect(M.PROFUNDIDADE_MOTIVOS).toBe(2); expect(M.PROFUNDIDADE_MAXIMA_MOTIVOS).toBe(3);
    expect(() => mk(4)).toThrow(/de 2 a 3/); expect(() => mk(1)).toThrow(/de 2 a 3/);
    // "A acredita que B quer X porque Y": cada um lê o motivo pela própria relação com quem agiu
    const MM = mk(2);
    const vistos = MM.observar({ quem: 'Lia', categoria: 'cuidado', quer: 'cuidar do ferido', real: 'lealdade', testemunhas: ['Rui', 'Ana', 'Caio', 'Lia'], evento: 'ev_000010', cap: 3 });
    expect(vistos).toHaveLength(3);
    expect(MM.acredita(['Rui', 'Lia'], 'cuidar do ferido')).toMatchObject({ porque: 'interesse', real: 'lealdade', correta: false, origem: 'viu, e leu pela desconfiança' });
    expect(MM.acredita(['Ana', 'Lia'], 'cuidar do ferido')).toMatchObject({ porque: 'lealdade', correta: true, origem: 'viu, e leu pela afeto' });
    expect(MM.acredita(['Caio', 'Lia'], 'cuidar do ferido')).toMatchObject({ porque: 'benevolencia', correta: false, origem: 'viu' });
    expect(MM.acredita(['Lia', 'Lia'], 'cuidar do ferido')).toBeNull();
    expect(MM.errosDeLeitura().find((e) => e.quem === 'Caio')).toMatchObject({ achava: 'benevolencia', verdade: 'lealdade', tipo: 'motivo trocado' });
    // 2ª ordem por padrão: a 3ª é descartada (contada); acima de 3 é recusada com o motivo
    expect(MM.acredita(['Rui', 'Ana', 'Lia'])).toEqual([]); expect(MM.custo.descartadasPorProfundidade).toBe(0);
    expect(MM.guardar(['Rui', 'Ana', 'Lia'], { quer: 'x', porque: 'interesse' })).toBeNull(); expect(MM.custo.descartadasPorProfundidade).toBe(1);
    expect(MM.guardar(['Rui', 'Ana', 'Caio', 'Lia'], { quer: 'x', porque: 'interesse' })).toBeNull();
    expect(MM.recusas.at(-1).motivo).toBe('4ª ordem: o máximo é 3 (A acredita que B acredita que C quer…)');
    // contar: Rui diz a Caio por que Lia ajudou (a versão dele, não a verdade)
    MM.contar({ de: 'Rui', para: 'Caio', sobre: 'Lia', quer: 'cuidar do ferido', evento: 'ev_000011' });
    expect(MM.acredita(['Caio', 'Lia'], 'cuidar do ferido')).toMatchObject({ porque: 'interesse', origem: 'ouviu de Rui', antes: 'benevolencia' });
    // erro de leitura de motivo vira conflito narrável
    const erros = MM.errosDeLeitura(); expect(erros.map((e) => [e.quem, e.achava, e.verdade, e.tipo]).sort()).toEqual([['Caio', 'interesse', 'lealdade', 'suspeita injusta'], ['Rui', 'interesse', 'lealdade', 'suspeita injusta']]);
    expect(erros.find((e) => e.quem === 'Rui').narracao).toBe('Rui achava que Lia queria cuidar do ferido por interesse; era por lealdade.');
    // …e acontecimento do núcleo: quem suspeitou injustamente perde confiança, com o que viu como causa
    const N = M.criarNucleo({ universo: 'teste' }); N.definirInstante({ cap: 3 }); const ev0 = N.emitir('mudar_estado', { agente: 'Lia', objeto: 'ferida', estado: 'limpa' });
    const er = { ...erros.find((e) => e.quem === 'Rui'), evento: ev0 }; const c = MM.conflito(N, er);
    expect(N.eventoPorId(c).causas).toEqual([ev0]); expect(N.eventoPorId(c).intencao).toMatch(/Rui achava que Lia/); expect(N.relacaoDe('Rui', 'Lia', 'confianca')).toBe(-2); expect(MM.conflito(N, er)).toBeNull();
    // 3ª ordem (máximo): quem viu junto acredita que o outro leu do mesmo jeito; contar cria as crenças cruzadas
    const M3 = mk(3); M3.observar({ quem: 'Lia', categoria: 'engano', quer: 'esconder o mapa', real: 'medo', testemunhas: ['Rui', 'Ana'] });
    expect(M3.acredita(['Rui', 'Ana', 'Lia'], 'esconder o mapa')).toMatchObject({ porque: 'interesse', origem: 'viram juntos' });
    expect(M3.acredita(['Ana', 'Rui', 'Lia'], 'esconder o mapa')).toMatchObject({ porque: 'interesse' });
    M3.contar({ de: 'Rui', para: 'Caio', sobre: 'Lia', quer: 'esconder o mapa' }); expect(M3.acredita(['Caio', 'Rui', 'Lia'], 'esconder o mapa')).toMatchObject({ origem: 'ouviu' }); expect(M3.acredita(['Rui', 'Caio', 'Lia'], 'esconder o mapa')).toMatchObject({ origem: 'contou' });
    expect(M3.errosDeLeitura().find((e) => e.quem === 'Rui')).toMatchObject({ achava: 'interesse', verdade: 'medo', tipo: 'suspeita injusta' });
    // o que A acha que B aceita (para negociar)
    M3.guardar(['Rui', 'Lia'], { quer: 'vender o barco', porque: 'necessidade', valor: 0.6 }); expect(M3.estimativa('Rui', 'Lia', 'vender o barco', 0.5)).toBe(0.6); expect(M3.estimativa('Ana', 'Lia', 'vender o barco', 0.5)).toBe(0.5);
    // com os agentes simulados: o motivo real vem da fonte de cada ação (cadeia de porquês), e quem viu erra ou acerta
    const AG = M.criarAgentes({ P: { G: { nome: 'G', papel: 'protagonista' }, X: { nome: 'X', papel: 'aliado' }, Y: { nome: 'Y', papel: 'aliado' } }, semente: 's' });
    for (let c = 1; c <= 6; c++) AG.simular(c, { relevantes: ['X', 'Y'] });
    const MA = M.criarMenteMotivacional({ relacaoDe: (a, b) => AG.R[a]?.[b] || {} });
    for (const a of AG.exportar().ultimasAcoes) MA.observar({ quem: a.agente, categoria: M.ACOES_AGENTE[a.acao].tags[0] === 'investigar' ? 'estudo' : M.ACOES_AGENTE[a.acao].tags[0], quer: a.objetivo, real: a.fonte, testemunhas: ['G'], cap: a.cap });
    expect(MA.tamanho).toBeGreaterThan(0); expect(MA.acredita(['G', 'X']).every((c) => c.correta !== null)).toBe(true);
  });
});

describe('teoria da mente na geração', () => {
  it('teoria da mente decidindo falas e mentiras na geração', { timeout: 900000 }, () => {
    // a decisão: contar o que acha que o outro não sabe, não repetir o que acha que ele sabe, calar a mentira que seria pega
    const N = M.criarNucleo({ universo: 'teste' }); N.definirInstante({ cap: 1 }); const T = M.criarTeoriaDaMente(N);
    N.emitir('saber', { agente: 'Rui', fato: 'o barco afundou' }); N.emitir('saber', { agente: 'Rui', fato: 'o mapa é falso' });
    N.emitir('contar', { agente: 'Rui', paciente: 'Lia', fato: 'o barco afundou' });
    const f = T.escolherFala('Rui', 'Lia', [{ fato: 'o barco afundou' }, { fato: 'o mapa é falso', interesse: 'enganar', falso: 'o mapa é verdadeiro' }]);
    expect(f.map((x) => x.acao)).toEqual(['não repetir', 'mentir']);
    N.emitir('contar', { agente: 'Rui', paciente: 'Lia', fato: 'o mapa é falso' });
    expect(T.escolherFala('Rui', 'Lia', [{ fato: 'o mapa é falso', interesse: 'enganar', falso: 'o mapa é verdadeiro' }])[0]).toMatchObject({ acao: 'calar' });
    // a leitura continua certa depois que o núcleo tira capítulos antigos da memória
    N.definirInstante({ cap: 5 }); N.paginar(4); expect(N.primeiroEmMemoria()).toBeGreaterThan(0); N.emitir('contar', { agente: 'Ana', paciente: 'Rui', fato: 'a ponte caiu' });
    expect(T.cre(['Rui', 'Ana'], 'a ponte caiu').valor).toBe('sabe'); expect(T.cre(['Rui', 'Lia'], 'o mapa é falso').valor).toBe('sabe');
    // na obra (experimento teoriaNaFala): a pauta da cena escolhe pelo que quem fala ACHA que o outro sabe
    const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo: 'jujutsu', palavras: 1500, experimento: { teoriaNaFala: true } }).continuidade.teoriaDaMente;
    expect(o.consultas).toBeGreaterThan(0); expect(o.naoRepetiu).toBeGreaterThan(0); expect(o.contou).toBeGreaterThan(0); expect(o.crencas).toBeGreaterThan(0);
    expect(o.consultas).toBeGreaterThanOrEqual(o.contou + o.naoRepetiu + o.repetiuSemSaber + o.ocultou);
    // 'registro': consulta e registra, mas a escolha segue a verdade (o texto não muda); sem o experimento, nada disso existe
    const sem = M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1000 }); const reg = M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1000, experimento: { teoriaNaFala: 'registro' } });
    expect(sem.continuidade.teoriaDaMente).toBeUndefined(); expect(reg.continuidade.teoriaDaMente.consultas).toBeGreaterThan(0);
    expect(reg.capitulos.map((c) => c.texto)).toEqual(sem.capitulos.map((c) => c.texto));
  });
});

describe('persuasão e coerção', () => {
  it('persuasão e coerção mudam motivos alheios', () => {
    const P = { G: { nome: 'G', papel: 'protagonista' }, K: { nome: 'Kiyoshi', papel: 'antagonista' }, L: { nome: 'Lia', papel: 'aliado' } };
    const mk = (tr = {}, padroes = {}, semente = 's') => { const AG = M.criarAgentes({ P, semente, perfis: { L: { padroes, desejos: {}, ser: {} }, K: { padroes: {}, desejos: {}, ser: {} } } }); Object.assign(AG.A.L.tracos, tr); AG.A.L.objetivos.length = 0; return AG; };
    const AG = mk({}, { justica: 9 }); expect([...AG.TIPOS_PERSUASAO]).toEqual(['argumento', 'oferta', 'ameaca', 'chantagem']);
    // a chance sai dos traços de quem é convencido, da relação com quem tenta e do que ele acredita
    const arg = AG.chancePersuasao('K', 'L', 'argumento', { apelo: 'justica' }); const argSem = AG.chancePersuasao('K', 'L', 'argumento', {}); expect(arg.chance).toBeGreaterThan(argSem.chance); expect(arg.porque.map((x) => x[0])).toContain('o valor a que apela');
    const orgulhosa = mk({ orgulho: 0.95 }, { justica: 9 }).chancePersuasao('K', 'L', 'argumento', { apelo: 'justica' }); expect(orgulhosa.chance).toBeLessThan(arg.chance);
    const ofBoa = AG.chancePersuasao('K', 'L', 'oferta', { oferta: 0.9, custo: 0.2 }); const ofRuim = AG.chancePersuasao('K', 'L', 'oferta', { oferta: 0.3, custo: 0.6 }); expect(ofBoa.chance).toBeGreaterThan(ofRuim.chance);
    const ameacaFraca = AG.chancePersuasao('K', 'L', 'ameaca', { forca: 0.2 }); AG.mudarRelacao('L', 'K', 'medo', 9, 'teste', 0, null, { transformador: true }); const ameacaCrivel = AG.chancePersuasao('K', 'L', 'ameaca', { forca: 0.9 }); expect(ameacaCrivel.chance).toBeGreaterThan(ameacaFraca.chance);
    expect(AG.chancePersuasao('K', 'L', 'chantagem', {})).toMatchObject({ chance: 0, motivo: 'chantagem sem segredo' });
    expect(AG.chancePersuasao('K', 'L', 'chantagem', { segredo: { peso: 0.8 }, alvoCreQueSabe: false })).toMatchObject({ chance: 0.05, motivo: 'Lia não acredita que Kiyoshi saiba do segredo' });
    expect(AG.chancePersuasao('K', 'L', 'chantagem', { segredo: { peso: 0.8 } }).chance).toBeGreaterThan(0.4); expect(() => AG.persuadir('K', 'L', 'suborno', {}, 1)).toThrow(/meio de persuasão desconhecido/);
    // a coerção que dá certo: Lia passa a querer o que lhe foi imposto e age com a coerção como fonte
    const C = mk({ prudencia: 0.95, orgulho: 0.05, agressividade: 0.1 }, {}, 's2'); C.mudarRelacao('L', 'K', 'medo', 9, 'teste', 0, null, { transformador: true }); const medo0 = C.R.L.K.medo; expect(medo0).toBeGreaterThan(5);
    let r; for (let i = 0; i < 6 && !(r && r.sucesso); i++) r = C.persuadir('K', 'L', 'ameaca', { descricao: 'vigiar o protagonista', categoria: 'politica', pred: { info_G: '>=2' } }, 1, { forca: 0.95 });
    expect(r).toMatchObject({ sucesso: true, fonte: 'coercao', de: 'Kiyoshi', alvo: 'Lia' }); expect(C.A.L.objetivos.find((o) => o.id === r.objetivoCriado)).toMatchObject({ origem: 'coercao', por: 'K', meio: 'ameaca', fonteForcada: 'coercao' });
    expect(C.R.L.K.medo).toBeGreaterThan(medo0); expect(C.R.L.K.ressentimento).toBeGreaterThan(0);
    for (let c = 1; c <= 5; c++) C.simular(c, { relevantes: ['L'] });
    const acoes = C.exportar().ultimasAcoes.filter((a) => a.agente === 'L' && a.objetivo === 'vigiar o protagonista');
    expect(acoes.length).toBeGreaterThan(0); for (const a of acoes) expect(a).toMatchObject({ fonte: 'coercao', gatilho: 'ameaçado por Kiyoshi' });
    expect(acoes[0].porque).toMatch(/pressão/); expect(acoes[0].porque).toMatch(/Kiyoshi/);
    // a tentativa que falha também fica registrada, e a ameaça fracassada deixa ressentimento
    const F = mk({ orgulho: 0.95, agressividade: 0.95, prudencia: 0.05 }, {}, 's3'); let f; for (let i = 0; i < 6 && !(f && !f.sucesso); i++) f = F.persuadir('K', 'L', 'ameaca', { descricao: 'calar', categoria: 'politica', pred: {} }, 1, { forca: 0.1 });
    expect(f).toMatchObject({ sucesso: false, fonte: null }); expect(F.R.L.K.ressentimento).toBeGreaterThan(0);
    // persuasão por argumento: a fonte é o valor a que apela
    const A2 = mk({ adaptabilidade: 0.95, orgulho: 0.05 }, { justica: 10 }, 's4'); A2.mudarRelacao('L', 'K', 'confianca', 8, 'teste', 0, null, { transformador: true }); let g; for (let i = 0; i < 6 && !(g && g.sucesso); i++) g = A2.persuadir('K', 'L', 'argumento', { descricao: 'denunciar o conselho', categoria: 'ideal', pred: { conselho: true } }, 1, { apelo: 'justica' });
    expect(g).toMatchObject({ sucesso: true, fonte: 'justica' }); expect(A2.A.L.objetivos.find((o) => o.id === g.objetivoCriado).origem).toBe('persuasao');
    expect(C.exportar().persuasao).toMatchObject({ tentativas: expect.any(Number), sucessos: 1, porTipo: { ameaca: { sucessos: 1 } } });
  });
});

