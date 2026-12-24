// Programa MN · fase L (execução local e orçamento de recursos)
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

const cli = (args) => { const r = execFileSync(process.execPath, ['--import', './tools/mn/sem-rede.mjs', 'tools/gerar.mjs', ...args], { encoding: 'utf8', env: { PATH: process.env.PATH }, stdio: ['ignore', 'pipe', 'pipe'] }); return r; };

describe('MN-L', () => {
  it('MN-L01 Gerar por CLI sem rede, GPU, WebGPU, credenciais ou pesos de modelos externos', () => {
    // piloto e um universo livre (pacote em arquivo), cada um num processo sem rede, sem subprocesso e sem GPU
    const d1 = mkdtempSync(join(tmpdir(), 'mn-l01-')); cli(['--saida', d1, '--capitulos', '2', '--palavras', '600', '--semente', 'l01']);
    const man = JSON.parse(readFileSync(join(d1, 'manifesto.json'), 'utf8')); expect(man.capitulos).toHaveLength(2);
    const direto = M.escreverObra({ semente: 'l01', capitulos: 2, palavras: 600, universo: 'jujutsu' });
    expect(man.capitulos.map((c) => c.hash)).toEqual(direto.observabilidade.hashes); // mesma obra da API, sem nada externo
    for (const c of man.capitulos) expect(readFileSync(join(d1, c.arquivo), 'utf8').length).toBeGreaterThan(500);
    const d2 = mkdtempSync(join(tmpdir(), 'mn-l01-')); const pac = join(d2, 'mares.json'); writeFileSync(pac, JSON.stringify(pacoteMaresDeVidro(M)));
    cli(['--saida', join(d2, 'obra'), '--pacote', pac, '--capitulos', '2', '--palavras', '600']);
    expect(JSON.parse(readFileSync(join(d2, 'obra', 'manifesto.json'), 'utf8')).capitulos).toHaveLength(2);
    // negativo: o bloqueio funciona (uma sonda de rede no mesmo perfil falha)
    expect(() => execFileSync(process.execPath, ['--import', './tools/mn/sem-rede.mjs', '-e', "require('node:http').get('http://x.invalid')"], { stdio: 'pipe', env: { PATH: process.env.PATH } })).toThrow(/perfil offline/);
    // o código do motor não chama rede nem traz pesos de modelos
    const src = new URL('../../engine/src/', import.meta.url).pathname; const arqs = readdirSync(src, { recursive: true });
    for (const f of arqs.filter((x) => x.endsWith('.js'))) expect(readFileSync(src + f, 'utf8'), f).not.toMatch(/\bfetch\(|XMLHttpRequest|new WebSocket|navigator\.gpu|from 'node:(https?|net|tls|dns)'/);
    expect(arqs.filter((x) => /\.(onnx|gguf|safetensors|pt)$/.test(x))).toEqual([]);
  }, 120000);
});

describe('MN-L03', () => {
  it('MN-L03 Relatório separa máquina real de referência, custo de estado, prosa, revisão e I/O', async () => {
    const { medir } = await import('../../tools/mn/medir-recursos.mjs');
    const r = await medir({ capitulos: 3, palavras: 800, semente: 'mn-l03-t' });
    expect(r.maquina.referencia).toBe(true); expect(r.maquina.nota).toMatch(/não vale como medida de outro computador/); expect(r.maquina.nucleos).toBeGreaterThan(0);
    for (const k of ['estadoEPlano', 'prosa', 'revisao', 'fecho', 'gravacao']) expect(r.etapasMs[k], k).toBeGreaterThanOrEqual(0);
    expect(r.etapasMs.prosa).toBeGreaterThan(0); expect(r.escrita.registros).toBeGreaterThan(0); expect(r.escrita.bytes).toBeGreaterThan(1000);
    for (const k of ['rssPico', 'heapPico', 'externaPico', 'buffersPico']) expect(r.memoriaMB[k], k).toBeGreaterThanOrEqual(0);
    expect(r.memoriaMB.rssPico).toBeGreaterThanOrEqual(r.memoriaMB.heapPico); expect(r.latenciaCapituloMs.p95).toBeGreaterThanOrEqual(r.latenciaCapituloMs.p50);
    expect(r.cpu.usuarioMs).toBeGreaterThan(0); expect(r.obra.palavrasGeradas).toBeGreaterThan(1500);
    // o relatório registrado na referência (5 × 5.000) existe e tem as mesmas seções
    const { readFileSync } = await import('node:fs'); const ref = JSON.parse(readFileSync('docs/desenvolvimento/mn/RECURSOS.json', 'utf8'));
    expect(Object.keys(ref)).toEqual(Object.keys(r)); expect(ref.obra).toMatchObject({ capitulos: 5, palavras: 5000 });
  }, 120000);
});
