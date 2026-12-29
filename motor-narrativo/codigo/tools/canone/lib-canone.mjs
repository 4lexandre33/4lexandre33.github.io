// CA-C02: carregar, gravar e ingerir franquias da base canônica (canone/franquias/<id>/<módulo>.json). Só Node.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { MODULOS_CANONE, listaDe, validarFranquia, FORMATO_CANONE } from '../../engine/src/canone-base.js';
import { catalogoPadrao } from '../../engine/src/gatilhos.js';
export const RAIZ = new URL('../../', import.meta.url).pathname;
export const DIR_FRANQUIAS = RAIZ + 'canone/franquias/';
const CHAVE = { arcos: 'arcos', eventos: 'eventos', personagens: 'personagens', lugares: 'lugares', organizacoes: 'organizacoes', sistemas: 'sistemas', especies: 'especies', itens: 'itens', glossario: 'termos', gatilhos: 'gatilhos', regras: 'regras', entradas: 'entradas' };
/** id estável a partir de um nome: minúsculas, sem acento, hífens. */
export const slug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** As 40 franquias do programa CA (fonte do grafo), para os testes e relatórios que são só desse programa. */
export const franquiasCA = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8')).franquias.map((f) => f.id);
export const franquiasCB = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json', 'utf8')).franquias.map((f) => f.id);
export const franquiasCD = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json', 'utf8')).franquias.map((f) => f.id);
export const franquiasCE = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista46.json', 'utf8')).franquias.map((f) => f.id);
export const existentesCE = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista46.json', 'utf8')).existentes;
export const existentesCD = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json', 'utf8')).existentes;
export const franquiasCC = () => JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Luta.json', 'utf8')).franquias.map((f) => f.id);
export function listarFranquias(dir = DIR_FRANQUIAS) { return existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(dir + d.name + '/franquia.json')).map((d) => d.name).sort() : []; }
export function carregarFranquia(id, dir = DIR_FRANQUIAS) {
  const base = dir + id + '/'; if (!existsSync(base + 'franquia.json')) throw new Error(`franquia ${id} não existe em ${dir}`);
  const F = {}; for (const m of MODULOS_CANONE) { const f = base + m + '.json'; F[m] = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : m === 'cosmologia' ? { eras: [], planos: [], leis: [] } : m === 'franquia' ? null : { [CHAVE[m]]: [] }; }
  return F;
}
export function gravarFranquia(F, dir = DIR_FRANQUIAS) {
  const base = dir + F.franquia.id + '/'; mkdirSync(base, { recursive: true });
  for (const m of MODULOS_CANONE) { const v = F[m]; if (!v) continue; if (m !== 'franquia' && m !== 'cosmologia' && !listaDe(F, m).length) continue; writeFileSync(base + m + '.json', JSON.stringify(v, null, 1) + '\n'); }
}
/** Junta dois registros do mesmo id: campos novos entram, listas somam sem repetir, fontes somam. */
function juntar(a, b) {
  const r = { ...a }; for (const [k, v] of Object.entries(b)) {
    if (Array.isArray(v) && Array.isArray(a[k])) { const s = new Set(a[k].map((x) => JSON.stringify(x))); r[k] = [...a[k], ...v.filter((x) => !s.has(JSON.stringify(x)))]; }
    else if (v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) r[k] = juntar(a[k], v);
    else if (v !== undefined) r[k] = v;
  } return r;
}
/**
 * Ingere um lote: { franquia?: {campos do manifesto}, fontes?: [...], cosmologia?: {eras, planos, leis}, <módulo>: [registros] }.
 * Registros sem id ganham slug do nome. `fontesPadrao` (ids) entra em quem não trouxe fonte. Repetir o lote não duplica.
 */
export function ingerir(F, lote, { fontesPadrao = null } = {}) {
  const rel = { novos: 0, atualizados: 0 };
  if (lote.franquia) F.franquia = juntar(F.franquia || { formato: FORMATO_CANONE, fontes: [], obras: [], continuidades: [], generos: [], tags: [] }, lote.franquia);
  for (const f of lote.fontes || []) { const i = F.franquia.fontes.findIndex((x) => x.id === f.id); if (i < 0) F.franquia.fontes.push(f); else F.franquia.fontes[i] = juntar(F.franquia.fontes[i], f); }
  const prep = (r) => { const x = { ...r }; if (!x.id) x.id = slug(x.nome || x.titulo || x.termo); if ((!x.fontes || !x.fontes.length) && fontesPadrao) x.fontes = [...fontesPadrao]; return x; };
  for (const parte of ['eras', 'planos', 'leis']) for (const r of lote.cosmologia?.[parte] || []) { const L = (F.cosmologia[parte] ||= []); const x = prep(r); const i = L.findIndex((y) => y.id === x.id); if (i < 0) { L.push(x); rel.novos++; } else { const j = juntar(L[i], x); if (JSON.stringify(j) !== JSON.stringify(L[i])) rel.atualizados++; L[i] = j; } }
  for (const m of MODULOS_CANONE.filter((x) => !['franquia', 'cosmologia'].includes(x))) for (const r of lote[m] || []) {
    const L = (F[m] ||= { [CHAVE[m]]: [] })[CHAVE[m]]; const x = prep(r); const i = L.findIndex((y) => y.id === x.id);
    if (i < 0) { L.push(x); rel.novos++; } else { const j = juntar(L[i], x); if (JSON.stringify(j) !== JSON.stringify(L[i])) rel.atualizados++; L[i] = j; }
  }
  return rel;
}
export const validar = (F) => validarFranquia(F, { catalogoBase: catalogoPadrao() });
