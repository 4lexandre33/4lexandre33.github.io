// v4.51 · P15-C: determinismo por subsistema — o que acontece separado da forma de dizer (caminho A)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { verboDoMundo } from '../../engine/src/acoes.js';

describe('P15-C', () => {
  it('roteiro de ações do mundo por cena e geradores por subsistema', () => {
    // sem a opção, nada muda (o texto padrão é o da v4.50)
    const a = M.escreverObra({ capitulos: 2, semente: 'det-1', palavras: 900 }), b = M.escreverObra({ capitulos: 2, semente: 'det-1', palavras: 900, experimento: { decisaoSeparada: false } });
    expect(a.capitulos.map((c) => c.texto)).toEqual(b.capitulos.map((c) => c.texto)); expect(a.capitulos[0].roteiro).toBeUndefined();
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
});
