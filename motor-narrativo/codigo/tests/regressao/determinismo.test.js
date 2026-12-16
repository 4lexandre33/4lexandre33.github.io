// v4.51 · P15-C: determinismo por subsistema — o que acontece separado da forma de dizer (caminho A)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { verboDoMundo } from '../../engine/src/acoes.js';

describe('P15-C', () => {
  it('roteiro de ações do mundo por cena e geradores por subsistema', () => {
    // v4.56: a decisão separada é o padrão; decisaoJunta volta ao modo anterior (sem roteiro)
    const a = M.escreverObra({ capitulos: 2, semente: 'det-1', palavras: 900 }), b = M.escreverObra({ capitulos: 2, semente: 'det-1', palavras: 900, experimento: { decisaoSeparada: true } });
    expect(a.capitulos.map((c) => c.texto)).toEqual(b.capitulos.map((c) => c.texto)); expect(a.capitulos[0].roteiro?.length).toBeGreaterThan(0);
    const j = M.escreverObra({ capitulos: 2, semente: 'det-1', palavras: 900, experimento: { decisaoJunta: true } }); expect(j.capitulos[0].roteiro).toBeUndefined();
    // com decisaoSeparada, toda ação do mundo sai do roteiro da cena (o quê, com o quê, em que cena) — a prosa não inventa
    const o = M.escreverObra({ capitulos: 3, semente: 'det-1', palavras: 1000, experimento: { decisaoSeparada: true } }); const N = o.nucleoAPI;
    const rot = o.capitulos.flatMap((c) => c.roteiro); expect(rot.length).toBeGreaterThan(3);
    const feitas = rot.filter((x) => x.modo !== 'pulada').map((x) => `${x.cap}:${x.cena}:${x.evento}:${x.objeto}`).sort();
    const eventos = []; for (let c = 1; c <= 3; c++) for (const e of N.eventosDoCapitulo(c)) if (verboDoMundo(e.fonte || '')) eventos.push(`${c}:${e.instante.cena}:${e.tipo}:${N.entidadePorId(e.papeis.objeto)?.nome}`);
    expect(eventos.sort()).toEqual(feitas);
    // a maior parte é contada dentro da cena; o resto, no fecho da cena; elíptica é exceção
    const modos = rot.reduce((m, x) => ((m[x.modo] = (m[x.modo] || 0) + 1), m), {}); expect((modos.cena || 0) + (modos.fecho || 0)).toBeGreaterThanOrEqual(rot.length * 0.7);
    // o roteiro depende só de (obra, capítulo, cena): outra semente da prosa, a mesma primeira cena tem o mesmo roteiro
    const o2 = M.escreverObra({ capitulos: 1, semente: 'det-1', palavras: 1000, experimento: { decisaoSeparada: true, sementeLinguagem: 'outra' } });
    const r1 = o.capitulos[0].roteiro.filter((x) => x.cena === 0).map((x) => [x.verbo, x.objeto]), r2 = o2.capitulos[0].roteiro.filter((x) => x.cena === 0).map((x) => [x.verbo, x.objeto]);
    expect(r1.length).toBeGreaterThan(0); expect(r2).toEqual(r1); expect(o2.capitulos[0].texto).not.toBe(o.capitulos[0].texto);
  }, 240000);

  it('estrutura da cena decidida fora da prosa (lugar, companhia, saltos de tempo, cenas extras)', () => {
    // outra semente só da prosa: mesma sequência de cenas (com as extras e as replanejadas), lugares, companhias e dias
    const estrutura = (o, n) => { const N = o.nucleoAPI; const out = []; for (let c = 1; c <= n; c++) for (const e of N.eventosDoCapitulo(c)) if (['iniciar_cena', 'mover', 'viver_fora_de_cena'].includes(e.tipo)) out.push(`${c}:${e.instante.cena}:${e.tipo}:${N.entidadePorId(e.papeis.local)?.nome ?? ''}:${e.papeis.paciente ? N.entidadePorId(e.papeis.paciente)?.nome : ''}:${e.papeis.agente ? N.entidadePorId(e.papeis.agente)?.nome : ''}:d${e.instante.dia}`); return out; };
    for (const sem of ['est-1', 'est-2', 'est-3']) {
      const a = M.escreverObra({ capitulos: 5, semente: sem, palavras: 900, leve: true, experimento: { decisaoSeparada: true } });
      const b = M.escreverObra({ capitulos: 5, semente: sem, palavras: 900, leve: true, experimento: { decisaoSeparada: true, sementeLinguagem: 'outra' } });
      expect(b.capitulos.map((c) => c.plano)).toEqual(a.capitulos.map((c) => c.plano));
      const ea = estrutura(a, 5); expect(ea.length).toBeGreaterThan(10); expect(estrutura(b, 5)).toEqual(ea);
      expect(b.capitulos.map((c) => c.texto)).not.toEqual(a.capitulos.map((c) => c.texto)); // a forma de dizer mudou
    }
  }, 300000);
  it('consequências das falas decididas pela cena (o que se aprende, como a relação muda)', () => { // v4.54 · P15-C-04 (também o mundo)
    // v4.54 · P15-C-04: outra semente só da prosa: os mesmos fatos aprendidos e as mesmas mudanças de relação, em cada cena
    // (a ordem dentro da cena é da prosa); o texto diz de outro jeito
    const nomeDe = (N, x) => (typeof x === 'string' && x.startsWith('ent_') ? N.entidadePorId(x)?.nome ?? x : x);
    const sig = (o, n, tipos) => { const N = o.nucleoAPI; const out = []; for (let c = 1; c <= n; c++) for (const e of N.eventosDoCapitulo(c)) if (tipos.includes(e.tipo)) out.push(`${c}:${e.instante.cena}:${e.tipo}:${e.intencao}:${Object.entries(e.papeis).map(([k, v]) => k + '=' + nomeDe(N, v)).join(',')}`); return out.sort(); };
    for (const sem of ['v1', 'v2', 'w1']) {
      const a = M.escreverObra({ capitulos: 4, semente: sem, palavras: 1000, leve: true, experimento: { decisaoSeparada: true } });
      const b = M.escreverObra({ capitulos: 4, semente: sem, palavras: 1000, leve: true, experimento: { decisaoSeparada: true, sementeLinguagem: 'outra' } });
      const sa = sig(a, 4, ['saber', 'mudar_relacao']); expect(sa.length).toBeGreaterThan(10);
      expect(sig(b, 4, ['saber', 'mudar_relacao'])).toEqual(sa);
      expect(sig(b, 4, ['mudar_estado', 'tecnica_amaldicoada'])).toEqual(sig(a, 4, ['mudar_estado', 'tecnica_amaldicoada'])); // o mundo e as técnicas também
      expect(b.capitulos.map((c) => c.texto)).not.toEqual(a.capitulos.map((c) => c.texto));
    }
  }, 400000);
  it('objetivos, escolhas e consequências do enredo independentes da prosa', () => {
    // v4.54 · P15-C-05: a escolha é sorteada uma vez (só o dizer pode mudar), a consequência e a aposta acontecem mesmo
    // se a frase não passar, a interferência e a luta são decididas pela cena
    const nomeDe = (N, x) => (typeof x === 'string' && x.startsWith('ent_') ? N.entidadePorId(x)?.nome ?? x : x);
    const T = ['objetivo', 'escolher', 'consequencia', 'resolver_cena', 'aposta', 'interferir'];
    const sig = (o, n) => { const N = o.nucleoAPI; const out = []; for (let c = 1; c <= n; c++) for (const e of N.eventosDoCapitulo(c)) if (T.includes(e.tipo)) out.push(`${c}:${e.instante.cena}:${e.tipo}:${e.intencao}:${Object.entries(e.papeis).map(([k, v]) => k + '=' + nomeDe(N, v)).join(',')}`); return out; };
    for (const sem of ['v3', 'w2', 'w3']) {
      const a = M.escreverObra({ capitulos: 5, semente: sem, palavras: 1000, leve: true, experimento: { decisaoSeparada: true } });
      const b = M.escreverObra({ capitulos: 5, semente: sem, palavras: 1000, leve: true, experimento: { decisaoSeparada: true, sementeLinguagem: 'outra' } });
      const sa = sig(a, 5); expect(sa.filter((x) => x.includes(':escolher:')).length).toBeGreaterThan(2); expect(sa.filter((x) => x.includes(':consequencia:')).length).toBeGreaterThan(2);
      expect(sig(b, 5)).toEqual(sa); // e na mesma ordem
    }
  }, 400000);
  it('RNG separado por subsistema com semente derivada da decisão', () => {
    // v4.55 · P15-C-01: com decisaoSeparada, outra semente só da prosa não muda a história — o hash da história em ordem
    // canônica (fábula, sem a ordem de discurso entre acontecimentos independentes) é o mesmo; o texto muda
    for (const sem of ['v1', 'w2', 'w4']) {
      const a = M.escreverObra({ capitulos: 5, semente: sem, palavras: 1000, leve: true, experimento: { decisaoSeparada: true } });
      const b = M.escreverObra({ capitulos: 5, semente: sem, palavras: 1000, leve: true, experimento: { decisaoSeparada: true, sementeLinguagem: 'outra' } });
      expect(M.historiaCanonica(a.nucleoAPI, { ate: 5 }).length).toBeGreaterThan(80);
      expect(M.hashHistoria(b.nucleoAPI, { ate: 5 })).toBe(M.hashHistoria(a.nucleoAPI, { ate: 5 }));
      expect(b.capitulos.map((c) => c.texto)).not.toEqual(a.capitulos.map((c) => c.texto));
    }
    // o hash não é trivial: outra semente da obra muda a história
    const x = M.escreverObra({ capitulos: 3, semente: 'v1', palavras: 1000, leve: true, experimento: { decisaoSeparada: true } });
    const y = M.escreverObra({ capitulos: 3, semente: 'v1b', palavras: 1000, leve: true, experimento: { decisaoSeparada: true } });
    expect(M.hashHistoria(y.nucleoAPI, { ate: 3 })).not.toBe(M.hashHistoria(x.nucleoAPI, { ate: 3 }));
  }, 400000);
  it('ordem canônica da história guarda a ordem entre acontecimentos que mexem na mesma coisa', () => {
    const ev = (tipo, papeis, cena = 0) => ({ tipo, papeis, intencao: null, instante: { cap: 1, cena } });
    const N = (l) => ({ eventosDoCapitulo: (c) => (c === 1 ? l : []), entidadePorId: () => null });
    const pg = ev('pegar', { agente: 'G', objeto: 'copo' }), lg = ev('largar', { agente: 'G', objeto: 'copo' }), sb = ev('saber', { agente: 'B', fato: 'x' });
    // acontecimentos independentes: a ordem de discurso não muda o hash
    expect(M.hashHistoria(N([pg, sb, lg]))).toBe(M.hashHistoria(N([sb, pg, lg])));
    // pegar e largar o mesmo copo: a ordem é da história
    expect(M.hashHistoria(N([pg, lg]))).not.toBe(M.hashHistoria(N([lg, pg])));
    // a mesma coisa em outra cena é outra história
    expect(M.hashHistoria(N([pg, lg]))).not.toBe(M.hashHistoria(N([pg, { ...lg, instante: { cap: 1, cena: 1 } }])));
  });
});
