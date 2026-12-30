import { describe, it, expect } from 'vitest';
import { registrarEntidades, lerEntidadesTexto, aplicarEfeitosEntidade, condicaoEntidade, entidadePresente } from '../../engine/src/procedural/entidades-narrativas.js';
const P = { pessoas: ['Yuki', 'Ren', 'Mahito'], lugares: ['vila', 'floresta'] };
const reg = (l) => registrarEntidades(l, P);
describe('programa EN · fase B', () => {
  it('EN-B01 a ficha aceita entidades de todos os tipos, com gênero e plural deduzidos quando faltam, e recusa entidade sem nome, de tipo desconhecido ou com dono que não existe', () => {
    const tipos = ['objeto', 'veiculo', 'criatura', 'especie', 'grupo', 'organizacao', 'entidade', 'tecnica', 'evento', 'titulo', 'recurso'];
    const r = reg(tipos.map((t, i) => ({ tipo: t, nome: `Coisa ${i}` }))); expect(r.erros).toEqual([]); expect(r.entidades.map((e) => e.tipo)).toEqual(tipos);
    const g = reg([{ tipo: 'grupo', nome: 'Piratas do Sol' }, { tipo: 'organizacao', nome: 'Guarda Real' }, { tipo: 'objeto', nome: 'espada antiga' }, { tipo: 'especie', nome: 'elfos' }, { tipo: 'veiculo', nome: 'Corvo Negro' }]).entidades;
    expect(g.map((e) => [e.genero, e.plural])).toEqual([['m', true], ['f', false], ['f', false], ['m', true], ['m', false]]);
    expect(reg([{ tipo: 'objeto' }]).erros[0]).toMatch(/sem nome/); expect(reg([{ tipo: 'xyz', nome: 'a' }]).erros[0]).toMatch(/tipo desconhecido/);
    expect(reg([{ tipo: 'objeto', nome: 'a', dono: 'Ninguém' }]).erros[0]).toMatch(/dono "Ninguém" não é personagem/); expect(reg([{ tipo: 'objeto', nome: 'a', lugar: 'Marte' }]).erros[0]).toMatch(/lugar "Marte"/);
    expect(reg([{ tipo: 'criatura', nome: 'lobo', dono: 'Yuki' }]).entidades[0].situacao).toBe('domada');
  });
  it('EN-B02 lerEntidadesTexto lê "tipo: nome @ lugar (dono)" com acentos e sinônimos dos tipos, e aponta a linha que não entendeu', () => {
    const r = lerEntidadesTexto('objeto: espada antiga @ vila (Yuki)\nNAVIO: Corvo Negro\n# comentário\nespécie: elfos\ntripulação: Bando do Sol [líder: Ren] [dividido]\nmonstro: lobo @ floresta [hostil]\nxpto: nada\nsem dois pontos');
    expect(r.entidades).toEqual([{ tipo: 'objeto', nome: 'espada antiga', lugar: 'vila', dono: 'Yuki' }, { tipo: 'veiculo', nome: 'Corvo Negro' }, { tipo: 'especie', nome: 'elfos' }, { tipo: 'grupo', nome: 'Bando do Sol', lider: 'Ren', situacao: 'dividido' }, { tipo: 'criatura', nome: 'lobo', lugar: 'floresta', situacao: 'hostil' }]);
    expect(r.erros).toEqual(['linha 7: tipo desconhecido "xpto"', 'linha 8: falta "tipo: nome" (sem dois pontos)']);
  });
  it('EN-B03 os efeitos obter, perder, roubar, dar, quebrar, reparar, domar, embarcar, afiliar, sair, manifestar, selar, pacto, aprender, titular, ganhar e gastar mudam o estado sem tocar no recebido, e as condições leem o estado', () => {
    const l = reg([{ tipo: 'objeto', nome: 'espada' }, { tipo: 'veiculo', nome: 'Corvo' }, { tipo: 'criatura', nome: 'lobo' }, { tipo: 'grupo', nome: 'Bando' }, { tipo: 'entidade', nome: 'Sombra' }, { tipo: 'tecnica', nome: 'Lâmina' }, { tipo: 'titulo', nome: 'capitão' }, { tipo: 'recurso', nome: 'ouro' }]).entidades;
    const ENT0 = Object.freeze(Object.fromEntries(l.map((e) => [e.id, e]))); const id = (t) => l.find((e) => e.tipo === t).id;
    const v = { A: 'yuki', B: 'mahito', O: 'ren', X: id('objeto'), V: id('veiculo'), K: id('criatura'), G: id('grupo'), N: id('entidade'), T: id('tecnica'), Y: id('titulo'), M: id('recurso') };
    const nome = (x) => ({ yuki: 'Yuki', ren: 'Ren', mahito: 'Mahito' })[x];
    const passos = [[{ obter: ['A', 'X'] }], [{ perder: 'X' }], [{ obter: ['A', 'X'] }], [{ roubar: ['B', 'X'] }], [{ dar: ['O', 'X'] }], [{ quebrar: 'X' }], [{ reparar: 'X' }], [{ domar: ['A', 'K'] }], [{ embarcar: ['A', 'V'] }], [{ afiliar: ['A', 'G'] }], [{ sair: ['A', 'G'] }], [{ manifestar: 'N' }], [{ pacto: ['A', 'N'] }], [{ selar: 'N' }], [{ aprender: ['A', 'T'] }], [{ titular: ['A', 'Y'] }], [{ ganhar: ['A', 'M'] }], [{ gastar: 'M' }]];
    let ENT = ENT0; const mud = [];
    for (const p of passos) { const r = aplicarEfeitosEntidade(ENT, p, v, nome, { lugar: 'vila' }); expect(r.entidades).not.toBe(ENT); mud.push(...r.mudancas); ENT = r.entidades; }
    expect(ENT0[v.X].dono).toBeNull(); expect(mud.length).toBe(passos.length);
    expect(ENT[v.X]).toMatchObject({ dono: 'Ren', situacao: 'inteiro' }); expect(ENT[v.K]).toMatchObject({ dono: 'Yuki', situacao: 'domada' }); expect(ENT[v.V].dono).toBe('Yuki'); expect(ENT[v.G].membros).toEqual([]);
    expect(ENT[v.N]).toMatchObject({ situacao: 'selada', pacto: 'Yuki' }); expect(ENT[v.T].dono).toBe('Yuki'); expect(ENT[v.Y]).toMatchObject({ dono: 'Yuki', situacao: 'ocupado' }); expect(ENT[v.M].quantidade).toBe(1);
    expect(condicaoEntidade({ dono: ['X', 'O'] }, ENT, v, nome)).toBe(true); expect(condicaoEntidade({ situacao: ['N', ['manifesta']] }, ENT, v, nome)).toBe(false); expect(condicaoEntidade({ pacto: ['A', 'N'] }, ENT, v, nome)).toBe(true);
    expect(() => aplicarEfeitosEntidade(ENT, [{ voar: 'X' }], v, nome)).toThrow(/desconhecido/);
  });
  it('EN-B04 um objeto com dono só está onde o dono está, uma criatura domada acompanha o foco, uma organização sem sede está em toda parte e um grupo está onde o líder está', () => {
    const l = reg([{ tipo: 'objeto', nome: 'espada', dono: 'Ren' }, { tipo: 'criatura', nome: 'lobo', dono: 'Yuki' }, { tipo: 'organizacao', nome: 'Guarda Real' }, { tipo: 'grupo', nome: 'Bando', lider: 'Ren' }, { tipo: 'objeto', nome: 'mapa', lugar: 'floresta' }]).entidades;
    const sem = { lugar: 'vila', cadeia: ['vila'], presentes: ['Yuki'], foco: 'Yuki' }; const com = { ...sem, presentes: ['Yuki', 'Ren'] };
    expect(l.map((e) => entidadePresente(e, sem))).toEqual([false, true, true, false, false]); expect(l.map((e) => entidadePresente(e, com))).toEqual([true, true, true, true, false]);
    expect(entidadePresente(l[4], { ...sem, lugar: 'floresta', cadeia: ['floresta'] })).toBe(true); expect(entidadePresente({ ...l[2], distante: true }, sem)).toBe(false);
  });
});
