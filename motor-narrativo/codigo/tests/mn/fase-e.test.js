// Programa MN · fase E (memória individual e informação)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-E', () => {
  it('MN-E01 Espectador ausente não sabe segredo sem cadeia de transmissão', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' }, C: { nome: 'Caio' }, D: { nome: 'Dora' } }, epistemicaEstrita: true });
    N.emitir('mover', { agente: 'A', local: 'casa' }); N.emitir('mover', { agente: 'B', local: 'casa' }); N.emitir('mover', { agente: 'C', local: 'porto' }); N.emitir('mover', { agente: 'D', local: 'porto' });
    N.definirInstante({ cap: 3, cena: 1 });
    // Ana esconde a chave à vista de Beto: Beto testemunha e sabe, com canal, fonte, confiança e capítulo; Caio, no porto, não
    const ev = N.emitir('pegar', { agente: 'A', objeto: { lugar: 'casa', nome: 'chave' }, fato: 'ana_escondeu_chave' });
    expect(N.eventoPorId(ev).testemunhas).toEqual([N.pers('B')]);
    expect(N.saberDe('B', 'ana_escondeu_chave')).toMatchObject({ metodo: 'testemunhou', evidencia: ev, data: 3 }); expect(N.saberDe('B', 'ana_escondeu_chave').confianca).toBeGreaterThan(0);
    expect(N.sabe('C', 'ana_escondeu_chave')).toBe(false);
    // quem não sabe não pode contar: Caio tenta contar a Dora e é recusado com o motivo; Dora continua sem saber
    expect(N.emitir('contar', { agente: 'C', paciente: 'D', fato: 'ana_escondeu_chave' })).toBeNull(); expect(N.violacoes.at(-1)).toMatchObject({ tipo: 'contar', falhas: ['sabe_fato'], recusado: true }); expect(N.sabe('D', 'ana_escondeu_chave')).toBe(false);
    // cadeia de transmissão: Beto conta a Caio; Caio sabe, com fonte Beto e canal "ouviu de alguém"; depois Caio conta a Dora
    N.definirInstante({ cap: 4, cena: 0 }); const c1 = N.emitir('contar', { agente: 'B', paciente: 'C', fato: 'ana_escondeu_chave' });
    expect(N.saberDe('C', 'ana_escondeu_chave')).toMatchObject({ fonte: N.pers('B'), metodo: 'ouviu de alguém', evidencia: c1, data: 4 });
    const c2 = N.emitir('contar', { agente: 'C', paciente: 'D', fato: 'ana_escondeu_chave' }); expect(N.saberDe('D', 'ana_escondeu_chave')).toMatchObject({ fonte: N.pers('C'), evidencia: c2 });
    // a cadeia é consultável pelas evidências: Dora ← Caio (c2) ← Beto (c1) ← testemunho do evento
    const cadeia = []; let quem = 'D'; for (let i = 0; i < 5 && quem; i++) { const p = N.saberDe(quem, 'ana_escondeu_chave'); cadeia.push(p.metodo); const f = p.fonte; quem = f && f !== 'testemunho' ? Object.entries({ A: N.pers('A'), B: N.pers('B'), C: N.pers('C') }).find(([, id]) => id === f)?.[0] : null; }
    expect(cadeia).toEqual(['ouviu de alguém', 'ouviu de alguém', 'testemunhou']);
    // evento oculto: ninguém testemunha
    N.emitir('mover', { agente: 'C', local: 'casa' }); const oc = N.emitir('saber', { agente: 'A', fato: 'segredo_privado' }); expect(N.eventoPorId(oc).testemunhas).toEqual([]); expect(N.sabe('C', 'segredo_privado')).toBe(false);
    // sem a opção, o núcleo antigo segue igual (as histórias do piloto não mudam); com ela, a obra roda nos dois caminhos
    const velho = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' } } }); expect(velho.emitir('contar', { agente: 'A', paciente: 'B', fato: 'x' })).toMatch(/^ev_/);
    for (const op of [{ semente: 'mn-e01', capitulos: 3, palavras: 800 }, { semente: 'mn-e01', capitulos: 3, palavras: 600, pacote: pacoteMaresDeVidro(M) }]) expect(M.escreverObra({ ...op, epistemicaEstrita: true }).capitulos).toHaveLength(3);
  }, 240000);
});
