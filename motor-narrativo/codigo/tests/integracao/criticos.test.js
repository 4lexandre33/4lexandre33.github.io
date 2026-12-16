// v4.47 · P11-A: críticos com evidência estruturada (seção 97) e semântica por entidade (seção 95), com cobertura (seção 96)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const cap = (textos, extra = {}) => { const frases = textos.map((t) => (typeof t === 'string' ? { texto: t, tipo: 'descricao' } : t)); return { numero: 1, frases, texto: frases.map((f) => f.texto).join(' '), ...extra }; };

describe('P11-A', () => {
  it('críticos devolvem evidência estruturada (seção 97)', () => {
    // obra real: toda ocorrência tem código, severidade, entidade, evento, trecho, confiança e cobertura
    const o = M.escreverObra({ capitulos: 2, semente: 'criticos', palavras: 900 });
    const ocs = o.capitulos.flatMap((c) => M.criticarCapitulo(c, {})); expect(ocs.length).toBeGreaterThan(0);
    for (const x of ocs) {
      for (const k of ['codigo', 'severidade', 'entidade', 'evento', 'trecho', 'confianca', 'cobertura']) expect(x, `${x.codigo} sem ${k}`).toHaveProperty(k);
      expect(['grave', 'media', 'leve']).toContain(x.severidade); expect(x.confianca).toBeGreaterThan(0); expect(x.confianca).toBeLessThanOrEqual(1);
      expect(typeof x.trecho).toBe('string'); expect(x.cobertura.estado).toMatch(/^(verificado|parcial|desconhecido|nao_aplicavel)$/);
      if (x.frase != null) expect(o.capitulos.some((c) => c.frases[x.frase]?.texto.startsWith(x.trecho.slice(0, 40)))).toBe(true);
    }
    // entidade e evento preenchidos quando o crítico sabe: a pré-condição violada aponta o evento do núcleo
    const ev = M.criticarCapitulo(cap(['Ana entrou.']), { eventosCap: [{ id: 'ev_000042', tipo: 'abrir', instante: { cena: 0, dia: 0, m: 0 }, violacoes: ['fechado'], papeis: {} }] }).find((x) => x.codigo === 'ESP-PRECONDICAO');
    expect(ev).toMatchObject({ evento: 'ev_000042', trecho: 'ev_000042', cobertura: { estado: 'verificado', unidades: 1 } });
    const sem = M.criticarCapitulo(cap(['A porta estava aberta e fechada.']), {}).find((x) => x.critico === 'semantico');
    expect(sem).toMatchObject({ codigo: 'SEM-CONTRADICAO', entidade: 'porta', trecho: 'A porta estava aberta e fechada.', frase: 0 });
    // seção 96: sem dados não é válido — o resultado por crítico distingue válido, inválido, desconhecido e não aplicável
    const r = M.criticarCapitulo(cap(['Ana morreu.', 'A sala estava quieta.']), {});
    expect(r.resultado.causal).toBe('desconhecido'); expect(r.resultado.psicologico).toBe('desconhecido'); expect(r.resultado.dialogos).toBe('nao_aplicavel');
    expect(r.resultado.semantico).toBe('valido'); expect(r.cobertura.semantico).toEqual({ estado: 'verificado', unidades: 2, motivo: null });
    expect(Object.keys(r)).not.toContain('cobertura'); // o array continua sendo a lista de ocorrências
    const r2 = M.criticarCapitulo(cap(['O copo cheio estava vazio.']), {}); expect(r2.resultado.semantico).toBe('invalido');
  }, 120000);

  it('críticos semânticos sem regex de superfície', () => {
    const casos = [
      ['A folha seca repousava sobre a terra molhada.', []], // BUG-018: duas entidades
      ['A porta estava aberta e a janela estava fechada.', []], // duas orações, dois sujeitos (o filtro antigo acusava)
      ['Ana viu o copo vazio e a jarra cheia.', []],
      ['A água quente esfriou no copo frio.', []],
      ['A lâmpada estava acesa; depois, apagada.', []], // tempo
      ['A sala não estava vazia, estava cheia.', []], // negação
      ['Talvez a porta estivesse aberta, mas estava fechada.', []], // modalidade
      ['A porta aberta estava fechada.', ['porta']],
      ['O copo cheio estava vazio.', ['copo']],
      ['A porta estava aberta e fechada.', ['porta']],
      ['A casa estava fria e quente.', ['casa']],
    ];
    for (const [t, esperado] of casos) expect(M.contradicoesDeEstado(t).map((x) => x.entidade), t).toEqual(esperado);
    // no crítico: a ocorrência traz a entidade (escopo), e a frase da folha seca não gera nada
    expect(M.criticarCapitulo(cap(['A folha seca repousava sobre a terra molhada.']), {}).filter((o) => o.critico === 'semantico')).toEqual([]);
    expect(M.criticarCapitulo(cap(['A porta estava aberta e a janela estava fechada.']), {}).filter((o) => o.critico === 'semantico')).toEqual([]);
    expect(M.criticarCapitulo(cap(['A casa estava fria e quente.']), {}).find((o) => o.critico === 'semantico').entidade).toBe('casa');
  });
});
