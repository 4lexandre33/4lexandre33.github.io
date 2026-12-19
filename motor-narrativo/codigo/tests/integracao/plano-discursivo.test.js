// v4.90 · P08-B-01 (seção 74): o conectivo decorre da relação retórica; contraste sem relação é erro
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarDiscurso, validarConectivo, juntar, relacaoEntre, CONECTIVO_DA_RELACAO, CONECTIVOS } from '../../engine/src/discurso.js';

const P = { G: { nome: 'Gojo', genero: 'm' }, S: { nome: 'Shoko', genero: 'f' } };

describe('planejamento discursivo', () => {
  it('relações retóricas decidem os conectivos', { timeout: 600000 }, () => {
    // a tabela: toda forma gerada por uma relação é reconhecida de volta como expressão dessa mesma relação
    for (const [rel, C] of Object.entries(CONECTIVO_DA_RELACAO)) for (const f of C.inicio) { const k = f.replace(/,$/, '').toLowerCase(); expect(CONECTIVOS[k], k).toContain(rel); }
    expect(CONECTIVO_DA_RELACAO.causa).toMatchObject({ inicio: [], juncao: [' porque '] }); // "Porque…" solto é fragmento: causa só na junção
    // causa → "porque", contraste → "mas", consequência → "por isso" na junção de duas orações
    const D = criarDiscurso({ P, rnd: () => 0 }); const re = D.re;
    expect(juntar('Gojo ficou em silêncio.', 'Não sabia o que responder.', { P, re, relacao: 'causa' }).texto).toBe('Gojo ficou em silêncio porque não sabia o que responder.');
    expect(juntar('Gojo tentou de novo.', 'O Azul não veio.', { P, re, relacao: 'contraste' }).texto).toBe('Gojo tentou de novo, mas o Azul não veio.');
    expect(juntar('A mentira caiu.', 'Ninguém mais confiou no conselheiro.', { P, re, relacao: 'consequencia' }).texto).toBe('A mentira caiu, e por isso ninguém mais confiou no conselheiro.');
    expect(D.juntar('Gojo ficou parado.', 'Shoko riu.', { relacao: 'contraste' })).toMatchObject({ relacao: 'contraste', juncao: ', mas'.trim() });
    // no começo da frase: a relação inferida (obstáculo depois do objetivo = contraste) ganha o conectivo dela
    const prev = { tipo: 'orientacao', texto: 'Gojo queria dominar o Azul antes do inverno.' }; const cur = { tipo: 'obstaculo' };
    expect(relacaoEntre(prev, cur)).toBe('contraste');
    expect(D.preparar('O medo de errar travava cada movimento.', cur, prev, [prev])).toBe('Mas o medo de errar travava cada movimento.');
    expect(D.stats.conectivosGerados).toEqual({ mas: 1 });
    // nome próprio fica com maiúscula; palavra desconhecida no começo (pode ser nome de outro universo): nada é inventado
    expect(D.preparar('Shoko desviou o olhar.', cur, prev, [prev])).toBe('Mas Shoko desviou o olhar.');
    expect(D.preparar('Tomé desviou o olhar.', cur, prev, [prev])).toBe('Tomé desviou o olhar.');
    // nunca dois conectivos seguidos; fala e frase que já abre com marcador não recebem
    expect(D.preparar('O vento parou.', cur, prev, [prev, { texto: 'Mas ninguém veio.' }])).toBe('O vento parou.');
    expect(D.preparar('— Agora não.', { tipo: 'fala' }, prev, [prev])).toBe('— Agora não.');
    expect(D.preparar('Então ele voltou.', cur, prev, [prev])).toBe('Então ele voltou.');
    // relação declarada pelo produtor tem precedência sobre a inferida; relação sem forma de abertura (causa) não abre frase
    expect(D.preparar('Ele não respondeu.', { tipo: 'acao', relacao: 'causa' }, prev, [prev])).toBe('Ele não respondeu.');
    // concessão (o desfecho que dá certo depois do obstáculo)
    const D2 = criarDiscurso({ P, rnd: () => 0 }); const ob = { tipo: 'obstaculo', texto: 'O treino não rendia nada.' };
    expect(D2.preparar('Ele acertou o alvo na última tentativa.', { tipo: 'nucleo', resultado: 'sim' }, ob, [ob])).toBe('Mesmo assim, ele acertou o alvo na última tentativa.');
    // taxa: a relação nem sempre ganha marca (prosa humana deixa muita relação implícita)
    const D3 = criarDiscurso({ P, rnd: () => 0.99 }); expect(D3.preparar('O medo travava tudo.', cur, prev, [prev])).toBe('O medo travava tudo.');
    // desligado (o padrão da obra), nada é gerado
    const D4 = criarDiscurso({ P, rnd: () => 0, gerar: false }); expect(D4.preparar('O medo travava tudo.', cur, prev, [prev])).toBe('O medo travava tudo.');

    // contraste sem relação é erro: relação desconhecida e nenhuma marca de contraste no texto → o "mas" sai
    const n1 = { tipo: 'nucleo', texto: 'Gojo voltou para casa.' }, n2 = { tipo: 'nucleo' };
    expect(relacaoEntre(n1, n2)).toBeNull();
    expect(validarConectivo('Mas a lua estava cheia.', n1, n2)).toMatchObject({ retirado: true, texto: 'A lua estava cheia.', conectivo: 'mas' });
    // com prova no texto (uma afirma, a outra nega), o contraste se sustenta
    expect(validarConectivo('Mas ninguém o esperava.', n1, n2)).toMatchObject({ retirado: false, conectivo: 'mas' });
    // e com a relação conhecida, decide a relação: contraste fica; depois de quebra de cena, sai
    expect(validarConectivo('Mas o medo travava.', prev, cur).retirado).toBe(false);
    expect(validarConectivo('Mas o medo travava.', { tipo: 'quebra' }, cur).retirado).toBe(true);
    // os outros conectivos com relação desconhecida continuam como antes (o texto do enredo decide)
    expect(validarConectivo('Com isso, a noite caiu.', n1, n2).retirado).toBe(false);

    // na obra: no padrão, o texto não ganha conectivo gerado; no experimento, ganha, sempre conferido pela relação
    const o = M.escreverObra({ capitulos: 6, semente: 'r1', universo: 'jujutsu', palavras: 1500, experimento: { conectivoDaRelacao: true } });
    const ab = o.capitulos.flatMap((c) => (c.frases || []).filter((f) => /^(Mas|Só que|Mesmo assim|Ainda assim|Por isso|Com isso|De fato|Afinal)\b/.test(f.texto)));
    expect(ab.length).toBeGreaterThan(0); for (const f of ab) expect(f.tipo).not.toBe('fala');
  });
});
