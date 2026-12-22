// v5.6 · P18-I-01 (seção 152): registro de atributos em famílias, declarado em dados; cada dimensão com efeito causal provado
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('perfil de agente extensível', () => {
  it('registro de atributos em famílias, declarado em dados', { timeout: 600000 }, () => {
    const R = M.montarRegistro();
    // de 60 a 120 dimensões iniciais, nas dez famílias
    expect(R.total).toBeGreaterThanOrEqual(60); expect(R.total).toBeLessThanOrEqual(120); expect(R.recusadas).toEqual([]);
    expect(Object.keys(R.porFamilia).sort()).toEqual([...M.FAMILIAS_ATRIBUTO].sort());
    expect(R.porFamilia).toMatchObject({ tracos: 18, valores: 12, desejos: 16, competencias: 12 });
    // cada uma com efeito causal declarado (decisão, fala, percepção ou emoção) e a ablação mostra o efeito em cada lugar declarado
    for (const d of R.dimensoes) {
      expect(d.efeitos.length, d.chave).toBeGreaterThan(0); for (const e of d.efeitos) expect(M.LUGARES_DE_EFEITO).toContain(e.em);
      expect(d.ablacao.efeito, d.chave).toBe(true); for (const em of new Set(d.efeitos.map((e) => e.em))) expect(d.ablacao.porLugar[em], `${d.chave} em ${em}`).toBe(true);
    }
    const lugares = new Set(R.dimensoes.flatMap((d) => d.efeitos.map((e) => e.em))); expect([...lugares].sort()).toEqual([...M.LUGARES_DE_EFEITO].sort());
    // exemplos do efeito: o prudente pesa mais o risco; quem é irônico fala com ironia; a prática aumenta a chance
    expect(M.SONDAS.traco({ id: 'prudencia' }, 0.95).decisao[0].risco).toBeGreaterThan(M.SONDAS.traco({ id: 'prudencia' }, 0.05).decisao[0].risco);
    expect(M.SONDAS.estilo({ id: 'ironia' }, 1).fala.ironia).toBeGreaterThan(M.SONDAS.estilo({ id: 'ironia' }, 0).fala.ironia);
    expect(M.chanceDeSucesso(0.5, { s: 0, f: 0 }, 4)).toBeGreaterThan(M.chanceDeSucesso(0.5, { s: 0, f: 0 }, 0));
    // dimensão sem efeito é recusada: as necessidades que o simulador guarda mas nada lê não entram
    const semEf = ['psicologica', 'emocional', 'existencial', 'estrategica'].map((id) => ({ id, familia: 'necessidades', faixa: [0, 1], neutro: 0, sonda: 'necessidade', efeitos: [{ em: 'decisao', via: 'nenhuma', descricao: 'nenhum' }] }));
    const R2 = M.estenderAtributos(semEf); expect(R2.total).toBe(R.total); expect(R2.recusadas.map((x) => x.chave)).toEqual(semEf.map((x) => 'necessidades.' + x.id));
    for (const x of R2.recusadas) expect(x.motivo).toMatch(/a ablação não mostrou efeito em decisao/);
    expect(Object.keys(M.SEM_EFEITO)).toEqual(semEf.map((x) => 'necessidades.' + x.id));
    // efeito declarado num lugar onde não aparece também é recusado (a ferida não muda o que o personagem diz ao recusar ajuda)
    const errada = { id: 'ferida', familia: 'crencas', tipo: 'texto', neutro: '', sonda: 'crenca', efeitos: [{ em: 'fala', via: 'x', descricao: 'x' }] };
    expect(M.montarRegistro([errada]).recusadas[0].motivo).toMatch(/não mostrou efeito em fala/);
    // declaração inválida, recusada com o motivo
    expect(M.validarDimensao({ id: 'x', familia: 'astrologia', sonda: 'traco', faixa: [0, 1], efeitos: [{ em: 'decisao', via: 'a', descricao: 'b' }] })).toContain('família desconhecida: astrologia');
    expect(M.validarDimensao({ id: 'x', familia: 'tracos', sonda: 'traco', faixa: [0, 1], efeitos: [] })).toContain('falta efeito causal declarado');
    expect(M.validarDimensao({ id: 'x', familia: 'tracos', sonda: 'magia', faixa: [1, 0], efeitos: [{ em: 'sonho', via: 'a', descricao: 'b' }] })).toEqual(['sonda desconhecida: magia', 'falta "faixa" [mínimo, máximo] (ou "valores", ou tipo texto)', 'efeito em lugar desconhecido: sonho']);
    expect(M.montarRegistro([M.ATRIBUTOS[0], M.ATRIBUTOS[0]]).recusadas[0].motivo).toBe('dimensão repetida');
    // extensível por gênero: dimensão nova só entra se tiver efeito real no motor (um traço inventado, sem uso, é recusado)
    const Rg = M.estenderAtributos([{ id: 'coragemNoMar', familia: 'tracos', faixa: [0, 1], neutro: 0.5, sonda: 'traco', efeitos: [{ em: 'decisao', via: 'criterios.pesosDoAgente', descricao: 'como o risco' }] }]);
    expect(Rg.recusadas.map((x) => x.chave)).toEqual(['tracos.coragemNoMar']);
    // o pacote do gênero traz atributos.json, validado; um valor novo do povo do mar entra (pesa na moral e acende a ideologia)
    const pac = structuredClone(M.PACOTES['ilhas-de-sal']); pac.atributos = [{ id: 'x', familia: 'astrologia' }]; expect(M.validarPacote(pac).filter((e) => e.arquivo === 'atributos.json').length).toBeGreaterThan(0);
    pac.atributos = [{ id: 'piedadeDoMar', familia: 'valores', faixa: [-10, 10], neutro: 0, sonda: 'valor', efeitos: [{ em: 'decisao', via: 'criterios.moral', descricao: 'valor do povo do mar' }] }]; expect(M.validarPacote(pac)).toEqual([]);
    expect(M.estenderAtributos(pac.atributos).total).toBe(R.total + 1);
    // na obra: o registro aparece com as dimensões do gênero (o texto não muda)
    const ra = M.escreverObra({ capitulos: 3, semente: 'r1', pacote: pac, palavras: 1000 }).continuidade.registroDeAtributos;
    expect(ra).toMatchObject({ doGenero: 1, total: R.total + 1, recusadas: [] });
    expect(M.escreverObra({ capitulos: 2, semente: 'r1', universo: 'jujutsu', palavras: 1000 }).continuidade.registroDeAtributos).toMatchObject({ total: R.total, doGenero: 0, recusadas: [] });
  });
});
