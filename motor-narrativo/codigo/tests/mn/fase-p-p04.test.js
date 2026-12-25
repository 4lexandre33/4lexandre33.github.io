// Programa MN · MN-P04 (perfil editorial local)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-P04', () => {
  it('MN-P04 Configurar violência, terror, linguagem, romance adulto, elipse e intensidade sem impor punição moral automática', () => {
    const trechos = [{ id: 'luta', conteudo: { violencia: 3 } }, { id: 'xingamento', conteudo: { linguagem: 2 } }, { id: 'noite', conteudo: { romanceAdulto: 2 } }, { id: 'porao', conteudo: { terror: 1 } }, { id: 'cafe', conteudo: {} }];
    const leve = { violencia: 1, terror: 2, linguagem: 0, romanceAdulto: 1, elipse: false }; const corte = { ...leve, elipse: true };
    const m = (p) => trechos.map((t) => M.decidirApresentacao(p, t).modo);
    expect(m(leve)).toEqual(['atenuar', 'omitir', 'atenuar', 'mostrar', 'mostrar']); expect(m(corte)).toEqual(['elipse', 'elipse', 'elipse', 'mostrar', 'mostrar']);
    expect(m({})).toEqual(['mostrar', 'mostrar', 'mostrar', 'mostrar', 'mostrar']); // sem perfil, mostra tudo
    expect(m({ violencia: 3, terror: 3, linguagem: 3, romanceAdulto: 3, intensidade: 0.5 })).toEqual(['atenuar', 'atenuar', 'atenuar', 'mostrar', 'mostrar']); // intensidade geral reduz os tetos
    expect(M.decidirApresentacao(leve, trechos[0]).motivo).toBe('violencia 3 acima do teto 1');
    // separado de leis, valores e reputação: o mesmo acontecimento com qualquer perfil deixa o mundo igual — sem punição automática
    const mundo = (perfil) => { const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } }); const id = N.emitir('ferir', { agente: 'L', paciente: 'O' }); const d = M.decidirApresentacao(perfil, { id, conteudo: { violencia: 3 } }); return { d: d.modo, eventos: N.eventos.map((e) => e.tipo), fisico: N.estado.fisico, rel: N.relacoes?.length ?? 0, reputacao: N.estado.estado?.[N.pers('L')]?.reputacao }; };
    const a = mundo({}), b = mundo(corte); expect(a.d).toBe('mostrar'); expect(b.d).toBe('elipse'); expect(b.eventos).toEqual(a.eventos); expect(b.fisico).toEqual(a.fisico); expect(b.reputacao).toBeUndefined(); expect(b.rel).toBe(a.rel);
    // perfil inválido é recusado com o campo
    expect(() => M.decidirApresentacao({ gore: 2 }, trechos[0])).toThrow(/eixo desconhecido: gore/); expect(M.validarPerfilEditorial({ violencia: 5, intensidade: 2 })).toEqual(['violencia: 0, 1, 2 ou 3', 'intensidade: de 0 a 1']);
  });
});
