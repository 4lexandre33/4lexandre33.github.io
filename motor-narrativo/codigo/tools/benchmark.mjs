/**
 * Fase 7 · benchmark versionado: mesmas sementes, mesmo avaliador (novo, antigo, pontuação multidimensional com pesos
 * iniciais e calibrados, críticos por mil palavras, violações duras, tempo). Grava docs/benchmarks/<rotulo>.json.
 * Uso: node tools/benchmark.mjs v3.5 [experimento-json]   (v3.4 = '{"semRevisao":true,"semCritica":true}')
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import * as Q from '../engine/src/index.js';
const [, , ROT = 'v3.5', EXP = '{}'] = process.argv;
const SEM = (process.env.SEM || 'p,gojo,auditoria,s4').split(','); const CAPS = +(process.env.CAPS || 10);
const r = { nova: [], antiga: [], ini: [], cal: [], dims: {}, crit: 0, duras: 0, gram: 0, pal: 0, ms: 0, porCritico: {} };
for (const s of SEM) {
  const t = Date.now(); const o = Q.escreverObra({ capitulos: CAPS, semente: s, experimento: JSON.parse(EXP) }); r.ms += Date.now() - t;
  for (const c of o.capitulos) {
    const ocs = Q.criticarCapitulo(c, {}); r.pal += c.palavras; r.crit += ocs.length; r.duras += ocs.filter((x) => x.dura).length; r.gram += ocs.filter((x) => /gramatical|sintatico|morfologico/.test(x.critico)).length;
    for (const x of ocs) r.porCritico[x.critico] = (r.porCritico[x.critico] || 0) + 1;
    r.nova.push(Q.avaliarQualidade(c.texto).nota); r.antiga.push(Q.avaliarQualidade(c.texto, { semCriticos: true }).nota);
    const pi = Q.pontuarCapitulo(c, { ocorrencias: ocs, pesos: Q.PESOS_INICIAIS }); r.ini.push(pi.total); r.cal.push(Q.pontuarCapitulo(c, { ocorrencias: ocs, pesos: Q.PESOS_CALIBRADOS || Q.PESOS_INICIAIS }).total);
    for (const [d, v] of Object.entries(pi.dimensoes)) (r.dims[d] ||= []).push(v.nota);
  }
}
const med = (a) => +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2);
const saida = { rotulo: ROT, versaoMotor: Q.VERSAO || null, data: new Date().toISOString().slice(0, 10), sementes: SEM, capitulosPorSemente: CAPS, experimento: JSON.parse(EXP), calibracao: Q.VERSAO_CALIBRACAO,
  notaNova: med(r.nova), notaAvaliadorAntigo: med(r.antiga), multidimensionalPesosIniciais: med(r.ini), multidimensionalPesosCalibrados: med(r.cal), capitulosAbaixoDe80: r.nova.filter((x) => x < 80).length,
  dimensoes: Object.fromEntries(Object.entries(r.dims).map(([d, v]) => [d, med(v)])), criticasPorMilPalavras: +(1000 * r.crit / r.pal).toFixed(2), gramaticaisPorMilPalavras: +(1000 * r.gram / r.pal).toFixed(3),
  violacoesDuras: r.duras, ocorrenciasPorCritico: r.porCritico, palavras: r.pal, msPor10Capitulos: Math.round(r.ms / (r.nova.length / 10)) };
mkdirSync(new URL('../docs/benchmarks/', import.meta.url), { recursive: true });
writeFileSync(new URL(`../docs/benchmarks/${ROT}.json`, import.meta.url), JSON.stringify(saida, null, 2) + '\n');
console.log(JSON.stringify(saida));
