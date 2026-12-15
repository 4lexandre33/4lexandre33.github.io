// v4.21 · P04-A — memória hierárquica: contratos das 15 camadas, trabalho e curto prazo, prospectiva e esquecimento psicológico
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { CAMADAS_MEMORIA, validarCamada, validarCamadas, conferirCamadas } from '../../engine/src/memoria-contratos.js';

describe('P04-A-01: contrato de cada uma das 15 camadas', () => {
  it('as 15 camadas da seção 37 declaram função, retenção, recuperação e contrato', () => {
    expect(CAMADAS_MEMORIA.map((c) => c.id)).toEqual(['trabalho', 'curtoPrazo', 'recente', 'episodica', 'semantica', 'procedural', 'emocional', 'relacional', 'prospectiva', 'narrativa', 'discursiva', 'leitor', 'historica', 'autoral', 'permanente']);
    expect(validarCamadas()).toEqual([]);
  });
  it('o validador recusa camada incompleta', () => {
    const boa = CAMADAS_MEMORIA[0];
    expect(validarCamada({ ...boa, funcao: '' })).toContain('trabalho: sem função');
    expect(validarCamada({ ...boa, retencao: { politica: 'x' } }).join()).toMatch(/retenção incompleta/);
    expect(validarCamada({ ...boa, recuperacao: null }).join()).toMatch(/recuperação incompleta/);
    expect(validarCamada({ ...boa, contrato: { fonte: 'x', saida: { tipo: 'lista' }, garante: [] } }).join()).toMatch(/contrato incompleto/);
    expect(validarCamada({ ...boa, estado: 'parcial' }).join()).toMatch(/sem lacuna/);
    expect(validarCamadas(CAMADAS_MEMORIA.slice(1)).join()).toMatch(/pede 15/);
  });
  it('a saída real das camadas do protagonista numa obra segue a forma declarada', () => {
    const o = M.escreverObra({ capitulos: 3, semente: 'c15', palavras: 900 });
    const c = o.memoria.camadasDoProtagonista; expect(conferirCamadas(c)).toEqual([]);
    for (const k of ['trabalho', 'curtoPrazo', 'episodica', 'semantica', 'historica', 'permanente', 'leitor', 'autoral']) expect(c[k], k).toBeTruthy();
  }, 240000);
});

const nova = () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); const MEM = M.criarMemoria({ nucleo: N }); return { N, MEM }; };

describe('P04-A-02: memória de trabalho e curto prazo separadas da episódica', () => {
  it('a memória de trabalho tem capacidade limitada (4) e o menos ativo sai', () => {
    const { MEM } = nova(); for (let k = 0; k < 7; k++) MEM.focar('A', 'x' + k, 'teste', 0.2 + k / 10);
    const f = MEM.emFoco('A'); expect(f.length).toBe(4); expect(f.map((x) => x.chave)).toEqual(['x3', 'x4', 'x5', 'x6']);
  });
  it('decaimento próprio: a ativação cai a cada cena e o item sai abaixo do piso, sem mexer nos episódios', () => {
    const { MEM } = nova(); MEM.definirTrabalho({ cap: 1, cena: 1 }); MEM.gravar('A', { cap: 1, oque: 'viu o farol' }); MEM.focar('A', 'farol', 'coisa', 1);
    MEM.definirTrabalho({ cena: 2 }); expect(MEM.emFoco('A')[0].ativacao).toBe(0.5);
    MEM.definirTrabalho({ cena: 3 }); expect(MEM.emFoco('A')[0].ativacao).toBe(0.25);
    MEM.definirTrabalho({ cena: 4 }); expect(MEM.emFoco('A')).toEqual([]); // 0,125 < 0,15
    expect(MEM.episodios.length).toBe(1); expect(MEM.recuperar('A', { texto: 'farol', cap: 1 })[0].ep.oque).toBe('viu o farol');
  });
  it('curto prazo: os últimos 8 eventos vividos, e o que tem mais de um capítulo sai', () => {
    const { N, MEM } = nova();
    for (let c = 1; c <= 4; c++) { N.definirInstante({ cap: c }); MEM.definirTrabalho({ cap: c }); for (let k = 0; k < 3; k++) N.emitir('mover', { agente: 'A', local: 'sala' + k }); }
    const cam = MEM.camadas('A'); expect(cam.curtoPrazo.length).toBeLessThanOrEqual(8); expect(cam.curtoPrazo.every((x) => x.cap >= 3)).toBe(true);
    expect(cam.trabalho.length).toBeLessThanOrEqual(4); // o que se viveu entra em foco
  });
});

describe('P04-A-03: memória prospectiva', () => {
  it('a intenção com gatilho dispara só no contexto certo', () => {
    const { MEM } = nova(); MEM.definirTrabalho({ cap: 1 });
    const id = MEM.pretender('A', 'devolver o livro à Bia', { pessoa: 'B', lugar: 'biblioteca', prazo: 20 });
    expect(MEM.intencoesPara('A', { lugar: 'praça', presentes: ['B'] })).toEqual([]);
    expect(MEM.intencoesPara('A', { lugar: 'biblioteca', presentes: [] })).toEqual([]);
    expect(MEM.intencoesPara('A', { lugar: 'biblioteca', presentes: ['B'] }).map((x) => x.id)).toEqual([id]);
    MEM.cumprirIntencao(id); expect(MEM.intencoesPara('A', { lugar: 'biblioteca', presentes: ['B'] })).toEqual([]);
  });
  it('não envelhece antes do prazo e vence depois dele', () => {
    const { MEM } = nova(); MEM.definirTrabalho({ cap: 1 }); MEM.pretender('A', 'treinar ao amanhecer', { tema: 'treino', prazo: 50 });
    for (let c = 2; c <= 50; c++) MEM.gravar('A', { cap: c, oque: 'dia comum ' + c, importancia: 0.1 });
    expect(MEM.intencoesPara('A', { cap: 50, tema: 'treino' }).length).toBe(1);
    expect(MEM.intencoesPara('A', { cap: 51, tema: 'treino' }).length).toBe(0);
    expect(MEM.camadas('A').prospectiva.some((x) => x.oque === 'treinar ao amanhecer')).toBe(false); // vencida não é mais intenção aberta
  });
});

describe('P04-A-05: esquecimento psicológico sem apagar a realidade', () => {
  it('o personagem esquece; o núcleo e os registros de continuidade mantêm o fato', () => {
    const { N, MEM } = nova(); N.definirInstante({ cap: 1 }); MEM.definirTrabalho({ cap: 1 });
    N.emitir('saber', { agente: 'A', fato: 'a chave está no poço' }); MEM.gravar('A', { cap: 1, oque: 'escondeu a chave no poço', importancia: 0.9 });
    const idx = MEM.episodios.findIndex((e) => e.oque === 'escondeu a chave no poço');
    expect(MEM.recuperar('A', { texto: 'chave poço', cap: 2 }).length).toBe(1);
    MEM.esquecer('A', idx);
    expect(MEM.recuperar('A', { texto: 'chave poço', cap: 2 })).toEqual([]); // não lembra mais
    expect(MEM.recuperar('A', { texto: 'chave poço', cap: 2, incluirEsquecidos: true }).length).toBe(1); // o registro continua lá
    expect(MEM.episodio(idx).oque).toBe('escondeu a chave no poço');
    expect(N.sabe('A', 'a chave está no poço')).toBe(true); expect(N.reconstruir()).toEqual(N.estadoInterno); // o núcleo não muda
  });
});

describe('P04-A-04: memória procedural (como fazer)', () => {
  it('a habilidade praticada reduz o custo do operador', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); M.instalarAcoes(N); const MEM = M.criarMemoria({ nucleo: N });
    N.definirInstante({ cap: 1 }); MEM.definirTrabalho({ cap: 1 }); const base = M.custoDoOperador('praticar', MEM.dominio('A', 'praticar')).energia;
    for (let k = 0; k < 12; k++) { N.emitir('mudar_estado', { objeto: N.entidade('pers:A'), atributo: 'sono', valor: 0 }); M.executarAcao(N, 'praticar', { agente: 'A', tema: 'esgrima' }); }
    const d = MEM.dominio('A', 'praticar'); expect(d).toBeGreaterThan(0.5);
    expect(M.custoDoOperador('praticar', d).energia).toBeLessThan(base);
    expect(MEM.dominio('A', 'caminhar')).toBe(0); expect(M.custoDoOperador('caminhar', 0)).toEqual(M.operador('caminhar').custo);
    expect(MEM.camadas('A').procedural.operadores.praticar.n).toBeGreaterThanOrEqual(12);
  });
  it('esquecimento lento: sem prática o domínio cai devagar (metade em 120 capítulos), nunca de uma vez', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); M.instalarAcoes(N); const MEM = M.criarMemoria({ nucleo: N }); N.definirInstante({ cap: 1 });
    for (let k = 0; k < 12; k++) { N.emitir('mudar_estado', { objeto: N.entidade('pers:A'), atributo: 'sono', valor: 0 }); M.executarAcao(N, 'praticar', { agente: 'A', tema: 'esgrima' }); }
    const d1 = MEM.dominio('A', 'praticar', 1), d10 = MEM.dominio('A', 'praticar', 11), d121 = MEM.dominio('A', 'praticar', 121);
    expect(d10).toBeLessThan(d1); expect(d10).toBeGreaterThan(d1 * 0.9); expect(d121).toBeCloseTo(d1 / 2, 3);
  });
});
