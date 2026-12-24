/**
 * v5.43 · P11-F-01: calibração com prosa humana. Separa os trechos de Machado e os capítulos do motor em duas metades:
 * calibra os pesos da naturalidade numa metade e valida na outra (fora da amostra). Revê também os pesos das
 * dimensões naturalidade e diálogos pela separação humano × motor, e grava engine/src/dados/calibracao-humana.js.
 * Uso: node tools/calibrar-humano.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import * as M from '../engine/src/index.js';
import { avaliarQualidade, MEDIDAS } from '../engine/src/qualidade.js';
import { PESOS_CALIBRADOS } from '../engine/src/dados/calibracao.js';
const H = JSON.parse(readFileSync(new URL('../docs/desenvolvimento/validacao/prosa-humana.json', import.meta.url), 'utf8')).trechos.map((t) => t.texto);
const caps = (sems) => { const out = []; for (const s of sems) for (const c of M.gerarObra({ capitulos: 3, semente: s, palavras: 1000 })) out.push(c.texto); return out; };
const motorA = caps(['h1', 'h2', 'h3', 'h4']), motorB = caps(['h5', 'h6', 'h7', 'h8']);
const humA = H.filter((_, i) => i % 2 === 0), humB = H.filter((_, i) => i % 2 === 1);
const avaliar = (t, o = {}) => avaliarQualidade(t, { semCriticos: true, ...o });
const pesosAntigos = Object.fromEntries(Object.entries(MEDIDAS).map(([k, v]) => [k, v.peso]));
const A = M.calibrarComProsaHumana({ humanos: humA, motor: motorA, avaliar, pesosAntigos });
const validacao = { aucAntes: M.auc(humB.map((t) => avaliar(t).base), motorB.map((t) => avaliar(t).base)), aucDepois: M.auc(humB.map((t) => avaliar(t, { pesos: A.pesos }).base), motorB.map((t) => avaliar(t, { pesos: A.pesos }).base)) };
const fator = (a) => 0.5 + 1.5 * Math.max(0, 2 * a - 1);
const aucDialogo = A.dialogo.respondidas.auc; // a dimensão "diálogos" do motor pontua perguntas respondidas
const dimensoes = { naturalidade: +(PESOS_CALIBRADOS.naturalidade * fator(validacao.aucDepois)).toFixed(2), dialogos: +(PESOS_CALIBRADOS.dialogos * fator(aucDialogo)).toFixed(2) };
const saida = { versao: `h1 · ${humA.length}+${humB.length} trechos de Machado · ${motorA.length}+${motorB.length} capítulos do motor`, pesosNaturalidade: A.pesos, aucMedidas: A.aucMedidas, naturalidade: { calibracao: A.naturalidade, validacao }, dialogo: A.dialogo, pesosDimensoes: { antes: { naturalidade: PESOS_CALIBRADOS.naturalidade, dialogos: PESOS_CALIBRADOS.dialogos }, depois: dimensoes } };
writeFileSync(new URL('../engine/src/dados/calibracao-humana.js', import.meta.url), `// gerado por tools/calibrar-humano.mjs (P11-F-01): calibração com prosa humana (Machado de Assis, domínio público).\n// Não é usado por padrão: só quando os pesos são passados (avaliarQualidade(texto, { pesos: CALIBRACAO_HUMANA.pesosNaturalidade })).\nexport const CALIBRACAO_HUMANA = ${JSON.stringify(saida)};\n`);
console.log(JSON.stringify(saida, null, 1));
