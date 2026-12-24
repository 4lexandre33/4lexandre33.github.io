// v4.9 · P03-D — simulação do mundo pela linguagem de ações
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { PACOTES } from '../../engine/src/dados/pacotes.js';

describe('simulação universal do mundo (P03-D)', () => {
  it('mundo executa os verbos pela linguagem de ações', () => {
    // nenhuma tabela própria de verbo → efeito sobrou no mundo nem na obra: os dois leem o operador declarado
    const mundo = readFileSync(new URL('../../engine/src/mundo.js', import.meta.url), 'utf8'), obra = readdirSync(new URL('../../engine/src/', import.meta.url)).filter((f) => /^obra(-.*)?\.js$/.test(f)).map((f) => readFileSync(new URL('../../engine/src/' + f, import.meta.url), 'utf8')).join('\n'); // v5.47: obra.js dividido em módulos
    expect(mundo).not.toMatch(/\/\^\(pegar\|segurar/); expect(obra).not.toMatch(/VERBO_EVENTO/);
    expect(obra).toMatch(/executarAcao\((__ob\.)?NUC_ACOES/);
    // numa obra real, todo evento vindo de um verbo da prosa é o evento do operador que declara aquele verbo
    const r = M.escreverObra({ capitulos: 3, semente: 'sim1', universo: 'ilhas-de-sal', palavras: 1200 }); const N = r.nucleoAPI;
    const deVerbo = N.eventos.filter((e) => e.fonte && M.verboDoMundo(e.fonte));
    expect(deVerbo.length).toBeGreaterThan(0);
    for (const e of deVerbo) expect(e.tipo).toBe(M.verboDoMundo(e.fonte).mundo.evento);
    // e o estado da instância no núcleo bate com o que o operador declara (acender → aceso)
    for (const e of deVerbo.filter((x) => M.verboDoMundo(x.fonte).mundo.estado)) { const [k, v] = Object.entries(M.verboDoMundo(e.fonte).mundo.estado)[0]; expect(e.efeitos.some((f) => f.objeto === k && f.valor === v)).toBe(true); }
  }, 120000);
  it('regras de corpo: ferimento, cura no tempo, fome e sono', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); M.instalarAcoes(N);
    const a = N.entidade('pers:A'), b = N.entidade('pers:B');
    // ferimento com gravidade cura um grau por dia
    M.executarAcao(N, 'ferir_gravemente', { agente: 'A', paciente: 'B', grau: 2 }); expect(N.fisicoDe(b).ferido).toBe(true);
    M.executarAcao(N, 'passar_tempo', { agente: 'B', horas: 24 }); expect(N.estadoDe('B', 'gravidade')).toBe(1); expect(N.fisicoDe(b).ferido).toBe(true);
    M.executarAcao(N, 'passar_tempo', { agente: 'B', horas: 24 }); expect(N.estadoDe('B', 'gravidade')).toBe(0); expect(N.fisicoDe(b).ferido).toBe(false);
    // fome e sono sobem com o tempo e bloqueiam esforço; comer e dormir devolvem a possibilidade
    M.executarAcao(N, 'passar_tempo', { agente: 'A', horas: 22 }); expect(N.estadoDe('A', 'sono')).toBe(22);
    const r = M.executarAcao(N, 'praticar', { agente: 'A', tema: 'esgrima' }); expect(r.ok).toBe(false); expect(N.previa('praticar', { agente: 'A', tema: 'x' })).toContain('maximo');
    M.executarAcao(N, 'dormir', { agente: 'A' }); expect(N.previa('praticar', { agente: 'A', tema: 'x' })).toEqual([]);
    expect(M.executarAcao(N, 'praticar', { agente: 'A', tema: 'esgrima' }).ok).toBe(true);
    expect(a).toBeTruthy();
  });
  it('regras de recursos e economia abstrata', () => {
    // soma de dinheiro conservada em qualquer sequência de trocas (teste de propriedade com sementes fixas)
    let x = 12345; const rnd = () => ((x = (x * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
    const ids = ['A', 'B', 'C']; const N = M.criarNucleo({ personagens: Object.fromEntries(ids.map((i) => [i, { nome: i }])) }); M.instalarAcoes(N);
    for (const i of ids) N.emitir('mudar_estado', { objeto: N.entidade('pers:' + i), atributo: 'dinheiro', valor: 10 });
    const total = () => ids.reduce((t, i) => t + (N.estadoDe(i, 'dinheiro') || 0), 0); const t0 = total();
    for (let k = 0; k < 300; k++) {
      const [ag, pa] = [ids[Math.floor(rnd() * 3)], ids[Math.floor(rnd() * 3)]]; if (ag === pa) continue; const preco = 1 + Math.floor(rnd() * 5); const obj = 'coisa' + Math.floor(rnd() * 4);
      const op = ['comprar', 'vender', 'emprestar_dinheiro', 'contratar'][Math.floor(rnd() * 4)];
      if (op === 'vender' && N.consultas.quemPossui) M.executarAcao(N, 'pegar_coisa', { agente: ag, objeto: obj });
      M.executarAcao(N, op, { agente: ag, paciente: pa, objeto: obj, preco, tema: 'trabalho' });
      expect(total()).toBe(t0);
      for (const i of ids) expect(N.estadoDe(i, 'dinheiro')).toBeGreaterThanOrEqual(0); // sem dinheiro, a compra fracassa em vez de ficar negativa
    }
    // na obra: a verdade do mistério ("quem pagou o assassino") é um contrato pago no núcleo, oculto, com dinheiro conservado
    const o = M.escreverObra({ capitulos: 16, semente: 'mist', palavras: 1000, leve: true }); const O = o.nucleoAPI;
    const c = O.eventos.find((e) => e.tipo === 'contratar'); expect(c).toBeTruthy(); expect(c.testemunhas).toEqual([]);
    expect(O.entidadePorId(O.estadoDe('A2', 'trabalha_para'))?.nome).toBe(o.personagens?.X?.nome ?? O.entidadePorId(O.entidade('pers:X')).nome);
    expect(O.estadoDe('X', 'dinheiro') + O.estadoDe('A2', 'dinheiro')).toBe(100);
  }, 120000);
  it('sistemas de poder declarativos por universo', () => {
    // cada pacote declara o sistema (recurso, máximo, operador) e o operador com custo, limite e fracasso
    for (const [u, op] of [['jujutsu', 'tecnica_amaldicoada'], ['ilhas-de-sal', 'tecnica_mare']]) {
      const pac = PACOTES[u]; expect(pac.acoes.sistema.operador).toBe(op); expect(M.validarPacote(pac)).toEqual([]);
      const N = M.criarNucleo({ personagens: { G: { nome: 'G' } } }); M.instalarAcoes(N, { pacote: pac });
      N.emitir('mudar_estado', { objeto: N.entidade('pers:G'), atributo: 'energia', valor: 20 });
      expect(M.executarAcao(N, op, { agente: 'G', tema: 't', custo: 14 }, { pacote: pac }).ok).toBe(true); expect(N.estadoDe('G', 'energia')).toBe(6);
      const r = M.executarAcao(N, op, { agente: 'G', tema: 't', custo: 14 }, { pacote: pac }); expect(r.ok).toBe(false); // limite: sem energia, fracassa
      expect(N.estadoDe('G', 'energia')).toBe(6); // o fracasso não gasta; aplica o efeito de fracasso do sistema
      if (u === 'jujutsu') expect(N.fisicoDe(N.entidade('pers:G')).ferido).toBe(true); else expect(N.estadoDe('G', 'cansaco')).toBe(1);
    }
    // na obra, a técnica usada em combate passa pelo operador do sistema do universo e a energia do núcleo cai pelo custo
    const o = M.escreverObra({ capitulos: 14, semente: 'luta', universo: 'ilhas-de-sal', palavras: 1200 }); const N = o.nucleoAPI;
    const ev = N.eventos.filter((e) => e.tipo === 'tecnica_mare'); expect(ev.length).toBeGreaterThan(0);
    const tecs = PACOTES['ilhas-de-sal'].poderes.tecnicas.G; for (const e of ev) expect(e.papeis.custo).toBe(tecs.find((t) => t.nome === e.papeis.tema).custo);
  }, 120000);
  it('níveis de detalhe da simulação', () => {
    // detalhado: dois dias, com rotina (comer e dormir) e cura do ferimento grave dia a dia
    const novo = () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); M.instalarAcoes(N); M.executarAcao(N, 'ferir_gravemente', { agente: 'A', paciente: 'B', grau: 2 }); return N; };
    const D = novo(); for (let d = 0; d < 3; d++) { M.executarAcao(D, 'passar_tempo', { agente: 'B', horas: 24 }); M.executarAcao(D, 'comer', { agente: 'B' }); M.executarAcao(D, 'dormir', { agente: 'B' }); }
    // agregado: fora de cena, uma emissão só quando volta
    const A = novo(); expect(M.reentrarEmCena(A, 'B', 10)).toBe(0); expect(M.reentrarEmCena(A, 'B', 10)).toBe(0); expect(M.reentrarEmCena(A, 'B', 13)).toBe(72);
    for (const k of ['gravidade', 'fome', 'sono']) expect(A.estadoDe('B', k) ?? 0, k).toBe(D.estadoDe('B', k) ?? 0); // sem registro = 0
    expect(A.fisicoDe(A.entidade('pers:B')).ferido).toBe(D.fisicoDe(D.entidade('pers:B')).ferido);
    // na obra: cada personagem que volta à cena recebe o tempo que passou longe, uma vez
    const o = M.escreverObra({ capitulos: 6, semente: 'lod', palavras: 1200 }); const ev = o.nucleoAPI.eventos.filter((e) => e.tipo === 'viver_fora_de_cena');
    expect(ev.some((e) => e.papeis.horas > 0)).toBe(true);
    const porQuemDia = new Set(ev.map((e) => e.papeis.agente + '@' + e.papeis.dia)); expect(porQuemDia.size).toBe(ev.length);
  }, 120000);
  it('cosmologia e dimensões (regras por universo)', () => {
    for (const [u, lei] of [['jujutsu', 'morte_definitiva'], ['ilhas-de-sal', 'afogados_voltam_assombracoes']]) {
      const N = M.criarNucleo({ personagens: { A: { nome: 'A' }, B: { nome: 'B' } } }); M.instalarAcoes(N, { pacote: PACOTES[u] });
      N.emitir('morrer', { paciente: 'B' });
      const r = M.executarAcao(N, 'ressuscitar', { agente: 'A', paciente: 'B' }, { tentativa: false, pacote: PACOTES[u] }); expect(r.ok).toBe(false); // a lei recusa
      expect(N.fisicoDe(N.entidade('pers:B')).vivo).toBe(false); expect(N.previa('ressuscitar', { agente: 'A', paciente: 'B' })).toContain('lei');
    }
    // sem a lei (núcleo genérico), o operador existe e pode dar certo
    const L = M.criarNucleo({ personagens: { A: { nome: 'A' }, B: { nome: 'B' } } }); M.instalarAcoes(L); L.emitir('morrer', { paciente: 'B' });
    expect(M.executarAcao(L, 'ressuscitar', { agente: 'A', paciente: 'B' }).ok).toBe(true);
    // exigência da lei: domínio só com reserva de energia
    const J = M.criarNucleo({ personagens: { G: { nome: 'G' } } }); M.instalarAcoes(J, { pacote: PACOTES.jujutsu }); for (let i = 0; i < 8; i++) M.executarAcao(J, 'estudar', { agente: 'G', tema: 'x' });
    expect(J.previa('expandir_dominio', { agente: 'G', tema: 'x' })).toContain('minimo');
    J.emitir('mudar_estado', { objeto: J.entidade('pers:G'), atributo: 'energia', valor: 80 }); expect(J.previa('expandir_dominio', { agente: 'G', tema: 'x' })).toEqual([]);
    // pacote com lei inválida é recusado
    const ruim = { ...PACOTES.jujutsu, acoes: { ...PACOTES.jujutsu.acoes, leis: [{ id: 'x', proibe: ['voar'] }] } }; expect(M.validarPacote(ruim).map((e) => e.mensagem).join()).toMatch(/operador desconhecido: voar/);
  });
});
