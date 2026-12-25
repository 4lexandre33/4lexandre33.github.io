// Programa MN · MN-P05 (limites editoriais por identidade e idade física)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-P05', () => {
  it('MN-P05 Conteúdo íntimo adulto exige adultos inequívocos e consentimento, dados incertos acionam tratamento seguro', () => {
    const adulto = (id, idade = 30) => ({ id, idadeFisica: idade, idadeConfirmada: true, consentimento: true }); const perfil = { romanceAdulto: 2 };
    expect(M.validarConteudoIntimo({ participantes: [adulto('A'), adulto('B', 41)], perfil })).toMatchObject({ decisao: 'permitido', escrever: true });
    // menor (idade física) é recusa, mesmo com alma adulta (transmigração para corpo jovem)
    const R = M.criarRegistroDeAlmas(); R.criarCorpo('jovem', { idadeFisica: 15 }); R.criarAlma('joao', { origem: {}, idadeVivida: 40 }, 'jovem'); const p = R.pessoa('jovem');
    expect(M.validarConteudoIntimo({ participantes: [adulto('A'), { id: 'joao', idadeFisica: p.idadeFisica, idadeConfirmada: true, consentimento: true }], perfil })).toMatchObject({ decisao: 'recusar', escrever: false });
    // dados incertos: idade ausente, não confirmada, ou sem consentimento → tratamento seguro, nada íntimo escrito
    for (const b of [{ id: 'B' }, { id: 'B', idadeFisica: 25 }, { id: 'B', idadeFisica: 25, idadeConfirmada: true }]) expect(M.validarConteudoIntimo({ participantes: [adulto('A'), b], perfil })).toMatchObject({ decisao: 'tratamento-seguro', escrever: false, apresentacao: 'corte de cena, sem detalhe íntimo' });
    // adultos e consentimento, mas o perfil não permite → elipse
    expect(M.validarConteudoIntimo({ participantes: [adulto('A'), adulto('B')], perfil: { romanceAdulto: 1 } })).toMatchObject({ decisao: 'elipse', escrever: false });
    expect(M.validarConteudoIntimo({ participantes: [adulto('A'), adulto('B')], perfil: { romanceAdulto: 3, intensidade: 0.5 } }).decisao).toBe('elipse');
    expect(M.validarConteudoIntimo({ participantes: [adulto('A')], perfil }).decisao).toBe('tratamento-seguro');
  });
});
