// v5.33 · P13-C-01: importação de premissa em JSON validada; a obra é gerada a partir da premissa importada.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('premissas', () => {
  it('importação de premissa em JSON validada', () => {
    const json = JSON.stringify({ id: 'o-segredo-da-ponte', nome: 'o segredo da ponte', descricao: 'O protagonista descobre que a ponte da cidade guarda um crime antigo.', metaDoProtagonista: 'descobrir o que a ponte esconde', metaDoAntagonista: 'manter o crime da ponte enterrado', tema: 'verdade' });
    const r = M.importarPremissa(json); expect(r).toMatchObject({ ok: true, erros: [] }); expect(r.premissa.id).toBe('o-segredo-da-ponte');
    // campos desconhecidos apontados, um a um; obrigatório ausente; tipo errado; JSON quebrado
    const ruim = M.importarPremissa('{"id":"x","nome":"x","metaDoProtagonista":"y","vilao":"z","finalFeliz":true,"tema":3}');
    expect(ruim.ok).toBe(false); expect(ruim.erros).toEqual(['vilao: campo desconhecido em premissas', 'finalFeliz: campo desconhecido em premissas', 'tema: deve ser texto']);
    expect(M.importarPremissa('{"id":"x","nome":"x"}').erros).toEqual(['metaDoProtagonista: obrigatório']);
    expect(M.importarPremissa('{"id": "x", nome').erros[0]).toMatch(/^JSON inválido:/); expect(M.importarPremissa('{"id":"Com Espaço","nome":"a","metaDoProtagonista":"b"}').erros).toEqual(['id: só letras minúsculas, números e hífen']);
    // a obra é gerada a partir da premissa importada: a meta entra no protagonista e o antagonista recebe a dele
    const c = M.comporObra({ universo: 'jujutsu', premissa: r.premissa }); expect(c.erros).toEqual([]);
    expect(c.pacote.manifesto.premissa).toBe(r.premissa.descricao); expect(c.pacote.manifesto.composicao.premissa).toBe('o-segredo-da-ponte');
    const G = c.pacote.personagens.find((p) => p.papel === 'protagonista'); expect(G.metas[0]).toBe('descobrir o que a ponte esconde');
    const o = M.escreverObra({ ...c.opcoes, capitulos: 2, semente: 'r1', palavras: 600 }); expect(o.capitulos).toHaveLength(2);
    expect(o.capitulos.every((x) => x.palavras > 100)).toBe(true);
    const base = M.escreverObra({ universo: 'jujutsu', capitulos: 2, semente: 'r1', palavras: 600 }); expect(o.capitulos.map((x) => x.texto).join()).not.toBe(base.capitulos.map((x) => x.texto).join());
    // premissa inválida não compõe
    expect(M.comporObra({ universo: 'jujutsu', premissa: { id: 'p', nome: 'p' } }).erros).toEqual(['premissas/p: metaDoProtagonista: obrigatório']);
  }, 300000);
});
