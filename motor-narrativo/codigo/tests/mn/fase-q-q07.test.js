// Programa MN · MN-Q07 (alinhamento semântico pós-edição e ambiguidades)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-Q07', () => {
  it('MN-Q07 Mutação de número, objeto, locutor, morte ou segredo exige resolução, paráfrase íntegra passa', () => {
    const orig = 'Lara guardou a chave de cobre no bolso. — Ninguém vai saber — disse Nádia. Orestes contou três barcos no porto. Caetano dormia no banco. Lara olhou para Caetano e para Orestes. Orestes saiu.';
    const op = { entidades: [{ nome: 'Lara', genero: 'f' }, { nome: 'Nádia', genero: 'f' }, { nome: 'Orestes', genero: 'm' }, { nome: 'Caetano', genero: 'm' }], objetos: ['chave de cobre', 'mapa rasgado'], segredos: [{ id: 'origem', termos: ['cartógrafa', 'outra vida'] }] };
    const v = (e) => M.verificarAlinhamento(orig, e, op);
    const casos = { numero: orig.replace('três', 'cinco'), objeto: orig.replace('chave de cobre', 'mapa rasgado'), locutor: orig.replace('disse Nádia', 'disse Lara'), morte: orig.replace('Caetano dormia no banco.', 'Caetano estava morto no banco.'),
      segredo: orig.replace('Orestes saiu.', 'Orestes saiu. Lara lembrou da outra vida, quando era cartógrafa.'), ambiguidade: orig.replace('Orestes saiu.', 'Ele saiu.') };
    for (const [tipo, ed] of Object.entries(casos)) { const r = v(ed); expect(r.passa, tipo).toBe(false); expect(r.pendencias.some((p) => p.tipo === tipo && p.exigeResolucao), tipo).toBe(true); }
    expect(v(casos.locutor).pendencias.find((p) => p.tipo === 'locutor')).toMatchObject({ antes: 'Nádia', depois: 'Lara' }); expect(v(casos.ambiguidade).pendencias.find((p) => p.tipo === 'ambiguidade').candidatos).toEqual(['Orestes', 'Caetano']);
    expect(v(casos.segredo).pendencias.find((p) => p.tipo === 'segredo')).toMatchObject({ segredo: 'origem' }); expect(v(orig.replace('Caetano dormia no banco. ', '')).pendencias.map((p) => p.tipo)).not.toContain('morte');
    /* morte que some do texto também exige resolução */
    const comMorte = orig.replace('Caetano dormia no banco.', 'Caetano morreu no banco.'); expect(M.verificarAlinhamento(comMorte, comMorte.replace('Caetano morreu no banco. ', ''), op).pendencias.map((p) => p.tipo)).toContain('morte');
    /* paráfrase íntegra passa */
    const par = v('Lara pôs a chave de cobre no bolso. — Ninguém vai saber — disse Nádia. Orestes contou três barcos atracados no porto. Caetano cochilava no banco. Lara olhou para Caetano e para Orestes. Orestes foi embora.');
    expect(par).toMatchObject({ passa: true, pendencias: [] });
    /* gerador real: o capítulo contra ele mesmo e contra uma edição de pontuação passa; trocar o locutor de uma fala não */
    const o = M.escreverObra({ universo: 'jujutsu', semente: 'mn-q07', capitulos: 2, palavras: 900 }); const t = o.capitulos[1].texto.split('\n').slice(2).join(' ');
    const N = o.nucleoAPI; const ids = new Set([...N.eventos].flatMap((e) => [e.agente, ...Object.values(e.papeis || {})]).filter((v) => typeof v === 'string' && v.startsWith('ent_')));
    const ent = [...ids].map((id) => N.entidadePorId(id)).filter((e) => e?.classe === 'personagem').map((e) => ({ nome: e.nome, genero: 'm' })); expect(ent.length).toBeGreaterThan(2);
    const t0 = performance.now(); expect(M.verificarAlinhamento(t, t, { entidades: ent }).passa).toBe(true); expect(M.verificarAlinhamento(t, t.replace(/;/g, ','), { entidades: ent }).passa).toBe(true); const ms = performance.now() - t0;
    const nomes = ent.map((e) => e.nome); const m = t.match(new RegExp(`(disse|murmurou|devolveu|admitiu|retrucou|comentou|rebateu) (${nomes.join('|')})`, 'u'));
    expect(m).toBeTruthy(); { const outro = nomes.find((n) => n !== m[2]); const r = M.verificarAlinhamento(t, t.replace(m[0], `${m[1]} ${outro}`), { entidades: ent }); expect(r.pendencias.map((p) => p.tipo)).toContain('locutor'); }
    expect(ms).toBeLessThan(1000);
  }, 120000);
});
