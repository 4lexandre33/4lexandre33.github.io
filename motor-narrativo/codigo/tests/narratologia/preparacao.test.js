// v4.85 · P07-F-01 (seção 70): preparação e pagamento com memória persistente — o plantio fica na memória do narrador
// (frio quando sai da janela) e o pagamento o procura lá, mesmo mil capítulos depois
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarMemoria } from '../../engine/src/memoria.js';
import { criarFrio } from '../../engine/src/frio.js';
import { criarNarrativa } from '../../engine/src/narrativa.js';

describe('preparação e pagamento', () => {
  it('preparações persistentes consultadas na memória', { timeout: 600000 }, () => {
    const F = criarFrio(); const MEM = criarMemoria({ frio: F, normalizacaoFixa: 0.062 }); const PM = M.criarMemoriaDePreparacoes({ MEM });
    const NI = criarNarrativa({ nCap: 1000, rnd: () => 0.5 });
    // capítulo 1: a pista é plantada (com o texto, o dia e o lugar)
    MEM.definirTrabalho({ cap: 1 });
    const p = NI.preparar({ tipo: 'pista', chave: 'pista:0', origem: 'cap 1', descricao: 'uma marca de mão queimada na pedra do templo', relevancia: 0.8, janela: [1, 1000] });
    const e0 = PM.plantar(p, { cap: 1, texto: 'Gojo tinha encontrado uma marca de mão queimada na pedra do templo', dia: 3, lugar: 'templo' });
    expect(p.memoria).toEqual({ dono: M.DONO_PREPARACOES, idx: e0.idx, cap: 1 }); expect(PM.plantar(p, { cap: 2, texto: 'de novo' })).toBeNull(); // uma vez só
    // 999 capítulos de história: episódios parecidos (templo, pedra, marca), outras preparações abertas, janela de memória de 6
    const outras = [];
    for (let c = 2; c <= 1000; c++) {
      MEM.definirTrabalho({ cap: c });
      for (let k = 0; k < 6; k++) MEM.gravar(M.DONO_PREPARACOES, { cap: c, oque: ['alguém varreu a pedra do templo', 'a marca da chuva ficou no muro', 'Gojo treinou com a mão esquerda', 'o fogo queimou a lenha da cozinha', 'um monge subiu a escada do templo', 'a carta chegou sem selo'][(c + k) % 6], importancia: 0.3 });
      if (c % 25 === 0) { const q = NI.preparar({ tipo: 'promessa', chave: 'prom:' + c, origem: 'promessa', descricao: 'voltar ao templo ' + c, relevancia: 0.7, janela: [c, 1000] }); PM.plantar(q, { cap: c, texto: `Gojo tinha prometido voltar ao templo de pedra ${c}` }); outras.push(q); }
      MEM.esfriar(c - 6);
    }
    // o plantio saiu da RAM: o texto está no frio
    expect(F.tem('ep', e0.idx)).toBe(true); expect(F.ler('ep', e0.idx).oque).toBe('Gojo tinha encontrado uma marca de mão queimada na pedra do templo');
    expect(outras.length).toBe(40); // 40 pendências concorrendo no canal obrigatório
    // capítulo 1000: o pagamento procura pelo conteúdo e acha o plantio de 999 capítulos atrás
    const m = PM.pagar(p, 1000);
    expect(m.via).toBe('recuperação'); expect(m.idade).toBe(999); expect(m.ep).toMatchObject({ cap: 1, dia: 3, lugar: 'templo', prep: 'pista:0', oque: 'Gojo tinha encontrado uma marca de mão queimada na pedra do templo' });
    // pago: a pendência saiu do canal obrigatório (uma consulta sem relação não a traz mais)
    expect(MEM.recuperar(M.DONO_PREPARACOES, { texto: 'cozinha lenha', cap: 1000 }, { limite: 30 }).some((x) => x.ep.prep === 'pista:0')).toBe(false);
    // quando o conteúdo não basta (consulta sem termo em comum), a consulta é direta, pelo índice
    const r = PM.lembrar(outras[0], 1000, { texto: 'nada a ver' }); expect(r.via).toMatch(/recuperação|índice/); expect(r.ep.prep).toBe('prom:25'); expect(r.idade).toBe(975);
    const semMem = PM.lembrar({ chave: 'x' }, 1000); expect(semMem).toBeNull();
    expect(PM.exportar()).toMatchObject({ plantadas: 41, lembradas: 2, falhas: 0, maiorIdade: 999 });
    expect(M.quandoFoi(1)).toBe('pouco antes'); expect(M.quandoFoi(40)).toBe('semanas antes'); expect(M.quandoFoi(800)).toBe('anos antes');

    // na obra: toda preparação com plantio vai para a memória do narrador; a que deixa de estar aberta é lembrada de lá
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 24, semente: 'r1', universo, palavras: 1500 });
      const PMx = o.preparacoesNaMemoria; expect(PMx.plantadas).toBeGreaterThan(5); expect(PMx.lembradas).toBeGreaterThan(3); expect(PMx.falhas).toBe(0);
      expect(o.capitulos.flatMap((c) => c.frases || []).some((f) => /preparação: eco/.test(f.fonte || ''))).toBe(false); // o eco é experimento
      const x = M.escreverObra({ capitulos: 24, semente: 'r1', universo, palavras: 1500, experimento: { ecoPreparacoes: true } });
      const ecos = x.capitulos.flatMap((c) => (c.frases || []).filter((f) => /preparação: eco/.test(f.fonte || '')));
      expect(ecos.length).toBeGreaterThan(0); for (const f of ecos) expect(f.texto).toMatch(/^(Pouco|Poucos dias|Semanas|Meses|Mais de um ano|Anos|Muito tempo) antes, /);
      // sem a memória do narrador, o texto padrão é o mesmo (ela só registra)
      const s = M.escreverObra({ capitulos: 6, semente: 'r1', universo, palavras: 1200, experimento: { semMemoriaPreparacoes: true } }); const d = M.escreverObra({ capitulos: 6, semente: 'r1', universo, palavras: 1200 });
      expect(s.preparacoesNaMemoria).toBeNull(); expect(d.capitulos.map((c) => c.texto)).toEqual(s.capitulos.map((c) => c.texto));
    }
  });
  it('janela narrativa e alternativas de resolução', { timeout: 600000 }, () => {
    const NI = criarNarrativa({ nCap: 40, rnd: () => 0.5 });
    expect(M.ALTERNATIVAS_PREP.habilidade).toEqual({ caminhos: ['paga'], adiavel: true, fechamento: 'adiada para depois' });
    const h = NI.preparar({ tipo: 'habilidade', chave: 'tec:Azul', origem: 'técnica do clã', descricao: 'Azul', relevancia: 0.6, janela: [1, 5] });
    const pe = NI.preparar({ tipo: 'personagem', chave: 'pers:S', origem: 'apresentado', descricao: 'Shoko', relevancia: 0.6, janela: [2, 4], outro: 'S' });
    const pi = NI.preparar({ tipo: 'pista', chave: 'pista:x', origem: 'cap 1', descricao: 'um fio vermelho', relevancia: 0.3, janela: [1, 3] });
    let feita = false; const pr = NI.preparar({ tipo: 'promessa', chave: 'prom:1', origem: 'promessa', descricao: 'voltar cedo', relevancia: 0.7, janela: [1, 20], recuperacao: () => (feita ? 'cumprida' : null) });
    expect(h.alternativas.fechamento).toBe('adiada para depois'); expect(pe.alternativas.adiavel).toBe(false);
    NI.revisarPreparacoes(4); expect([h, pe, pi].map((p) => p.estado)).toEqual(['aberta', 'aberta', 'expirada']); // a pouco relevante expira (registrada, sem fila)
    NI.revisarPreparacoes(5); expect(pe.estado).toBe('despedida'); expect(pe.fechamento).toEqual({ cap: 5, alternativa: 'despedida', motivo: 'janela' }); // não adiável: fecha
    NI.revisarPreparacoes(6); expect(h.estado).toBe('aberta'); expect(h.prorrogada).toBe(6); expect(h.janela).toEqual([1, 10]); // adiável: prorroga uma vez
    feita = true; NI.revisarPreparacoes(7); expect(pr.estado).toBe('cumprida'); // o caminho bom continua pela recuperação
    for (let c = 8; c <= 11; c++) NI.revisarPreparacoes(c);
    expect(h.estado).toBe('adiada para depois'); expect(h.fechamento.cap).toBe(11); // passou a prorrogação: fecha pela alternativa
    // a relevante que fechou sem pagamento vai para a fila da narração; a que passa três capítulos sem ser dita é contada
    expect(NI.proximoFechamento(9).chave).toBe('tec:Azul'); // a da personagem (fechada no 5) passou três capítulos sem ser dita: contada
    expect(NI.proximoFechamento(11).chave).toBe('tec:Azul');
    NI.fechamentoNarrado(NI.proximoFechamento(11), 11); expect(h.fechamento.narrado).toBe(11); expect(NI.proximoFechamento(12)).toBeNull();
    // fim do livro: o que está aberto fica registrado como fio em aberto, com o motivo; os relevantes voltam para a obra nomear
    const ab1 = NI.preparar({ tipo: 'pista', chave: 'pista:y', origem: 'cap 30', descricao: 'uma moeda', relevancia: 0.8, janela: [30, 70] });
    const ab2 = NI.preparar({ tipo: 'personagem', chave: 'pers:N', origem: 'cap 35', descricao: 'Nanami', relevancia: 0.35, janela: [35, 45], outro: 'N' });
    const fim = NI.encerrarPreparacoes(40); expect(fim).toEqual([ab1]); expect(ab1.noFim).toEqual({ cap: 40, motivo: 'janela ainda aberta quando o livro acabou' }); expect(ab2.noFim.cap).toBe(40);
    // nunca some calada: toda preparação tem um registro de saída
    const R = NI.exportar().preparacoes.resolucoes; const soma = Object.values(R.porTipo).reduce((a, x) => a + x, 0);
    expect(soma).toBe(NI.preps.size);
    expect(R.porTipo).toEqual({ 'pista:expirada': 1, 'personagem:despedida': 1, 'promessa:cumprida': 1, 'habilidade:adiada para depois': 1, 'pista:em aberto no fim': 1, 'personagem:em aberto no fim': 1 });
    expect(R).toMatchObject({ prorrogadas: 1, narrados: 1, semNarracao: 1, abertasNoFim: 2 });
    // o caminho antigo (experimento): a relevante abandona em silêncio
    const V = criarNarrativa({ nCap: 10, rnd: () => 0.5, semAlternativasPrep: true }); const v = V.preparar({ tipo: 'habilidade', chave: 'h', origem: 'o', descricao: 'Azul', relevancia: 0.6, janela: [1, 2] });
    V.revisarPreparacoes(3); expect(v.estado).toBe('abandonada'); expect(V.proximoFechamento(3)).toBeNull();

    // na obra: toda preparação sai registrada; o que fica aberto no fim é registrado e, no máximo dois fios, nomeado no último capítulo
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ experimento: { coletivosNaTrama: false }, capitulos: 24, semente: 'r1', universo, palavras: 1500 }); const P = o.narrativa.preparacoes;
      expect(Object.values(P.resolucoes.porTipo).reduce((a, x) => a + x, 0)).toBe(P.total);
      expect(P.porEstado.aberta || 0).toBe(P.resolucoes.abertasNoFim); expect(P.porEstado.abandonada || 0).toBe(0);
      const fios = o.capitulos.map((c, i) => (c.frases || []).filter((f) => /^preparação: fio em aberto/.test(f.fonte || '')).length);
      expect(fios.slice(0, -1).every((n) => n === 0)).toBe(true); expect(fios[23]).toBeGreaterThan(0); expect(fios[23]).toBeLessThanOrEqual(2);
    }
  });
});
