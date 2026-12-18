// v4.71 · P07-A-01: arcos narrativos simultâneos, de vários tipos e escalas, com identidade e estado (seções 62 e 63)
import { describe, it, expect, beforeAll } from 'vitest';
import * as M from '../../engine/src/index.js';

let obra, saga;
const op = { capitulos: 40, semente: 'arc', palavras: 1000, leve: true };
beforeAll(() => { obra = M.escreverObra(op); saga = M.escreverObra({ capitulos: 34, semente: 'arc-saga', palavras: 1000, leve: true, sagaDesde: 12 }); }, 600000);

describe('arcos hierárquicos e simultâneos', () => {
  it('arcos de vários tipos e escalas simultâneos', () => {
    const A = obra.arcosNarrativos;
    // pessoal, relacional, investigativo e político ativos ao mesmo tempo (e mais tipos)
    expect(A.simultaneidade.primeiroComPessoalRelacionalInvestigativoPolitico).toBeGreaterThan(0);
    expect(A.simultaneidade.maximo).toBeGreaterThanOrEqual(4); expect(A.simultaneidade.maxTipos).toBeGreaterThanOrEqual(4);
    for (const t of ['pessoal', 'relacional', 'investigativo', 'politico']) expect(A.simultaneidade.capitulosComTipo[t]).toBeGreaterThan(0);
    // escalas: subarco e arco na obra; volume (livro da saga) com arcos filhos
    expect(A.porNivel.subarco).toBeGreaterThan(0); expect(A.porNivel.arco).toBeGreaterThan(0);
    const S = saga.arcosNarrativos; const vol = S.arcos.filter((a) => a.nivel === 'volume'); expect(vol.length).toBeGreaterThan(0);
    expect(S.arcos.filter((a) => vol.some((v) => v.id === a.pai)).length).toBeGreaterThan(1);
    // identidade e estado: id estável, tipo, nível, estado, fase e histórico com causa
    const ids = new Set(); for (const a of A.arcos) { expect(a.id).toMatch(/^arco:o\d+$/); expect(ids.has(a.id)).toBe(false); ids.add(a.id);
      expect(M.TIPOS_ARCO).toContain(a.tipo); expect(M.NIVEIS_ARCO).toContain(a.nivel); expect(M.FASES_ARCO).toContain(a.fase);
      expect(a.historico.length).toBeGreaterThan(0); for (const h of a.historico) expect(typeof h.causa).toBe('string'); }
    const fechados = A.arcos.filter((a) => a.fechadoEm); expect(fechados.length).toBeGreaterThan(0); for (const a of fechados) { expect(a.fase).toBe('resolucao'); expect(a.estado).not.toBe('ativo'); }
  });

  it('o registro de arcos sobrevive à retomada e não muda o texto', () => {
    const o2 = { capitulos: 30, semente: 'arc-ck', palavras: 1000, leve: true };
    let ck = null; const it1 = M.gerarObra({ ...o2, checkpointACada: 15, aoCheckpoint: (c) => { if (c.meta.capitulo === 15) ck = JSON.parse(JSON.stringify(c)); } }); let r; while (!(r = it1.next()).done);
    const cont = JSON.stringify(r.value.arcosNarrativos);
    const it2 = M.gerarObra({ ...o2, retomar: ck }); while (!(r = it2.next()).done); expect(JSON.stringify(r.value.arcosNarrativos)).toBe(cont);
  }, 300000);

  it('o tipo do arco vem do que o objetivo diz, para qualquer universo', () => {
    const T = (descricao, extra = {}) => M.tipoDeArco({ descricao, tipo: 'objetivo', ...extra });
    expect(T('descobrir quem envenenou o capitão')).toBe('investigativo');
    expect(T('encontrar a passagem escondida sob o farol')).toBe('investigativo');
    expect(T('derrubar o conselho dos mercadores')).toBe('politico');
    expect(T('conquistar a confiança da irmã')).toBe('relacional');
    expect(T('dominar a navegação pelas estrelas')).toBe('progressao');
    expect(T('proteger a vila da maré negra')).toBe('acao');
    expect(T('aprender a perdoar o pai', { tipo: 'necessidade' })).toBe('pessoal');
    expect(T('cumprir a sentença', { tipo: 'ameaca' })).toBe('ameaca');
    expect(T('voltar para casa', { desejo: 'curiosidade' })).toBe('investigativo');
  });
});
