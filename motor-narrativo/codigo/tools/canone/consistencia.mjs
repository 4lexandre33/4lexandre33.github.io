// CA-H02: verificador de consistência temporal e de estado da base canônica. Em cada continuidade (já com os eventos que ela herda):
// ninguém participa nem muda de estado depois de morrer (salvo quem volta à vida no evento, age como espírito ou aparece numa viagem ao passado, marcada com noPassado); idades declaradas
// possíveis e genealogia sem ciclo; afiliações sem repetição e com "desde" antes de "até". Uso: node tools/canone/consistencia.mjs [--md]
import { writeFileSync } from 'node:fs';
import { listarFranquias, carregarFranquia, RAIZ } from './lib-canone.mjs';
import { eventosDaContinuidade, listaDe } from '../../engine/src/canone-base.js';

const PAIS = new Set(['pai', 'mãe', 'mae', 'pai adotivo', 'mãe adotiva', 'genitor', 'genitora']);
const FILHOS = new Set(['filho', 'filha', 'filho adotivo', 'filha adotiva']);
const NAO_HUMANAS = (esp) => esp && !['humano', 'humana'].includes(esp);

/** Lista de contradições de uma franquia carregada; vazia quando está consistente. */
export function verificarConsistencia(F) {
  const P = []; const pessoas = new Map(listaDe(F, 'personagens').map((p) => [p.id, p])); const evs = new Map(listaDe(F, 'eventos').map((e) => [e.id, e]));
  for (const c of F.franquia.continuidades) {
    const mortos = new Map();
    for (const e of eventosDaContinuidade(F, c.id)) {
      const volta = new Set((e.muda || []).filter((m) => m.campo === 'vivo' && m.valor === true).map((m) => m.personagem));
      const espirito = new Set(e.comoEspirito || []); if (e.noPassado) continue; /* viagem ao passado: o evento acontece antes das mortes já contadas */
      for (const p of e.participantes || []) if (mortos.has(p) && !volta.has(p) && !espirito.has(p)) P.push({ tipo: 'age-depois-de-morto', cont: c.id, evento: e.id, personagem: p, morteEm: mortos.get(p) });
      for (const m of e.muda || []) if (m.campo !== 'vivo' && mortos.has(m.personagem) && !volta.has(m.personagem)) P.push({ tipo: 'muda-depois-de-morto', cont: c.id, evento: e.id, personagem: m.personagem, campo: m.campo, morteEm: mortos.get(m.personagem) });
      for (const m of e.muda || []) { if (m.campo === 'vivo' && m.valor === false) mortos.set(m.personagem, e.id); if (m.campo === 'vivo' && m.valor === true) mortos.delete(m.personagem); }
    }
  }
  const pais = new Map();
  for (const p of pessoas.values()) {
    for (const t of [p.papel, ...(p.tracos || [])]) for (const [, n] of String(t ?? '').matchAll(/\b(\d{1,5}) anos\b/g)) { const k = Number(n); if (!NAO_HUMANAS(p.especie) && k > 150) P.push({ tipo: 'idade-impossivel', personagem: p.id, idade: k }); }
    for (const f of p.familia || []) {
      if (!f.id) continue; if (f.id === p.id) { P.push({ tipo: 'parente-de-si', personagem: p.id, rel: f.rel }); continue; }
      if (PAIS.has(f.rel)) (pais.get(p.id) ?? pais.set(p.id, new Set()).get(p.id)).add(f.id);
      if (FILHOS.has(f.rel)) (pais.get(f.id) ?? pais.set(f.id, new Set()).get(f.id)).add(p.id);
    }
    const vistos = new Map();
    for (const a of p.afiliacoes || []) {
      const chave = a.org + '|' + (a.cont ?? ''); if (vistos.has(chave) && a.desde == null && a.ate == null && vistos.get(chave) == null) P.push({ tipo: 'afiliacao-repetida', personagem: p.id, org: a.org });
      vistos.set(chave, a.desde ?? a.ate ?? null);
      if (a.desde && a.ate && evs.has(a.desde) && evs.has(a.ate) && evs.get(a.desde).ordem >= evs.get(a.ate).ordem) P.push({ tipo: 'afiliacao-invertida', personagem: p.id, org: a.org, desde: a.desde, ate: a.ate });
    }
  }
  const cor = new Map(); const visitar = (id, pilha) => { cor.set(id, 1); for (const q of pais.get(id) || []) { if (cor.get(q) === 1) P.push({ tipo: 'genealogia-em-ciclo', personagens: [...pilha, id, q].slice(pilha.indexOf(q) >= 0 ? pilha.indexOf(q) : 0) }); else if (!cor.has(q)) visitar(q, [...pilha, id]); } cor.set(id, 2); };
  for (const id of pais.keys()) if (!cor.has(id)) visitar(id, []);
  return P;
}

/** Resultado de todas as franquias: { franquias: [{id, contradicoes}], total }. */
export function consistenciaDaBase(ids = listarFranquias()) { const franquias = ids.map((id) => ({ id, contradicoes: verificarConsistencia(carregarFranquia(id)) })); return { franquias, total: franquias.reduce((s, f) => s + f.contradicoes.length, 0) }; }

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const R = consistenciaDaBase();
  if (process.argv.includes('--md')) writeFileSync(RAIZ + 'docs/desenvolvimento/CONSISTENCIA_CANONE.json', JSON.stringify(R, null, 1) + '\n');
  for (const f of R.franquias) for (const c of f.contradicoes) console.log(f.id, JSON.stringify(c));
  console.log(JSON.stringify({ franquias: R.franquias.length, contradicoes: R.total }));
}
