// Programa MN · MN-N07 (prévia de impacto de desfazer ou substituir um acontecimento)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-N07', () => {
  it('MN-N07 Prévia de impacto lista dependentes e incertezas, cancelamento não modifica ramo', async () => {
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-n07-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, tipo, cap, cena, quem, causas = [], efeitos = []) => ({ id, tipo, instante: { cap, cena }, participantes: quem.map((q) => ({ id: q })), causas, efeitos });
    await D.anexar('o', 'principal', [ev('e1', 'chegar', 1, 0, ['lara']), ev('e2', 'conhecer', 2, 1, ['lara', 'rui'], ['e1']),
      ev('e3', 'resgatar', 3, 2, ['ana', 'rui'], ['e2'], [{ tipo: 'estado', sujeito: 'rui', objeto: 'salvo', valor: true }, { tipo: 'dono', sujeito: 'barco', objeto: 'ana' }]), ev('e4', 'viver', 3, 3, ['lara']),
      ev('e5', 'agradecer', 4, 0, ['rui', 'ana'], [{ id: 'e3', tipo: 'efeito' }]), ev('e6', 'casar', 6, 1, ['rui', 'ana'], ['e5']),
      ev('e7', 'navegar', 7, 0, ['barco', 'ana']) /* usa o barco, sem vínculo registrado com o resgate */, ev('e8', 'cozinhar', 7, 1, ['lara'])]);
    const ids = async (r) => (await D.eventos('o', r)).map((e) => e.id); const antes = await ids('principal'); const rev0 = await D.revisao('o', 'principal');
    const t0 = performance.now(); const m = await M.prepararMudanca(D, 'o', 'principal', 'e3', { acao: 'desfazer', novoRamo: 'sem-resgate' }); const ms = performance.now() - t0;
    const p = m.previa;
    expect(p.dependentes.map((d) => [d.id, d.distancia, d.direto])).toEqual([['e5', 1, true], ['e6', 2, false]]); expect(p.dependentes[1].caminho).toEqual(['e3', 'e5', 'e6']); expect(p.dependentes[0].vinculo).toBe('efeito');
    expect(p.efeitos.perdidos).toHaveLength(2); expect(p.efeitos.novos).toEqual([]);
    expect(p.incertezas.map((i) => i.id)).toEqual(['e7']); expect(p.incertezas[0].motivo).toMatch(/ana|barco/); /* e4 e e8 (só Lara) não são incertos */
    expect(p.primeiraCenaAfetada).toEqual({ id: 'e3', tipo: 'resgatar', cap: 3, cena: 2 }); expect(p.resumo).toHaveLength(5); expect(p.resumo[1]).toMatch(/2 acontecimento\(s\) dependem/);
    expect(ms).toBeLessThan(2000);
    /* a prévia e o cancelamento não mudam nada */
    expect(await ids('principal')).toEqual(antes); const c = await m.cancelar(); expect(c).toEqual({ cancelado: true, ramo: 'principal', revisao: rev0 }); expect(await ids('principal')).toEqual(antes);
    await expect(m.confirmar()).rejects.toThrow(/já foi usada/); expect(await D.revisao('o', 'sem-resgate')).toBeNull();
    /* confirmar desfazer: ramo novo até antes do evento, ramo atual intacto, dependentes a regenerar e incertos a conferir */
    const m2 = await M.prepararMudanca(D, 'o', 'principal', 'e3', { acao: 'desfazer', novoRamo: 'sem-resgate' }); const r2 = await m2.confirmar();
    expect(r2).toMatchObject({ novoRamo: 'sem-resgate', preservado: 'principal', aRegenerar: ['e5', 'e6'], aConferir: ['e7'], seguros: ['e4', 'e8'] });
    expect(await ids('sem-resgate')).toEqual(['e1', 'e2']); expect(await ids('principal')).toEqual(antes);
    /* substituir: só o efeito que muda conta como perdido; o barco continua com Ana, então e7 deixa de ser incerto */
    const m3 = await M.prepararMudanca(D, 'o', 'principal', 'e3', { acao: 'substituir', novaVersao: ev(undefined, 'resgatar', 3, 2, ['ana', 'rui'], ['e2'], [{ tipo: 'estado', sujeito: 'rui', objeto: 'salvo', valor: false }, { tipo: 'dono', sujeito: 'barco', objeto: 'ana' }]), novoRamo: 'resgate-falho' });
    expect(m3.previa.efeitos.perdidos.map((f) => f.valor)).toEqual([true]); expect(m3.previa.efeitos.mantidos).toHaveLength(1); expect(m3.previa.efeitos.novos.map((f) => f.valor)).toEqual([false]);
    expect(m3.previa.incertezas).toEqual([]); /* rui é tocado, mas e5 e e6 já são dependentes; e7 (barco, Ana) não é tocado */
    /* prévia velha é recusada: o ramo mudou depois dela */
    await D.anexar('o', 'principal', [ev('e9', 'partir', 8, 0, ['rui'])]); await expect(m3.confirmar()).rejects.toMatchObject({ codigo: 'PREVIA_VELHA' }); expect(await D.revisao('o', 'resgate-falho')).toBeNull();
    const m4 = await M.prepararMudanca(D, 'o', 'principal', 'e3', { acao: 'substituir', novaVersao: ev(undefined, 'resgatar', 3, 2, ['ana', 'rui'], ['e2'], [{ tipo: 'estado', sujeito: 'rui', objeto: 'salvo', valor: false }]), novoRamo: 'resgate-falho' });
    expect(m4.previa.incertezas.map((i) => i.id)).toEqual(['e7', 'e9']); /* sem o barco e com Rui partindo depois: incertos */
    const r4 = await m4.confirmar(); expect(await ids('resgate-falho')).toEqual(['e1', 'e2', 'e3~retcon']); expect(r4.preservado).toBe('principal');
    /* negativos de entrada */
    await expect(M.prepararMudanca(D, 'o', 'principal', 'nao-existe')).rejects.toMatchObject({ codigo: 'ORFA' }); await expect(M.prepararMudanca(D, 'o', 'principal', 'e3', { acao: 'apagar' })).rejects.toThrow(/desconhecida/);
    await expect(M.prepararMudanca(D, 'o', 'principal', 'e3', { acao: 'substituir' })).rejects.toThrow(/versão nova/);
    await A.fechar();
  });
});

describe('MN-N07 (gerador real)', () => {
  it('MN-N07 exercício no gerador real: prévia sobre o diário de uma obra gerada em lotes, cancelar não muda nada', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mn-n07r-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite'));
    await M.gerarLoteDuravel({ semente: 'mn-n07', capitulos: 3, palavras: 400 }, { A, dir, obra: 'o', tamanho: 3, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo });
    const D = A.diario; const evs = await D.eventos('o', 'principal'); const rev = await D.revisao('o', 'principal');
    let alvo = null; for (const e of evs) { if ((await D.efeitosDe('o', 'principal', e.id)).length) { alvo = e; break; } } expect(alvo).toBeTruthy();
    const m = await M.prepararMudanca(D, 'o', 'principal', alvo.id, { acao: 'desfazer', novoRamo: 'x' });
    expect(m.previa.dependentes.length).toBeGreaterThan(0); expect(m.previa.dependentes.every((d) => d.caminho[0] === alvo.id)).toBe(true); expect(m.previa.resumo[0]).toMatch(/^Desfazer /);
    await m.cancelar(); expect(await D.revisao('o', 'principal')).toBe(rev); expect((await D.eventos('o', 'principal')).length).toBe(evs.length); expect(await D.revisao('o', 'x')).toBeNull();
    await A.fechar();
  }, 240000);
});
