// v4.83 · P07-G-01 (seção 71): tema principal e motivos recorrentes pesam nas escolhas, sem obrigar a menção
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarNarrativa } from '../../engine/src/narrativa.js';
import { PERFIS } from '../../engine/src/motivos.js';

describe('temas e motivos', () => {
  it('tema principal e motivos influenciam escolhas sem menção forçada', () => {
    // o tema sai do perfil (necessidade e mentira do protagonista); o manifesto pode declarar outro
    const T = M.criarTemas({ perfil: PERFIS.G, rnd: () => 0.5 });
    expect(T.principal).toBe('confianca'); expect(T.secundarios).toEqual(['liberdade', 'poder']);
    expect(M.criarTemas({ perfil: PERFIS.G, declarados: { principal: 'verdade' } }).principal).toBe('verdade');
    expect(T.afinidade('alianca')).toBe(1); expect(T.afinidade('decisao')).toBe(0.5); expect(T.afinidade('luta')).toBe(0.3);

    // planejador: sem fome, nenhuma sugestão; dois capítulos sem cena do tema → a cena alinhada vira um método e ganha a disputa
    T.registrarPlano(1, ['treino', 'pausa', 'interior', 'pausa']);
    expect(T.sugerir(2, ['treino', 'pausa', 'pausa'])).toBeNull(); // um capítulo só: ainda sem fome
    T.registrarPlano(2, ['luta', 'interior', 'conversa']);
    const s = T.sugerir(3, ['investigacao', 'conversa', 'interior', 'interior', 'pausa']);
    expect(s).toEqual({ tipo: 'alianca', peso: 1, tema: 'confianca' });
    expect(T.sugerir(3, ['alianca', 'pausa'])).toBeNull(); // o tema já está no capítulo: nada a acrescentar
    const NI = criarNarrativa({ nCap: 20, rnd: () => 0.5 }); const NJ = criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    const cenas = ['investigacao', 'conversa', 'interior', 'interior', 'pausa', 'pausa'];
    const sem = NI.planejarCapitulo(3, { cenas, central: 'investigacao' }); const com = NJ.planejarCapitulo(3, { cenas, central: 'investigacao', tema: s });
    expect(sem.cenas).not.toContain('alianca'); expect(com.metodo).toBe('tema: alianca'); expect(com.cenas).toContain('alianca');
    expect(com.alternativas.some((a) => a.metodo === 'do arco')).toBe(true); // o método do tema disputou com o do arco
    T.registrarPlano(3, com.cenas, com.metodo); expect(T.fome(4)).toBe(0); expect(T.exportar().metodosTema).toEqual([3]);

    // pensamento: o assunto alinhado ganha peso (mais uma cópia), os outros continuam na lista
    const pens = ['meta', 'identidade', 'poder', 'medo'];
    const pesada = T.pesarPensamentos(pens); for (const x of pens) expect(pesada).toContain(x);
    expect(pesada.filter((x) => x === 'amizade').length).toBe(1); expect(pesada.length).toBe(pens.length + 1);
    expect(M.criarTemas({ perfil: PERFIS.G, declarados: { principal: 'poder' } }).pesarPensamentos(pens).filter((x) => x === 'poder').length).toBe(2);

    // motivo recorrente: só em cena que comporta, espaçado (3 capítulos), sem repetir frase; o polo segue a crença falsa
    const R = M.criarTemas({ perfil: PERFIS.G, rnd: () => 0 });
    expect(R.motivo(1, 'luta', 8, 'Gojo')).toBeNull();
    const m1 = R.motivo(1, 'interior', 8, 'Gojo'); expect(m1.polo).toBe('neg'); R.registrarMotivo(1, 'interior', m1);
    expect(R.motivo(2, 'interior', 8, 'Gojo')).toBeNull(); expect(R.motivo(3, 'pausa', 8, 'Gojo')).toBeNull();
    expect(R.motivo(4, 'conversa', 8, 'Gojo')).toBeNull(); // no meio do diálogo, não
    const m2 = R.motivo(4, 'pausa', 8, 'Gojo'); expect(m2.motivo).not.toBe(m1.motivo); expect(m2.texto).not.toBe(m1.texto); R.registrarMotivo(4, 'pausa', m2); // circula entre as imagens
    const m3 = R.motivo(7, 'interior', 2, 'Gojo'); expect(m3.polo).toBe('pos'); expect(m3.texto).toMatch(/Gojo|ele/);
    expect(M.criarTemas({ perfil: null }).motivo(1, 'interior', 8)).toBeNull();
  });

  it('na obra: o tema aparece pelas escolhas, não por repetição', { timeout: 600000 }, () => {
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 12, semente: 't1', universo, palavras: 1200, experimento: { motivoTema: true } });
      const d = M.escreverObra({ capitulos: 12, semente: 't1', universo, palavras: 1200 }); // padrão: tema no plano e no pensamento; motivos desligados
      expect(d.temas.motivos).toEqual([]); expect(d.capitulos.flatMap((c) => c.frases || []).some((f) => /^tema: motivo/.test(f.fonte || ''))).toBe(false);
      const T = o.temas; expect(T.principal.id).toBe('confianca'); expect(T.origem).toBe('perfil'); expect(T.capitulosPlanejados).toBe(12);
      // sem menção forçada: nem todo capítulo trabalha o tema, e a palavra do tema não toma a obra
      expect(T.capitulosComCenaDoTema).toBeGreaterThan(0); expect(T.capitulosComCenaDoTema).toBeLessThan(12);
      const s = M.escreverObra({ capitulos: 12, semente: 't1', universo, palavras: 1200, experimento: { semTema: true } });
      const nPal = (x) => x.capitulos.reduce((a, c) => a + (c.texto.match(/confi/gi) || []).length, 0);
      expect(nPal(o)).toBeLessThanOrEqual(Math.ceil(nPal(s) * 1.5)); // a palavra do tema não se multiplica
      // motivos: no máximo um por capítulo, com três de intervalo, e nunca a mesma frase duas vezes seguidas
      const mf = o.capitulos.flatMap((c, i) => (c.frases || []).filter((f) => /^tema: motivo/.test(f.fonte || '')).map((f) => ({ cap: i + 1, texto: f.texto })));
      expect(mf.length).toBeGreaterThan(0); expect(mf.length).toBe(T.motivos.length);
      for (const m of mf) expect(m.texto).not.toMatch(/confi|solid|sozinh/i); // o motivo mostra; não nomeia o tema
      for (let i = 1; i < mf.length; i++) { expect(mf[i].cap - mf[i - 1].cap).toBeGreaterThanOrEqual(3); expect(mf[i].texto).not.toBe(mf[i - 1].texto); }
      // o pensamento alinhado aparece, mas é minoria
      expect(T.pensamentos.alinhados).toBeGreaterThan(0); expect(T.pensamentos.alinhados / T.pensamentos.total).toBeLessThan(0.35);
      // sem o tema, nada disso acontece
      expect(s.temas).toBeNull(); expect(s.capitulos.flatMap((c) => c.frases || []).some((f) => /^tema:/.test(f.fonte || ''))).toBe(false);
    }
  });
});
