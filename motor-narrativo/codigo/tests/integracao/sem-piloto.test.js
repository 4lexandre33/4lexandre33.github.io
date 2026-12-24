// v4.45 · P13-A-01 / BUG-024: universo sem nada do piloto — elenco livre e enredo genérico por funções de cena
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { readFileSync } from 'node:fs';

// pacote inventado para o teste: duas protagonistas, um antagonista, um aliado, nenhum mentor; sem poderes nem vocabulário
const pacote = () => ({
  manifesto: { id: 'mares-de-vidro', nome: 'Mares de Vidro', versao: '1.0.0', formato: 1, enredo: 'generico', energia: 'brilho' },
  personagens: [
    { id: 'L', nome: 'Lara', genero: 'f', papel: 'protagonista', tracos: ['teimosa'], metas: ['achar o irmão', 'aprender a navegar sozinha'], voz: 'seco' },
    { id: 'N', nome: 'Nádia', genero: 'f', papel: 'protagonista', tracos: ['calma'], metas: ['pagar a dívida do barco'], voz: 'calmo' },
    { id: 'V', nome: 'Orestes', genero: 'm', papel: 'antagonista', tracos: ['frio'], metas: ['ficar com o porto'], voz: 'frio' },
    { id: 'C', nome: 'Caetano', genero: 'm', papel: 'aliado', tracos: ['falante'], metas: ['abrir uma taverna'], voz: 'debochado' },
  ],
  lugares: [
    { nome: 'o cais de vidro', amb: ['porto'], som: ['o tilintar das tábuas transparentes'], cheiro: ['sal e resina'], luz: ['o sol quebrado na água'], tato: ['a madeira fria e lisa'] },
    { nome: 'a casa de Lara', amb: ['casa'], som: ['a chaleira chiando'], cheiro: ['pão dormido'], luz: ['uma vela só'], tato: ['o chão de pedra gasto'] },
    { nome: 'o farol apagado', amb: ['ruína'], som: ['o vento nas frestas'], cheiro: ['óleo velho'], luz: ['a lanterna morta lá em cima'], tato: ['a escada úmida'] },
  ],
  regras: Object.fromEntries(M.EIXOS_REGRAS.map((e) => [e, { tipo: 'comum' }])),
  entidades: [{ id: 'mapa', nome: 'o mapa rasgado', tipo: 'objeto', origem: 'o farol apagado', funcao: 'pista' }, { id: 'chave', nome: 'a chave de cobre', tipo: 'objeto', origem: 'a casa de Orestes', funcao: 'revelação' }],
});

describe('P13-A', () => {
  it('elenco livre (sem papéis G/M/B/A obrigatórios)', () => {
    const p = pacote(); expect(M.validarPacote(p)).toEqual([]);
    // o enredo do piloto continua exigindo os papéis dele; o genérico precisa só de uma protagonista
    expect(M.validarPacote({ ...p, manifesto: { ...p.manifesto, enredo: 'piloto' } }).some((e) => /precisa do papel/.test(e.mensagem))).toBe(true);
    expect(M.validarPacote({ ...p, personagens: p.personagens.filter((x) => x.papel !== 'protagonista') }).map((e) => e.mensagem)).toContain('o enredo "generico" precisa de pelo menos um personagem com papel "protagonista"');
    const o = M.escreverObra({ pacote: p, capitulos: 4, semente: 'livre', palavras: 600 }); const N = o.nucleoAPI;
    expect(o.generico).toBe(true); expect(o.capitulos).toHaveLength(4);
    const texto = o.capitulos.map((c) => c.texto).join('\n');
    // as duas protagonistas focalizam cenas; nada do piloto aparece
    for (const nome of ['Lara', 'Nádia']) expect(o.capitulos.flatMap((c) => c.cenas).some((x) => x.foco === nome)).toBe(true);
    for (const t of ['Gojo', 'Satoru', 'Tomé', 'Infinito', 'jujutsu', 'clã']) expect(texto).not.toContain(t);
    // obra válida: cada frase realiza um evento do núcleo (sem violação) ou um movimento de discurso; cada cena tem função
    for (const c of o.capitulos) { expect(c.palavras).toBeGreaterThan(150); for (const x of c.cenas) expect(M.FUNCOES_CENA[x.funcao]).toBeTruthy();
      for (const f of c.frases) { expect(!!f.ev || !!f.movimento, f.texto).toBe(true); for (const id of f.ev || []) { const e = N.eventoPorId(id); expect(e).toBeTruthy(); expect(e.violacoes || []).toEqual([]); expect(e.instante.cap).toBe(c.numero); } } }
    // o arco tem começo e fim: estabelece no capítulo 1, resolve no último
    expect(o.capitulos[0].plano[0]).toBe('estabelecer'); expect(o.capitulos.at(-1).plano).toEqual(expect.arrayContaining(['resolver']));
    // as pistas do pacote são reveladas e ficam no núcleo como saber de quem soube
    expect(N.sabe('L', 'o mapa rasgado tinha vindo de o farol apagado') || N.sabe('N', 'o mapa rasgado tinha vindo de o farol apagado')).toBe(true);
    // contrações e determinismo
    expect(texto).not.toMatch(/\b(de o|em a|em o|de a)\b/);
    expect(M.escreverObra({ pacote: pacote(), capitulos: 4, semente: 'livre', palavras: 600 }).capitulos.map((c) => c.texto).join('\n')).toBe(texto);
    expect(() => M.escreverObra({ pacote: pacote(), capitulos: 2, retomar: {} })).toThrow(/formato|checkpoint/); /* MN-D08: o genérico retoma; um checkpoint vazio é recusado como inválido */
  });

  it('enredo genérico sem nomes do piloto no núcleo', () => {
    // v4.46 · P13-A-02: os termos canônicos do piloto moram em piloto.js (e no pacote jujutsu); o núcleo não os escreve
    const src = (f) => readFileSync(new URL(`../../engine/src/${f}`, import.meta.url), 'utf8');
    for (const f of ['enredo.js', 'obra.js', 'enredo-generico.js', 'cenas.js', 'nucleo.js', 'pacotes.js']) expect(src(f), f).not.toMatch(/gojo|jujutsu|satoru/i);
    expect(src('piloto.js')).toMatch(/PROTAGONISTA_PILOTO = 'Gojo'/);
    // a obra genérica não tem nenhuma entidade do piloto no núcleo
    const o = M.escreverObra({ pacote: pacote(), capitulos: 2, semente: 'sem-nomes', palavras: 500 }); const N = o.nucleoAPI;
    const nomes = [...o.elenco.map((e) => e.nome), ...o.capitulos.flatMap((c) => c.frases.flatMap((f) => (f.ev || []).map((id) => JSON.stringify(N.eventoPorId(id)))))].join(' '); for (const t of [...M.NOMES_PILOTO, 'jujutsu']) expect(nomes).not.toContain(t.replace(/^O[s]? /, ''));
    // e o piloto continua falando a sua língua, agora vinda de piloto.js
    expect(M.UNIVERSO_PADRAO).toBe('jujutsu'); expect(M.PILOTO_JUJUTSU).toBe(M.PLANO_PILOTO);
    expect(M.escreverObra({ capitulos: 1, semente: 'piloto-nomes', palavras: 600 }).capitulos[0].texto).toMatch(/Gojo/);
  }, 120000);
});
