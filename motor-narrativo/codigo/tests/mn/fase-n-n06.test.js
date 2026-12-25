// Programa MN · MN-N06 (inspetor por cena, personagem, objeto, relação e arco)
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import * as M from '../../engine/src/index.js';
const CLI = new URL('../../tools/mn/inspecionar.mjs', import.meta.url).pathname;

describe('MN-N06', () => {
  it('MN-N06 UI e CLI mostram origem, motivação, desfecho, efeitos e pendências, com visão de autor e de personagem', () => {
    const o = M.escreverObra({ universo: 'ilhas-de-sal', semente: 'n06', capitulos: 4, palavras: 500 }); const N = o.nucleoAPI; const arcos = o.arcosNarrativos.arcos;
    const evs = [...N.eventos]; const prot = evs.find((e) => e.agente)?.agente; const obj = evs.find((e) => e.tipo === 'pegar').papeis.objeto;
    const rel = evs.find((e) => e.tipo === 'mudar_relacao' && e.papeis?.paciente); const cena = evs.find((e) => e.tipo === 'resolver_cena').instante;
    const t0 = performance.now();
    const alvos = { personagem: prot, objeto: obj, relacao: `${rel.papeis.agente}|${rel.papeis.paciente}`, cena: `${cena.cap}:${cena.cena}`, arco: arcos.find((a) => a.dono === 'Brás')?.id ?? arcos[0].id };
    const rs = Object.fromEntries(Object.entries(alvos).map(([tipo, id]) => [tipo, M.inspecionar(N, { tipo, id, arcos })])); const ms = performance.now() - t0;
    for (const [tipo, r] of Object.entries(rs)) { expect(r, tipo).toMatchObject({ tipo, visao: 'autor', ocultos: 0 }); for (const k of ['origem', 'motivacao', 'desfecho', 'efeitos', 'pendencias']) expect(r[k], `${tipo}.${k}`).toBeDefined(); expect(r.eventos, tipo).toBeGreaterThan(0); expect(M.inspecaoEmLinhas(r)).toHaveLength(6); }
    expect(rs.objeto.desfecho.dono).toBeTruthy(); expect(rs.objeto.efeitos.porTipo.dono).toBeGreaterThan(0);
    expect(rs.relacao.desfecho.valores).toEqual(expect.any(Object)); expect(Object.keys(rs.relacao.desfecho.valores).length).toBeGreaterThan(0);
    expect(rs.cena.desfecho.resultado).toBeTruthy(); expect(rs.arco.motivacao.pergunta).toMatch(/\?$/); expect(rs.arco.pendencias.length).toBeGreaterThan(0);
    expect(rs.personagem.motivacao.intencoes.length).toBeGreaterThan(0); expect(rs.personagem.desfecho).toHaveProperty('vivo');
    expect(ms).toBeLessThan(2000);
    /* visão de personagem: só vê o que participou ou testemunhou; conta os ocultos sem revelá-los */
    const outro = evs.find((e) => e.agente && e.agente !== prot && e.tipo === 'mudar_relacao')?.agente;
    const v = M.inspecionar(N, { tipo: 'personagem', id: prot, visao: 'personagem', personagem: outro, arcos });
    expect(v.ocultos).toBeGreaterThan(0); expect(v.eventos + v.ocultos).toBe(rs.personagem.eventos); expect(v.desfecho).not.toHaveProperty('carrega'); /* o estado interno do outro não vaza */
    const visiveis = evs.filter((e) => (e.agente === prot || Object.values(e.papeis || {}).includes(prot)) && (e.agente === outro || Object.values(e.papeis || {}).includes(outro) || (e.testemunhas || []).includes(outro)));
    expect(v.eventos).toBe(visiveis.length);
    /* negativos: arco que o personagem não presenciou fica desconhecido; tipo inválido e visão sem personagem são recusados */
    const naoViu = arcos.map((a) => M.inspecionar(N, { tipo: 'arco', id: a.id, visao: 'personagem', personagem: prot, arcos })).find((r) => r.conhecido === false);
    expect(naoViu).toBeTruthy(); expect(naoViu).not.toHaveProperty('origem'); expect(M.inspecaoEmLinhas(naoViu)[0]).toMatch(/não presenciou/);
    expect(() => M.inspecionar(N, { tipo: 'lugar', id: 'x' })).toThrow(/desconhecido/); expect(() => M.inspecionar(N, { tipo: 'personagem', id: prot, visao: 'personagem' })).toThrow(/precisa de um personagem/);
    expect(() => M.inspecionar(N, { tipo: 'objeto', id: 'ent_99999' })).toThrow(/não encontrada/);
    /* nomes nos termos do universo: sem o vocabulário do piloto vazando nas respostas de Ilhas de Sal */
    const loc = arcos.map((a) => M.inspecionar(N, { tipo: 'arco', id: a.id, arcos, termos: o.adaptarTermos })); expect(JSON.stringify(loc)).not.toMatch(/Gojo|Jujutsu|Infinito/);
    expect(JSON.stringify(arcos.map((a) => M.inspecionar(N, { tipo: 'arco', id: a.id, arcos })))).toMatch(/Gojo/); /* sem adaptar, o núcleo guarda os termos do piloto (por isso o inspetor recebe termos) */
    /* CLI: as mesmas respostas, por nome */
    const nome = N.entidadePorId(prot).nome; const saida = execFileSync('node', [CLI, '--universo', 'ilhas-de-sal', '--semente', 'n06', '--capitulos', '4', '--palavras', '500', '--tipo', 'personagem', '--alvo', nome, '--json']).toString();
    const rc = JSON.parse(saida); expect(rc.alvo.id).toBe(prot); expect(rc.eventos).toBe(rs.personagem.eventos); expect(rc.pendencias).toEqual(M.inspecionar(N, { tipo: "personagem", id: prot, arcos, termos: o.adaptarTermos }).pendencias);
    const txt = execFileSync('node', [CLI, '--universo', 'ilhas-de-sal', '--semente', 'n06', '--capitulos', '4', '--palavras', '500', '--tipo', 'personagem', '--alvo', nome, '--visao', 'personagem', '--personagem', N.entidadePorId(outro).nome]).toString();
    expect(txt).toMatch(/visão de .*fora da visão/); expect(txt.split('\n').filter(Boolean)).toHaveLength(6);
  }, 240000);
});
