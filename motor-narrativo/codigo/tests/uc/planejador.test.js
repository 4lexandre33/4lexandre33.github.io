import { describe, it, expect } from 'vitest';
import { escreverProcedural } from '../../engine/src/procedural/planejador.js';
import { auditarCoerencia } from '../../engine/src/procedural/universo.js';
import { NUCLEOS_UNIVERSO } from '../../engine/src/procedural/nucleos-universo.js';
import { reservasDe, montarBloco, preencherMovimento } from '../../engine/src/procedural/montagem.js';
import { moldesDe } from '../../engine/src/procedural/escalas.js';
import { POR_ID } from '../../engine/src/procedural/catalogo.js';
import { contarPalavrasCorpo } from '../../engine/src/contagem.js';
import { universoOP } from './lib-uc.js';
const U = universoOP(); const UA = universoOP({ alvo: 'saga-alabasta' });
const hist = (u, n, o = {}) => Array.from({ length: n }, (_, i) => escreverProcedural({ semente: String(i + 1), cenas: 3 + ((i + 1) % 6), tom: ['aventura', 'drama', 'terror'][i % 3] }, { universo: u, ...o }));
describe('programa UC · fase D', () => {
  it('UC-D01 escreverProcedural com universo usa o elenco e o itinerário do cânone, e sem universo continua lendo só a ficha', () => {
    const r = escreverProcedural({ semente: '1', personagens: [{ nome: 'Yuki' }], lugares: ['vila'] }, { universo: U });
    const nomes = new Set(r.blocos.flatMap((b) => Object.values(b.papeis))); expect(nomes.has('Yuki')).toBe(false); expect(nomes.has('Kaito')).toBe(true);
    expect(r.universo.itinerario).toEqual(U.itinerario.map((i) => U.lugares[i].nome)); expect(r.universo.antagonista).toBe('Arlong');
    for (const b of r.blocos) expect(U.itinerario).toContain(b.universo.lugar);
    const s = escreverProcedural({ semente: '1', personagens: [{ nome: 'Yuki' }, { nome: 'Mahito', papel: 'antagonista' }], lugares: ['vila', 'templo'] });
    expect(s.universo).toBeNull(); expect(s.blocos.some((b) => b.universo)).toBe(false); expect(new Set(s.blocos.flatMap((b) => Object.values(b.papeis)))).toContain('Yuki');
  });
  it('UC-D02 cada transição avança um passo do itinerário, e o clímax só acontece depois de chegar ao lugar do antagonista', () => {
    for (const r of [...hist(U, 25), ...hist(UA, 25)]) {
      expect(r.universo.itinerario.length).toBeGreaterThan(1);
      const Ux = r.universo.destino === 'Alabasta' ? UA : U; let ant = -1;
      for (const b of r.blocos) { const idx = Ux.itinerario.indexOf(b.universo.lugar); expect(idx).toBeGreaterThanOrEqual(0); if (ant >= 0) expect(idx - ant === 0 || idx - ant === 1, `#${b.ordem}`).toBe(true); ant = idx; }
      const cl = r.blocos.find((b) => b.funcao === 'climax'); expect(cl, 'clímax').toBeTruthy(); expect(cl.universo.lugar).toBe(Ux.destino); expect(r.universo.chegouAoDestino).toBe(true);
    }
  }, 120000);
  it('UC-D03 nenhum personagem age num bloco sem estar no lugar atual ou viajar com o protagonista', () => {
    let fora = 0, checados = 0;
    for (const r of [...hist(U, 30), ...hist(UA, 20)]) for (const b of r.blocos) for (const [p, nome] of Object.entries(b.papeis)) if (p !== 'A') { checados++; if (!b.universo.presentes.includes(nome)) fora++; }
    expect(checados).toBeGreaterThan(100); expect(fora).toBe(0);
    const r = hist(U, 10); for (const x of r) { const ap = x.blocos.find((b) => b.funcao === 'apresentacao' && b.papeis.P === 'Arlong'); if (ap) expect(ap.universo.lugar).toBe('arlong-park'); expect(x.blocos.filter((b) => b.universo.lugar !== 'arlong-park').some((b) => Object.values(b.papeis).includes('Arlong'))).toBe(false); }
  }, 120000);
  it('UC-D04 as funções de fanfic, poder, viagem, notícia e divergência têm núcleos que citam o mundo, o poder, a organização e o marco, e eles entram com peso maior', () => {
    for (const f of ['reencarnacao', 'chegada', 'reconhecimentoDoCanone', 'pontoDeDivergencia', 'usoDePoder', 'viagem', 'transicao', 'noticia']) expect(NUCLEOS_UNIVERSO[f]?.length, f).toBeGreaterThanOrEqual(2);
    const todos = Object.values(NUCLEOS_UNIVERSO).flat().join(' '); for (const v of ['{mundo}', '{poder}', '{org}', '{marco}', '{noticia}', '{regiao}', '{ameaca}']) expect(todos).toContain(v);
    expect(reservasDe('viagem', { universo: true }).nucleo.filter((m) => m.universo).length).toBe(NUCLEOS_UNIVERSO.viagem.length); expect(reservasDe('viagem').nucleo.some((m) => m.universo)).toBe(false);
    let comU = 0, uni = 0, prop = 0;
    for (const r of hist(U, 20)) for (const b of r.blocos) if (NUCLEOS_UNIVERSO[b.funcao]) { const nuc = b.movimentos.find((m) => m.startsWith('nucleo:')); comU++; if (/:u\d+$/.test(nuc)) uni++; prop += NUCLEOS_UNIVERSO[b.funcao].length / reservasDe(b.funcao, { universo: true }).nucleo.length; }
    expect(uni / comU).toBeGreaterThan(prop / comU);
  }, 120000);
  it('UC-D05 um bloco que cita lugar fora do alcance, personagem ausente, regra quebrada ou marco invalidado é recusado e trocado, com o motivo no rastro', () => {
    const ruins = ['Em Alabasta, {A} tentou de novo, com mais cuidado e menos pressa do que da última vez, sem olhar para trás.', 'Crocodile estava ali, olhando {A} de cima, e ninguém ousou dizer uma palavra sequer naquela hora.', '{A} mergulhou no mar gelado sem pensar duas vezes, e só voltou à tona muito tempo depois, sem fôlego.'];
    const extra = { nucleo: Object.fromEntries(['tentativa', 'obstaculo', 'reacao', 'dilema', 'plano', 'estabelecimento', 'alivio', 'reflexao'].map((f) => [f, ruins])) };
    const motivos = new Set(); let recusados = 0;
    for (let s = 1; s <= 12; s++) {
      const r = escreverProcedural({ semente: String(s), cenas: 5 }, { universo: U, movimentos: extra });
      for (const x of r.universo.recusas) for (const m of x.motivos) { recusados++; motivos.add(m.replace(/:.*/, '')); }
      for (const b of r.blocos) { expect(b.texto).not.toMatch(/Em Alabasta|Crocodile estava ali|mergulhou no mar gelado/); if (b.universo.recusas.length) expect(b.universo.recusas.length).toBeGreaterThan(0); }
      expect(auditarCoerencia(U, r).violacoes).toEqual([]);
    }
    expect(recusados).toBeGreaterThan(0); expect([...motivos]).toEqual(expect.arrayContaining(['lugar fora do alcance', 'personagem fora de cena', 'regra do mundo'])); /* com as entidades do cânone (EN) entra também 'entidade fora de cena' */
  }, 120000);
  it('UC-D06 nenhum bloco tem "em o", "de o", "por o" ou "a o" antes de valor, e a contagem de blocos continua igual à soma dos movimentos', () => {
    for (const r of [...hist(U, 15), ...hist(null, 15, { fanfic: { origem: 'o Japão de hoje', universo: 'o mundo de Jujutsu Kaisen' } })]) expect(r.texto).not.toMatch(/(^|[^\p{L}])(em|de|por|a) (o|a|os|as) (mundo|Brasil|Japão|Marinha|Governo)/u);
    const ctx = { papeis: { A: { tipo: 'pessoa', nome: 'Kaito', genero: 'm' }, L: { tipo: 'lugar', nome: 'Vila Moinho', genero: 'f', plural: false }, L2: { tipo: 'lugar', nome: 'Orange Town', genero: 'm', plural: false }, X: { tipo: 'objeto', nome: 'mapa', genero: 'm', plural: false } }, valores: { origem: 'o Brasil de 2026', universo: 'o mundo de One Piece', mundo: 'One Piece', regiao: 'East Blue', org: 'a Marinha', poder: 'a Mera Mera no Mi', era: 'Infância de Luffy', marco: 'algo', noticia: 'algo', ameaca: 'Arlong', objetivo: 'x', aposta: 'x', motivo: 'x', perigo: 'x', emocao: 'medo', decisao: 'x', segredo: 'x' } };
    let n = 0;
    for (const f of ['chegada', 'reencarnacao', 'choqueDeRegras', 'viagem', 'transicao']) { const R = reservasDe(f, { universo: true }); for (const molde of moldesDe(POR_ID[f].familia)) for (let k = 0; k < 20; k++) { const esc = { molde }; for (const c of molde) esc[c] = R[c][(k * 7 + c.length) % R[c].length]; const b = montarBloco(f, esc, ctx); expect(b.palavras).toBe(molde.reduce((a, c) => a + contarPalavrasCorpo(preencherMovimento(esc[c].texto, ctx)), 0)); n++; } }
    expect(n).toBeGreaterThan(50);
  }, 120000);
});
