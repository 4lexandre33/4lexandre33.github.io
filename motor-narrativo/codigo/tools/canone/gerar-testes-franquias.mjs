// Gera tests/ca/franquias-nucleo.test.js e franquias-aprofundamento.test.js com o nome literal de cada tarefa (a evidência do grafo procura o texto).
import { readFileSync, writeFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname; const FONTE = JSON.parse(readFileSync(R + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8'));
const q = (s) => JSON.stringify(s);
const cab = (fase) => `// Programa CA · fase ${fase}. Gerado por tools/canone/gerar-testes-franquias.mjs — não editar à mão.\n// Franquia ainda sem dados (ou abaixo do nível) fica como todo; o teste roda assim que a franquia chega ao nível.\nimport { describe, it } from 'vitest';\nimport { nucleoPronto, verificarNucleo, aprofundadoPronto, verificarAprofundado } from './verificar-franquia.js';\n`;
let D = cab('D (núcleo canônico por franquia)') + "describe('CA-D', () => {\n"; let E = cab('E (aprofundamento por franquia)') + "describe('CA-E', () => {\n";
FONTE.franquias.forEach((f, i) => { const k = String(i + 1).padStart(2, '0'); const td = FONTE.tarefas.find((t) => t.id === 'D' + k), te = FONTE.tarefas.find((t) => t.id === 'E' + k);
  D += `  (nucleoPronto(${q(f.id)}, ${f.personagensMinimos}) ? it : it.todo)(${q(`CA-D${k} ${td.aceite}`)}, () => verificarNucleo(${q(f.id)}, ${f.personagensMinimos}), 120000);\n`;
  E += `  (aprofundadoPronto(${q(f.id)}, ${f.personagensMinimos}) ? it : it.todo)(${q(`CA-E${k} ${te.aceite}`)}, () => verificarAprofundado(${q(f.id)}, ${f.personagensMinimos}), 120000);\n`; });
writeFileSync(R + 'tests/ca/franquias-nucleo.test.js', D + '});\n'); writeFileSync(R + 'tests/ca/franquias-aprofundamento.test.js', E + '});\n'); console.log('ok');
