// v5.44 · P18-J: do JSON ao livro — exportação anotada, premissa em outro gênero, benchmark de agência.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('do JSON ao livro', () => {
  it('exportação anotada para pós-edição com IA', () => {
    const sem = [...M.gerarObra({ capitulos: 3, semente: 'an', palavras: 800 })]; const com = [...M.gerarObra({ capitulos: 3, semente: 'an', palavras: 800, anotar: true })];
    expect(com.map((c) => c.texto)).toEqual(sem.map((c) => c.texto)); // anotar não muda o texto
    const { pacote, jsonl } = M.exportarAnotado(com, { universo: 'jujutsu' });
    // formato documentado
    expect(pacote.formato).toBe('motor-narrativo/anotado@1'); for (const k of ['acontecimento', 'intencao', 'cadeiaDeMotivos', 'funcaoDoNarrador', 'quemSabe']) expect(pacote.campos[k]).toEqual(expect.any(String));
    // alinhamento frase a frase
    for (const [k, c] of pacote.capitulos.entries()) { expect(c.frases).toHaveLength(com[k].frases.length); c.frases.forEach((f, i) => { expect(f.i).toBe(i); expect(f.texto).toBe(com[k].frases[i].texto); }); }
    const todas = pacote.capitulos.flatMap((c) => c.frases); const n = todas.length;
    // cobertura: a maioria das frases tem acontecimento, quem sabe e intenção; cadeia de motivos até uma raiz conhecida
    expect(todas.filter((f) => f.acontecimento.length).length / n).toBeGreaterThan(0.7);
    expect(todas.filter((f) => f.quemSabe.length).length / n).toBeGreaterThan(0.7);
    expect(todas.filter((f) => f.funcaoDoNarrador).length / n).toBeGreaterThan(0.9);
    const comCadeia = todas.filter((f) => f.cadeiaDeMotivos); expect(comCadeia.length / todas.filter((f) => f.quem && f.quem !== 'figurante').length).toBeGreaterThan(0.7);
    for (const f of comCadeia) expect(f.cadeiaDeMotivos).toMatch(/ ← (valor|identidade|necessidade básica|instinto|pressão externa): ./);
    for (const f of todas.filter((x) => x.tipo === 'fala')) expect(f.intencao).toMatch(/^ato de fala: /);
    // os eventos anotados existem e o agente nomeado bate com quem sabe
    for (const f of todas) for (const e of f.acontecimento) { expect(e.id).toMatch(/^ev_/); if (e.agente) expect(f.quemSabe).toContain(e.agente); }
    // JSONL: uma linha por frase, com o capítulo
    const linhas = jsonl.trim().split('\n'); expect(linhas).toHaveLength(n); expect(JSON.parse(linhas[0])).toMatchObject({ cap: 1, i: 0 });
    // sem anotar, a exportação recusa (em vez de exportar vazio)
    expect(() => M.exportarAnotado(sem)).toThrow('capítulo 1 sem anotações: gere com { anotar: true }');
  }, 300000);

  it('premissa e fichas em JSON geram obra completa em outro gênero', () => {
    // só JSON: fichas de Ilhas de Sal + gênero mistério + premissa vingança + sistema sem poderes (nenhum código novo)
    const c = M.comporObra({ universo: 'ilhas-de-sal', genero: 'misterio', premissa: 'vinganca', sistema: 'sem-poderes' }); expect(c.erros).toEqual([]);
    expect(c.opcoes.generoNarrativo).toBe('misterio'); expect(c.pacote.manifesto.premissa).toMatch(/quer que pague/);
    const o = M.escreverObra({ ...c.opcoes, capitulos: 12, semente: 'j3', palavras: 900, anotar: true });
    expect(o.capitulos).toHaveLength(12); expect(o.capitulos.every((x) => x.palavras > 500)).toBe(true);
    const G = c.pacote.personagens.find((p) => p.papel === 'protagonista'); expect(G.metas[0]).toBe('descobrir quem tirou dele o que não volta');
    // relatório dos motivos de cada virada: condição, motivo no capítulo e intenção do protagonista naquele ponto
    const r = M.relatorioDeViradas(o); expect(r.capitulos).toBe(12);
    expect(r.viradas.map((v) => v.virada)).toEqual(['incidente', 'naoRetorno', 'pontoMedio', 'reversao', 'reconhecimento', 'crise']);
    for (const v of r.viradas) { expect(v.motivo).toEqual(expect.any(String)); expect(v.motivo.length).toBeGreaterThan(5); expect(v.intencaoDoProtagonista).toEqual(expect.any(String)); }
    const caps = r.viradas.filter((v) => v.virada !== 'reversao').map((v) => v.cap); for (let i = 1; i < caps.length; i++) expect(caps[i]).toBeGreaterThan(caps[i - 1]);
    // achado honesto: o clímax (confronto depois da crise) não acontece nesta obra — o relatório diz o que falta em vez de inventar
    expect(r.faltando).toEqual(['climax']);
  }, 600000);

  it('benchmark de agência', () => {
    // métricas sobre obras reais, em dois universos
    for (const [semente, universo] of [['r1', 'jujutsu'], ['r2', 'ilhas-de-sal']]) {
      const b = M.benchmarkDeAgencia(M.escreverObra({ capitulos: 12, semente, universo, palavras: 1200 }));
      expect(b.capitulos).toBe(12); expect(b.acoes).toBeGreaterThan(30); expect(b.cadeiasVerificadas).toBeGreaterThan(30);
      expect(Object.keys(b.metricas)).toEqual(['acoesSemMotivo', 'incoerencia', 'acordosSemDesfecho', 'objetivosEsquecidos', 'motivoContraOEstado']);
      expect(b.metricas.acoesSemMotivo).toBe(0); // invariante de P18-B
      for (const v of Object.values(b.por100Acoes)) expect(v).toBeLessThan(15); // medido: 0 a 5,9 por 100 ações
      // avaliação humana h1: sem respostas registradas, o benchmark diz "pendente" em vez de dar nota
      expect(b.avaliacaoHumana.estado).toBe('pendente');
    }
    // o benchmark acusa cada defeito plantado (obra de mentira, só com os campos que ele lê)
    const falsa = { capitulos: Array.from({ length: 12 }, (_, i) => ({ numero: i + 1 })), agentes: { acoes: 10, mudancasSemCausa: 2, cadeiasDeMotivos: { verificadas: 10, semCadeia: 1 },
      ultimasAcoes: [{ cap: 9, quem: 'Toji', acao: 'fugir', contraTraco: { aceita: false, motivo: 'contraria orgulho sem motivo' } }, { cap: 10, quem: 'Gojo', acao: 'atacar', contraTraco: { aceita: true } }] },
      objetivos: { lista: [{ id: 'o1', dono: 'Gojo', descricao: 'achar o selo', estado: 'ativo', criadoEm: 2, tentativas: [{ cap: 3 }] }, { id: 'o2', dono: 'Gojo', descricao: 'treinar', estado: 'ativo', criadoEm: 2, tentativas: [{ cap: 11 }] },
        { id: 'o3', tipo: 'promessa', descricao: 'voltar para Shoko', estado: 'ativo', criadoEm: 1 }, { id: 'o4', tipo: 'promessa', descricao: 'pagar a dívida', estado: 'concluido', criadoEm: 1 }] } };
    const b = M.benchmarkDeAgencia(falsa, { humana: { respostas: 30, avaliadores: 3, itens: 10 } });
    expect(b.metricas).toEqual({ acoesSemMotivo: 1, incoerencia: 3, acordosSemDesfecho: 1, objetivosEsquecidos: 1, motivoContraOEstado: 1 });
    expect(b.por100Acoes.incoerencia).toBe(30); expect(b.exemplos.esquecidos[0].descricao).toBe('achar o selo'); expect(b.exemplos.acordos).toEqual(['voltar para Shoko']);
    expect(b.avaliacaoHumana).toMatchObject({ estado: 'com avaliações', avaliadores: 3 });
  }, 600000);

  it('verificação de fidelidade da pós-edição por IA', () => {
    const [c] = [...M.gerarObra({ capitulos: 1, semente: 'an', palavras: 800, anotar: true })]; const A = c.anotacoes; const P = M.PACOTES.jujutsu;
    const opt = { personagens: P.personagens, lugares: P.lugares, mortos: ['Toji'] };
    // revisão fiel (mesmas frases, ou o texto corrido do capítulo): nenhuma divergência
    expect(M.verificarFidelidade(A, A.map((x) => x.texto), opt)).toMatchObject({ fiel: true, divergencias: [] });
    expect(M.verificarFidelidade(A, c.texto, opt).fiel).toBe(true);
    // revisão com cinco defeitos plantados, cada um numa frase diferente
    const rev = A.map((x) => x.texto);
    rev[10] = rev[10].replace(/^Gojo/, 'Megumi'); // troca o agente por quem não estava ali
    rev[13] = rev[13] + ' No templo abandonado, o vento parou.'; // lugar novo
    rev[15] = 'A viga do teto rangia, e Toji atravessou o corredor sem olhar para trás.'; // morto agindo
    rev[17] = 'Depois do jantar, Shoko soube que a escada rangia por causa dele.'; // conhecimento que ela não tem
    const r = M.verificarFidelidade(A, rev, opt);
    const por = (t) => r.divergencias.filter((d) => d.tipo === t);
    expect(por('nome').map((d) => d.i)).toEqual([10, 10, 17]); // Megumi entrou e tomou o lugar do agente (Gojo); Shoko entrou
    expect(por('nome')[1].detalhe).toBe('trocou o agente Gojo por Megumi');
    expect(por('lugar')).toEqual([expect.objectContaining({ i: 13, detalhe: 'entrou o lugar "templo abandonado", que a frase original não citava' })]);
    expect(por('vivo')).toEqual([expect.objectContaining({ i: 15, detalhe: 'Toji está morto e aparece agindo' })]);
    expect(por('quemSabe')).toEqual([expect.objectContaining({ i: 17, detalhe: 'Shoko passa a saber, mas não está entre os que sabem (Gojo)' })]);
    for (const d of r.divergencias) expect(d.frase).toBe(rev[d.i]); // a divergência vem com a frase
    // frase com acontecimento apagada do texto corrido: o alinhamento acha o buraco e acusa o acontecimento perdido
    const corrido = A.filter((_, i) => i !== 10).map((x) => x.texto).join(' ');
    const r2 = M.verificarFidelidade(A, corrido, opt); expect(r2.divergencias).toEqual([expect.objectContaining({ i: 10, tipo: 'acontecimento', detalhe: 'sumiu o acontecimento: iniciar_cena' })]);
  }, 300000);
});

