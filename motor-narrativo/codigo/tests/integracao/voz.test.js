// v5.43 · P10-D-01: perfil linguístico por personagem — formalidade, vocabulário e extensão medidos e distintos.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('voz', () => {
  it('perfil linguístico por personagem', () => {
    // as medidas
    const p = M.perfilLinguistico(['— Pra que isso, né? — riu ele.', '— Hm.', '— Tá bom, cara.']), q = M.perfilLinguistico(['— Por favor, o senhor poderia esperar um momento? Certamente voltarei.', '— Peço que não insista; todavia, compreendo a sua pressa.']);
    expect(p.formalidade).toBeLessThan(0); expect(q.formalidade).toBeGreaterThan(0); expect(q.extensao).toBeGreaterThan(p.extensao * 3); expect(q.tamanhoPalavra).toBeGreaterThan(p.tamanhoPalavra);
    expect(M.perfilLinguistico(['— Sim — disse Gojo, olhando a janela de madeira escura.']).extensao).toBe(1); // a narração não conta
    // achado: no texto gerado hoje, as vozes do elenco principal ficam parecidas (a maioria dos pares abaixo do limiar)
    const voz = Object.fromEntries(M.PACOTES.jujutsu.personagens.map((x) => [x.id, x.voz])); const fr = [];
    for (const c of M.gerarObra({ capitulos: 6, semente: 'voz', palavras: 1500 })) fr.push(...c.frases);
    const hoje = M.vozesDistintas(M.perfisPorPersonagem(fr)); expect(hoje.considerados.length).toBeGreaterThanOrEqual(4); expect(hoje.parecidos.length).toBeGreaterThan(hoje.pares.length / 2);
    // com a fala ajustada à voz da ficha, os perfis medidos ficam distintos (nenhum par parecido)
    const aj = fr.map((f) => (f.tipo === 'fala' && voz[f.quem] ? { ...f, texto: M.ajustarFalaAVoz(f.texto, voz[f.quem]) } : f)); const P = M.perfisPorPersonagem(aj);
    expect(M.vozesDistintas(P).parecidos).toEqual([]);
    expect(P.X.formalidade).toBeGreaterThan(P.G.formalidade); // o formal (Toji) × o debochado (Gojo)
    expect(P.B2.extensao).toBeLessThan(P.M.extensao); // o seco (Megumi) fala menos que o severo (Yaga)
    // o ajuste preserva a narração e a pontuação antes dela
    expect(M.ajustarFalaAVoz('— Faz sentido. Hm — concordou Megumi.', 'seco')).toBe('— Faz sentido — concordou Megumi.');
    expect(M.ajustarFalaAVoz('— Tá, eu vou pra lá, né?', 'severo')).toBe('— Está, eu vou para lá?');
    expect(M.ajustarFalaAVoz('— Espere aqui.', 'formal')).toBe('— Espere aqui, por favor.');
    expect(M.ajustarFalaAVoz('Narração sem fala.', 'seco')).toBe('Narração sem fala.');
  }, 300000);
});
