// v4.24 · P03-E — espaço e tempo no núcleo: hierarquia, rotas, calendário, percepção, prazos, duração e tempo do discurso
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const cidade = () => {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); M.instalarAcoes(N); N.definirInstante({ cap: 1 });
  const L = (local, pai, tipo) => N.emitir('definir_lugar', { local, pai, tipo });
  L('Terra', null, 'universo'); L('Vale', 'Terra', 'regiao'); L('Porto Azul', 'Vale', 'cidade'); L('Solar', 'Porto Azul', 'edificio'); L('biblioteca', 'Solar', 'comodo'); L('corredor', 'Solar', 'comodo'); L('cozinha', 'Solar', 'comodo');
  L('Serra', 'Vale', 'cidade'); L('mercado', 'Porto Azul', 'lugar'); L('mina', 'Serra', 'lugar');
  const C = (origem, destino, minutos, porta) => N.emitir('conectar_lugares', { origem, destino, minutos, porta });
  C('biblioteca', 'corredor', 1, 'porta da biblioteca'); C('corredor', 'cozinha', 1); C('corredor', 'mercado', 20); C('mercado', 'mina', 600); C('mercado', 'Serra', 240); C('Serra', 'mina', 30);
  return N;
};

describe('P03-E-01: hierarquia espacial no núcleo', () => {
  it('lugar tem pai; estar no cômodo é estar no edifício, na cidade, na região e no universo', () => {
    const N = cidade(); N.emitir('mover', { agente: 'A', local: 'biblioteca' });
    for (const l of ['biblioteca', 'Solar', 'Porto Azul', 'Vale', 'Terra']) expect(N.dentroDe('A', l), l).toBe(true);
    for (const l of ['cozinha', 'Serra', 'mina']) expect(N.dentroDe('A', l), l).toBe(false);
    expect(N.estadoInterno.esp.pai[N.lugarId('biblioteca')]).toBe(N.lugarId('Solar')); expect(N.reconstruir()).toEqual(N.estadoInterno);
  });
});

describe('P03-E-02: conexões, rotas e tempo de viagem', () => {
  it('caminho mínimo entre lugares', () => {
    const N = cidade(); const r = N.rota('biblioteca', 'mina');
    expect(r.caminho).toEqual(['biblioteca', 'corredor', 'mercado', 'Serra', 'mina']); expect(r.minutos).toBe(1 + 20 + 240 + 30); // e não mercado → mina direto (600)
  });
  it('a viagem consome o tempo da rota e o meio de transporte muda a duração', () => {
    const N = cidade(); N.emitir('mover', { agente: 'A', local: 'mercado' });
    M.executarAcao(N, 'viajar', { agente: 'A', destino: 'Serra' }, { consumir: true }); expect(N.relogio()).toBe(240);
    N.emitir('mover', { agente: 'B', local: 'mercado' }); M.executarAcao(N, 'viajar', { agente: 'B', destino: 'Serra' }, { consumir: true, meio: 'cavalo' }); expect(N.relogio()).toBe(240 + 84);
    expect(N.rota('mercado', 'Serra', { meio: 'carro' }).minutos).toBeLessThan(N.rota('mercado', 'Serra', { meio: 'cavalo' }).minutos);
  });
});

describe('P03-E-03: calendário e relógio por universo com tempo absoluto', () => {
  it('o instante absoluto vira data do calendário e volta', () => {
    const cal = M.criarCalendario({ inicio: { ano: 1012, mes: 3, dia: 10 }, mesesDoAno: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], nomesMeses: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'] });
    expect(cal.data(0)).toMatchObject({ ano: 1012, mes: 3, dia: 10, hora: 0 });
    const t = 25 * 24 * 60 + 14 * 60 + 30; expect(cal.data(t).texto).toBe('4 de abril do ano 1012, 14:30');
    expect(cal.absoluto({ ano: 1012, mes: 4, dia: 4, hora: 14, minuto: 30 })).toBe(t);
    expect(cal.data(300 * 24 * 60)).toMatchObject({ ano: 1013, mes: 1 });
  });
  it('universos com taxas temporais diferentes', () => {
    const terra = M.criarCalendario({ taxa: 1 }), fenda = M.criarCalendario({ taxa: 10, horasPorDia: 20 }); const t = 6 * 60;
    expect(terra.data(t)).toMatchObject({ dia: 1, hora: 6 }); expect(fenda.data(t)).toMatchObject({ dia: 4, hora: 0 }); // 60 h locais em dias de 20 h
  });
});

describe('P03-E-04: percepção espacial', () => {
  it('testemunha só quem está ao alcance', () => {
    const N = cidade(); N.emitir('mover', { agente: 'A', local: 'biblioteca' }); N.emitir('mover', { agente: 'B', local: 'cozinha' }); N.emitir('mover', { agente: 'C', local: 'mercado' });
    const p = N.perceptores('biblioteca'); expect(p.veem).toEqual([N.entidade('pers:A')]); // cozinha e mercado estão longe
  });
  it('porta fechada bloqueia a visão (e o som normal); aberta, quem está no corredor vê', () => {
    const N = cidade(); N.emitir('mover', { agente: 'A', local: 'biblioteca' }); N.emitir('mover', { agente: 'B', local: 'corredor' }); const b = N.entidade('pers:B');
    N.emitir('definir_porta', { porta: 'porta da biblioteca', aberta: false });
    expect(N.perceptores('biblioteca').veem).not.toContain(b); expect(N.perceptores('biblioteca').ouvem).not.toContain(b); expect(N.perceptores('biblioteca', { som: 'alto' }).ouvem).toContain(b);
    N.emitir('definir_porta', { porta: 'porta da biblioteca', aberta: true }); expect(N.perceptores('biblioteca').veem).toContain(b);
    N.emitir('definir_porta', { porta: 'porta da biblioteca', aberta: false }); N.emitir('mover', { agente: 'C', local: 'biblioteca' });
    N.registrarAcao('anunciar', { pre: [], efe: [] }); N.emitir('anunciar', { agente: 'A', fato: 'o livro sumiu' }, { testemunhas: N.perceptores('biblioteca').veem }); // as testemunhas vêm da percepção
    expect(N.sabe('C', 'o livro sumiu')).toBe(true); expect(N.sabe('B', 'o livro sumiu')).toBe(false);
  });
});

describe('P03-E-05: prazos, compromissos e efeitos temporários', () => {
  it('o efeito expira no instante certo', () => {
    const N = cidade(); const a = N.entidade('pers:A'); N.emitir('mudar_estado', { objeto: a, atributo: 'disfarce', valor: 'nenhum' });
    N.emitir('efeito_temporario', { objeto: a, atributo: 'disfarce', valor: 'monge', minutos: 120 });
    N.emitir('avancar_tempo', { minutos: 119 }); expect(N.estadoInterno.estado[a].disfarce).toBe('monge');
    N.emitir('avancar_tempo', { minutos: 1 }); expect(N.estadoInterno.estado[a].disfarce).toBe('nenhum'); expect(N.reconstruir()).toEqual(N.estadoInterno);
  });
  it('prazo vencido gera evento (e prazo cumprido não)', () => {
    const N = cidade(); N.emitir('definir_prazo', { prazo: 'resgate', minutos: 60, descricao: 'pagar o resgate', agente: 'A' }); N.emitir('definir_prazo', { prazo: 'carta', minutos: 60 });
    N.emitir('cumprir_prazo', { prazo: 'carta' }); N.emitir('avancar_tempo', { minutos: 59 }); expect(N.eventos.filter((e) => e.tipo === 'prazo_vencido').length).toBe(0);
    const causa = N.emitir('avancar_tempo', { minutos: 5 }); const v = N.eventos.filter((e) => e.tipo === 'prazo_vencido');
    expect(v.length).toBe(1); expect(v[0].papeis.prazo).toBe('resgate'); expect(v[0].causas).toEqual([causa]); expect(N.prazo('resgate').estado).toBe('vencido'); expect(N.prazo('carta').estado).toBe('cumprido');
    expect(N.reconstruir()).toEqual(N.estadoInterno);
  });
});

describe('P03-E-06: custo e duração dos operadores', () => {
  it('executar operador com duração avança o relógio da cena, e a energia do agente cai pelo custo', () => {
    const N = cidade(); const a = N.entidade('pers:A'); N.emitir('mudar_estado', { objeto: a, atributo: 'energia', valor: 100 });
    const r = M.executarAcao(N, 'estudar', { agente: 'A', tema: 'astronomia' }, { consumir: true }); expect(r.ok).toBe(true);
    expect(N.relogio()).toBe(M.operador('estudar').custo.tempo * 60); expect(N.estadoInterno.estado[a].energia).toBe(100 - M.operador('estudar').custo.energia);
    M.executarAcao(N, 'estudar', { agente: 'A', tema: 'astronomia' }); expect(N.relogio()).toBe(60); // sem `consumir`, como na obra hoje
  });
});

describe('P03-E-07: tempo da história separado do tempo do discurso', () => {
  it('flashback e elipse não mudam o instante da fábula; a ordem narrativa difere da cronológica nos metadados', () => {
    const N = cidade(); const e1 = N.emitir('mover', { agente: 'A', local: 'mina' }); N.emitir('avancar_tempo', { minutos: 600 });
    const e2 = N.emitir('mover', { agente: 'A', local: 'mercado' }); const e3 = N.emitir('saber', { agente: 'A', fato: 'a mina desabou' });
    const D = M.criarTempoDoDiscurso(N); const antes = JSON.stringify(N.estadoInterno), rel = N.relogio(), n = N.eventos.length;
    D.narrar([e2]); D.narrar([e3]); D.narrar([e1], { modo: 'flashback' }); D.elipse('dez anos depois'); D.narrar([e3], { modo: 'cena' });
    expect(JSON.stringify(N.estadoInterno)).toBe(antes); expect(N.relogio()).toBe(rel); expect(N.eventos.length).toBe(n); // narrar não toca a fábula
    expect(D.anacronias()).toEqual([{ segmento: 3, modo: 'flashback', depoisDe: 2 }]);
    expect(D.segmentos.map((s) => s.modo)).toEqual(['cena', 'cena', 'flashback', 'elipse', 'cena']);
  });
});
