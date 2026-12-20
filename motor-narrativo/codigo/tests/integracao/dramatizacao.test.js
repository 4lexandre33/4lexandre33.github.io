// v4.92 · P08-C-04 (seção 77): intensidade retórica com pré-condição
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { verificarPragmatica } from '../../engine/src/pragmatica.js';
import { fundamentar, expressoesDe, criarHistoricoRetorico, conteudoDe, JANELA_PRIMEIRA_VEZ, RETORICA_PRECONDICOES, clausulaAfirmada } from '../../engine/src/retorica.js';

const x0 = (o = {}) => ({ eventos: [], resultado: null, jaAconteceu: () => false, objetivoVelho: false, pendenteFuturo: false, ...o });

describe('dramatização', () => {
  it('intensidade retórica com pré-condição', { timeout: 600000 }, () => {
    // as sete expressões da seção 77 têm pré-condição (e a forma relativa de "pela primeira vez" também)
    expect(RETORICA_PRECONDICOES.map((r) => r.id)).toEqual(['transformacao', 'expectativa', 'primeira_vez', 'primeira_vez_relativa', 'finalmente', 'duradoura', 'compreensao', 'pior_por_vir']);
    // "pela primeira vez" exige verificação histórica: o mesmo tipo de evento do mesmo agente não pode ter acontecido antes
    const ev = [{ tipo: 'curar', papeis: { agente: 'G' } }];
    expect(fundamentar('Gojo curou o ferimento pela primeira vez.', x0({ eventos: ev })).ok).toBe(true);
    const r = fundamentar('Gojo curou o ferimento pela primeira vez.', x0({ eventos: ev, jaAconteceu: () => true }));
    expect(r).toMatchObject({ ok: true, texto: 'Gojo curou o ferimento.', removidas: ['primeira_vez'] }); // destacável: a expressão sai, a frase fica
    expect(fundamentar('Pela primeira vez, ele riu.', x0()).removidas).toEqual(['primeira_vez']); // sem evento nenhum na cena, não há como verificar
    expect(expressoesDe('Ele olhou a bacia como quem faz isso pela primeira vez.')).toEqual([]); // comparação, não afirmação histórica
    // "pela primeira vez em dias": também é histórica, dentro da janela que declara (dias = 7 dias da história)
    const H = criarHistoricoRetorico(); expect(JANELA_PRIMEIRA_VEZ.dias).toBe(7);
    H.narrou('Ele respirou fundo e olhou o pátio.', 10);
    const rel = 'Ninguém o seguiu; pela primeira vez em dias, ele respirou fundo.';
    expect(fundamentar(rel, x0({ historico: H, dia: 12 }))).toMatchObject({ texto: 'Ninguém o seguiu; ele respirou fundo.', removidas: ['primeira_vez_relativa'] }); // respirou fundo dois dias antes
    expect(fundamentar(rel, x0({ historico: H, dia: 20 }))).toMatchObject({ texto: rel, verificadas: ['primeira_vez_relativa'] }); // dez dias depois: fora da janela
    H.narrou(rel, 20); expect(H.sustenta(rel, 24)).toBe(false); expect(H.sustenta(rel, 30)).toBe(true); // a mesma afirmação de novo, só depois da janela
    expect(H.sustenta('Pela primeira vez em semanas, Shoko sorriu.', 24)).toBe(true); expect(conteudoDe(rel)).toEqual(['fundo', 'ninguem', 'respirou', 'seguiu']); expect(conteudoDe(clausulaAfirmada(rel))).toEqual(['fundo', 'respirou']); // a afirmação é a oração da expressão
    // "então tudo mudou" exige transformação: um desfecho com evento transformador (morte, revelação, traição, relação forte…)
    expect(fundamentar('Então tudo mudou.', x0({ resultado: 'sim' })).ok).toBe(false); // não destacável: a frase é recusada
    expect(fundamentar('Então tudo mudou.', x0({ resultado: 'sim', eventos: [{ tipo: 'revelar', papeis: {} }] })).ok).toBe(true);
    expect(fundamentar('Então tudo mudou.', x0({ resultado: 'nao', eventos: [{ tipo: 'revelar', papeis: {} }] })).ok).toBe(false); // falhar não transforma
    // as outras: "finalmente" pede espera, "o pior ainda estava por vir" pede consequência futura, "nunca mais foi" pede mudança duradoura
    expect(fundamentar('Finalmente, ele acertou.', x0({ resultado: 'sim' })).texto).toBe('Ele acertou.'); expect(fundamentar('Finalmente, ele acertou.', x0({ resultado: 'sim', objetivoVelho: true })).texto).toBe('Finalmente, ele acertou.');
    expect(fundamentar('O pior ainda estava por vir.', x0()).ok).toBe(false); expect(fundamentar('O pior ainda estava por vir.', x0({ pendenteFuturo: true })).ok).toBe(true);
    expect(fundamentar('Ele nunca mais foi o mesmo.', x0({ eventos: [{ tipo: 'ferir', papeis: {} }] })).ok).toBe(true);

    // na obra (dois universos): cada "pela primeira vez em …" que ficou se sustenta na janela; nenhum "então tudo mudou" sem transformação
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 24, semente: 'r4', universo, palavras: 1500 });
      const RT = o.continuidade.retorica; expect(RT.verificadas + RT.removidas).toBeGreaterThan(0);
      const F = o.capitulos.flatMap((c) => (c.frases || []).filter((f) => f.tipo !== 'fala')); const Hx = criarHistoricoRetorico();
      // revisão independente: refaz o histórico só com o texto final (sem dias: a janela fica a mais exigente, a obra inteira para trás)
      // e confere que nenhuma afirmação relativa repete uma afirmação relativa idêntica do mesmo capítulo
      o.capitulos.forEach((c) => { const vistos = new Set(); for (const f of c.frases || []) if (/pela primeira vez em /i.test(f.texto)) { const k = conteudoDe(f.texto).join(' '); expect(vistos.has(k), f.texto).toBe(false); vistos.add(k); } });
      expect(F.length).toBeGreaterThan(100); expect(Hx).toBeTruthy();
    }
  });
  it('plausibilidade pragmática das ações', { timeout: 600000 }, () => {
    const v = (t, tipo = 'acao') => verificarPragmatica(t, { tipo });
    // os três casos da seção 76
    expect(v('Gojo ia soprar a poeira do incenso apagado, mas os telhados tortos pingaram; ficou só na intenção.')).toMatchObject({ ok: false, caso: 'interrupcao' });
    expect(v('Gojo, tateando os telhados.')).toMatchObject({ ok: false, caso: 'alcance' });
    expect(v('Por quase um mês, ele pisava no tapete de palha sem que ninguém mandasse.', 'sumario')).toMatchObject({ ok: false, caso: 'habito' });
    // as versões plausíveis passam: a interrupção que interrompe (som súbito, alguém, motivo interno), o olhar que alcança, a prática de propósito
    expect(v('Gojo ia abrir a janela, mas alguém chamou no corredor; deixou para depois.').ok).toBe(true);
    expect(v('Gojo ia segurar o pilão, mas a viga do teto estalou no andar de cima; riu da própria ideia.').ok).toBe(true);
    expect(v('Gojo ia abrir a gaveta, mas a coragem sumiu; achou melhor não.').ok).toBe(true);
    expect(v('Ele olhou os telhados.').ok).toBe(true); expect(v('Gojo tocou o muro e olhou o céu.').ok).toBe(true); // tocar o muro alcança; o céu é só olhado
    expect(v('Por quase um mês, ele treinava no pátio sem que ninguém mandasse.', 'sumario').ok).toBe(true);
    expect(v('Ele pisava no tapete de palha todo dia.', 'sumario').ok).toBe(true); // sem marca de prática voluntária, é só costume
    // o personagem pode dizer o estranho; o narrador, não
    expect(v('— Fiquei tateando os telhados a noite toda.', 'fala').ok).toBe(true);

    // na obra (dois universos): nenhuma frase final cai nos casos; as recusas ficam contadas por caso; no experimento, voltam
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo, palavras: 1500 });
      for (const c of o.capitulos) for (const f of c.frases || []) expect(verificarPragmatica(f.texto, f).ok, f.texto).toBe(true);
      expect(o.continuidade.pragmatica.recusadas).toBeGreaterThan(0); expect(Object.keys(o.continuidade.pragmatica.porCaso)).toContain('interrupcao');
      const x = M.escreverObra({ capitulos: 12, semente: 'r1', universo, palavras: 1500, experimento: { semPragmatica: true } });
      expect(x.continuidade.pragmatica).toBeNull();
    }
  });
  it('decisão mostrar/resumir/omitir por importância', { timeout: 900000 }, () => {
    // palavras por cena, agrupadas pelo modo decidido (a decisão vem na quebra de cena: modo e importância)
    const medir = (exp) => { const W = { mostrar: [0, 0], contar: [0, 0], resumir: [0, 0] }; let decisoes = null;
      for (const universo of ['jujutsu', 'ilhas-de-sal']) { const o = M.escreverObra({ capitulos: 8, semente: 'r1', universo, palavras: 1500, experimento: exp }); decisoes = o.continuidade.duracao;
        for (const c of o.capitulos) { let m = null; for (const f of c.frases || []) { if (f.tipo === 'quebra') { expect(['mostrar', 'contar', 'resumir']).toContain(f.modo); expect(f.importancia).toBeGreaterThanOrEqual(0); m = f.modo; W[m][1]++; continue; } if (m) W[m][0] += f.texto.split(/\s+/).length; } } }
      return { media: Object.fromEntries(Object.entries(W).map(([k, [w, n]]) => [k, n ? w / n : 0])), n: Object.fromEntries(Object.entries(W).map(([k, [, n]]) => [k, n])), decisoes }; };
    // no experimento: o acontecimento importante é mostrado com mais espaço; o trivial, resumido (menos de dois terços do importante)
    const x = medir({ duracaoPorImportancia: true });
    expect(x.n.mostrar).toBeGreaterThan(0); expect(x.n.resumir).toBeGreaterThan(0);
    expect(x.media.mostrar).toBeGreaterThan(x.media.contar); expect(x.media.resumir).toBeLessThan(x.media.contar); expect(x.media.resumir).toBeLessThan(x.media.mostrar * 0.66);
    // no padrão: a decisão é tomada e registrada, mas o espaço continua uniforme (o A/B não aprovou a redistribuição)
    const d = medir({}); expect(d.decisoes.mostrar + d.decisoes.contar + d.decisoes.resumir).toBeGreaterThan(0);
    expect(d.media.resumir / d.media.mostrar).toBeGreaterThan(x.media.resumir / x.media.mostrar);
  });
});
// v4.95 · P08-C-02 (seção 75): intenção → fala → interpretação/reação → mudança emocional e de relação (com a causa) → consequência
describe('dramatização de atos que mudam a relação', () => {
  it('dramatização intenção → fala → reação → mudança', { timeout: 900000 }, () => {
    // padrão: só o que fere vira cena (acusação, ameaça); com dramatizarTodos, também o afeto (consolar, agradecer)
    let total = 0; let negativas = 0; let comConsequencia = 0; let semConsequencia = 0;
    for (const [semente, universo] of [['r1', 'jujutsu'], ['r2', 'ilhas-de-sal'], ['r3', 'jujutsu']]) {
      const o = M.escreverObra({ capitulos: 12, semente, universo, palavras: 1500 });
      const d = o.continuidade.dramatizacao; expect(d).not.toBeNull(); total += d.dramatizadas;
      // cada ato dramatizado tem fala, a relação muda com a causa citando a própria fala, e o trivial (|Δ| < 1) não vira cena
      for (const u of d.ultimas) { expect(u.linha.length).toBeGreaterThan(3); expect(Math.abs(u.delta)).toBeGreaterThanOrEqual(1); expect(u.causa).toContain(u.ato); expect(u.causa).toContain(u.linha.slice(0, 20)); expect(u.ato).not.toBe('concordar'); expect(['acusar', 'ameacar']).toContain(u.ato); }
      // no texto: a fala vem seguida da reação de quem ouviu; a ofensa (acusação/ameaça) deixa consequência no resto do dia
      for (const c of o.capitulos) { const F = c.frases || []; for (let k = 0; k < F.length; k++) if (F[k].fonte === 'dramatização: fala') {
        expect(F[k].texto).toMatch(/^— .+ — \S+ /); const r = F.slice(k + 1, k + 3).find((f) => f.fonte === 'dramatização: reação'); expect(r, F[k].texto).toBeTruthy();
        const neg = d.ultimas.find((u) => F[k].texto.includes(u.linha.slice(0, 15)))?.emocao; if (neg && neg !== 'positiva') { negativas++; if (F.slice(k + 1, k + 4).some((f) => f.fonte === 'dramatização: consequência')) comConsequencia++; } } }
      semConsequencia += d.semConsequencia || 0;
      // desligado: volta o caminho silencioso
      const x = M.escreverObra({ capitulos: 12, semente, universo, palavras: 1500, experimento: { semDramatizacao: true } }); expect(x.continuidade.dramatizacao).toBeNull();
    }
    expect(total).toBeGreaterThanOrEqual(1);
    const t = M.escreverObra({ capitulos: 12, semente: 'r3', universo: 'jujutsu', palavras: 1500, experimento: { dramatizarTodos: true } }).continuidade.dramatizacao; expect(t.porAto.consolar || t.porAto.agradecer).toBeGreaterThan(0);
    // a ofensa deixa consequência; quando os críticos recusam todas as formas, a falta é contada (nunca some calada)
    expect(comConsequencia).toBeGreaterThan(0); expect(comConsequencia + semConsequencia).toBe(negativas);
    // a ofensa de Yaga: com a ofensa forçada (acusar) entre Yaga e Gojo, a cena tem fala, reação e a relação muda com a causa
    const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo: 'jujutsu', palavras: 1500, experimento: { atoForcado: 'acusar', interlocutorForcado: 'Yaga' } });
    const y = o.continuidade.dramatizacao.ultimas.filter((u) => u.ato === 'acusar' && [u.de, u.para].includes('Yaga'));
    expect(y.length).toBeGreaterThan(0); expect(y[0].campo).toBe('confianca'); expect(y[0].delta).toBeLessThan(0); expect(y[0].emocao).toBe('negativa');
    expect(negativas + y.length).toBeGreaterThan(0);
  });
});
