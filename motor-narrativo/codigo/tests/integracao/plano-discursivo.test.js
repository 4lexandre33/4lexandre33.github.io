// v4.90 · P08-B-01 (seção 74): o conectivo decorre da relação retórica; contraste sem relação é erro
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarDiscurso, validarConectivo, juntar, relacaoEntre, CONECTIVO_DA_RELACAO, CONECTIVOS, inicioDaFrase, MARCA_TEMPO } from '../../engine/src/discurso.js';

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
  it('progressão temática e informação conhecida/nova', { timeout: 600000 }, () => {
    const D = criarDiscurso({ P, rnd: () => 0.99 }); const re = D.re;
    // como a frase abre: conhecido, moldura de tempo/lugar, novo
    expect(inicioDaFrase('Ele voltou.', { re })).toBe('conhecido'); expect(inicioDaFrase('Gojo voltou.', { re })).toBe('conhecido');
    expect(inicioDaFrase('Na manhã seguinte, Gojo voltou.', { re })).toBe('moldura'); expect(inicioDaFrase('Bem cedo, o incenso cheirou.', { re })).toBe('moldura'); expect(inicioDaFrase('Sob a chuva fina, ninguém saiu.', { re })).toBe('moldura'); expect(inicioDaFrase('Um mensageiro bateu.', { re })).toBe('novo');
    expect(inicioDaFrase('Um mensageiro bateu.', { re, conhecidos: new Set(['mensageiro']) })).toBe('conhecido-como-novo');
    // frase começa pelo conhecido: o referente apresentado ("um mensageiro sem brasão") volta como "o mensageiro sem brasão"
    const a = { tipo: 'acao', texto: 'x' };
    const t1 = D.preparar('Um mensageiro sem brasão deixou um recado na porta.', { tipo: 'incidente' }, a, [a]); D.aceitou(t1);
    expect(t1).toBe('Um mensageiro sem brasão deixou um recado na porta.'); // primeira vez: novo, e indefinido
    expect(D.preparar('Um mensageiro sem brasão voltou ao portão.', { tipo: 'acao' }, a, [a])).toBe('O mensageiro sem brasão voltou ao portão.');
    expect(D.preparar('Uma serva apressada trouxe chá.', { tipo: 'acao' }, a, [a])).toBe('Uma serva apressada trouxe chá.'); // ainda não apresentada
    D.aceitou('Uma serva apressada trouxe chá.'); expect(D.preparar('Uma serva voltou.', { tipo: 'acao' }, a, [a])).toBe('A serva voltou.');
    expect(D.stats.retomadas).toBe(2);
    // o que foi apresentado vale no capítulo; no seguinte, apresenta-se de novo
    D.novoCapitulo(); expect(D.preparar('Um mensageiro sem brasão voltou.', { tipo: 'acao' }, a, [a])).toBe('Um mensageiro sem brasão voltou.');
    // falas não são mexidas
    D.aceitou('um velho apareceu'); expect(D.preparar('— Um velho apareceu de novo.', { tipo: 'fala' }, a, [a])).toBe('— Um velho apareceu de novo.');
    // transição de cena explícita: depois da quebra, a primeira frase diz quando ou onde; se não diz, ganha "Mais tarde,"
    const q = { tipo: 'quebra', texto: '◇' };
    expect(D.preparar('As libélulas pousavam.', { tipo: 'descricao' }, q, [q])).toBe('Mais tarde, as libélulas pousavam.');
    expect(D.preparar('Gojo atravessou o pátio.', { tipo: 'transicao' }, q, [q])).toBe('Gojo atravessou o pátio.'); // o lugar já está dito
    expect(D.preparar('Dois dias depois, Gojo voltou.', { tipo: 'transicao' }, q, [q])).toBe('Dois dias depois, Gojo voltou.');
    expect(D.preparar('Shoko riu sozinha.', { tipo: 'acao' }, q, [q])).toBe('Mais tarde, Shoko riu sozinha.');
    expect(D.preparar('Tomé riu sozinho.', { tipo: 'acao' }, q, [q])).toBe('Tomé riu sozinho.'); // palavra desconhecida: nada é inventado
    expect(D.preparar('Mais tarde, ele diria que tudo começou ali.', { tipo: 'avaliacao' }, q, [q])).toBe('Mais tarde, ele diria que tudo começou ali.');
    expect(D.stats.transicoesExplicitadas).toBe(2); expect(MARCA_TEMPO.test('Nos dias seguintes, ele treinou.')).toBe(true);
    // desligado (experimento), nada muda
    const D0 = criarDiscurso({ P, rnd: () => 0.99, progressao: false }); expect(D0.preparar('As libélulas pousavam.', { tipo: 'descricao' }, q, [q])).toBe('As libélulas pousavam.');

    // na obra: toda cena (depois da quebra) abre por tempo, lugar ou personagem conhecido; quase nada abre pelo novo
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 6, semente: 'r1', universo, palavras: 1500 });
      for (const c of o.capitulos) { const F = c.frases || []; for (let k = 1; k < F.length; k++) if (F[k - 1].tipo === 'quebra' && ['transicao', 'descricao', 'acao'].includes(F[k].tipo)) {
        const t = F[k].texto; expect(inicioDaFrase(t) === 'moldura' || MARCA_TEMPO.test(t) || /\b(n[oa]s?|em|pel[oa]|ao|à|para|d[oa]s?) /i.test(t) || new RegExp(`^(${Object.values(o.personagens || {}).map((p) => p.nome).filter(Boolean).join('|') || 'Gojo|Tomé'})`).test(t), t).toBe(true); } }
      const fr = o.capitulos.flatMap((c) => c.frases || []).filter((f) => f.tipo !== 'fala' && f.tipo !== 'quebra');
      const novos = fr.filter((f) => /^(Um|Uma|Uns|Umas) /.test(f.texto)).length; expect(novos / fr.length).toBeLessThan(0.03);
    }
  });
});
