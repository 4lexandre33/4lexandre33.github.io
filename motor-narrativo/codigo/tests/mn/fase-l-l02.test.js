// Programa MN · MN-L02 e MN-B10 (um só caminho de opções; cota com diagnóstico)
import { describe, it, expect } from 'vitest';
import { mkdtempSync, readFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { execFileSync } from 'node:child_process';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

const CAPS = { site: { indexedDB: true, modelo: false }, worker: { opfs: true }, modelo: { indexedDB: true, modelo: true }, cli: { fs: true, sqlite: true } };

describe('MN-L02', () => {
  it('MN-L02 UI, CLI e Worker informam backend, limites e opções ignoradas, nenhuma perda silenciosa', () => {
    const pedidas = { universo: 'jujutsu', capitulos: 400, palavras: 800, semente: 's', limites: { rodadasRevisao: 2 }, usarModelo: true, corDoFundo: 'azul', fidelidadeCanonica: 0.7 };
    const r = Object.fromEntries(Object.keys(CAPS).map((a) => [a, M.negociarOpcoes(pedidas, { ambiente: a, capacidades: CAPS[a] })]));
    expect(Object.fromEntries(Object.entries(r).map(([a, x]) => [a, x.backend]))).toEqual({ site: 'indexeddb', worker: 'opfs', modelo: 'indexeddb', cli: 'sqlite' });
    // nenhuma perda silenciosa: cada chave pedida está nas efetivas ou nas ignoradas, com motivo
    for (const [a, x] of Object.entries(r)) for (const k of Object.keys(pedidas)) expect(k in x.opcoes || x.ignoradas.some((i) => i.opcao === k && i.motivo), `${a}:${k}`).toBe(true);
    expect(r.site.ignoradas.map((i) => i.opcao).sort()).toEqual(['corDoFundo', 'usarModelo']); expect(r.worker.ignoradas.find((i) => i.opcao === 'usarModelo').motivo).toMatch(/worker não roda/);
    expect(r.modelo.opcoes.usarModelo).toBe(true); expect(r.modelo.ignoradas.map((i) => i.opcao)).toEqual(['corDoFundo']);
    // o ajuste de obra longa do navegador (antes silencioso) aparece; a CLI não ajusta
    expect(r.site.ajustes.map((a) => a.opcao)).toEqual(['leve', 'limites.historicoEmMemoria']); expect(r.site.limites.historicoEmMemoria).toBe(20); expect(r.cli.ajustes).toEqual([]); expect(r.cli.limites.historicoEmMemoria).toBe(0);
    expect(r.cli.limites.rodadasRevisao).toBe(2); // limites validados chegam a todos
    // sem armazenamento no ambiente: a janela de memória é desligada e isso é dito
    const semArm = M.negociarOpcoes(pedidas, { ambiente: 'worker', capacidades: {} }); expect(semArm.backend).toBe('memoria'); expect(semArm.ajustes.at(-1).motivo).toMatch(/sem armazenamento/);
    // limite inválido é erro, não opção ignorada; ambiente desconhecido é recusado
    expect(M.negociarOpcoes({ limites: { larguraFeixe: 999 } }, { ambiente: 'cli' }).erros[0]).toMatch(/larguraFeixe/); expect(() => M.negociarOpcoes({}, { ambiente: 'geladeira' })).toThrow(/ambiente desconhecido/);
    // CLI de verdade: o manifesto registra ambiente, backend, limites, ignoradas e ajustes
    const d = mkdtempSync(join(tmpdir(), 'mn-l02-')); execFileSync(process.execPath, ['--no-warnings', 'tools/gerar.mjs', '--saida', d, '--capitulos', '1', '--palavras', '400', '--limites', '{"rodadasRevisao":1}'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const man = JSON.parse(readFileSync(join(d, 'manifesto.json'), 'utf8')); expect(man.ambiente).toMatchObject({ nome: 'cli', backend: 'sqlite', limites: { rodadasRevisao: 1 }, ignoradas: [], ajustes: [] });
    // o site usa o mesmo caminho (montado no pacote do navegador)
    const site = readFileSync(new URL('../../site/index.template.html', import.meta.url), 'utf8'); expect(site).toMatch(/M\.negociarOpcoes\(op, \{ ambiente: amb/);
  });
});

describe('MN-B10', () => {
  it('MN-B10 Pacote externo e limites iguais nos quatro caminhos, cota esgotada interrompe com diagnóstico', async () => {
    const pacote = pacoteMaresDeVidro(M); const pedidas = { pacote, universo: 'jujutsu', capitulos: 2, palavras: 500, semente: 'b10', limites: { rodadasRevisao: 1 }, fidelidadeCanonica: 0.9 };
    const r = Object.fromEntries(Object.keys(CAPS).map((a) => [a, M.negociarOpcoes(pedidas, { ambiente: a, capacidades: CAPS[a] })]));
    for (const x of Object.values(r)) { expect(x.opcoes.pacote).toBe(pacote); expect(x.opcoes.universo).toBeUndefined(); expect(x.limites).toEqual(r.cli.limites); expect(x.opcoes.fidelidadeCanonica).toBe(0.9); expect(x.ignoradas.find((i) => i.opcao === 'universo').motivo).toMatch(/pacote manda/); }
    // o gerador recebe o pacote nos quatro caminhos (o modelo só acrescenta o modelo de linguagem) — e o texto sem modelo é igual entre site, worker e CLI
    const gerar = (o) => M.escreverObra(o); const sem = ['site', 'worker', 'cli'].map((a) => gerar(r[a].opcoes)); const com = gerar({ ...r.modelo.opcoes, modeloLinguagem: M.criarModeloNgramas() });
    for (const o of [...sem, com]) expect(o.universo?.id).toBe('mares-de-vidro');
    expect(new Set(sem.map((o) => o.capitulos.map((c) => c.texto).join('\n'))).size).toBe(1);
    // cota: o lote durável para no último lote bom, com diagnóstico
    const { gerarObra } = await import('../../engine/src/obra.js'); const dir = mkdtempSync(join(tmpdir(), 'mn-b10-')); const A0 = await M.armazenamentoSqlite(join(dir, 'obra.sqlite'));
    const op = { semente: 'b10', capitulos: 6, palavras: 500 }; const lote = (A) => M.gerarLoteDuravel(op, { A, dir, obra: 'o', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo });
    const c1 = M.comCota(A0, 1e9); await lote(c1); const usado = c1.usoDaCota().usados; const A = M.comCota(A0, Math.floor(usado * 1.5));
    await expect(lote(A)).rejects.toMatchObject({ codigo: 'COTA', diagnostico: { cota: Math.floor(usado * 1.5) } });
    expect((await M.lerManifesto(A0, 'o')).capitulosAte).toBe(2); // nada pela metade: o manifesto ficou no lote 1
    expect(M.negociarOpcoes({ capitulos: 1000, palavras: 3000 }, { ambiente: 'site', capacidades: { indexedDB: true, cotaBytes: 1e6 } }).avisos[0]).toMatch(/cota é 1000000/); await A0.fechar();
  }, 300000);
});
