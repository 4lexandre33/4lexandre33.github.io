#!/usr/bin/env node
/**
 * MN-M08 · mede o custo de armazenamento com eventos completos (participantes, efeitos, causas tipadas, papéis),
 * índices (termos, causas, capítulo), anotações (textos FTS5 por evento) e ramos, em janelas crescentes. Para cada janela
 * grava de verdade num SQLite novo e mede o arquivo: bytes totais, bytes por evento e bytes MARGINAIS (o que a janela
 * acrescentou dividido pelos eventos novos), mais o tempo de gravação e de consulta exata. Nada é copiado de medições
 * antigas: tudo sai desta execução.
 *   node tools/mn/medir-escala.mjs --janelas 1000,5000,20000 [--ramos 2] [--anotar 1]
 */
import { mkdtempSync, statSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const janelas = a('janelas', '1000,5000,20000').split(',').map(Number); const ramos = +a('ramos', 2); const anotar = a('anotar', '1') === '1';
const arq = join(mkdtempSync(join(tmpdir(), 'mn-m08-')), 'o.sqlite'); let A = await M.armazenamentoSqlite(arq); let D = A.diario; await D.criarObra('o');
/* fechar faz o checkpoint do WAL no arquivo principal: a medida é do arquivo consolidado, não do diário de escrita */
const medir = async () => { await A.fechar(); const t = tamanho(); A = await M.armazenamentoSqlite(arq); D = A.diario; return t; };
const tamanho = () => { let t = 0; for (const s of ['', '-wal', '-shm']) { try { t += statSync(arq + s).size; } catch {} } return t; };
const evento = (n) => ({ id: 'e' + n, tipo: ['pegar', 'contar', 'mover', 'ferir'][n % 4], instante: { cap: Math.ceil(n / 10), cena: n % 5 }, participantes: [{ id: 'p' + (n % 97), papel: 'agente' }, { id: 'p' + ((n * 7) % 97), papel: 'paciente' }],
  papeis: { agente: 'p' + (n % 97), paciente: 'p' + ((n * 7) % 97), objeto: 'o' + (n % 53) }, causas: n > 1 ? [{ id: 'e' + (n - 1), tipo: 'efeito' }] : [], efeitos: [{ tipo: 'dono', sujeito: 'o' + (n % 53), objeto: 'p' + (n % 97) }, { tipo: 'sabe', sujeito: 'p' + (n % 97), objeto: 'fato' + (n % 211) }], intencao: 'cena ' + (n % 5) });
let n = 0; let bytesAnt = await medir(); const curva = [];
for (const alvo of janelas) { const t0 = performance.now(); while (n < alvo) { const lote = []; for (let i = 0; i < 2000 && n < alvo; i++) lote.push(evento(++n)); await D.anexar('o', 'principal', lote); if (anotar) for (const e of lote) await D.indexarTexto?.('o', 'principal', e.id, `${e.tipo} de ${e.papeis.agente} com ${e.papeis.objeto} na cena ${e.instante.cena}`); }
  const msGravar = Math.round(performance.now() - t0); const t1 = performance.now(); await D.porId('o', 'principal', 'e' + Math.ceil(alvo / 2)); await D.porTermo('o', 'principal', 'ent:p3'); const msConsulta = +(performance.now() - t1).toFixed(2);
  const b = await medir(); const novos = alvo - (curva.at(-1)?.eventos ?? 0); curva.push({ eventos: alvo, bytes: b, bytesPorEvento: Math.round(b / alvo), bytesMarginais: Math.round((b - bytesAnt) / novos), msGravar, msConsulta }); bytesAnt = b; }
for (let r = 1; r < ramos; r++) { await D.criarRamo('o', 'ramo' + r, { pai: 'principal', divergencia: Math.floor(n / 2) }); const extra = []; for (let i = 0; i < 1000; i++) extra.push({ ...evento(n + i + 1), id: `r${r}e${i}`, causas: [] }); await D.anexar('o', 'ramo' + r, extra); }
const comRamos = await medir(); await A.fechar();
console.log(JSON.stringify({ arquivo: 'sqlite', anotacoes: anotar, curva, ramos: { quantos: ramos, eventosPorRamo: 1000, bytesMarginaisDosRamos: Math.round((comRamos - bytesAnt) / Math.max(1, (ramos - 1) * 1000)) } }));
