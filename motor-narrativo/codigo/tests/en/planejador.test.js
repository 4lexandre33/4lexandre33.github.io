import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { escreverProcedural } from '../../engine/src/procedural/planejador.js';
import { CATALOGO_ENTIDADES, FIOS_ENTIDADES } from '../../engine/src/procedural/catalogo-entidades.js';
import { FIOS, POR_ID } from '../../engine/src/procedural/catalogo.js';
import { INTERLUDIOS, VAGAS, CORRELACOES, pesoTransicao } from '../../engine/src/procedural/relacoes.js';
import { auditarEntidades, PROIBICOES_DE_SITUACAO } from '../../engine/src/procedural/entidades-narrativas.js';
import { FUNCOES_INFORMATIVAS } from '../../engine/src/procedural/universo.js';
import { fichaEN } from '../../tools/procedural/relatorios-en.mjs';
import { FICHA_PADRAO } from '../../tools/procedural/relatorios-bp.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
describe('programa EN · fase E', () => {
  it('EN-E01 toda função nova tem entrada e saída no grafo, as de conflito entram nas vagas de ação e conflito, e os fios perda, pacto e recompensa têm pagamento', () => {
    for (const f of CATALOGO_ENTIDADES) { expect(INTERLUDIOS.includes(f.id), f.id).toBe(true); expect(pesoTransicao('tentativa', f.id, { abertos: f.exigeFio ? [{ tipo: f.fecha[0] }] : [] }), f.id).toBeGreaterThan(0); expect(CATALOGO_ENTIDADES.some((g) => pesoTransicao(f.id, g.id, {}) > 0)).toBe(true); }
    for (const id of ['ataqueDeCriatura', 'abordagem', 'perseguicaoDaOrganizacao', 'rouboDeObjeto', 'possessao', 'tecnicaAnulada']) expect(VAGAS.conflito).toContain(id);
    for (const id of ['usarObjeto', 'cacadaDeCriatura', 'infiltracaoNaOrganizacao', 'invocacao', 'demonstracaoDeTecnica']) expect(VAGAS.acao).toContain(id);
    for (const [k, v] of Object.entries(FIOS_ENTIDADES)) { expect(FIOS[k]).toBe(v); for (const p of v.pagam) expect(POR_ID[p], p).toBeTruthy(); expect(CATALOGO_ENTIDADES.some((f) => f.abre === k), k).toBe(true); }
    expect(CORRELACOES.filter(([a]) => POR_ID[a]?.entidades).length).toBeGreaterThanOrEqual(30);
  });
  it('EN-E02 escreverProcedural com entidades vincula cada letra a uma entidade presente, aplica os efeitos, apresenta as entidades e registra no rastro; sem entidades, os hashes são os de antes', () => {
    const r = escreverProcedural(fichaEN(3, true)); expect(r.erros).toEqual([]); expect(r.entidades.length).toBe(19);
    const deEnt = r.blocos.filter((b) => b.familia >= 16); expect(deEnt.length).toBeGreaterThan(5);
    for (const b of deEnt) for (const [l, e] of Object.entries(b.entidades)) { expect(POR_ID[b.funcao].papeis).toContain(l); expect(e.presente, `${b.funcao} ${e.nome}`).toBe(true); expect(b.texto).toContain(e.nome.slice(1)); }
    expect(r.blocos.slice(0, 20).some((b) => /^entidade: apresenta/.test(b.motivo))).toBe(true); expect(deEnt.some((b) => b.efeitosEntidades.length)).toBe(true);
    expect(r.entidades.filter((e) => e.conhecida).length).toBeGreaterThan(4);
    const ab = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/en-ab-antes.json', 'utf8')); const h = (t) => createHash('sha1').update(t).digest('hex').slice(0, 16);
    for (const s of Object.keys(ab.semViajante)) { const f = { ...FICHA_PADRAO, semente: s }; expect(h(escreverProcedural(f).texto), s).toBe(ab.semViajante[s]); expect(h(escreverProcedural(f, { fanfic: { origem: 'o Japão de hoje', universo: 'o mundo de Jujutsu Kaisen' } }).texto), s).toBe(ab.comViajante[s]); }
    expect(escreverProcedural({ ...fichaEN(1), entidades: [{ tipo: 'objeto', nome: 'x', dono: 'Ninguém' }] }).erro).toMatch(/entidades: .*não é personagem/);
  }, 300000);
  it('EN-E03 nenhum bloco usa objeto perdido ou quebrado como se estivesse inteiro, criatura domada não ataca, entidade selada não age e nenhuma entidade aparece longe de onde está', () => {
    let usos = 0;
    for (let s = 1; s <= 80; s++) { const r = escreverProcedural(fichaEN(s, s % 2 === 0)); const a = auditarEntidades(r, { informativas: FUNCOES_INFORMATIVAS }); expect(a.violacoes, `semente ${s}`).toEqual([]); usos += a.usos;
      for (const b of r.blocos) for (const [l, e] of Object.entries(b.entidades || {})) expect((PROIBICOES_DE_SITUACAO[b.funcao]?.[l] || []).includes(e.situacao), `${b.funcao} ${e.nome} ${e.situacao}`).toBe(false); }
    expect(usos).toBeGreaterThan(500);
    const falso = { entidades: [{ nome: 'Corvo Negro' }], blocos: [{ ordem: 1, funcao: 'ataqueDeCriatura', papeis: { A: 'Yuki' }, entidades: { K: { nome: 'lobo', situacao: 'domada', presente: true, conhecida: true } }, entidadesPresentes: [], texto: 'O Corvo Negro passou ao longe.' }] };
    expect(auditarEntidades(falso).violacoes).toEqual(['#1 ataqueDeCriatura: lobo está domada', '#1 ataqueDeCriatura: cita Corvo Negro, que não está na cena']);
  }, 300000);
});
