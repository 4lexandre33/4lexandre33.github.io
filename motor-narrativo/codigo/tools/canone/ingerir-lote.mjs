// Ingere um lote JSON numa franquia (cria se não existe) e valida. Uso: node tools/canone/ingerir-lote.mjs <arquivo do lote> [--substituir]
// Os lotes de canone/lotes/*.py são a fonte de verdade das franquias escritas à mão: use --substituir para refazer depois de corrigir.
import { readFileSync, existsSync } from 'node:fs';
import { carregarFranquia, gravarFranquia, ingerir, validar, DIR_FRANQUIAS } from './lib-canone.mjs';
const lote = JSON.parse(readFileSync(process.argv[2], 'utf8')); const id = lote.franquia?.id; if (!id) { console.error('lote sem franquia.id'); process.exit(1); }
const substituir = process.argv.includes('--substituir'); /* o lote é a fonte de verdade: reconstrói a franquia do zero (correções que removem dados) */
const F = existsSync(DIR_FRANQUIAS + id + '/franquia.json') && !substituir ? carregarFranquia(id) : { franquia: null, cosmologia: { eras: [], planos: [], leis: [] } };
const r = ingerir(F, lote); const v = validar(F);
if (!v.ok && !process.argv.includes('--forcar')) { console.log(JSON.stringify({ ...r, erros: v.erros.slice(0, 30), total: v.erros.length })); process.exit(1); }
if (substituir) { const { rmSync } = await import('node:fs'); rmSync(DIR_FRANQUIAS + id, { recursive: true, force: true }); }
gravarFranquia(F); console.log(JSON.stringify({ id, ...r, avisos: v.avisos, contagem: v.contagem }));
