import { describe, it, expect } from 'vitest';
import { criarEstadoBlocos, aplicarEfeitos, condicoesValem, avaliarCondicao } from '../../engine/src/blocos/estado.js';
import { escreverComBlocos, vinculacoes } from '../../engine/src/blocos/motor.js';
import { BIBLIOTECA_BLOCOS } from '../../engine/src/blocos/biblioteca.js';
import { FUNCAO_DO_DESFECHO } from '../../engine/src/blocos/esquema.js';
import { contarPalavrasCorpo } from '../../engine/src/contagem.js';
import { criarCenaESequela } from '../../engine/src/dramaturgia.js';
import { fichaEmMassa } from '../../tools/blocos/relatorio-final-bl.mjs';

const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
const HIST = Array.from({ length: 60 }, (_, i) => escreverComBlocos(fichaEmMassa(i + 1)));
describe('programa BL · fase C', () => {
  it('BL-C01 o estado sai da mesma ficha do Escrever a história e cada passo devolve um estado novo sem mudar o anterior', () => {
    const E = criarEstadoBlocos(FICHA_SITE);
    expect(Object.values(E.pessoas).map((p) => [p.nome, p.genero, p.papel])).toEqual([['Yuki', 'f', 'protagonista'], ['Mahito', 'm', 'antagonista'], ['Ren', 'm', 'aliado'], ['Tsuru', 'f', 'mentor']]);
    expect(E.lugares.map((l) => l.nome)).toEqual(FICHA_SITE.lugares); expect(E.objeto.nome).toBe('amuleto'); expect(Object.isFrozen(E)).toBe(true);
    const antes = JSON.stringify(E); const v = { A: 'yuki', B: 'ren' };
    const { estado, mudancas } = aplicarEfeitos(E, [{ rel: ['A', 'B', -2] }, { fato: 'suspeita(A,B)' }, { ferir: 'A' }, { dar: ['X', 'A'] }], v);
    expect(JSON.stringify(E)).toBe(antes); expect(estado).not.toBe(E); expect(mudancas.length).toBe(4);
    expect(estado.fatos).toContain('suspeita(yuki,ren)'); expect(estado.pessoas.yuki.ferido).toBe(true); expect(estado.objeto.com).toBe('yuki');
    expect(() => criarEstadoBlocos({ personagens: [] })).toThrow();
  });
  it('BL-C02 um bloco só entra com as condições verdadeiras no estado, e os efeitos dele mudam o estado que decide os blocos seguintes', () => {
    const E = criarEstadoBlocos(FICHA_SITE); const v = { A: 'yuki', B: 'ren' }; const cond = [{ fato: 'suspeita(A,B)' }, { rel: ['A', 'B', '<=', 1] }];
    expect(condicoesValem(cond, E, v)).toBe(false);
    const { estado } = aplicarEfeitos(E, [{ fato: 'suspeita(A,B)' }, { rel: ['A', 'B', -1] }], v);
    expect(condicoesValem(cond, estado, v)).toBe(true);
    let traicoes = 0, revelacoes = 0;
    for (const h of HIST) {
      for (const b of h.blocos) for (const c of b.condicoes) expect(c.valor, `${b.id} ${c.condicao}`).toBe(true);
      const ids = h.blocos.map((b) => b.id);
      h.blocos.forEach((b, i) => {
        if (b.funcao === 'traicao') { traicoes++; expect(ids.slice(0, i), 'traição sem suspeita antes').toContain('simmas-facil-demais'); }
        if (b.id === 'revelacao-informante') { revelacoes++; expect(ids.slice(0, i), 'revelação sem o segredo plantado').toContain('obstaculo-vigiado'); }
      });
    }
    expect(traicoes).toBeGreaterThan(0); expect(revelacoes).toBeGreaterThan(0);
  });
  it('BL-C03 os papéis respeitam as restrições do bloco, o vínculo com o bloco anterior é mantido e morto nunca recebe papel de quem age', () => {
    const E = criarEstadoBlocos(FICHA_SITE);
    const b = { id: 'x', funcao: 'tentativa', papeis: { A: { foco: true }, B: { papelFicha: ['aliado', 'mentor'] } }, texto: '' };
    for (const v of vinculacoes(b, E)) { expect(v.A).toBe('yuki'); expect(['ren', 'tsuru']).toContain(v.B); }
    const morto = { ...E, pessoas: { ...E.pessoas, ren: { ...E.pessoas.ren, vivo: false } } };
    expect(vinculacoes(b, morto).map((v) => v.B)).toEqual(['tsuru']);
    const vinc = { ...b, vinculos: { B: 'anterior.B' } };
    expect(vinculacoes(vinc, E, { anterior: { vinc: { A: 'yuki', B: 'tsuru' } } }).map((v) => v.B)).toEqual(['tsuru']);
    expect(vinculacoes(vinc, E, { anterior: { vinc: { A: 'yuki' } } })).toEqual([]);
    const enterro = BIBLIOTECA_BLOCOS.find((x) => x.id === 'resolucao-enterro');
    expect(vinculacoes(enterro, E)).toEqual([]); expect(vinculacoes(enterro, morto).map((v) => v.B)).toEqual(['ren']);
    let vinculos = 0;
    for (const h of HIST) h.blocos.forEach((x, i) => { const blk = BIBLIOTECA_BLOCOS.find((y) => y.id === x.id); for (const [p, de] of Object.entries(blk.vinculos || {})) { vinculos++; expect(x.papeis[p]).toBe(h.blocos[i - 1].papeis[de.split('.')[1]]); } });
    expect(vinculos).toBeGreaterThan(0);
  });
  it('BL-C04 a mesma ficha e a mesma semente dão o mesmo texto, sementes diferentes dão textos diferentes e nenhum bloco se repete enquanto houver outro possível', () => {
    expect(escreverComBlocos(FICHA_SITE).texto).toBe(escreverComBlocos({ ...FICHA_SITE }).texto);
    const textos = new Set([1, 2, 3, 4, 5].map((s) => escreverComBlocos({ ...FICHA_SITE, semente: String(s) }).texto));
    expect(textos.size).toBe(5);
    for (const h of HIST) for (const b of h.blocos) { const usos = h.blocos.slice(0, b.ordem - 1).filter((x) => x.id === b.id).length; expect(usos, b.id).toBe(b.usoAntes); }
  });
  it('BL-C05 todo bloco do texto final fica entre o mínimo e o máximo de palavras dele, contados como o motor conta', () => {
    for (const h of HIST) {
      expect(h.erros).toEqual([]);
      for (const b of h.blocos) { const n = contarPalavrasCorpo(b.texto); expect(n).toBe(b.palavras); expect(n >= b.faixa.min && n <= b.faixa.max, `${b.id}: ${n}`).toBe(true); }
      expect(h.texto).toBe(h.blocos.map((b) => b.texto).join('\n\n'));
    }
  });
  it('BL-C06 a sequência passa pelo verificador de cena e sequela sem recusa, os desfechos seguem a escalada e cada decisão vem do deliberador com explicação', () => {
    for (const h of HIST) {
      expect(h.recusasCenaSequela).toEqual([]);
      const cs = criarCenaESequela(); for (const x of h.cenaSequela) expect((x.tipo === 'cena' ? cs.cena(x) : cs.sequela(x)).ok).toBe(true);
      const desf = h.blocos.filter((b) => ['sim', 'simMas', 'nao', 'naoEPior'].includes(b.funcao)).map((b) => b.funcao);
      expect(desf).toEqual(h.escalada.map((t) => FUNCAO_DO_DESFECHO[t.desfecho]));
      const decs = h.blocos.filter((b) => b.funcao === 'decisao');
      expect(decs.length).toBe(h.deliberacoes.length);
      decs.forEach((b, i) => { expect(b.deliberacao.escolha).toBe(h.deliberacoes[i].escolha); expect(b.deliberacao.explicacao.length).toBeGreaterThan(5); expect(b.deliberacao.ranking.length).toBeGreaterThan(0); });
      const ult = h.escalada.at(-1); expect(ult.fase).toBe('climax'); expect(ult.desfecho).toBe(h.estadoFinal.destino === 'fracasso' ? 'naoEPior' : 'sim');
    }
  });
  it('BL-C07 cada bloco do texto traz a função, as condições que o liberaram, os efeitos que aplicou e o bloco que o causou', () => {
    for (const h of HIST) h.blocos.forEach((b, i) => {
      expect(b.funcao && b.nomeFuncao && b.familia).toBeTruthy(); expect(Array.isArray(b.condicoes) && Array.isArray(b.efeitos)).toBe(true);
      if (i === 0) expect(b.causa.tipo).toBe('início'); else { expect(['sequência', 'ramificação']).toContain(b.causa.tipo); expect(b.causa.de).toBe(h.blocos[i - 1].id); }
      expect(b.conectado, b.id).toBe(true);
      const blk = BIBLIOTECA_BLOCOS.find((x) => x.id === b.id); expect(b.condicoes.length).toBe((blk.condicoes || []).length);
    });
    expect(HIST.some((h) => h.blocos.some((b) => b.causa.tipo === 'ramificação'))).toBe(true);
    expect(avaliarCondicao({ fase: ['climax'] }, { fase: 'climax' }, {})).toBe(true);
  });
});
