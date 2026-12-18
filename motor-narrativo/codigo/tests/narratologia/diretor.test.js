// v4.75 · P07-B-01: as 28 dimensões do diretor (seção 64), de eventos e discurso, por nível narrativo
import { describe, it, expect, beforeAll } from 'vitest';
import * as M from '../../engine/src/index.js';

const N = 20; let obra;
beforeAll(() => { obra = M.escreverObra({ capitulos: N, semente: 'dir', palavras: 1200, leve: true }); }, 600000);

// dois trechos com as MESMAS categorias de frase; muda só o que acontece
const frases = (ev) => [
  { tipo: 'acao', texto: 'Ele avançou pelo corredor.', idxCena: 0, ev: [ev[0]] },
  { tipo: 'obstaculo', texto: 'A porta estava trancada.', idxCena: 0, op: 'N4.obstaculo', ev: [ev[1]] },
  { tipo: 'nucleo', texto: 'Ele tentou de novo.', idxCena: 0, central: true, objetivo: true, ev: [ev[1]] },
  { tipo: 'emocao', texto: 'Sentiu o peito apertar.', idxCena: 0, valencia: -0.5, ev: [ev[1]] },
];
const ev = (id, tipo, papeis = {}, causas = []) => ({ id, tipo, papeis, causas, efeitos: [{ tipo: 'x' }], agente: 'a1', instante: { cena: 0 } });

describe('diretor multidimensional', () => {
  it('28 dimensões medidas por nível narrativo', () => {
    expect(M.DIMENSOES_DIRETOR).toHaveLength(28);
    for (const k of M.DIMENSOES_DIRETOR) expect(M.FONTES_DIMENSAO[k].length).toBeGreaterThan(20);
    // mesmas categorias, acontecimentos opostos: a medida segue o acontecimento, não a categoria
    const ruim = M.medirTrecho({ frases: frases(['e1', 'e2']), eventos: [ev('e1', 'mover'), ev('e2', 'resolver_cena', { resultado: 'naoEPior', objetivo: 'o' }), ev('e3', 'ferir', { paciente: 'a1' })], palavras: 400 });
    const bom = M.medirTrecho({ frases: frases(['e1', 'e2']), eventos: [ev('e1', 'mover'), ev('e2', 'resolver_cena', { resultado: 'sim', objetivo: 'o' })], palavras: 400 });
    expect(ruim.tensao - bom.tensao).toBeGreaterThan(0.3); expect(ruim.frustracao).toBeGreaterThan(bom.frustracao); expect(ruim.risco).toBeGreaterThan(bom.risco);
    expect(bom.progressao).toBeGreaterThan(ruim.progressao); expect(ruim.impacto).toBeGreaterThan(bom.impacto);
    // o leitor só sente inteiro o que o texto narra
    const narrado = M.medirTrecho({ frases: frases(['e1', 'e2']), eventos: [ev('e2', 'resolver_cena', { resultado: 'naoEPior' })], palavras: 400 });
    const foraDeCena = M.medirTrecho({ frases: frases(['e1', 'zz']), eventos: [ev('e2', 'resolver_cena', { resultado: 'naoEPior' })], palavras: 400 });
    expect(narrado.tensao).toBeGreaterThan(foraDeCena.tensao);
    // surpresa só é inteira se tem causa
    const comCausa = M.medirTrecho({ frases: [], eventos: [ev('d', 'desmentir', {}, ['antes'])], palavras: 400 }), semCausa = M.medirTrecho({ frases: [], eventos: [ev('d', 'desmentir')], palavras: 400 });
    expect(comCausa.surpresa).toBeGreaterThan(semCausa.surpresa);

    // na obra: cena, capítulo, arco e obra
    const D = obra.dimensoes; const dentro = (v) => { for (const k of M.DIMENSOES_DIRETOR) { expect(v[k]).toBeGreaterThanOrEqual(0); expect(v[k]).toBeLessThanOrEqual(1); } };
    expect(D.capitulos).toHaveLength(N);
    for (const c of D.capitulos) { dentro(c); expect(c.cenas.length).toBeGreaterThan(0); for (const s of c.cenas) dentro(s); }
    expect(Object.keys(D.arcos).length).toBeGreaterThan(3); for (const a of Object.values(D.arcos)) { dentro(a.media); dentro(a.pico); expect(a.capitulos).toBeGreaterThan(0); }
    expect(D.obra.capitulos).toBe(N); dentro(D.obra.media);
    // nenhuma dimensão colada num extremo: as que medem o que acontece variam entre capítulos
    for (const k of ['tensao', 'frustracao', 'progressao', 'impacto', 'suspense', 'intimidade', 'direcionamento']) expect(D.obra.desvio[k]).toBeGreaterThan(0.05);
    // a tensão nova acompanha o drama do capítulo (falhas e desfechos de objetivos médios e longos); a antiga, por categoria, não
    const dr = new Array(N + 1).fill(0);
    for (const g of obra.objetivos.lista) { if (g.escala === 'curto') continue; for (const t of g.tentativas || []) if (t.cap <= N) dr[t.cap] += t.resultado === 'naoEPior' ? 2 : t.resultado === 'nao' ? 1 : t.resultado === 'simMas' ? 0.5 : 0.25; }
    for (const t of obra.objetivos.log || []) if (t.escala !== 'curto' && t.cap <= N && ['concluido', 'frustrado', 'impossivel', 'cumpridoPorOutro'].includes(t.para)) dr[t.cap] += 2;
    const corr = (a, b) => { const n = a.length, ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let c = 0, va = 0, vb = 0; for (let i = 0; i < n; i++) { c += (a[i] - ma) * (b[i] - mb); va += (a[i] - ma) ** 2; vb += (b[i] - mb) ** 2; } return c / Math.sqrt(va * vb); };
    const nova = corr(D.capitulos.map((c) => c.tensao), D.capitulos.map((c) => dr[c.cap])), antiga = corr(obra.narrativa.ritmo.map((r) => r.tensao), obra.narrativa.ritmo.map((r) => dr[r.cap]));
    expect(nova).toBeGreaterThan(0.1); expect(nova).toBeGreaterThan(antiga);
  });

  it('as dimensões sobrevivem à retomada e não mudam o texto', () => {
    const op = { capitulos: 14, semente: 'dir-ck', palavras: 1000, leve: true };
    let ck = null; const it1 = M.gerarObra({ ...op, checkpointACada: 7, aoCheckpoint: (c) => { if (c.meta.capitulo === 7) ck = JSON.parse(JSON.stringify(c)); } }); let r; while (!(r = it1.next()).done);
    const cont = JSON.stringify(r.value.dimensoes); const it2 = M.gerarObra({ ...op, retomar: ck }); while (!(r = it2.next()).done);
    expect(JSON.stringify(r.value.dimensoes)).toBe(cont);
  }, 300000);

  it('metas por arco, gênero e cena', () => {
    const G = (g, x) => M.metasDoGenero(g, x).alvo;
    // gênero: cada perfil pede o que o distingue; o gênero da ontologia vira um perfil narrativo; o universo pode ajustar
    expect(G('misterio').misterio).toBeGreaterThan(G('acao').misterio); expect(G('acao').acao).toBeGreaterThan(G('romance').acao); expect(G('romance').intimidade).toBeGreaterThan(G('terror').intimidade);
    expect(M.metasDoGenero('realista').genero).toBe('drama'); expect(G('aventura', { aventura: { comedia: 0.5 } }).comedia).toBe(0.5);
    // arco: a fase e o tipo do arco seguido mudam o alvo do capítulo
    const base = G('aventura'); const fase = (f, tipo = null) => M.alvoCapitulo(base, { fase: f, tipo });
    expect(fase('crise').tensao).toBeGreaterThan(fase('estabelecimento').tensao + 0.3); expect(fase('resolucao').satisfacao).toBeGreaterThan(fase('complicacao').satisfacao);
    expect(fase('climax').impacto).toBeGreaterThan(fase('desenvolvimento').impacto); expect(fase('novoEquilibrio').descanso).toBeGreaterThan(fase('escalada').descanso);
    expect(fase('desenvolvimento', 'investigativo').curiosidade).toBeGreaterThan(fase('desenvolvimento', 'acao').curiosidade);
    // cena: o tipo da cena muda o alvo da cena
    const cap = fase('desenvolvimento'); const cena = (t) => M.alvoCena(cap, t);
    expect(cena('luta').acao).toBeGreaterThan(cena('conversa').acao); expect(cena('conversa').intimidade).toBeGreaterThan(cena('luta').intimidade); expect(cena('pausa').descanso).toBeGreaterThan(cena('ameaca').descanso);
    for (const a of [base, cap, cena('luta')]) for (const k of M.DIMENSOES_DIRETOR) { expect(a[k]).toBeGreaterThanOrEqual(0); expect(a[k]).toBeLessThanOrEqual(1); }
    // o erro vira recomendação da seção 65, nos dois sentidos, e erro pequeno não recomenda nada
    expect(M.recomendar({ tensao: 0.3 }).map((r) => r.acao)).toContain('aumentar tensão'); expect(M.recomendar({ tensao: -0.3 }).map((r) => r.acao)).toContain('reduzir tensão');
    expect(M.recomendar({ acao: -0.3, emocao: 0.2 }).map((r) => r.acao)).toEqual(['desacelerar ritmo', 'desenvolver emoções']); expect(M.recomendar({ tensao: 0.05 })).toEqual([]);

    // na obra: o diretor compara observado × alvo em cada nível
    const D = obra.dimensoes; expect(D.genero).toBe('aventura'); // do manifesto do universo
    for (const c of D.capitulos) {
      for (const k of M.DIMENSOES_DIRETOR) expect(Math.abs(c.meta.erro[k] - (c.meta.alvo[k] - c[k]))).toBeLessThan(0.0011);
      expect(c.meta.recomendacoes.length).toBeLessThanOrEqual(4); for (const r of c.meta.recomendacoes) expect(Math.abs(r.erro)).toBeGreaterThan(0.15);
      for (const s of c.cenas) { expect(s.meta.tipo).toBeTruthy(); expect(Object.keys(s.meta.erro)).toHaveLength(28); }
    }
    expect(D.capitulos.filter((c) => c.meta.seguido).length).toBeGreaterThan(N / 2);
    expect(new Set(D.capitulos.flatMap((c) => c.cenas.map((s) => s.meta.tipo))).size).toBeGreaterThan(4);
    for (const a of Object.values(D.arcos)) { for (const k of M.DIMENSOES_DIRETOR) expect(Math.abs(a.erro[k] - (a.alvo[k] - a.media[k]))).toBeLessThan(0.0011); }
    for (const k of M.DIMENSOES_DIRETOR) expect(Math.abs(D.obra.erro[k] - (D.obra.alvo[k] - D.obra.media[k]))).toBeLessThan(0.0011);
    // trocar o gênero muda as metas, não o texto (as metas só medem; quem decide é a P07-C)
    const m = M.escreverObra({ capitulos: 6, semente: 'dir', palavras: 1200, leve: true, generoNarrativo: 'misterio' }), a = M.escreverObra({ capitulos: 6, semente: 'dir', palavras: 1200, leve: true });
    expect(m.dimensoes.genero).toBe('misterio'); expect(m.dimensoes.obra.alvo.misterio).toBeGreaterThan(a.dimensoes.obra.alvo.misterio);
    expect(m.capitulos.map((c) => c.texto).join('#')).toBe(a.capitulos.map((c) => c.texto).join('#'));
  }, 300000);
});
