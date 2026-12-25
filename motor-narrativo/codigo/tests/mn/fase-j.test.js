// Programa MN · fase J (provas, avaliação e homologação)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { gabaritoDe, conferirTexto } from '../../tools/mn/gabarito-independente.mjs';

describe('MN-J', () => {
  it('MN-J01 Trocar nome, ordem, segredo, custo, posse, morte e negação dispara erro correspondente', () => {
    // a história sai do núcleo de verdade; o gabarito lê só o registro exportado, sem nada do motor
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, C: { nome: 'Caetano' }, O: { nome: 'Orestes' } } }); N.emitir('mover', { agente: 'L', local: 'feira' }); N.emitir('mover', { agente: 'C', local: 'feira' });
    const pega = N.emitir('pegar', { agente: 'L', objeto: { lugar: 'feira', nome: 'mapa' } }); N.emitir('morrer', { paciente: 'O' });
    const regBase = JSON.parse(JSON.stringify(N.eventos.filter((e) => ['pegar', 'morrer'].includes(e.tipo)).map((e) => ({ tipo: e.tipo, agente: e.papeis.agente, paciente: e.papeis.paciente, objeto: N.entidadePorId(e.papeis.objeto)?.nome, verbo: e.tipo === 'pegar' ? 'pegou' : null }))));
    expect(regBase[0]).toMatchObject({ tipo: 'pegar', verbo: 'pegou', objeto: 'mapa' }); expect(pega).toMatch(/^ev_/);
    const registro = [{ ...regBase[0], custo: 5, verbo: 'comprou' }, { tipo: 'x', agente: 'L', verbo: 'deu', objeto: 'mapa', destino: 'C' }, regBase[1], { tipo: 'x', agente: 'C', verbo: 'abriu', objeto: 'cofre', polaridade: false }];
    const nomes = { ent_00001: 'Lara', ent_00002: 'Caetano', ent_00003: 'Orestes', L: 'Lara', C: 'Caetano', O: 'Orestes' };
    const gab = gabaritoDe(registro, { nomes, segredos: ['Caetano é irmão de Lara'] });
    const certo = 'Lara comprou mapa por 5 moedas. Lara deu mapa a Caetano. Caetano não abriu cofre.';
    expect(conferirTexto(certo, gab)).toEqual([]);
    const cod = (t) => conferirTexto(t, gab).map((x) => x.codigo);
    expect(cod('Caetano comprou mapa por 5 moedas. Lara deu mapa a Caetano. Caetano não abriu cofre.')).toEqual(['NOME', 'POSSE']); // nome trocado (e por isso a posse quebra)
    expect(cod('Lara deu mapa a Caetano. Lara comprou mapa por 5 moedas. Caetano não abriu cofre.')).toEqual(['ORDEM']);
    expect(cod('Lara comprou mapa por 5 moedas. Caetano é irmão de Lara. Lara deu mapa a Caetano.')).toEqual(['SEGREDO', 'DESCONHECIDA']); // e a frase do segredo não tem acontecimento que a sustente
    expect(cod('Lara comprou mapa por 50 moedas. Lara deu mapa a Caetano.')).toEqual(['CUSTO']);
    expect(cod('Lara comprou mapa por 5 moedas. Caetano deu mapa a Lara.')).toEqual(['NOME', 'POSSE']);
    expect(cod('Lara comprou mapa por 5 moedas. Lara deu mapa a Caetano. Caetano abriu cofre.')).toEqual(['NEGACAO']);
    // morte: Orestes morreu antes; uma frase com ele agindo depois é erro
    const gab2 = gabaritoDe([...registro, { tipo: 'x', agente: 'O', verbo: 'levou', objeto: 'barco' }], { nomes }); expect(conferirTexto('Orestes levou barco.', gab2).map((x) => x.codigo)).toEqual(['MORTE']);
    // o gabarito é independente: o arquivo não importa nada do motor
    expect(readFileSync(new URL('../../tools/mn/gabarito-independente.mjs', import.meta.url), 'utf8')).not.toMatch(/from ['"].*engine/);
  });
});
