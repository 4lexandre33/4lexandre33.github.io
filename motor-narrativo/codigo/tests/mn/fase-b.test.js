// Programa MN · fase B (persistência recuperável)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { readdirSync, readFileSync } from 'node:fs';
const pacoteDe = (u) => Object.fromEntries(readdirSync(`universos/${u}`).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(`universos/${u}/${f}`, 'utf8'))]));

const falhaEm = (colecao, chave) => { const A = M.armazenamentoMemoria(); const put = A.put.bind(A); return { ...A, get: A.get.bind(A), put: async (c, k, v) => { if (c === colecao && k === chave) throw new Error('disco recusou (teste)'); return put(c, k, v); } }; };

describe('MN-B', () => {
  it('MN-B01 Com janela 1 e sem destino, conservar texto ou recusar antes do capítulo 1', () => {
    // sem destino: recusa antes de gerar qualquer capítulo, com mensagem que diz o que fazer
    const it0 = M.gerarObra({ semente: 'mn-b01', capitulos: 3, palavras: 600, limites: { capitulosEmMemoria: 1 } });
    expect(() => it0.next()).toThrow(/capitulosEmMemoria=1.*arquivar.*armazenamento.*efemero/s);
    // com destino: o texto que sai da RAM chega inteiro ao destino, com o mesmo hash da obra
    const arquivados = []; const o = M.escreverObra({ semente: 'mn-b01', capitulos: 3, palavras: 600, limites: { capitulosEmMemoria: 1 }, arquivar: (c) => arquivados.push(c) });
    expect(arquivados.map((c) => c.numero)).toEqual([1, 2]);
    for (const c of arquivados) { expect(c.texto.length).toBeGreaterThan(500); expect(M.hashTexto(c.texto)).toBe(o.observabilidade.hashes[c.numero - 1]); }
    // efêmero explícito: quem chama guarda o texto de cada capítulo recebido
    const recebidos = []; for (const c of M.gerarObra({ semente: 'mn-b01', capitulos: 3, palavras: 600, efemero: true, limites: { capitulosEmMemoria: 1 } })) recebidos.push(c.texto);
    expect(recebidos.map(M.hashTexto)).toEqual(o.observabilidade.hashes);
  }, 240000);
  it('MN-B02 Falha no put impede avanço do manifesto e identifica coleção e chave', async () => {
    const op = { semente: 'mn-b02', capitulos: 4, palavras: 600, limites: { capitulosEmMemoria: 1 } };
    // falha na escrita do capítulo 1: o lote não devolve salvo para o próximo e o erro nomeia coleção e chave
    const e = await M.gerarLote(op, { tamanho: 2, armazenamento: falhaEm('capitulos', '000000001'), ceder: false }).then(() => null, (x) => x);
    expect(e).toBeInstanceOf(Error); expect(e.message).toMatch(/capitulos\/000000001/); expect(e.falhas[0]).toMatchObject({ colecao: 'capitulos', chave: '000000001' });
    // sem falha, o mesmo lote avança até o capítulo 2
    const ok = await M.gerarLote(op, { tamanho: 2, armazenamento: M.armazenamentoMemoria(), ceder: false });
    expect(ok.ate).toBe(2); expect(ok.salvo.capitulosGerados).toBe(2);
    // a obra inteira: persistir() rejeita quando uma escrita falhou
    const o = M.escreverObra({ ...op, capitulos: 3, armazenamento: falhaEm('capitulos', '000000002') });
    await expect(o.persistir()).rejects.toThrow(/capitulos\/000000002/);
  }, 240000);
});

describe('MN-B03', () => {
  it('MN-B03 Troca de semente, alvo ou pacote exige nova ramificação ou recusa legível', () => {
    const op = { semente: 'mn-b03', capitulos: 4, palavras: 600 }; let ck;
    const a = M.escreverObra({ ...op, checkpointACada: 2, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
    expect(ck.meta.manifesto).toMatchObject({ ramo: 'principal', semente: 'mn-b03', palavras: 600, universo: 'jujutsu' });
    // mesma configuração: retoma e reproduz
    expect(M.escreverObra({ ...op, retomar: ck }).observabilidade.hashes.slice(2)).toEqual(a.observabilidade.hashes.slice(2));
    // outra semente, outro alvo, outro universo, outro pacote: recusa que diz o campo, o antigo e o pedido
    const recusa = (o) => { try { M.escreverObra({ ...op, ...o, retomar: ck }); return null; } catch (e) { return e; } };
    for (const [o, campo, rx] of [[{ semente: 'x' }, 'semente', /semente "mn-b03" no checkpoint, "x" pedido/], [{ palavras: 900 }, 'palavras', /alvo de palavras 600/], [{ universo: 'ilhas-de-sal' }, 'universo', /universo "jujutsu"/], [{ pacote: pacoteDe('jujutsu') }, 'pacote', /pacote null no checkpoint/]]) {
      const e = recusa(o); expect(e, campo).toBeInstanceOf(Error); expect(e.motivo).toBe('manifesto'); expect(e.campos).toContain(campo); expect(e.message).toMatch(rx); expect(e.message).toMatch(/ramo novo/);
    }
    // declarar um ramo novo aceita a mudança e registra de onde ramificou
    const b = M.escreverObra({ ...op, semente: 'x', ramo: 'alternativo', retomar: ck });
    expect(b.observabilidade.ramificadoDe).toMatchObject({ ramo: 'principal', capitulo: 2, campos: ['semente'] });
  }, 240000);
});

describe('MN-B04', () => {
  it('MN-B04 Interromper antes e depois de cada gravação deixa exatamente último estado completo', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { spawnSync } = await import('node:child_process');
    const op = { semente: 'mn-b04', capitulos: 6, palavras: 600 }; const evRef = []; const ref = M.escreverObra({ ...op, aoEventosDoCapitulo: (n, evs) => evRef.push(evs.length) }); // referência contínua com o mesmo gancho
    expect(evRef).toHaveLength(6); const filho = (dir, queda) => spawnSync(process.execPath, ['--no-warnings', 'tools/mn/lote-filho.mjs', '--dir', dir, '--semente', op.semente, '--capitulos', '6', '--palavras', '600', '--tamanho', '2', ...(queda ? ['--queda', queda] : [])], { encoding: 'utf8' });
    const conferir = async (dir, ate) => { const A = await M.armazenamentoSqlite(join(dir, 'obra.sqlite')); const m = await M.lerManifesto(A, 'o');
      expect(m.capitulosAte).toBe(ate); expect(m.capitulos).toEqual(Array.from({ length: ate }, (_, i) => i + 1));
      for (let n = 1; n <= 6; n++) { const c = await A.get('capitulos', `o@principal:${String(n).padStart(9, '0')}`); if (n <= ate) expect(M.hashTexto(c.texto), `cap ${n}`).toBe(ref.observabilidade.hashes[n - 1]); else expect(c, `cap ${n}`).toBeUndefined(); }
      const evs = await A.diario.eventos('o', 'principal'); expect(evs.length).toBe(evRef.slice(0, ate).reduce((x, y) => x + y, 0)); expect(new Set(evs.map((e) => e.id)).size).toBe(evs.length); expect(evs.map((e) => e.pos)).toEqual(evs.map((_, i) => i + 1));
      expect((await A.get('checkpoints', 'o@principal'))?.meta.capitulo ?? null).toBe(ate); await A.fechar(); }; /* desde a v5.55 (MN-B09) o último lote também grava checkpoint, para ampliar o horizonte depois */
    for (const etapa of M.ETAPAS_LOTE_GERADO) {
      const dir = mkdtempSync(join(tmpdir(), 'mn-b04-')); const r1 = filho(dir, `2:${etapa}`);
      expect(r1.signal, `${etapa}: ${r1.stderr}`).toBe('SIGKILL'); // o processo morreu de verdade nessa etapa
      await conferir(dir, etapa === 'confirmado' ? 4 : 2); // antes do commit: o lote 1 inteiro; depois do commit: o lote 2 inteiro
      const r2 = filho(dir); expect(r2.status, r2.stderr).toBe(0); await conferir(dir, 6); // retoma e termina com a mesma obra da geração contínua
    }
  }, 300000);
});

describe('MN-B05', () => {
  it('MN-B05 Reenviar lote não duplica eventos e dois escritores não sobrescrevem a mesma revisão', async () => {
    const { mkdtempSync, writeFileSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { spawn } = await import('node:child_process');
    const dir = mkdtempSync(join(tmpdir(), 'mn-b05-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite')); await A.diario.criarObra('o');
    const lote = (n, id) => ({ obra: 'o', capitulos: [{ numero: n, titulo: 'T', texto: 'cap ' + n }], eventos: [{ id, seq: n, instante: { cap: n } }] });
    const m1 = await M.gravarLoteDuravel(A, dir, { ...lote(1, 'ev_a'), revisaoBase: 0 });
    // reenvio do mesmo lote (a resposta se perdeu, o chamador manda de novo): nada é duplicado e a resposta é a mesma
    const m1b = await M.gravarLoteDuravel(A, dir, { ...lote(1, 'ev_a'), revisaoBase: 0 }); expect(m1b).toEqual(m1);
    expect((await A.diario.eventos('o', 'principal')).map((e) => e.id)).toEqual(['ev_a']);
    // outro lote sobre a mesma revisão base, com conteúdo diferente: conflito, nada gravado
    await expect(M.gravarLoteDuravel(A, dir, { ...lote(1, 'ev_x'), revisaoBase: 0 })).rejects.toMatchObject({ codigo: 'CONFLITO', esperada: 0, atual: 1 });
    const m2 = await M.gravarLoteDuravel(A, dir, { ...lote(2, 'ev_b'), revisaoBase: 1 }); expect(m2.revisao).toBe(2); await A.fechar();
    // dois processos escritores largam juntos sobre a revisão 2: exatamente um grava, o outro recebe CONFLITO
    const largada = join(dir, 'largada'); const corre = (tag) => new Promise((ok) => { const p = spawn(process.execPath, ['--no-warnings', 'tools/mn/escritor-filho.mjs', '--dir', dir, '--tag', tag, '--base', '2', '--largada', largada]); let out = ''; p.stdout.on('data', (d) => (out += d)); p.on('close', () => ok(JSON.parse(out.trim()))); });
    const ps = [corre('p1'), corre('p2')]; await new Promise((r) => setTimeout(r, 300)); writeFileSync(largada, 'já');
    const rs = await Promise.all(ps); expect(rs.filter((r) => r.ok).map((r) => r.revisao)).toEqual([3]); expect(rs.filter((r) => !r.ok).map((r) => r.codigo)).toEqual(['CONFLITO']);
    const B = await M.armazenamentoSqlite(join(dir, 'o.sqlite')); const m = await M.lerManifesto(B, 'o'); expect(m.revisao).toBe(3);
    const evs = (await B.diario.eventos('o', 'principal')).map((e) => e.id); expect(evs.slice(0, 2)).toEqual(['ev_a', 'ev_b']); expect(evs).toHaveLength(3); // um só vencedor no diário
    const vencedor = rs.findIndex((r) => r.ok) === 0 ? 'p1' : 'p2'; expect((await B.get('capitulos', 'o@principal:000000003')).texto).toBe('escrito por ' + vencedor); await B.fechar();
  }, 60000);
});

describe('MN-B06', () => {
  it('MN-B06 Com armazenamento lento aplicar contrapressão e não liberar páginas pendentes', async () => {
    const lento = (ms, falhar = null) => { const A = M.armazenamentoMemoria(); let voo = 0, max = 0; return { A: { ...A, get: A.get.bind(A), listar: A.listar.bind(A), async put(c, k, v) { voo++; max = Math.max(max, voo); try { await new Promise((r) => setTimeout(r, ms)); if (falhar && falhar(c, k)) throw new Error('disco recusou'); return await A.put(c, k, v); } finally { voo--; } } }, max: () => max }; };
    const op = { semente: 'mn-b06', capitulos: 8, palavras: 500, limites: { capitulosEmMemoria: 1 } };
    // contrapressão: com limite de fila, o lote espera; sem limite, a fila cresce com os capítulos
    const sem = lento(800); await M.gerarLote(op, { tamanho: 8, armazenamento: sem.A, limiteEscritas: 0 });
    const com = lento(800); await M.gerarLote(op, { tamanho: 8, armazenamento: com.A, limiteEscritas: 1 });
    expect(com.max()).toBeLessThan(sem.max()); expect(com.max()).toBeLessThanOrEqual(3);
    // páginas pendentes não saem da memória: a geração terminou, a escrita ainda não confirmou, e o texto continua lá
    const l = lento(60); const o = M.escreverObra({ ...op, capitulos: 3, armazenamento: l.A });
    const c1 = o.capitulos[0]; expect(c1.arquivado).toBe(true); expect(c1.pendente).toBe(true); expect(c1.texto.length).toBeGreaterThan(300);
    await o.persistir(); expect(c1.texto).toBe(''); expect(c1.pendente).toBeUndefined(); // confirmada a escrita, a página é liberada
    expect(M.hashTexto((await l.A.get('capitulos', '000000001')).texto)).toBe(o.observabilidade.hashes[0]);
    // escrita que falha: o texto continua na memória (nada se perde) e persistir rejeita
    const f = lento(10, (c, k) => c === 'capitulos' && k === '000000001'); const o2 = M.escreverObra({ ...op, capitulos: 3, armazenamento: f.A });
    await expect(o2.persistir()).rejects.toThrow(/capitulos\/000000001/); expect(o2.capitulos[0].texto.length).toBeGreaterThan(300); expect(o2.capitulos[0].pendente).toBe(true);
  }, 240000);
});

describe('MN-B07', () => {
  it('MN-B07 Consulta ao capítulo 1 após reinício encontra mesma origem que busca integral', async () => {
    const { mkdtempSync, writeFileSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { execFileSync } = await import('node:child_process');
    const dir = mkdtempSync(join(tmpdir(), 'mn-b07-')); const arq = join(dir, 'obra.frio'); const F = M.criarFrio(await M.baseFrioArquivo(arq), { paginaIndice: 16 }); const I = M.criarIndiceFrio(F, { bloco: 8 });
    const todos = []; M.escreverObra({ semente: 'mn-b07', capitulos: 6, palavras: 700, aoEventosDoCapitulo: (n, evs) => { for (const e of evs) { const x = M.eventoDoNucleo(e); x.efeitos = e.efeitos; x.agente = e.agente; I.indexar(x); todos.push(x); } } });
    expect(todos.length).toBeGreaterThan(200);
    writeFileSync(join(dir, 'estado.json'), JSON.stringify(M.exportarEstadoFrio(F, I))); F._estado(); // o processo de geração termina aqui
    // busca integral (varre todos os eventos, sem índice) para as mesmas perguntas
    const envolve = (e, ent) => I.termosDe(e).includes('ent:' + ent); const ents = [...new Set(todos.flatMap((e) => I.termosDe(e).filter((t) => t.startsWith('ent:')).map((t) => t.slice(4))))].slice(0, 12);
    const fatos = [...new Set(todos.flatMap((e) => I.termosDe(e).filter((t) => t.startsWith('fato:')).map((t) => t.slice(5))))].slice(0, 4);
    const consultas = [...ents.map((x) => ({ origem: x, op: { de: 1, ate: 1 } })), ...ents.slice(0, 4).map((x) => ({ entidade: x, de: 2, ate: 4 })), ...fatos.map((f) => ({ fato: f }))];
    const integral = consultas.map((q) => (q.origem ? todos.find((e) => e.instante.cap === 1 && envolve(e, q.origem))?.id ?? null : todos.filter((e) => (!q.entidade || envolve(e, q.entidade)) && (!q.fato || I.termosDe(e).includes('fato:' + q.fato)) && (q.de == null || (e.instante.cap >= q.de && e.instante.cap <= q.ate))).map((e) => e.id)));
    writeFileSync(join(dir, 'q.json'), JSON.stringify(consultas));
    const doOutroProcesso = JSON.parse(execFileSync(process.execPath, ['tools/mn/consulta-frio-filho.mjs', arq, join(dir, 'estado.json'), join(dir, 'q.json')], { encoding: 'utf8' }));
    expect(doOutroProcesso).toEqual(integral); // mesma origem e mesmos conjuntos, depois de reiniciar
    expect(integral.filter((x) => x).length).toBeGreaterThan(8); expect(integral.slice(0, ents.length).filter(Boolean).length).toBeGreaterThan(3); // perguntas com resposta de verdade
  }, 240000);
});

describe('MN-B08', () => {
  it('MN-B08 Apagar cache, importar e comparar textos, estado, promessas e sequência de sorteio', async () => {
    const { mkdtempSync, writeFileSync, rmSync, readFileSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { execFileSync } = await import('node:child_process'); const { gerarObra } = await import('../../engine/src/obra.js');
    const op = { semente: 'mn-b08', capitulos: 6, palavras: 600 }; const lote = (A, dir) => M.gerarLoteDuravel(op, { A, dir, obra: 'o', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo });
    // obra original: 4 de 6 capítulos e uma promessa aberta
    const d1 = mkdtempSync(join(tmpdir(), 'mn-b08a-')); const A = await M.armazenamentoSqlite(join(d1, 'obra.sqlite')); await lote(A, d1); await lote(A, d1);
    await M.abrirObrigacao(A.diario, 'o', 'principal', { id: 'prom-1', devedor: 'x', credor: 'y', objeto: 'z', cap: 4 });
    const b = await M.exportarBackup(A, d1, { obra: 'o' }); const arq = join(tmpdir(), `mn-b08-${process.pid}.json`); writeFileSync(arq, JSON.stringify(b));
    expect(b.registros.map((r) => r.colecao)).toEqual(expect.arrayContaining(['capitulos', 'checkpoints', 'manifestos'])); expect(b.eventos.length).toBeGreaterThan(50);
    // a original continua até o fim, sem backup no meio: é a referência
    let x; do { x = await lote(A, d1); } while (!x.fim); const ref = []; for (const k of await A.listar('capitulos', { prefixo: 'o@principal' })) ref.push(M.hashTexto((await A.get('capitulos', k)).texto)); const evRef = (await A.diario.eventos('o', 'principal')).length; await A.fechar();
    rmSync(d1, { recursive: true, force: true }); // apaga a pasta original inteira (banco, arquivos, cache)
    // processo limpo: restaura numa pasta nova e continua
    const d2 = mkdtempSync(join(tmpdir(), 'mn-b08b-')); const r = JSON.parse(execFileSync(process.execPath, ['--no-warnings', 'tools/mn/backup-filho.mjs', arq, d2, '6'], { encoding: 'utf8' }));
    expect(r.restaurado).toMatchObject({ obra: 'o', eventos: b.eventos.length }); expect(r.promessas).toEqual([['prom-1', 'exigivel']]);
    // textos (os 4 restaurados e os 2 gerados depois) e eventos iguais aos da original: a sequência de sorteio continuou do mesmo ponto
    expect(r.hashes).toEqual(ref); expect(r.eventos).toBe(evRef);
    // backup adulterado é recusado; restaurar por cima de obra existente também
    const ruim = JSON.parse(readFileSync(arq, 'utf8')); ruim.registros[0].valor.texto += ' (mexido)';
    const A3 = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-b08c-')), 'obra.sqlite')); await expect(M.restaurarBackup(ruim, A3, join(tmpdir(), 'mn-b08c-x'))).rejects.toMatchObject({ codigo: 'BACKUP_INVALIDO' });
    await M.restaurarBackup(b, A3, join(tmpdir(), `mn-b08c-${process.pid}`)); await expect(M.restaurarBackup(b, A3, join(tmpdir(), 'mn-b08c-y'))).rejects.toMatchObject({ codigo: 'EXISTE' }); await A3.fechar();
  }, 300000);
});

describe('MN-B09', () => {
  it('MN-B09 Estender 100 para 200 sem reescrever volume selado e preservar leitura do salvo antigo', async () => {
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { gerarObra } = await import('../../engine/src/obra.js');
    // escala reduzida (4 → 8 capítulos, mesma mecânica de 100 → 200): o volume 1 é a obra planejada inteira
    const ate = async (A, dir, capitulos, extra = {}) => { let x; do { x = await M.gerarLoteDuravel({ semente: 'mn-b09', capitulos, palavras: 500, ...extra }, { A, dir, obra: 'o', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo }); } while (!x.fim); };
    const hashes = async (A) => { const out = []; for (const k of await A.listar('capitulos', { prefixo: 'o@principal' })) out.push(M.hashTexto((await A.get('capitulos', k)).texto)); return out; };
    const dir = mkdtempSync(join(tmpdir(), 'mn-b09-')); const A = await M.armazenamentoSqlite(join(dir, 'obra.sqlite')); await ate(A, dir, 4);
    const vol1 = await hashes(A); expect(vol1).toHaveLength(4); const selo = await M.selarVolume(A, { obra: 'o', volume: 1, de: 1, ate: 4 }); expect(selo.impressao).toMatch(/^[0-9a-f]{32}$/);
    // sem declarar a ampliação, pedir 8 não continua (o checkpoint é de uma obra de 4)
    await expect(M.gerarLoteDuravel({ semente: 'mn-b09', capitulos: 8, palavras: 500 }, { A, dir, obra: 'o', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo })).rejects.toThrow(/obra com 4 capítulos; pedida com 8/);
    // ampliar o horizonte: continua do fim do volume 1 até o 8, sem tocar no volume selado
    await ate(A, dir, 8, { estenderHorizonte: true }); const tudo = await hashes(A); expect(tudo).toHaveLength(8); expect(tudo.slice(0, 4)).toEqual(vol1);
    expect(await M.conferirVolumes(A, { obra: 'o' })).toEqual([{ volume: 1, de: 1, ate: 4, intacto: true }]); expect((await M.lerManifesto(A, 'o')).capitulos).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    // regravar capítulo de volume selado é recusado
    await expect(M.gravarLoteDuravel(A, dir, { obra: 'o', capitulos: [{ numero: 2, texto: 'outro' }] })).rejects.toMatchObject({ codigo: 'SELADO' });
    // a ampliação é determinística: outra obra igual, ampliada do mesmo ponto, dá os mesmos capítulos 5–8
    const d2 = mkdtempSync(join(tmpdir(), 'mn-b09b-')); const A2 = await M.armazenamentoSqlite(join(d2, 'obra.sqlite')); await ate(A2, d2, 4); await ate(A2, d2, 8, { estenderHorizonte: true }); expect(await hashes(A2)).toEqual(tudo);
    // salvo antigo: manifesto do formato sem campo formato nem lista de capítulos é lido (migrado na leitura, sem reescrever)
    const antigo = { obra: 'velha', ramo: 'principal', revisao: 3, capitulosAte: 3, arquivos: [], checkpoint: false }; await A.put('manifestos', 'velha@principal', antigo);
    expect(await M.lerManifesto(A, 'velha')).toMatchObject({ formato: 2, capitulos: [1, 2, 3], migradoDe: 1, capitulosAte: 3 }); expect(await A.get('manifestos', 'velha@principal')).toEqual(antigo);
    await A.fechar(); await A2.fechar();
  }, 300000);
});
