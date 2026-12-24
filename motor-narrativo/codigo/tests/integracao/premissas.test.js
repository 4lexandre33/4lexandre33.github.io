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

  it('texto livre interpretado dentro da cobertura', () => {
    const texto = 'O protagonista quer descobrir quem traiu o colégio. O vilão quer apagar as provas da traição. O tema é a verdade. Quero um mistério com magia de sangue. Narração intimista. Tem um dragão de cristal que fala com os mortos. O final deve ser agridoce.';
    const r = M.interpretarPremissaLivre(texto);
    expect(r.premissa).toMatchObject({ metaDoProtagonista: 'descobrir quem traiu o colégio', metaDoAntagonista: 'apagar as provas da traição', tema: 'verdade' });
    expect([r.genero, r.sistema, r.estilo, r.tema]).toEqual(['misterio', 'magia-de-sangue', 'intimista', 'verdade']);
    // o que não foi entendido é listado, não inventado: nada do dragão nem do final aparece na premissa
    expect(r.naoEntendido).toEqual(['Tem um dragão de cristal que fala com os mortos', 'O final deve ser agridoce']);
    expect(r.premissa.metaDoProtagonista + (r.premissa.metaDoAntagonista || '')).not.toMatch(/dragão|agridoce/);
    expect(r.entendido.map((x) => x.como)).toEqual(['meta do protagonista', 'meta do antagonista', 'tema verdade', 'genero misterio', 'sistema magia-de-sangue', 'estilo intimista']);
    // e a obra sai do que foi entendido
    const c = M.comporObra({ universo: 'jujutsu', premissa: r.premissa, genero: r.genero, sistema: r.sistema, estilo: r.estilo }); expect(c.erros).toEqual([]);
    expect(M.escreverObra({ ...c.opcoes, capitulos: 1, semente: 'r1', palavras: 500 }).capitulos).toHaveLength(1);
    // sem a meta do protagonista não há premissa: o que falta é dito; tema desconhecido e "primeira pessoa" (fora da cobertura) vão para a lista
    const v = M.interpretarPremissaLivre('O tema é a saudade. Narrado em primeira pessoa. Uma aventura.');
    expect(v).toMatchObject({ premissa: null, genero: 'aventura', faltando: ['metaDoProtagonista'], naoEntendido: ['O tema é a saudade', 'Narrado em primeira pessoa'] });
    expect(M.interpretarPremissaLivre('')).toMatchObject({ premissa: null, entendido: [], naoEntendido: [], faltando: ['metaDoProtagonista'] });
  }, 300000);
});

