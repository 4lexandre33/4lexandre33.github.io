// v5.30 · P13-B-01: pastas generos/, premissas/, sistemas/ e estilos/ e a composição declarativa de universo + gênero +
// premissa + sistema (+ estilo), sem tocar no universo.
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { PACOTES } from '../../engine/src/dados/pacotes.js';

describe('composição declarativa', () => {
  it('pastas generos/, premissas/, sistemas/ e estilos/', () => {
    // as quatro pastas existem, cada arquivo é uma camada válida, e o que foi embutido é o que está nas pastas
    for (const tipo of M.TIPOS_CAMADA) {
      const arqs = readdirSync(new URL(`../../${tipo}/`, import.meta.url)).filter((f) => f.endsWith('.json'));
      expect(arqs.length, tipo).toBeGreaterThanOrEqual(2);
      for (const f of arqs) { const c = JSON.parse(readFileSync(new URL(`../../${tipo}/${f}`, import.meta.url), 'utf8')); expect(M.validarCamadaComposicao(tipo, c), `${tipo}/${f}`).toEqual([]); expect(M.CAMADAS_COMPOSICAO[tipo][c.id]).toEqual(c); }
    }
    // composição: universo + gênero + premissa + sistema + estilo
    const base = JSON.stringify(PACOTES.jujutsu);
    const r = M.comporObra({ universo: 'jujutsu', genero: 'misterio', premissa: 'vinganca', sistema: 'magia-de-sangue', estilo: 'intimista' });
    expect(r.erros).toEqual([]); expect(JSON.stringify(PACOTES.jujutsu)).toBe(base); // o universo original não muda
    expect(r.pacote.manifesto.composicao).toEqual({ universo: 'jujutsu', genero: 'misterio', premissa: 'vinganca', sistema: 'magia-de-sangue', estilo: 'intimista' });
    const G = r.pacote.personagens.find((p) => p.papel === 'protagonista'); expect(G.metas[0]).toBe(M.CAMADAS_COMPOSICAO.premissas.vinganca.metaDoProtagonista);
    expect(r.pacote.personagens.find((p) => p.papel === 'antagonista').metas[0]).toBe(M.CAMADAS_COMPOSICAO.premissas.vinganca.metaDoAntagonista);
    expect(r.pacote.regras.magia.tipo).toBe('magia de sangue'); expect(r.pacote.regras.fisica).toEqual(PACOTES.jujutsu.regras.fisica); // só os eixos do sistema mudam
    expect(r.opcoes).toMatchObject({ generoNarrativo: 'misterio', narrador: 'limitado', distanciaNarrativa: 0.15 });
    expect(r.origem).toMatchObject({ generoNarrativo: 'generos/misterio', 'regras.magia': 'sistemas/magia-de-sangue', narrador: 'estilos/intimista' });
    expect(Object.keys(r.origem).some((k) => k.startsWith('personagens.') && r.origem[k] === 'premissas/vinganca')).toBe(true);
    // a obra roda com o pacote composto, e ele muda a obra (outro gênero, outra premissa, outro narrador)
    const o = M.escreverObra({ ...r.opcoes, capitulos: 2, semente: 'r1', palavras: 600 }); const b = M.escreverObra({ universo: 'jujutsu', capitulos: 2, semente: 'r1', palavras: 600 });
    expect(o.capitulos).toHaveLength(2); expect(o.capitulos.map((c) => c.texto).join()).not.toBe(b.capitulos.map((c) => c.texto).join());
    // as mesmas camadas servem a outro universo
    const r2 = M.comporObra({ universo: 'ilhas-de-sal', premissa: 'protecao', sistema: 'sem-poderes', estilo: 'cronica' }); expect(r2.erros).toEqual([]);
    expect(r2.pacote.manifesto.composicao.universo).toBe('ilhas-de-sal'); expect(r2.opcoes.narrador).toBe('onisciente');
    // erros com motivo: camada inexistente, camada mal formada, eixo de regra desconhecido
    expect(M.comporObra({ universo: 'jujutsu', genero: 'faroeste' }).erros[0]).toMatch(/^generos: não existe "faroeste" \(disponíveis: aventura, misterio\)/);
    expect(M.comporObra({ universo: 'atlantida' }).erros[0]).toMatch(/universo desconhecido/);
    expect(M.validarCamadaComposicao('sistemas', { id: 'x', nome: 'x', regras: { alquimia: { tipo: 'a', tags: [] } } })).toEqual(['regras.alquimia: eixo desconhecido']);
    expect(M.validarCamadaComposicao('generos', { id: 'X Y', nome: 'x', generoNarrativo: 'faroeste', cor: 1 })).toEqual(['cor: campo desconhecido em generos', 'id: só letras minúsculas, números e hífen', 'generoNarrativo: desconhecido (faroeste; conhecidos: drama, aventura, acao, misterio, romance, terror, comedia, fantasia)']);
    expect(M.comporUniverso({ pacote: PACOTES.jujutsu, estilo: { id: 'e', nome: 'e', narrador: 'segunda' } }, M.CAMADAS_COMPOSICAO).erros).toEqual(['estilos/e: narrador: onisciente ou limitado']);
  }, 300000);
});
