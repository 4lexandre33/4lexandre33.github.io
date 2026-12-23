// v5.30 · P12-B-01: os 15 operadores criativos da seção 105, sobre estruturas semânticas (situação = agente, ação, alvo,
// lugar, obstáculo, consequência). Cada operador gera uma situação nova e válida pelas regras do mundo.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { validarSituacao, novidade, PECAS } from '../../engine/src/criatividade.js';

const P = { G: { nome: 'Gojo', papel: 'protagonista' }, B: { nome: 'Shoko', papel: 'aliado', ferido: true }, A: { nome: 'Geto', papel: 'aliado' }, X: { nome: 'Toji', papel: 'antagonista' }, X2: { nome: 'Naoya', papel: 'antagonista' }, M: { nome: 'Yaga', papel: 'mentor' }, Z: { nome: 'Riko', papel: 'aliado', vivo: false } };
const U = { tecnicas: { G: [{ tipo: 'defesa' }, { tipo: 'percepcao' }], A: [{ tipo: 'defesa' }], B: [{ tipo: 'defesa' }] }, lugares: [{ nome: 'templo', amb: ['ruina'] }, { nome: 'pátio', amb: ['campo', 'escola'] }, { nome: 'rua', amb: ['rua'] }, { nome: 'casa', amb: ['casa', 'jardim'] }, { nome: 'mata', amb: ['mato'] }] };
const BASES = [
  { agente: 'G', acao: 'investigar', alvo: 'A', amb: 'ruina', obstaculo: 'o tempo é curto', consequencia: 'uma pista nova' },
  { agente: 'A', acao: 'proteger', alvo: 'X', amb: 'rua', obstaculo: 'o caminho está fechado', consequencia: 'um ferimento' },
];
const rndDe = (seed) => { let a = seed; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; };

describe('operadores criativos', () => {
  it('15 operadores criativos sobre estruturas semânticas', () => {
    expect(M.NOMES_OPERADORES_CRIATIVOS).toHaveLength(15);
    const gerados = {};
    for (const nome of M.NOMES_OPERADORES_CRIATIVOS) {
      for (const [i, b] of BASES.entries()) {
        const r = M.aplicarOperador(nome, b, { P, U, rnd: rndDe(11 + i) });
        if (!r) continue;
        // toda situação gerada é válida pelas regras do mundo e nova em relação à base
        expect(validarSituacao(r, { P, U, historico: [b] }), `${nome}`).toEqual([]); expect(novidade(r, [b], { P, U }), nome).toBeGreaterThan(0);
        expect(r.operador).toBe(nome); expect(r.base).toBeTruthy(); expect(r.resumo).toBeTruthy(); expect(P[r.agente].vivo).not.toBe(false);
        (gerados[nome] ||= []).push({ b, r });
      }
      expect(gerados[nome]?.length, `o operador ${nome} não gerou nada`).toBeGreaterThan(0);
    }
    const um = (n) => gerados[n][0];
    // inversão: os papéis se trocam e a ação vira a contrária
    { const { b, r } = um('inversao'); expect([r.agente, r.alvo]).toEqual([b.alvo, b.agente]); expect(r.acao).not.toBe(b.acao); }
    // analogia: outro ocupante com o mesmo papel; transferência estrutural: par novo com a mesma relação de papéis
    { const { b, r } = um('analogia'); expect(P[r.agente].papel).toBe(P[b.agente].papel); expect(r.alvo ? P[r.alvo].papel : null).toBe(b.alvo ? P[b.alvo].papel : null); expect([r.agente, r.alvo]).not.toEqual([b.agente, b.alvo]); }
    { const { b, r } = um('transferencia'); expect(r.agente).not.toBe(b.agente); expect(r.alvo).not.toBe(b.alvo); expect([P[r.agente].papel, P[r.alvo].papel]).toEqual([P[b.agente].papel, P[b.alvo].papel]); expect([r.acao, r.obstaculo, r.consequencia]).toEqual([b.acao, b.obstaculo, b.consequencia]); }
    // transformação muda a ação; recontextualização muda só o lugar (onde a ação cabe); generalização tira o alvo
    { const { b, r } = um('transformacao'); expect(r.acao).not.toBe(b.acao); expect(r.agente).toBe(b.agente); }
    { const { b, r } = um('recontextualizacao'); expect(r.acao).toBe(b.acao); expect(r.amb).not.toBe(b.amb); expect(PECAS.acoes[r.acao].lugar).toContain(r.amb); }
    { const { r } = um('generalizacao'); expect(r.alvo).toBeNull(); }
    // conflito: o alvo é do lado oposto; especialização: o obstáculo ganha um responsável concreto
    { const { b, r } = um('conflito'); expect(r.alvo).not.toBe(b.alvo); expect(['antagonista', 'rival']).toContain(P[r.alvo].papel); }
    { const { r } = um('especializacao'); expect(P[r.responsavel]).toBeTruthy(); expect(r.obstaculo).toContain(P[r.responsavel].nome); }
    // escalada sobe a gravidade; complicação soma um segundo obstáculo; consequência nasce da consequência da base
    { const { b, r } = um('escalada'); expect(r.escalou).toBe(true); expect([r.obstaculo, r.consequencia]).not.toEqual([b.obstaculo, b.consequencia]); }
    { const { b, r } = um('complicacao'); expect(r.obstaculo.startsWith(b.obstaculo + ', e ')).toBe(true); }
    { const { b, r } = um('consequencia'); expect(r.causa).toBe(b.consequencia); expect(r.consequencia).not.toBe(b.consequencia); }
    // síntese e combinação juntam duas estruturas; composição monta das peças; adaptação usa a técnica do agente
    { const { r } = um('combinacao'); expect(r.combinou).toHaveLength(2); expect(r.obstaculo).toMatch(/^por causa de /); }
    { const { b, r } = um('sintese'); expect(r.agente).toBe(b.agente); }
    { const { r } = um('composicao'); expect(PECAS.obstaculos).toContain(r.obstaculo); }
    { const { r } = um('adaptacao'); expect(PECAS.acoes[r.acao].precisa.every((t) => r.adaptadoA.includes(t))).toBe(true); }
    // o mundo manda: quem está morto não age, e a mesma semente dá a mesma situação
    expect(M.aplicarOperador('inversao', { ...BASES[0], alvo: 'Z' }, { P, U, rnd: rndDe(3) })).toBeNull();
    expect(M.aplicarOperador('complicacao', BASES[1], { P, U, rnd: rndDe(5) })).toEqual(M.aplicarOperador('complicacao', BASES[1], { P, U, rnd: rndDe(5) }));
    expect(() => M.aplicarOperador('teleporte', BASES[0], { P, U })).toThrow(/operador criativo desconhecido/);
  });
});
