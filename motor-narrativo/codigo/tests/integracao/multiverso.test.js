// v5.36 · P13-D-01: inventário e objetivos importados de outro universo influenciam as decisões no destino.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('multiverso', () => {
  it('inventário e objetivos importados influenciam cenas', () => {
    // um viajante de verdade: sai do Jujutsu com uma lanterna a óleo e um celular, e com um objetivo de lá
    const v = M.escreverObra({ capitulos: 1, semente: 'v36', palavras: 500 }).viajante();
    v.inventario = ['lanterna a óleo', 'celular']; v.objetivos = [...v.objetivos, { chave: 'irmã', descricao: 'reencontrar a irmã perdida', escala: 'longo', estado: 'ativo' }];
    const va = M.adaptarViajante(v, M.UNIVERSOS['ilhas-de-sal']);
    expect(va.inventario.find((x) => x.nome === 'celular').funciona).toBe(false); expect(va.inventario.find((x) => x.nome === 'lanterna a óleo').funciona).toBe(true);
    const agente = { tracos: { risco: 0.5, prudencia: 0.6 }, recursos: 0 };
    const opcoes = [
      { descricao: 'esperar a maré baixar na praia', beneficio: 0.45, custo: 0.1, chance: 0.9, risco: 0.1 },
      { descricao: 'entrar na gruta escura atrás da pista', beneficio: 0.8, custo: 0.2, chance: 0.6, risco: 0.25, recursos: 2, usa: ['lanterna a óleo'] },
      { descricao: 'pedir ajuda pelo telefone', beneficio: 0.6, custo: 0.1, chance: 0.6, risco: 0.1, recursos: 2, usa: ['celular'] },
      { descricao: 'seguir o barco que leva órfãos', beneficio: 0.4, custo: 0.3, chance: 0.5, risco: 0.3, serve: 'irmã' },
    ];
    const nota = (ops) => Object.fromEntries(ops.map((o) => [o.descricao, M.avaliarOpcao(o, agente).nota]));
    const sem = M.compararOpcoes(opcoes, agente); const comB = M.opcoesComBagagem(opcoes, va); const com = M.compararOpcoes(comB, agente);
    // sem bagagem, ficar na praia vence; com a lanterna trazida, a gruta passa a ser escolhida — o item decidiu
    const nomeDe = (r) => r.escolha;
    expect(nomeDe(sem)).toBe('esperar a maré baixar na praia'); expect(nomeDe(com)).toBe('entrar na gruta escura atrás da pista');
    expect(comB[1].bagagem).toEqual(['usa lanterna a óleo, trazido de Jujutsu Kaisen'.replace('Jujutsu Kaisen', v.origem.nome)]);
    // o celular não funciona nas Ilhas de Sal: a opção do telefone continua sem recursos
    expect(comB[2].bagagem).toEqual(['celular não funciona aqui']); expect(nota(comB)['pedir ajuda pelo telefone']).toBe(nota(opcoes)['pedir ajuda pelo telefone']);
    // o objetivo trazido pesa na opção que serve a ele
    expect(comB[3].bagagem).toEqual(['serve ao objetivo trazido: irmã']); expect(nota(comB)['seguir o barco que leva órfãos']).toBeGreaterThan(nota(opcoes)['seguir o barco que leva órfãos']);
    // sem viajante, nada muda; as opções originais não são tocadas
    expect(M.opcoesComBagagem(opcoes, null).map(({ bagagem, ...o }) => o)).toEqual(opcoes); expect(opcoes[1].recursos).toBe(2);
  }, 300000);

  it('compatibilidade e conversão entre universos', () => {
    const J = M.UNIVERSOS.jujutsu, I = M.UNIVERSOS['ilhas-de-sal'];
    const comp = M.compatibilidade(J, I); expect(comp.media).toBeGreaterThan(0); expect(comp.media).toBeLessThan(1);
    // recurso incompatível bloqueado por regra de tecnologia, com a regra e o motivo
    expect(M.adaptarItem('celular', J, I)).toEqual({ nome: 'celular', original: 'celular', estado: 'bloqueado', funciona: false, regra: 'tecnologia: eletricidade', motivo: `celular depende de eletricidade, que ${I.nome} não tem` });
    expect(M.adaptarItem('caderno de capa preta', J, I)).toMatchObject({ estado: 'funciona', funciona: true, regra: null });
    // regras declaradas pelo destino: conversão e bloqueio
    const D = { ...I, conversoes: [{ de: 'isqueiro', para: 'pederneira', motivo: 'nas ilhas, o fogo se tira da pedra' }, { de: 'amuleto amaldiçoado', bloqueia: true, motivo: 'a maré dissolve a energia amaldiçoada' }] };
    expect(M.adaptarItem('isqueiro', J, D)).toEqual({ nome: 'pederneira', original: 'isqueiro', estado: 'convertido', funciona: true, regra: 'conversão do destino: isqueiro → pederneira', motivo: 'nas ilhas, o fogo se tira da pedra' });
    expect(M.adaptarItem('amuleto amaldiçoado', J, D)).toMatchObject({ estado: 'bloqueado', funciona: false, motivo: 'a maré dissolve a energia amaldiçoada' });
    // técnicas: mesmo sistema funciona, sistema sem equivalente bloqueia, adaptador do destino converte
    const t = { nome: 'o Azul', tipo: 'ataque', custo: 14, sistema: 'energia amaldiçoada' };
    expect(M.adaptarTecnica(t, J, J)).toMatchObject({ estado: 'funciona' });
    const bloq = M.adaptarTecnica(t, J, I); expect(['bloqueada', 'enfraquecida']).toContain(bloq.estado); expect(bloq.motivo).toBeTruthy();
    expect(M.adaptarTecnica(t, J, { ...I, adaptadores: [{ sistema: 'energia amaldiçoada', para: 'maré interior', fator: 1.2, motivo: 'a energia vira maré' }] })).toMatchObject({ estado: 'convertida', custo: 17, sistema: 'maré interior', funciona: true });
    // na travessia: o viajante chega com o relatório item a item, e o item convertido entra nas decisões com o nome novo
    const v = M.escreverObra({ capitulos: 1, semente: 'v37', palavras: 500 }).viajante(); v.inventario = ['isqueiro', 'celular', 'amuleto amaldiçoado'];
    const va = M.adaptarViajante(v, D);
    expect(va.inventario.map((x) => [x.original, x.nome, x.estado])).toEqual([['isqueiro', 'pederneira', 'convertido'], ['celular', 'celular', 'bloqueado'], ['amuleto amaldiçoado', 'amuleto amaldiçoado', 'bloqueado']]);
    const [op] = M.opcoesComBagagem([{ descricao: 'acender a fogueira na gruta', recursos: 2, usa: ['pederneira'] }], va); expect(op.bagagem[0]).toMatch(/^usa pederneira, trazido de /);
    const [op2] = M.opcoesComBagagem([{ descricao: 'invocar o amuleto', recursos: 2, usa: ['amuleto amaldiçoado'] }], va); expect(op2.bagagem).toEqual(['amuleto amaldiçoado não funciona aqui']); expect(op2.recursos).toBe(2);
  }, 300000);

  it('viagens com preservação de estado (seção 111)', () => {
    const v0 = M.escreverObra({ capitulos: 1, semente: 'v36', palavras: 500 }).viajante();
    expect(v0.promessas).toEqual(expect.any(Array)); // o export traz as promessas abertas
    const J = M.UNIVERSOS.jujutsu, I = M.UNIVERSOS['ilhas-de-sal'];
    const ilhas = { ...I, conversoes: [{ de: 'isqueiro', para: 'pederneira' }] };
    const v = { ...v0, inventario: [...v0.inventario, 'isqueiro', 'celular'], ferimentos: { ferido: true, energia: 60 }, promessas: [{ chave: 'voltar', descricao: 'voltar para Shoko', para: 'Shoko', estado: 'ativo' }] };
    const rota = Array.from({ length: 10 }, (_, i) => (i % 2 ? J : ilhas));
    const { viajante: f, diario } = M.viajarEmSequencia(v, rota);
    expect(diario).toHaveLength(10); expect(diario.map((d) => d.para)).toEqual(rota.map((u) => u.nome)); expect(diario[1].de).toBe(I.nome);
    // identidade, ferimentos, promessas e objetivos intactos depois de 10 viagens
    expect(f.identidade).toEqual(v.identidade); expect(f.ferimentos).toEqual({ ferido: true, energia: 60 });
    expect(f.promessas).toEqual(v.promessas); expect(f.objetivos).toEqual(v.objetivos); expect(f.conhecimentos).toEqual(v.conhecimentos);
    // inventário: nenhum item some; cada um guarda o nome original e é readaptado a partir dele (sem degradar)
    expect(f.inventario.map((x) => x.original)).toEqual(v.inventario);
    expect(f.inventario.find((x) => x.original === 'isqueiro')).toMatchObject({ nome: 'isqueiro', estado: 'funciona' }); // o 10º salto é para o Jujutsu
    const noSalto9 = diario[8].relatorio.inventario.find((x) => x.original === 'isqueiro'); expect(noSalto9).toMatchObject({ nome: 'pederneira', estado: 'convertido' });
    // as técnicas não se degradam de salto em salto: no 10º (Jujutsu, o mundo natal) tudo volta a funcionar
    expect(f.habilidades.every((t) => t.estado === 'funciona')).toBe(true); expect(f.habilidades.map((t) => t.nome)).toEqual(v.habilidades.map((t) => t.nome));
    // uma ida simples e a 9ª ida às ilhas dão o mesmo relatório de habilidades
    expect(diario[8].relatorio.habilidades).toEqual(M.adaptarViajante(v, ilhas).relatorio.habilidades);
    // os que ficaram no mundo natal continuam lembrados como ausentes, sem duplicar
    expect(f.ausentes.length).toBe(v.relacoes.length); expect(new Set(f.ausentes.map((a) => a.id)).size).toBe(f.ausentes.length);
  }, 120000);
});

