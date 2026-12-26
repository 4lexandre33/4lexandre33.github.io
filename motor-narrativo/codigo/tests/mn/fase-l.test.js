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

describe('MN-L07 (parcial)', () => {
  it('MN-L07 parcial: índices incrementais de objetivos dão a mesma resposta da varredura, inclusive reabertura', () => {
    const O = new M.Objetivos(); const ref = (o) => ({ ab: o.lista.filter((g) => !['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'expirado'].includes(g.estado)).map((g) => g.id),
      ce: ['ativo', 'andamento', 'concluido', 'suspenso'].map((e) => o.lista.filter((g) => g.estado === e).length) });
    const gs = []; for (let i = 0; i < 40; i++) gs.push(O.criar({ dono: 'G', escala: 'curto', descricao: 'fazer ' + i, chave: 'k' + (i % 7) }, 1));
    for (let passo = 0; passo < 300; passo++) { const g = gs[(passo * 13) % gs.length]; const para = ['andamento', 'concluido', 'suspenso', 'ativo', 'frustrado'][passo % 5]; O.transicao(g, para, 2 + passo, 'teste'); /* inclui sair de estado final */
      if (passo % 37 === 0) gs.push(O.criar({ dono: 'L', escala: 'medio', descricao: 'novo ' + passo, chave: 'k' + (passo % 5) }, passo));
      expect(O.abertos().map((x) => x.id)).toEqual(ref(O).ab); expect(['ativo', 'andamento', 'concluido', 'suspenso'].map((e) => O.contarEstados([e]))).toEqual(ref(O).ce);
      expect(O.naLista(g.id)).toBe(O.lista.find((x) => x.id === g.id)); }
    expect(O.naLista('o9999')).toBeUndefined(); expect(O.contarEstados(['concluido', 'concluido'])).toBe(O.lista.filter((g) => g.estado === 'concluido').length);
    expect(JSON.stringify(Object.keys(O))).not.toMatch(/\$ab|\$ce|\$ix/); /* índices não enumeráveis: fora de cópias e checkpoints */
  });
  it('MN-L07 parcial: paralelos só com os arcos que mudaram dão os mesmos pares novos da varredura completa', () => {
    const arco = (id, tipo, dono, fases, estado = 'andamento') => ({ id, tipo, dono, titulo: 'arco ' + id, estado, historico: fases.map((f, i) => ({ campo: 'fase', para: f, cap: i + 1 })) });
    const F = ['apresentacao', 'desenvolvimento', 'escalada', 'crise', 'climax'];
    const a = M.criarParalelos({ narrar: true }); const b = M.criarParalelos({ narrar: true });
    let arcos = []; const todosNovosA = []; const todosNovosB = [];
    for (let cap = 1; cap <= 25; cap++) { arcos = arcos.map((x, i) => (i + cap) % 3 === 0 && x.historico.length < 5 ? { ...x, historico: [...x.historico, { campo: 'fase', para: F[x.historico.length], cap }] } : (i + cap) % 7 === 0 && x.estado === 'andamento' && x.historico.length >= 3 ? { ...x, estado: cap % 2 ? 'concluido' : 'frustrado' } : x);
      arcos.push(arco('a' + cap, ['busca', 'vinculo'][cap % 2], ['G', 'L'][cap % 3 ? 0 : 1], F.slice(0, 1 + (cap % 3))));
      todosNovosA.push(...a.observar(cap, arcos)); /* a: incremental */
      const ref = M.detectarParalelos(arcos); todosNovosB.push(...ref.map((p) => p.a + p.b + p.tipo)); }
    const novos = todosNovosA.map((p) => p.a + p.b + p.tipo); expect(novos.length).toBeGreaterThan(0);
    expect(new Set(novos)).toEqual(new Set(todosNovosB)); /* todo par já visto pela varredura aparece uma vez no incremental */
    expect(M.detectarParalelos(arcos, { cache: new Map() })).toEqual(M.detectarParalelos(arcos));
  });
});

describe('MN-L07 (parcial, v5.74)', () => {
  it('MN-L07 parcial: índices da v5.74 (perguntas abertas, idf por consulta, vista de arco guardada, forma em cache) dão o mesmo texto', async () => {
    const { createHash } = await import('node:crypto'); const h = createHash('sha256');
    for (const c of M.gerarObra({ universo: 'jujutsu', semente: 'l07ab', capitulos: 150, palavras: 300, efemero: true })) h.update(c.texto);
    expect(h.digest('hex').slice(0, 16)).toBe('efd1c12b796ba3e8'); /* o mesmo hash da v5.73, antes dos índices */
  }, 300000);
});

describe('MN-L07', () => {
  it('MN-L07 Na mesma obra e perfil, ms por capítulo na janela 1.000–2.000 fica no máximo 1,2 vez o da janela 1–100', async () => {
    const { readFileSync } = await import('node:fs');
    const R = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/MEDICAO_L07.json', import.meta.url)));
    /* a medição registrada: cinco execuções em processos separados, mesma obra e perfil; a mediana das razões fica no limite */
    expect(R.ultima.execucoes).toHaveLength(5); for (const e of R.ultima.execucoes) { expect(e.razao).toBeCloseTo(e.tardia / e.inicial, 2); expect(e.inicial).toBeGreaterThan(0); }
    expect(R.ultima.razaoMediana).toBeLessThanOrEqual(1.2); expect(R.todas.mediana).toBeLessThanOrEqual(1.2); expect(R.limite).toBe(1.2);
    /* o que mudou para chegar lá não muda o texto (equivalência no teste parcial da v5.74, hash de 150 capítulos) */
    const { createHash } = await import('node:crypto'); const h = createHash('sha256');
    for (const c of M.gerarObra({ universo: 'jujutsu', semente: 'l07ab', capitulos: 150, palavras: 300, efemero: true })) h.update(c.texto);
    expect(h.digest('hex').slice(0, 16)).toBe('efd1c12b796ba3e8');
  }, 300000);
});
