// Programa MN · MN-G09 (dramaturgia da v5.39–5.47 ligada à geração)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

/* o mesmo avaliador nos dois lados: avaliarQualidade sobre o corpo dos capítulos (sem as linhas de título) */
const corpo = (t) => String(t).split('\n').filter((l) => { const x = l.trim(); return x && (/[.!?…»"”:)]$/.test(x) || x.split(/\s+/).length > 8); }).join('\n');
const nota = (o) => M.avaliarQualidade(o.capitulos.map((c) => corpo(c.texto)).join('\n\n')).nota;
const climax = (o) => M.relatorioDeViradas(o).viradas.find((v) => v.virada === 'climax')?.cap ?? null;
const obra = (universo, semente, extra = {}) => M.escreverObra({ universo, semente, capitulos: 30, palavras: 300, ...extra });
const TENSAS = ['luta', 'ameaca', 'segredo', 'investigacao', 'politica'];
const indicadores = (o) => { const E = M.estadoPorCapitulo(o); let lutasAntes = 0, tensas = 0, decisaoAposLuta = 0, reacao = 0;
  for (const e of E) { const f = M.faseDoCapitulo(e.cap, 30); if (['apresentacao', 'complicacao', 'ponto-medio', 'agravamento'].includes(f) && e.plano.includes('luta')) lutasAntes++;
    if (['agravamento', 'crise', 'climax'].includes(f) && e.plano.some((t) => TENSAS.includes(t))) tensas++;
    if (E.find((z) => z.cap === e.cap - 1)?.plano.includes('luta') && e.plano.includes('decisao')) decisaoAposLuta++;
    for (let i = 0; i < e.plano.length - 1; i++) if (['luta', 'ameaca'].includes(e.plano[i]) && ['interior', 'cura', 'decisao', 'conversa', ...TENSAS].includes(e.plano[i + 1])) reacao++; }
  return { lutasAntes, tensas, decisaoAposLuta, reacao, dilemasForcados: (o.agentes?.dilemas || []).filter((d) => d.forcado === 'crise').length }; };

describe('MN-G09', () => {
  it('MN-G09 Obra de 30 capítulos tem clímax detectado no último ato e A/B com o mesmo avaliador não piora; cada peça ligada tem ablação', () => {
    /* opção e fases */
    expect(M.normalizarDramaturgia(true)).toEqual({ escalada: true, viradas: true, climax: true, sequela: true }); expect(M.normalizarDramaturgia(undefined)).toBeNull();
    expect(M.normalizarDramaturgia({ climax: false })).toMatchObject({ climax: false, escalada: true }); expect(() => M.normalizarDramaturgia({ climaz: false })).toThrow(/desconhecida/);
    expect([1, 5, 15, 20, 24, 29, 30].map((c) => M.faseDoCapitulo(c, 30))).toEqual(['apresentacao', 'complicacao', 'ponto-medio', 'agravamento', 'crise', 'crise', 'climax']);
    expect(M.OPCOES_CONHECIDAS).toContain('dramaturgia');
    /* peças sobre um plano: confronto guardado, clímax com luta, reação depois da cena, decisão depois da luta */
    const a = M.ajustarCenasDramaticas(['investigacao', 'viagem', 'luta', 'cura', 'pausa'], { cap: 5, n: 30 });
    expect(a.cenas).toEqual(['investigacao', 'viagem', 'ameaca', 'interior', 'pausa']); expect(a.mudancas.map((m) => m.peca)).toEqual(['climax', 'climax']);
    const b = M.ajustarCenasDramaticas(['viagem', 'conversa', 'interior', 'pausa'], { cap: 30, n: 30, anterior: ['luta'] });
    expect(b.cenas.slice(0, 3)).toContain('luta'); expect(b.cenas).toContain('decisao'); expect(b.mudancas.find((m) => m.peca === 'sequela' && m.para === 'decisao').motivo).toMatch(/decisão/);
    expect(M.ajustarCenasDramaticas(['ameaca', 'viagem', 'pausa'], { cap: 12, n: 30 }).cenas[1]).toBe('interior');
    expect(M.ajustarCenasDramaticas(['ameaca', 'viagem', 'luta'], { cap: 5, n: 30, pecas: { sequela: false, climax: false } }).cenas).toEqual(['ameaca', 'viagem', 'luta']);
    /* no gerador real: clímax detectado no último ato (capítulo > 20) com a opção; sem ela, no meio da obra ou ausente */
    for (const [u, s] of [['jujutsu', 'g09'], ['jujutsu', 'g09b'], ['ilhas-de-sal', 'g09'], ['ilhas-de-sal', 'g09b']]) {
      const on = obra(u, s, { dramaturgia: true }), off = obra(u, s);
      expect(climax(on), `${u} ${s}`).toBeGreaterThan(20); expect(climax(off) == null || climax(off) <= 20, `${u} ${s} sem a opção`).toBe(true);
      /* A/B, mesmo avaliador: não piora além do ruído entre sementes */
      const d = nota(on) - nota(off); expect(d, `${u} ${s}`).toBeGreaterThan(-2); globalThis.__g09 = [...(globalThis.__g09 || []), d];
    }
    expect(globalThis.__g09.reduce((x, y) => x + y, 0) / globalThis.__g09.length).toBeGreaterThan(-0.5);
    /* ablação: cada peça desligada perde o próprio efeito */
    const todas = indicadores(obra('jujutsu', 'g09', { dramaturgia: true }));
    const sem = (p) => indicadores(obra('jujutsu', 'g09', { dramaturgia: { [p]: false } }));
    expect(todas.lutasAntes).toBe(0); expect(sem('climax').lutasAntes).toBeGreaterThan(2);
    expect(sem('escalada').tensas).toBeLessThan(todas.tensas);
    expect(todas.dilemasForcados).toBeGreaterThan(0); expect(sem('viradas').dilemasForcados).toBe(0);
    const ss = sem('sequela'); expect(ss.decisaoAposLuta).toBeLessThan(todas.decisaoAposLuta); expect(ss.reacao).toBeLessThan(todas.reacao);
    /* o avaliador não confunde nome próprio com palavra comum ("Severo" × "severo") e ainda acusa o erro de verdade */
    expect(M.errosDeForma('Ele foi severo. Então, Severo saiu. Viu que Severo ria.')).toEqual([]);
    expect(M.errosDeForma('Ele correu, Depois parou. Ele saiu depois.')[0]?.nome).toBe('maiúscula depois de vírgula');
  }, 600000);
});
