// Gera os testes por franquia do programa CB: tests/cb/regras-do-mundo.test.js (fase R), franquias-nucleo.test.js (D) e
// franquias-aprofundamento.test.js (E), com o nome literal de cada tarefa (a evidência do grafo procura o texto).
import { readFileSync, writeFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname; const FONTE = JSON.parse(readFileSync(R + 'docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json', 'utf8'));
const q = (s) => JSON.stringify(s); const k2 = (i) => String(i + 1).padStart(2, '0');
const cab = (fase, imp) => `// Programa CB · fase ${fase}. Gerado por tools/canone/gerar-testes-cb.mjs — não editar à mão.\n// Franquia ainda sem dados (ou abaixo do nível) fica como todo; o teste roda assim que a franquia chega ao nível.\nimport { describe, it } from 'vitest';\nimport { ${imp} } from '../ca/verificar-franquia.js';\n`;
let Rr = cab('R (regras do mundo nas franquias do programa CA)', 'regrasProntas, verificarRegras') + "describe('CB-R', () => {\n";
FONTE.regrasEmFranquiasCA.forEach((id, i) => { const t = FONTE.tarefas.find((x) => x.id === 'R' + k2(i)); Rr += `  (regrasProntas(${q(id)}) ? it : it.todo)(${q(`CB-R${k2(i)} ${t.aceite}`)}, () => verificarRegras(${q(id)}), 120000);\n`; });
let D = cab('D (núcleo das franquias novas)', 'nucleoPronto, verificarNucleo, regrasProntas, verificarRegras') + "describe('CB-D', () => {\n"; let E = cab('E (aprofundamento das franquias novas)', 'aprofundadoPronto, verificarAprofundado') + "describe('CB-E', () => {\n";
FONTE.franquias.forEach((f, i) => { const td = FONTE.tarefas.find((t) => t.id === 'D' + k2(i)), te = FONTE.tarefas.find((t) => t.id === 'E' + k2(i));
  D += `  (nucleoPronto(${q(f.id)}, ${f.personagensMinimos}) && regrasProntas(${q(f.id)}) ? it : it.todo)(${q(`CB-D${k2(i)} ${td.aceite}`)}, () => { verificarNucleo(${q(f.id)}, ${f.personagensMinimos}); verificarRegras(${q(f.id)}); }, 120000);\n`;
  E += `  (aprofundadoPronto(${q(f.id)}, ${f.personagensMinimos}) ? it : it.todo)(${q(`CB-E${k2(i)} ${te.aceite}`)}, () => verificarAprofundado(${q(f.id)}, ${f.personagensMinimos}), 120000);\n`; });
writeFileSync(R + 'tests/cb/regras-do-mundo.test.js', Rr + '});\n'); writeFileSync(R + 'tests/cb/franquias-nucleo.test.js', D + '});\n'); writeFileSync(R + 'tests/cb/franquias-aprofundamento.test.js', E + '});\n'); console.log('ok');
