// KB-A · bases de conhecimento: inventário com origem, licença, cobertura e uso
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

const RAIZ = new URL('../../', import.meta.url).pathname;
describe('bases de conhecimento (KB)', () => {
  it('inventário das bases com origem, licença e cobertura', () => {
    const r = JSON.parse(execFileSync(process.execPath, [RAIZ + 'tools/desenvolvimento/inventario-bases.mjs'], { encoding: 'utf8' }));
    expect(r.problemas).toEqual([]);
    const inv = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/INVENTARIO_BASES.json', 'utf8'));
    const nomes = inv.bases.map((b) => b.arquivo);
    for (const f of readdirSync(RAIZ + 'lexico').filter((x) => x.endsWith('.txt') && !x.startsWith('LICENCA'))) expect(nomes).toContain('lexico/' + f);
    for (const f of readdirSync(RAIZ + 'engine/src/dados')) expect(nomes).toContain('engine/src/dados/' + f);
    for (const b of inv.bases) { expect(b.origem).not.toBe('NÃO DECLARADA'); expect(b.licenca).not.toBe('NÃO DECLARADA'); expect(b.bytes).toBeGreaterThan(0); }
    // cobertura medida pelo cabeçalho onde existe (formas, frases, palavras do corpus)
    expect(inv.bases.find((b) => b.arquivo === 'lexico/lexico.txt').cobertura.formas).toBeTruthy();
    expect(inv.bases.find((b) => b.arquivo === 'lexico/combinacoes.txt').cobertura.ud_frases).toBeTruthy();
    // as bases grandes são de fato usadas pelo motor
    for (const f of ['lexico/lexico.txt', 'lexico/relacoes.txt', 'lexico/combinacoes.txt', 'lexico/afixos.txt']) expect(inv.bases.find((b) => b.arquivo === f).usadaNoMotor, f).toBe(true);
  });

  it('valência e frames verbais a partir das bases existentes', () => {
    // os 600 verbos mais usados nas bases, cada um com frame, transitividade e regência medidas (só contagens)
    const vs = M.verbosComValencia(); expect(vs.length).toBe(600);
    for (const v of vs) { const x = M.valenciaDe(v); expect(M.FRAMES_VERBAIS).toContain(x.frame); for (const r of x.regencias) expect(r.p === null || (r.p > 0 && r.p <= 1)).toBe(true); }
    const f = (v) => M.valenciaDe(v);
    for (const [v, prep] of [['gostar', 'de'], ['precisar', 'de'], ['pensar', 'em'], ['acreditar', 'em'], ['olhar', 'para'], ['sair', 'de'], ['chegar', 'a']]) { expect(f(v).regencias.map((r) => r.prep), v).toContain(prep); expect(['transitivo indireto', 'bitransitivo'], v).toContain(f(v).frame); }
    for (const v of ['ser', 'estar', 'ficar']) expect(f(v).frame, v).toBe('ligacao');
    for (const v of ['dar', 'pedir', 'entregar']) expect(f(v).frame, v).toBe('bitransitivo');
    expect(f('dormir').frame).toBe('intransitivo'); expect(f('perder').frame).toMatch(/transitivo direto|bitransitivo/);
    // a regência escrita à mão manda; a medida vem junto, com a proporção observada
    expect(f('confiar')).toMatchObject({ fonte: 'curada+corpus', frame: 'transitivo indireto' }); expect(f('confiar').regencias[0]).toMatchObject({ prep: 'em' }); expect(f('confiar').regencias[0].p).toBeGreaterThan(0.1);
    expect(f('lembrar-se').lema).toBe('lembrar'); expect(f('xyzar')).toBeNull();
    // o arquivo gerado declara a fonte e diz que são só contagens; e está no inventário com origem e licença
    expect(readFileSync(new URL('../../engine/src/dados/valencias.js', import.meta.url), 'utf8')).toMatch(/^\/\/ gerado por tools\/construir-valencias.mjs a partir de lexico\/combinacoes.txt \(só contagens\)/);
    const inv = JSON.parse(execFileSync(process.execPath, [RAIZ + 'tools/desenvolvimento/inventario-bases.mjs'], { encoding: 'utf8' })); expect(inv.problemas).toEqual([]);
  });

  it('relações conceituais integradas à recuperação e à desambiguação', () => {
    M.carregarLexico(readFileSync(new URL('../../lexico/lexico.txt', import.meta.url), 'utf8')); M.carregarRelacoes(readFileSync(new URL('../../lexico/relacoes.txt', import.meta.url), 'utf8'));
    // desambiguação: o sentido mais geral de uma palavra polissêmica sai do contexto, com o motivo
    const d = (w, c) => M.desambiguarPorRelacoes(w, c);
    expect(d('vela', ['luz', 'escuro', 'pavio']).sentido).toBe('lâmpada'); expect(d('vela', ['luz', 'escuro', 'pavio']).motivo).toMatch(/liga-se ao contexto por/);
    expect(d('espada', ['baralho', 'jogo', 'naipe']).sentido).toBe('baralho'); expect(d('espada', ['luta', 'sangue', 'lâmina']).sentido).toBe('gládio');
    expect(d('cabo', ['corda', 'navio']).sentido).toBe('corda'); expect(d('cabo', ['faca', 'punho']).sentido).toBe('alça');
    expect(d('vela', []).motivo).toBe('nenhuma pista no contexto; ficou o primeiro sentido da base'); expect(d('xyzw', ['a'])).toBeNull();
    // recuperação: a consulta se expande pela vizinhança conceitual; com desambiguação, a palavra polissêmica só puxa o sentido apoiado
    const livre = M.expandirConsulta('espada baralho naipe'); const des = M.expandirConsulta('espada baralho naipe', { desambiguar: M.desambiguarPorRelacoes });
    expect(livre.get('arma')).toBe(0.5); expect(des.get('arma')).toBeLessThan(livre.get('arma')); expect(des.get('carta')).toBe(0.8); /* "arma" deixa de vir direto de "espada" (só por sinônimos, com peso menor) */
    expect([...M.vizinhancaConceitual('espada')]).toEqual(expect.arrayContaining(['espada', 'gládio', 'lâmina', 'arma']));
    // cobertura medida por conceito usado na geração: dos substantivos, verbos e adjetivos do texto, quantos têm relações
    const o = M.escreverObra({ capitulos: 2, semente: 'r1', universo: 'jujutsu', palavras: 800 }); const C = M.coberturaConceitual(o.capitulos.map((c) => c.texto));
    expect(C.conceitos).toBeGreaterThan(200); expect(C.cobertura).toBeGreaterThan(0.85); for (const k of ['N', 'V', 'A']) expect(C.porClasse[k].cobertura, k).toBeGreaterThan(0.8);
    expect(C.semRelacao.length).toBeGreaterThan(0); expect(C.comRelacao).toBe(Math.round(C.cobertura * C.conceitos));
  }, 300000);

  it('bibliotecas de situações, conflitos e dilemas com pré-condições', () => {
    // cada entrada tem parâmetros, pré-condições, efeitos (ou opções com efeitos) e função narrativa — nenhuma é frase pronta
    for (const [nome, bib] of Object.entries(M.BIBLIOTECAS)) { expect(bib.length, nome).toBeGreaterThanOrEqual(4); for (const e of bib) expect(M.validarEntrada(e), `${nome}/${e.id}`).toEqual([]); }
    expect(new Set(Object.values(M.BIBLIOTECAS).flat().map((e) => e.funcao)).size).toBeGreaterThanOrEqual(6);
    expect(M.validarEntrada({ id: 'x', parametros: { a: {} }, precondicoes: [['vivo', 'b']], efeitos: [['revela', 'a']], funcao: 'enfeitar', gen: 'Gojo sorriu.' })).toEqual(['função narrativa desconhecida: enfeitar', 'entrada com frase pronta', 'parâmetro não declarado: b']);
    // pré-condições decidem o que é aplicável no estado da história
    const E = { personagens: {
      G: { nome: 'Gojo', papel: 'protagonista', objetivos: ['proteger', 'dever'], relacoes: { B: { confianca: 3, afeto: 4 }, A: { confianca: 4, afeto: 2 }, X: { medo: 2, confianca: -4 }, M: { confianca: 2 } } },
      B: { nome: 'Shoko', papel: 'aliado', ferido: true, segredos: ['viu o mandante'], relacoes: { G: { confianca: 2 } } },
      A: { nome: 'Geto', papel: 'aliado', segredos: ['vai trair o colégio'], relacoes: { G: { confianca: 3 } } },
      X: { nome: 'Toji', papel: 'antagonista', objetivos: ['violencia'], relacoes: {} },
      M: { nome: 'Yaga', papel: 'mentor', relacoes: {} },
    } };
    const ids = (bib) => [...new Set(M.aplicaveis(bib, E, { limite: 500 }).map((x) => x.id))].sort();
    expect(ids(M.SITUACOES_BIBLIOTECA)).toEqual(expect.arrayContaining(['pedido-de-socorro', 'encontro-com-o-inimigo', 'segredo-descoberto', 'licao-do-mentor', 'despedida']));
    expect(ids(M.SITUACOES_BIBLIOTECA)).not.toContain('chegada-de-estranho'); // não há figurante
    expect(ids(M.CONFLITOS_BIBLIOTECA)).toEqual(['medo-contra-dever', 'objetivos-incompativeis', 'traicao-de-aliado']);
    expect(ids(M.DILEMAS_BIBLIOTECA)).toEqual(['dever-ou-desejo', 'lealdade-ou-verdade', 'vinganca-ou-perdao']);
    // a instância liga os parâmetros e traz os efeitos com as entidades; quando falha, diz o que faltou
    const soc = M.instanciarEntrada(M.SITUACOES_BIBLIOTECA.find((e) => e.id === 'pedido-de-socorro'), { a: 'G', b: 'B' }, E);
    expect(soc).toMatchObject({ ok: true, funcao: 'aproximar', efeitos: [['objetivo', 'G', 'cuidar'], ['relacao', 'B', 'G', 'gratidao', 2]] });
    const tra = M.instanciarEntrada(M.CONFLITOS_BIBLIOTECA.find((e) => e.id === 'traicao-de-aliado'), { a: 'G', b: 'M' }, E);
    expect(tra.ok).toBe(false); expect(tra.falhas).toEqual(['b não é aliado', 'confianca de a por b é 2 (precisa >= 3)', 'b não guarda segredo']);
    const dil = M.aplicaveis(M.DILEMAS_BIBLIOTECA, E, { limite: 500 }).find((x) => x.id === 'vinganca-ou-perdao');
    expect(dil).toMatchObject({ ligacoes: { a: 'G', x: 'X' }, opcoes: [{ escolha: 'vingar-se', efeitos: [['conflito', 'G', 'X', 'externo']] }, { escolha: 'perdoar', efeitos: [['relacao', 'G', 'X', 'confianca', 3]] }] });
    // o estado muda, a aplicabilidade muda: curada Shoko, o socorro deixa de valer
    const E2 = { personagens: { ...E.personagens, B: { ...E.personagens.B, ferido: false } } }; expect(ids(M.SITUACOES_BIBLIOTECA)).toContain('pedido-de-socorro'); expect(M.aplicaveis(M.SITUACOES_BIBLIOTECA, E2, { limite: 500 }).some((x) => x.id === 'pedido-de-socorro')).toBe(false);
  });

  it('pipeline importar → validar → deduplicar → indexar → versionar', () => {
    const rodar = () => JSON.parse(execFileSync(process.execPath, [RAIZ + 'tools/pipeline-bases.mjs', '--verificar'], { encoding: 'utf8' }).trim().split('\n').pop());
    const a = rodar(), b = rodar();
    expect(a.problemas).toEqual([]); expect(a.bases).toBe(5); expect(b.hash).toBe(a.hash); // a reconstrução é reproduzível: o manifesto sai igual, byte a byte
    const man = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/BASES_VERSOES.json', 'utf8'));
    for (const x of man.bases) {
      expect(x.nome, x.arquivo).toBeTruthy(); expect(x.versao).toBeGreaterThan(0); expect(x.erros).toEqual([]); // validado
      expect(x.entradas).toBeGreaterThan(1000); expect(x.chavesDistintas).toBeGreaterThan(0); expect(x.chavesDistintas).toBeLessThanOrEqual(x.entradas); // indexado
      expect(x.linhasIdenticasRepetidas).toBeGreaterThanOrEqual(0); expect(x.chavesRepetidas).toBeGreaterThanOrEqual(0); // deduplicação medida
      expect(x.sha256).toMatch(/^[0-9a-f]{64}$/); // versionado
    }
    expect(man.gerados).toEqual([expect.objectContaining({ arquivo: 'engine/src/dados/valencias.js', reproduzivel: true })]);
    expect(man.gerados[0].sha256).toBe(man.gerados[0].reconstruido);
  }, 300000);
});

