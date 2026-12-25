// Programa MN · fase C (universo e premissa externos)
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';
const pacoteDe = (u) => Object.fromEntries(readdirSync(`universos/${u}`).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(`universos/${u}/${f}`, 'utf8'))]));

describe('MN-C', () => {
  it('MN-C01 Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente', () => {
    const esquema = JSON.parse(readFileSync('docs/desenvolvimento/mn/esquema-pacote-v2.json', 'utf8')); expect(esquema.properties.manifesto.properties.formato.const).toBe(2);
    for (const u of ['jujutsu', 'ilhas-de-sal']) {
      const v1 = pacoteDe(u); const { pacote: p, semEquivalente, lacunas } = M.converterPacoteV1(v1);
      expect(M.validarPacoteV2(p), u).toEqual([]); expect(p.manifesto).toMatchObject({ formato: 2, convertidoDe: 1, id: v1.manifesto.id });
      // a lista dos campos sem equivalente no núcleo, cada um com o motivo e o destino
      expect(semEquivalente.map((x) => x.caminho).sort(), u).toEqual(['cronologia.plano', 'eventos-canonicos[].cena', 'poderes.tecnicas', 'vocabulario.termos']);
      for (const x of semEquivalente) expect(x.motivo.length).toBeGreaterThan(20);
      // nada se perde: o que saiu do núcleo está no adaptador do piloto, igual
      expect(p.adaptadores.piloto.plano).toEqual(v1.cronologia.plano); expect(p.adaptadores.piloto.termos).toEqual(v1.vocabulario.termos); expect(p.adaptadores.piloto.tecnicasPorPapel).toEqual(v1.poderes.tecnicas);
      for (const k of ['personagens', 'lugares', 'entidades', 'faccoes', 'regras', 'acoes']) expect(p[k], k).toEqual(v1[k]);
      expect(p.misterios).toEqual([v1.cronologia.misterio]); expect(p.marcos.map((m) => [m.id, m.janela.cap, m.cenaDoPlano])).toEqual(v1['eventos-canonicos'].map((e) => [e.id, e.cap, e.cena]));
      // lacunas: o que o formato 2 pede e o 1 não traz (marcos sem tipo, participantes e resultado; fontes)
      expect(lacunas.filter((l) => l.caminho.startsWith('marcos[')).length).toBe(v1['eventos-canonicos'].length); expect(lacunas.some((l) => l.caminho === 'fontes')).toBe(true);
    }
    // um universo livre também converte (sem plano do piloto)
    const g = M.converterPacoteV1(pacoteMaresDeVidro(M)); expect(M.validarPacoteV2(g.pacote)).toEqual([]); expect(g.pacote.adaptadores.piloto).toBeUndefined();
    // inválidos: formato errado, campo desconhecido listado, marco sem política, personagem repetido
    expect(() => M.converterPacoteV1({ manifesto: { formato: 2 } })).toThrow(/formato 2/);
    expect(M.converterPacoteV1({ ...pacoteMaresDeVidro(M), coisaNova: 1 }).semEquivalente).toEqual([expect.objectContaining({ caminho: 'coisaNova', motivo: 'campo desconhecido do formato 1' })]);
    const p = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; p.marcos[0].politica = 'talvez'; p.personagens.push({ ...p.personagens[0] });
    expect(M.validarPacoteV2(p).map((e) => e.caminho)).toEqual(expect.arrayContaining(['marcos[0].politica', `personagens[${p.personagens.length - 1}].id`]));
  });
});

describe('MN-C02', () => {
  it('MN-C02 Erro aponta caminho JSON, dois fatos conflitantes e fonte de cada um', () => {
    const base = () => { const p = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; p.fontes = [{ id: 'f-manga', obra: 'mangá', edicao: 'vol. 1', referencia: 'cap. 1' }, { id: 'f-anime', obra: 'anime', edicao: 'temporada 1', referencia: 'ep. 2' }]; return p; };
    const p0 = base(); expect(M.validarPacoteProfundo(p0)).toEqual([]); // os pilotos convertidos são válidos
    const G = p0.personagens[0].id;
    // conflito: duas afirmações de fato sobre o mesmo sujeito e predicado, valores diferentes, períodos que se sobrepõem
    const p = base(); p.afirmacoes = [{ sujeito: G, predicado: 'idade', valor: 15, fonte: 'f-manga' }, { sujeito: G, predicado: 'idade', valor: 16, fonte: 'f-anime' }];
    const [c] = M.validarPacoteProfundo(p); expect(c.caminho).toBe('$.afirmacoes[1]');
    expect(c.conflito).toEqual([{ caminho: '$.afirmacoes[0]', valor: 15, fonte: 'f-manga' }, { caminho: '$.afirmacoes[1]', valor: 16, fonte: 'f-anime' }]); expect(c.mensagem).toMatch(/15 \(fonte f-manga\) × 16 \(fonte f-anime\)/);
    // sem conflito: períodos diferentes, ou crença (não fato)
    p.afirmacoes[0].validade = { de: 1, ate: 10 }; p.afirmacoes[1].validade = { de: 11 }; expect(M.validarPacoteProfundo(p)).toEqual([]);
    p.afirmacoes[1].validade = { de: 5 }; p.afirmacoes[1].modalidade = 'crido'; expect(M.validarPacoteProfundo(p)).toEqual([]);
    // referências, intervalos, ciclos, fonte ausente e chave perigosa: cada um com o seu caminho
    const q = base(); q.faccoes[0].membros.push('fantasma'); q.marcos[0].participantes = ['nao-existe']; q.marcos[1].janela.ate = 0;
    q.marcos[1].dependencias = [q.marcos[2].id]; q.marcos[2].dependencias = [q.marcos[1].id]; q.afirmacoes = [{ sujeito: G, predicado: 'x', valor: 1 }];
    q.regras.__proto__polu = 1; Object.defineProperty(q.regras, '__proto__', { value: { mal: 1 }, enumerable: true });
    const cams = M.validarPacoteProfundo(q).map((x) => [x.caminho, x.mensagem]);
    const tem = (re) => expect(cams.some(([c, m]) => re.test(c + ' ' + m)), String(re)).toBe(true);
    tem(new RegExp(`faccoes\\[0\\]\\.membros\\[\\d+\\] referência a ID inexistente: fantasma`)); tem(/marcos\[0\]\.participantes\[0\] referência a ID inexistente: nao-existe/); tem(/marcos\[1\]\.janela\.ate janela termina/);
    tem(/ciclo entre marcos/); tem(/afirmacoes\[0\]\.fonte afirmação sem fonte/); tem(/regras\.__proto__ chave proibida/);
  });
});

describe('MN-C03', () => {
  it('MN-C03 Alteração permitida afeta um ramo e mantém original reproduzível', async () => {
    const pacote = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; pacote.manifesto.obraDeOrigem = 'Jujutsu Kaisen'; pacote.manifesto.edicao = 'mangá'; pacote.manifesto.pontoDeCorte = 'cap. 1';
    const imp0 = M.impressaoDoCanone(pacote); const C = M.criarCamadasDeCanone(pacote);
    expect(C.versao).toMatchObject({ obra: 'Jujutsu Kaisen', edicao: 'mangá', pontoDeCorte: 'cap. 1' }); expect(Object.isFrozen(C.canone.marcos[0])).toBe(true);
    const [m0, m1] = C.canone.marcos;
    // alteração no ramo "alt": o marco 1 muda de descrição; o marco 0 sai (é alterável ou autorizado)
    C.alterar('alt', { op: 'substituir', alvo: 'marco:' + m1.id, valor: { descricao: 'outro desfecho' }, motivo: 'escolha do autor', autorizada: m1.politica === 'obrigatorio' });
    C.alterar('alt', { op: 'remover', alvo: 'marco:' + m0.id, autorizada: true });
    const alt = C.efetivo('alt'); const pri = C.efetivo('principal');
    expect(alt.marcos.find((m) => m.id === m1.id).descricao).toBe('outro desfecho'); expect(alt.marcos.some((m) => m.id === m0.id)).toBe(false);
    expect(pri.marcos).toEqual(pacote.marcos); expect(C.efetivo('outro-ramo').marcos).toEqual(pacote.marcos); // só o ramo alterado muda
    expect(C.camadaDe('alt', m1.id).camada).toBe('alteracao'); expect(C.camadaDe('alt', m0.id).camada).toBe('removido'); expect(C.camadaDe('principal', m1.id).camada).toBe('canone');
    // original reproduzível: impressão do cânone igual antes e depois, e o pacote recebido intacto
    expect(M.impressaoDoCanone(pacote)).toBe(imp0); expect(C.impressao).toBe(imp0); expect(M.impressaoDoCanone(pri)).toBe(imp0);
    expect(M.impressaoDoCanone(alt)).not.toBe(imp0); expect(M.validarPacoteV2(alt)).toEqual([]);
    // marco obrigatório sem autorização é recusado; alvo inexistente também
    const obrig = C.canone.marcos.find((m) => m.politica === 'obrigatorio');
    if (obrig) expect(() => C.alterar('b', { op: 'remover', alvo: 'marco:' + obrig.id })).toThrow(/obrigatório no cânone/);
    expect(() => C.alterar('b', { op: 'remover', alvo: 'marco:nao-existe' })).toThrow(/não existe no cânone/);
    // a história realizada vem do diário do ramo, não do pacote
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-c03-')), 'o.sqlite')); await A.diario.criarObra('o'); await A.diario.anexar('o', 'principal', [{ id: 'ev_1', seq: 1, instante: { cap: 1 } }]);
    expect((await C.realizada(A.diario, 'o', 'principal')).map((e) => e.id)).toEqual(['ev_1']); await A.fechar();
  });
});

describe('MN-C06', () => {
  it('MN-C06 Outra luta não confirma resgate e evento futuro ainda é pendente', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, R: { nome: 'Rui' }, V: { nome: 'Vítor' } } });
    N.registrarAcao('lutar', { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] });
    N.registrarAcao('resgatar', { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'salvo', valor: true }] });
    const marcos = [{ id: 'resgate', tipo: 'resgatar', participantes: ['A', 'R'], resultadoEsperado: { sujeito: 'R', atributo: 'salvo', valor: true }, janela: { cap: 1, ate: 2 } },
      { id: 'duelo-final', tipo: 'lutar', participantes: ['A', 'V'], janela: { cap: 10, ate: 12 } }];
    N.definirInstante({ cap: 1, cena: 0 }); N.emitir('lutar', { agente: 'V', paciente: 'A' }); // uma luta qualquer, sem resgate
    let r = M.avaliarContratos(N, marcos); expect(r[0]).toMatchObject({ id: 'resgate', estado: 'pendente', evidencia: null }); expect(r[1]).toMatchObject({ estado: 'futuro' });
    // a luta em si não confirma o resgate nem o duelo final (janela ainda não chegou, mesmo com o tipo "lutar" e os mesmos participantes)
    expect(r[1].candidatos).toHaveLength(1); expect(r[1].estado).toBe('futuro');
    // o resgate de verdade confirma, com evidência
    const ev = N.emitir('resgatar', { agente: 'A', paciente: 'R' }); r = M.avaliarContratos(N, marcos); expect(r[0]).toMatchObject({ estado: 'confirmado', evidencia: ev });
    // resgate do tipo certo mas sem o resultado (operador sem efeito) não confirma; janela passada → tipo-sem-resultado
    const N2 = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, R: { nome: 'Rui' } } }); N2.registrarAcao('resgatar', { pre: [], efe: [] }); N2.definirInstante({ cap: 1, cena: 0 }); N2.emitir('resgatar', { agente: 'A', paciente: 'R' });
    N2.definirInstante({ cap: 3, cena: 0 }); expect(M.avaliarContratos(N2, marcos)[0].estado).toBe('tipo-sem-resultado');
    // Rui morre: o resgate fica impossível; janela passada sem nada → nao-aconteceu
    const N3 = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, R: { nome: 'Rui' } } }); N3.definirInstante({ cap: 1, cena: 0 }); N3.emitir('morrer', { paciente: 'R' });
    expect(M.avaliarContratos(N3, marcos)[0]).toMatchObject({ estado: 'impossivel', motivo: 'R está morto' });
    const N4 = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, R: { nome: 'Rui' } } }); N4.definirInstante({ cap: 5, cena: 0 }); expect(M.avaliarContratos(N4, marcos)[0].estado).toBe('nao-aconteceu');
    // legado: só a cena do tipo certo não confirma mais o acontecimento canônico (auditoria v5.46)
    const leg = M.avaliarCanone([{ cap: 1, cena: 'luta', descricao: 'Ana salva Rui durante uma luta' }], [{ numero: 1, plano: ['luta'], texto: 'Houve uma luta diferente. Rui morreu.' }]);
    expect(leg.eventos[0].estado).toBe('cena-sem-prova'); expect(leg.aconteceu).toBe(0); expect(leg.cenaSemProva).toBe(1);
  });
});

describe('MN-C04', () => {
  it('MN-C04 Transferir alma sem duplicar itens, relações, idade física ou habilidades', () => {
    const R = M.criarRegistroDeAlmas();
    R.criarCorpo('corpo-joao', { idadeFisica: 34, habilidadesFisicas: { correr: 60 }, itens: ['celular', 'carteira'], identidade: { nome: 'João', reputacao: { bairro: 40 } } });
    R.criarCorpo('corpo-gojo', { idadeFisica: 16, habilidadesFisicas: { reflexos: 95 }, itens: ['venda'], identidade: { nome: 'Satoru Gojo', reputacao: { escola: 90 } }, relacoesDosOutros: { Geto: { afeto: 80 } } });
    R.criarAlma('alma-joao', { origem: { mundo: 'Terra', obra: null }, idadeVivida: 34, memorias: ['leu o mangá até o cap. 236'], habilidadesMentais: { programar: 70 }, sentimentos: { Geto: { afeto: -20 } } }, 'corpo-joao');
    R.criarAlma('alma-gojo', { origem: { mundo: 'Jujutsu', obra: 'Jujutsu Kaisen' }, idadeVivida: 16, habilidadesMentais: { energia: 99 } }, 'corpo-gojo');
    // João morre e transmigra para o corpo de Gojo, deslocando a alma original (troca)
    expect(() => R.transferirAlma('alma-joao', 'corpo-gojo', { motivo: 'transmigração' })).toThrow(/use troca/);
    R.transferirAlma('alma-joao', 'corpo-gojo', { motivo: 'transmigração', cap: 1, troca: true });
    const g = R.pessoa('corpo-gojo'); const j = R.pessoa('corpo-joao');
    // com o corpo ficaram: idade física, itens, habilidade física, nome público e como os outros o veem
    expect(g).toMatchObject({ alma: 'alma-joao', nomePublico: 'Satoru Gojo', idadeFisica: 16, idadeVivida: 34, itens: ['venda'], comoOsOutrosOVeem: { Geto: { afeto: 80 } } });
    // com a alma vieram: memórias (inclusive de origem), habilidade mental e o que ele sente pelos outros
    expect(g.habilidades).toEqual({ reflexos: 95, programar: 70 }); expect(g.habilidades.energia).toBeUndefined(); expect(g.origem).toEqual({ mundo: 'Terra', obra: null });
    expect(g.memorias).toEqual(['leu o mangá até o cap. 236', { tipo: 'transmigracao', de: 'corpo-joao', para: 'corpo-gojo', cap: 1 }]); expect(g.sentimentos).toEqual({ Geto: { afeto: -20 } });
    // nada duplicou: o celular continua no corpo de João; a alma de Gojo foi para lá
    expect(j).toMatchObject({ alma: 'alma-gojo', itens: ['celular', 'carteira'], idadeFisica: 34 }); expect(g.itens).not.toContain('celular'); expect(R.conferirConservacao()).toEqual([]);
    // persiste e é conferível depois de exportar
    const R2 = M.criarRegistroDeAlmas({ estadoSalvo: JSON.parse(JSON.stringify(R.exportar())) }); expect(R2.pessoa('corpo-gojo')).toEqual(g); expect(R2.historico().at(-1)).toMatchObject({ alma: 'alma-joao', deslocada: 'alma-gojo' });
    // conservação pega duplicação forjada
    const forjado = R.exportar(); forjado.corpos['corpo-gojo'].itens.push('celular'); forjado.corpos['corpo-joao'].alma = 'alma-joao';
    expect(M.criarRegistroDeAlmas({ estadoSalvo: forjado }).conferirConservacao()).toEqual(expect.arrayContaining(['item duplicado: celular', 'alma em dois corpos: alma-joao']));
  });
});

describe('MN-C07', () => {
  it('MN-C07 Salvar vítima invalida funeral, vingança e previsão sem apagar memória da obra original', () => {
    const N = M.criarNucleo({ personagens: { J: { nome: 'João' }, R: { nome: 'Rui' }, A: { nome: 'Ana' }, V: { nome: 'Vítor' } } });
    N.registrarAcao('enterrar', { pre: [], efe: [] }); N.registrarAcao('vingar', { pre: [], efe: [] }); N.registrarAcao('casar', { pre: [], efe: [] }); N.registrarAcao('salvar', { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'salvo', valor: true }] });
    const marcos = [{ id: 'morte-rui', tipo: 'morrer', participantes: ['R'], janela: { cap: 2, ate: 3 } },
      { id: 'funeral', tipo: 'enterrar', participantes: ['A', 'R'], janela: { cap: 4, ate: 5 }, dependencias: ['morte-rui'] },
      { id: 'vinganca', tipo: 'vingar', participantes: ['A', 'V'], janela: { cap: 10, ate: 20 }, dependencias: ['funeral'] },
      { id: 'casamento-ana', tipo: 'casar', participantes: ['A'], janela: { cap: 30, ate: 40 } }];
    const lemb = [{ obra: 'Mares', cap: 2, texto: 'Rui morre na emboscada' }, { obra: 'Mares', cap: 12, texto: 'Ana se vinga de Vítor' }];
    const K = M.criarConhecimentoDaObra(N, 'J', { lembrancas: lemb, marcos });
    // o transmigrado salva Rui; passa a janela da morte
    N.definirInstante({ cap: 2, cena: 0 }); N.emitir('salvar', { agente: 'J', paciente: 'R' }); N.definirInstante({ cap: 4, cena: 0 });
    const p = M.propagarDivergencia(N, marcos, { conhecimento: K });
    expect(p.divergentes).toEqual(['morte-rui']); expect(p.invalidados.map((x) => [x.id, x.cadeia])).toEqual([['funeral', ['morte-rui', 'funeral']], ['vinganca', ['morte-rui', 'funeral', 'vinganca']]]);
    expect(p.invalidados[1].motivo).toBe('depende de funeral, que foi invalidado'); expect(p.ativos).toEqual(['casamento-ana']); // o que não depende da morte continua cobrado
    // previsões do transmigrado: a da morte é refutada; funeral e vingança perdem confiança como dependentes
    expect(K.previsao('morte-rui').estado).toBe('refutada'); expect(K.previsao('funeral').confianca).toBeLessThan(K.previsao('casamento-ana').confianca);
    // a memória da obra original continua igual
    expect(K.lembranca()).toEqual(lemb);
    // sem divergência nada é invalidado
    const N2 = M.criarNucleo({ personagens: { R: { nome: 'Rui' }, A: { nome: 'Ana' }, V: { nome: 'Vítor' } } }); N2.definirInstante({ cap: 2, cena: 0 }); N2.emitir('morrer', { paciente: 'R' }); N2.definirInstante({ cap: 3, cena: 0 });
    const p2 = M.propagarDivergencia(N2, marcos); expect(p2.divergentes).toEqual([]); expect(p2.invalidados).toEqual([]); expect(p2.estados[0].estado).toBe('confirmado');
  });
});

describe('MN-C05', () => {
  it('MN-C05 Poder sem correspondência fica indisponível até haver regra autorizada', () => {
    const N = M.criarNucleo({ personagens: { G: { nome: 'Gojo' } } }); const g = N.pers('G'); N.emitir('mudar_estado', { objeto: g, atributo: 'brilho', valor: 5 });
    const C = M.criarConversaoEntreUniversos({ regras: [{ id: 'r1', de: 'jujutsu', para: 'mares', poder: 'energia amaldiçoada', vira: 'brilho concentrado', recurso: 'brilho', custo: 3, autorizadaPor: 'autor' },
      { id: 'r2', de: 'jujutsu', para: 'mares', poder: 'domínio', proibido: true, motivo: 'domínios não existem neste mundo', autorizadaPor: 'autor' }] });
    const viajante = { poderes: ['energia amaldiçoada', 'domínio', 'seis olhos'] };
    expect(C.converter(viajante, 'jujutsu', 'mares').map((x) => [x.poder, x.estado])).toEqual([['energia amaldiçoada', 'disponivel'], ['domínio', 'proibido'], ['seis olhos', 'indisponivel']]);
    expect(C.converter(viajante, 'jujutsu', 'mares')[2].motivo).toMatch(/sem regra autorizada de jujutsu para mares/);
    // usar: indisponível e proibido não chegam ao núcleo; o convertido paga o custo e o núcleo recusa sem recurso
    expect(C.usar(N, 'G', 'seis olhos', 'jujutsu', 'mares')).toMatchObject({ ok: false, estado: 'indisponivel' }); expect(C.usar(N, 'G', 'domínio', 'jujutsu', 'mares')).toMatchObject({ ok: false, estado: 'proibido' });
    const u = C.usar(N, 'G', 'energia amaldiçoada', 'jujutsu', 'mares'); expect(u).toMatchObject({ ok: true, vira: 'brilho concentrado', custo: 3 }); expect(N.estadoDe?.(g)?.brilho ?? N.estado.estado?.[g]?.brilho).toBe(2);
    expect(C.usar(N, 'G', 'energia amaldiçoada', 'jujutsu', 'mares').ok).toBe(false); // só 2 de brilho: o núcleo recusa
    // com regra autorizada, o poder antes indisponível passa a valer; regra sem autor é recusada; outro par de universos não herda a regra
    expect(() => C.autorizar({ id: 'r3', de: 'jujutsu', para: 'mares', poder: 'seis olhos', vira: 'visão de vidro', recurso: 'brilho', custo: 1 })).toThrow(/sem autorização/);
    C.autorizar({ id: 'r3', de: 'jujutsu', para: 'mares', poder: 'seis olhos', vira: 'visão de vidro', recurso: 'brilho', custo: 1, autorizadaPor: 'autor' });
    expect(C.converter(viajante, 'jujutsu', 'mares')[2]).toMatchObject({ estado: 'disponivel', vira: 'visão de vidro' }); expect(C.usar(N, 'G', 'seis olhos', 'jujutsu', 'mares').ok).toBe(true);
    expect(C.converter(viajante, 'jujutsu', 'ilhas').every((x) => x.estado === 'indisponivel')).toBe(true);
  });
});

describe('MN-C08', () => {
  it('MN-C08 Claude exporta dados sem código executável e erros aparecem antes da geração', async () => {
    const { readFileSync } = await import('node:fs'); const { pacoteMaresDeVidro } = await import('../../tools/mn/fixtures.mjs');
    const v1 = pacoteMaresDeVidro(M); const texto = JSON.stringify(v1);
    // pacote do formato 1 (como uma IA externa exportaria): passa por todas as etapas, inclusive a pré-simulação de um capítulo
    const r = M.assistenteDeImportacao(texto, { escreverObra: M.escreverObra }); expect(r.erros).toEqual([]); expect(r.etapas).toEqual(['ler', 'sem-codigo', 'validar', 'diferencas', 'pre-simulacao']); expect(r.previa.palavras).toBeGreaterThan(100); expect(r.convertido).not.toBeNull();
    // diferenças em relação ao pacote atual: personagem novo entra, nome muda
    const novo = structuredClone(v1); novo.personagens.push({ id: 'Z', nome: 'Zé', genero: 'm', papel: 'aliado', tracos: ['quieto'], metas: ['pescar'], voz: 'calmo' }); novo.personagens[0].nome = 'Larissa';
    const d = M.assistenteDeImportacao(JSON.stringify(novo), { pacoteAtual: r.pacote, preSimular: false }); expect(d.diferencas).toEqual(expect.arrayContaining([{ tipo: 'entra', caminho: '$.personagens[id=Z]' }, { tipo: 'muda', caminho: '$.personagens[id=L].nome', de: 'Lara', para: 'Larissa' }]));
    // erros aparecem antes da geração, cada um na sua etapa
    expect(M.assistenteDeImportacao('{"manifesto": ', {})).toMatchObject({ ok: false, paradoEm: 'ler' });
    const cod = structuredClone(v1); cod.personagens[0].metas = ['(x) => fetch("http://mal")']; expect(M.assistenteDeImportacao(JSON.stringify(cod))).toMatchObject({ ok: false, paradoEm: 'sem-codigo', erros: [{ caminho: '$.personagens[0].metas[0]' }] });
    const ref = M.converterPacoteV1(structuredClone(v1)).pacote; ref.fontes = [{ id: 'f', obra: 'x' }]; ref.marcos = [{ id: 'm', tipo: 't', participantes: ['ninguem'], resultadoEsperado: 'x', janela: { cap: 1, ate: 2 }, precondicoes: [], politica: 'alteravel' }];
    expect(M.assistenteDeImportacao(JSON.stringify(ref))).toMatchObject({ ok: false, paradoEm: 'validar' });
    let gerou = 0; const quebra = () => { gerou++; throw new Error('pacote sem lugar inicial'); }; expect(M.assistenteDeImportacao(texto, { escreverObra: quebra })).toMatchObject({ ok: false, paradoEm: 'pre-simulacao' }); expect(gerou).toBe(1);
    // o exemplo válido publicado em docs/modelos-json também passa
    expect(M.assistenteDeImportacao(readFileSync(new URL('../../docs/modelos-json/exemplos/universo.valido.json', import.meta.url), 'utf8'), { escreverObra: M.escreverObra }).ok).toBe(true);
    // o carregador do motor lê o formato 2 direto: os dois pilotos convertidos 1 → 2 geram exatamente o mesmo texto
    for (const u of ['jujutsu', 'ilhas-de-sal']) { const v1u = pacoteDe(u); const a = M.escreverObra({ pacote: v1u, capitulos: 2, palavras: 500, semente: 'rt' }); const b = M.escreverObra({ pacote: M.converterPacoteV1(structuredClone(v1u)).pacote, capitulos: 2, palavras: 500, semente: 'rt' });
      expect(b.capitulos.map((c) => c.texto), u).toEqual(a.capitulos.map((c) => c.texto)); }
  });
});
