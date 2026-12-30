import { describe, it, expect } from 'vitest';
import { prepararUniverso, atlasDe, invalidarMarcos, valoresDoUniverso, conferirBloco } from '../../engine/src/procedural/universo.js';
import { escreverProcedural } from '../../engine/src/procedural/planejador.js';
import { validarMovimento, VALORES_UNIVERSO } from '../../engine/src/procedural/escalas.js';
import { NUCLEOS_UNIVERSO } from '../../engine/src/procedural/nucleos-universo.js';
import { preencherMovimento } from '../../engine/src/procedural/montagem.js';
import { POR_ID } from '../../engine/src/procedural/catalogo.js';
import { op, universoOP } from './lib-uc.js';
describe('programa UC · fase C', () => {
  it('UC-C01 prepararUniverso com a entrada irmao-de-dadan começa na era da infância de Luffy, no Reino de Goa (East Blue), com Ace, Sabo, Dadan e Garp vivos e por perto', () => {
    const U = universoOP();
    expect(U.era).toBe('Infância de Luffy'); expect(U.modo).toBe('reencarnacao'); expect(U.inicio).toBe('vila-moinho');
    expect(U.lugares[U.inicio].dentro).toBe('reino-de-goa'); expect(U.zonaDe[U.inicio]).toBe('east-blue');
    for (const p of ['ace', 'sabo', 'curly-dadan', 'garp']) expect(['reino-de-goa', 'vila-moinho'], p).toContain(U.posicoes[p]);
    expect(U.elenco.find((p) => p.nome === 'Ace')).toBeTruthy();
    expect(() => prepararUniverso(op(), { entrada: 'nao-existe' })).toThrow(/entrada desconhecida/);
    const T = prepararUniverso(op(), { entrada: 'corpo-de-ace' }); expect(T.elenco[0]).toMatchObject({ nome: 'Ace', papel: 'protagonista' }); expect(T.elenco.filter((p) => p.nome === 'Ace').length).toBe(1);
  });
  it('UC-C02 o itinerário de Vila Moinho até Alabasta passa por Loguetown e pela Reverse Mountain, e não existe caminho que leve do East Blue ao North Blue sem a Reverse Mountain', () => {
    const U = universoOP({ alvo: 'saga-alabasta' });
    expect(U.caminho[0]).toBe('vila-moinho'); expect(U.caminho.at(-1)).toBe('alabasta'); expect(U.caminho).toContain('loguetown'); expect(U.caminho).toContain('reverse-mountain');
    expect(U.itinerario).toContain('reverse-mountain'); expect(U.itinerario.length).toBeLessThanOrEqual(6);
    const A = atlasDe(op()); for (const de of ['vila-moinho', 'loguetown', 'arlong-park']) expect(A.rota(de, 'north-blue')).toContain('reverse-mountain');
    const semRM = structuredClone(op()); semRM.lugares.lugares = semRM.lugares.lugares.filter((l) => l.id !== 'reverse-mountain').map((l) => ({ ...l, liga: (l.liga || []).filter((x) => x !== 'reverse-mountain') }));
    expect(atlasDe(semRM).rota('vila-moinho', 'north-blue')).toBeNull();
  });
  it('UC-C03 cada personagem do elenco tem lugar no ponto de corte (Crocodile em Alabasta, Arlong em Arlong Park), e o elenco traz quem está no lugar inicial e o antagonista do arco', () => {
    const U = universoOP(); expect(U.antagonista).toBe('arlong'); expect(U.local.arlong).toBe('arlong-park'); expect(U.destino).toBe('arlong-park');
    const A = universoOP({ alvo: 'saga-alabasta' }); expect(A.antagonista).toBe('crocodile'); expect(A.local.crocodile).toBe('alabasta');
    for (const p of U.elenco) expect(p.lugar, p.nome).toBeTruthy();
    expect(U.elenco.filter((p) => p.papel !== 'protagonista' && [U.inicio, 'reino-de-goa'].includes(p.lugar)).length).toBeGreaterThanOrEqual(2);
    expect(U.elenco.find((p) => p.papel === 'antagonista').nome).toBe('Arlong');
  });
  it('UC-C04 depois da divergência num marco, todo marco que depende dele (pelas causas) fica invalidado e nunca volta como lembrança, notícia ou marco seguinte', () => {
    const U = universoOP(); const inv = invalidarMarcos(U, 'ev-zoro-entra');
    expect(inv).toContain('ev-zoro-entra'); expect(inv).toContain('ev-usopp-entra'); expect(inv).toContain('ev-nami-entra'); expect(inv).not.toContain('ev-alvida');
    const v = valoresDoUniverso(U, { lugarIdx: 1, invalidos: inv }); expect(inv).not.toContain(v.marcoId);
    let vistos = 0;
    for (let s = 1; s <= 30; s++) { const r = escreverProcedural({ semente: String(s), cenas: 5 }, { universo: U }); for (const b of r.blocos) { const ant = new Set(b.universo.invalidos); if (b.universo.marco) expect(ant.has(b.universo.marco), `${s} #${b.ordem}`).toBe(false); for (const m of U.marcos) if (ant.has(m.id)) { expect(b.texto.includes(m.titulo)).toBe(false); vistos++; } } }
    expect(vistos).toBeGreaterThan(0);
 }, 120000);
  it('UC-C05 as notícias só trazem acontecimentos já ocorridos no ponto de corte e em outro lugar, e a lembrança da obra fala só de marcos futuros ainda válidos', () => {
    const U = universoOP(); const passado = new Map(U.passado.map((e) => [e.titulo, e])); const futuro = new Set(U.marcos.map((m) => m.titulo));
    for (let i = 0; i < U.itinerario.length; i++) {
      const v = valoresDoUniverso(U, { lugarIdx: i }); const e = passado.get(v.noticia); expect(e, v.noticia).toBeTruthy(); expect(e.lugar).not.toBe(U.itinerario[i]);
      expect(futuro.has(v.marco)).toBe(true); expect(passado.has(v.marco)).toBe(false);
    }
    expect(U.passado.every((e) => !U.marcos.some((m) => m.id === e.id))).toBe(true);
  });
  it('UC-C06 com uma fruta do diabo na ficha, nenhum bloco mostra o protagonista nadando ou mergulhando, e o poder aparece pelo nome do sistema', () => {
    const U = universoOP(); expect(U.restricoes.map((r) => r.id)).toEqual(['nao-nada']);
    expect(conferirBloco(U, { funcao: 'tentativa', texto: 'Kaito mergulhou atrás do barco.', presentes: ['Kaito'], protagonistaTemPoder: true })).toEqual(['regra do mundo: quem tem o poder não consegue nadar']);
    expect(conferirBloco(U, { funcao: 'tentativa', texto: 'Não havia nada a fazer.', presentes: ['Kaito'], protagonistaTemPoder: true })).toEqual([]);
    let poder = 0; for (let s = 1; s <= 40; s++) { const r = escreverProcedural({ semente: String(s), cenas: 5 }, { universo: U }); expect(r.texto).not.toMatch(/(^|[^\p{L}])(nad(ar|ou|ava|ando|aram)|mergulh\p{L}*)/u); poder += (r.texto.match(/Mera Mera no Mi/g) || []).length; }
    expect(poder).toBeGreaterThan(0); expect(prepararUniverso(op(), { entrada: 'irmao-de-dadan' }).restricoes).toEqual([]);
 }, 120000);
  it('UC-C07 as variáveis do universo resolvem com dados do cânone e o validador de movimentos as aceita', () => {
    const U = universoOP(); const v = valoresDoUniverso(U, { antagonistaNome: 'Arlong' });
    expect(v).toMatchObject({ mundo: 'One Piece', regiao: 'East Blue', poder: 'a Mera Mera no Mi', org: 'a Marinha', era: 'Infância de Luffy' }); expect(v.ameaca).toMatch(/Arlong/);
    for (const k of VALORES_UNIVERSO) expect(typeof v[k], k).toBe('string');
    for (const [f, l] of Object.entries(NUCLEOS_UNIVERSO)) for (const t of l) expect(validarMovimento(t, { camada: 'nucleo', papeis: ['A', ...POR_ID[f].papeis.split('')], universo: true }), f).toEqual([]);
    expect(validarMovimento('{A} pensou em {mundo}.', { camada: 'nucleo' }).join()).toMatch(/variável desconhecida \{mundo\}/);
    expect(preencherMovimento('{A} viu {org} chegar.', { papeis: { A: { tipo: 'pessoa', nome: 'Kaito', genero: 'm' } }, valores: v })).toBe('Kaito viu a Marinha chegar.');
  });
});
