// Programa CB · fase A (regras do mundo e formato para outras mídias).
import { describe, it, expect } from 'vitest';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { validarFranquia, coberturaFranquia, PERGUNTAS_REGRAS, eventosDaContinuidade, TIPOS_OBRA } from '../../engine/src/canone-base.js';

const copia = (id) => JSON.parse(JSON.stringify(carregarFranquia(id)));
const fonte = (F) => F.franquia.fontes[0].id;

describe('programa CB · fase A', () => {
  it('CB-A01 questionário fixo no formato, validador recusa regra sem fonte ou pergunta sem resposta, nível R na cobertura', () => {
    expect(Object.keys(PERGUNTAS_REGRAS)).toHaveLength(12);
    const F = copia('naruto'); const sis = F.sistemas.sistemas[0].id;
    F.regras = { regras: Object.keys(PERGUNTAS_REGRAS).map((k) => ({ id: k, resposta: `resposta de teste para ${k}`, fontes: [fonte(F)], ...(k === 'fonte-do-poder' ? { sistemas: [sis] } : {}) })) };
    expect(validarFranquia(F).erros).toEqual([]);
    const R = coberturaFranquia(F, { personagensMinimos: 20 }).R; expect(R.ok).toBe(true); expect(R.total).toBe(12);
    const G = JSON.parse(JSON.stringify(F));
    G.regras.regras.push({ id: 'pergunta-inventada', resposta: 'x', fontes: [fonte(F)] });
    G.regras.regras[0].resposta = ' '; G.regras.regras[1].fontes = []; G.regras.regras[2].sistemas = ['sistema-que-nao-existe'];
    const erros = validarFranquia(G).erros.join('\n');
    expect(erros).toMatch(/pergunta desconhecida/); expect(erros).toMatch(/sem resposta/); expect(erros).toMatch(/sem fonte/); expect(erros).toMatch(/sistema inexistente/);
    const H = JSON.parse(JSON.stringify(F)); H.regras.regras = H.regras.regras.slice(1);
    expect(coberturaFranquia(H, { personagensMinimos: 20 }).R.ok).toBe(false);
  });

  it('CB-A02 franquia de quadrinhos com duas Terras e um reboot validada; tipo de obra desconhecido recusado', () => {
    for (const t of ['quadrinho', 'livro', 'peca', 'tokusatsu', 'animacao', 'serie', 'live-action', 'jogo', 'filme']) expect(TIPOS_OBRA).toContain(t);
    const F = copia('naruto'); const f = fonte(F); const era = F.cosmologia.eras.find((e) => e.ancora === 'obra').id;
    const prin = F.franquia.continuidades.find((c) => c.canonicidade === 'principal').id; /* a Terra principal é a continuidade principal que já existe */
    F.franquia.obras.push({ id: 'hq-principal', titulo: 'quadrinhos da Terra principal', tipo: 'quadrinho', cont: prin }, { id: 'hq-ultimate', titulo: 'linha Ultimate', tipo: 'quadrinho', cont: 'terra-1610' }, { id: 'hq-reboot', titulo: 'relançamento', tipo: 'quadrinho', cont: 'reboot' });
    F.franquia.continuidades.push({ id: 'terra-1610', nome: 'Terra Ultimate', canonicidade: 'secundaria', semDivergenciaRegistrada: { fonte: f } }, { id: 'reboot', nome: 'relançamento', canonicidade: 'divergente', divergeDe: prin, divergeEm: F.eventos.eventos[3].id });
    F.eventos.eventos.push({ id: 'ev-reboot', titulo: 'o relançamento reconta a origem', ordem: 999, era, participantes: [], causas: [], gatilhos: [], muda: [], fontes: [f], cont: 'reboot' });
    expect(validarFranquia(F).erros).toEqual([]);
    const corte = F.eventos.eventos[3].ordem; const rb = eventosDaContinuidade(F, 'reboot');
    expect(rb.some((e) => e.id === 'ev-reboot')).toBe(true); expect(rb.filter((e) => !e.cont || e.cont === prin).every((e) => e.ordem < corte)).toBe(true);
    expect(eventosDaContinuidade(F, prin).some((e) => e.id === 'ev-reboot')).toBe(false);
    const G = JSON.parse(JSON.stringify(F)); G.franquia.obras.push({ id: 'x', titulo: 'x', tipo: 'holograma', cont: prin });
    expect(validarFranquia(G).erros.join('\n')).toMatch(/tipo desconhecido holograma/);
  });
});

describe('programa CB · fase A (grupos)', () => {
  it('CB-A03 grupo com pontes válidas; ponte para franquia inexistente recusada; crossover usa a ponte', async () => {
    const { validarGrupo } = await import('../../tools/canone/lib-grupos.mjs');
    const { compilarCrossover } = await import('../../engine/src/canone-crossover.js');
    const { readFileSync } = await import('node:fs');
    const ev = (id) => carregarFranquia(id).eventos.eventos[0].id;
    const G = { id: 'teste-colaboracao', nome: 'colaboração de teste', membros: ['toriko', 'one-piece'], fontes: [{ id: 'f1', titulo: 'fonte de teste', url: 'https://example.org' }],
      pontes: [{ id: 'encontro', de: { franquia: 'toriko', evento: ev('toriko') }, para: { franquia: 'one-piece' }, descricao: 'os dois grupos se encontram num especial', fontes: ['f1'] }] };
    expect(validarGrupo(G)).toEqual([]);
    const ruim = JSON.parse(JSON.stringify(G)); ruim.membros.push('franquia-que-nao-existe'); ruim.pontes.push({ id: 'p2', de: { franquia: 'franquia-que-nao-existe' }, para: { franquia: 'naruto' }, descricao: 'x', fontes: ['f9'] });
    const e = validarGrupo(ruim).join('\n'); expect(e).toMatch(/franquia inexistente franquia-que-nao-existe/); expect(e).toMatch(/naruto não é membro/); expect(e).toMatch(/fonte desconhecida f9/);
    const familias = JSON.parse(readFileSync(new URL('../../canone/crossover/familias.json', import.meta.url), 'utf8'));
    const mundos = [{ F: carregarFranquia('toriko'), apos: ev('toriko') }, { F: carregarFranquia('one-piece'), apos: ev('one-piece') }];
    const com = compilarCrossover(mundos, { familias, grupos: [G] }); expect(com.manifesto.crossover.pontesCanonicas).toHaveLength(1); expect(com.manifesto.crossover.pontesCanonicas[0].grupo).toBe('teste-colaboracao');
    const sem = compilarCrossover(mundos, { familias }); expect(sem.manifesto.crossover.pontesCanonicas).toBeUndefined();
  });
});
