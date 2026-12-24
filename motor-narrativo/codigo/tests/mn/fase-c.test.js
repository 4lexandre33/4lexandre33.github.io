// Programa MN · fase C (universo e premissa externos)
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';
const pacoteDe = (u) => Object.fromEntries(readdirSync(`universos/${u}`).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(`universos/${u}/${f}`, 'utf8'))]));

describe('MN-C', () => {
  it('MN-C01 Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente', () => {
    const esquema = JSON.parse(readFileSync('docs/desenvolvimento/mn/esquema-pacote-v2.json', 'utf8')); expect(esquema.properties.manifesto.properties.formato.const).toBe(2);
    for (const u of ['jujutsu', 'ilhas-de-sal']) {
      const v1 = pacoteDe(u); const { pacote: p, semEquivalente, lacunas } = M.converterPacoteV1(v1);
      expect(M.validarPacoteV2(p), u).toEqual([]); expect(p.manifesto).toMatchObject({ formato: 2, convertidoDe: 1, id: v1.manifesto.id });
      // a lista dos campos sem equivalente no núcleo, cada um com o motivo e o destino
      expect(semEquivalente.map((x) => x.caminho).sort(), u).toEqual(['cronologia.plano', 'eventos-canonicos[].cena', 'poderes.tecnicas', 'vocabulario.termos']);
      for (const x of semEquivalente) expect(x.motivo.length).toBeGreaterThan(20);
      // nada se perde: o que saiu do núcleo está no adaptador do piloto, igual
      expect(p.adaptadores.piloto.plano).toEqual(v1.cronologia.plano); expect(p.adaptadores.piloto.termos).toEqual(v1.vocabulario.termos); expect(p.adaptadores.piloto.tecnicasPorPapel).toEqual(v1.poderes.tecnicas);
      for (const k of ['personagens', 'lugares', 'entidades', 'faccoes', 'regras', 'acoes']) expect(p[k], k).toEqual(v1[k]);
      expect(p.misterios).toEqual([v1.cronologia.misterio]); expect(p.marcos.map((m) => [m.id, m.janela.cap, m.cenaDoPlano])).toEqual(v1['eventos-canonicos'].map((e) => [e.id, e.cap, e.cena]));
      // lacunas: o que o formato 2 pede e o 1 não traz (marcos sem tipo, participantes e resultado; fontes)
      expect(lacunas.filter((l) => l.caminho.startsWith('marcos[')).length).toBe(v1['eventos-canonicos'].length); expect(lacunas.some((l) => l.caminho === 'fontes')).toBe(true);
    }
    // um universo livre também converte (sem plano do piloto)
    const g = M.converterPacoteV1(pacoteMaresDeVidro(M)); expect(M.validarPacoteV2(g.pacote)).toEqual([]); expect(g.pacote.adaptadores.piloto).toBeUndefined();
    // inválidos: formato errado, campo desconhecido listado, marco sem política, personagem repetido
    expect(() => M.converterPacoteV1({ manifesto: { formato: 2 } })).toThrow(/formato 2/);
    expect(M.converterPacoteV1({ ...pacoteMaresDeVidro(M), coisaNova: 1 }).semEquivalente).toEqual([expect.objectContaining({ caminho: 'coisaNova', motivo: 'campo desconhecido do formato 1' })]);
    const p = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; p.marcos[0].politica = 'talvez'; p.personagens.push({ ...p.personagens[0] });
    expect(M.validarPacoteV2(p).map((e) => e.caminho)).toEqual(expect.arrayContaining(['marcos[0].politica', `personagens[${p.personagens.length - 1}].id`]));
  });
});
