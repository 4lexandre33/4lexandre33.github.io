/** v5.30 · P13-B-01: a composição com as camadas embutidas (geradas de generos/, premissas/, sistemas/, estilos/). */
import { CAMADAS } from './dados/camadas-composicao.js';
import { comporUniverso } from './composicao.js';
import { PACOTES } from './dados/pacotes.js';
export { CAMADAS };
/** comporObra({ universo, genero, premissa, sistema, estilo }) → { pacote, opcoes, origem, erros } com os dados embutidos. */
export function comporObra({ universo = 'jujutsu', ...resto } = {}) {
  const pacote = PACOTES[universo]; if (!pacote) return { pacote: null, opcoes: null, origem: {}, erros: [`universo desconhecido: ${universo} (disponíveis: ${Object.keys(PACOTES).join(', ')})`] };
  return comporUniverso({ pacote, ...resto }, CAMADAS);
}

/**
 * v5.35 · P13-C-02: texto livre interpretado dentro da cobertura. Lê frases curtas em português e reconhece só o que o
 * motor cobre:
 * - o que o protagonista quer (meta) e o que o vilão quer;
 * - o tema (dos temas que o motor conhece), o gênero, o sistema de poder e o estilo de narração (das camadas embutidas).
 * O que não foi entendido é listado frase a frase, nunca completado por palpite.
 * → { premissa, genero, sistema, estilo, tema, entendido: [{ frase, como }], naoEntendido: [frase], faltando: [campo] }
 */
const TEMAS_CONHECIDOS = { confiança: 'confianca', confianca: 'confianca', liberdade: 'liberdade', poder: 'poder', proteção: 'protecao', protecao: 'protecao', verdade: 'verdade', pertencimento: 'pertencimento' };
const PROT = /^(?:o|a) (?:protagonista|herói|heroína|personagem principal)\s+(?:quer|precisa|deseja|busca|tenta)\s+(.+)$/i;
const ANT = /^(?:o|a) (?:vilão|vilã|antagonista|inimigo|inimiga)\s+(?:quer|precisa|deseja|busca|tenta)\s+(.+)$/i;
const sem = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function interpretarPremissaLivre(texto) {
  const frases = String(texto || '').split(/(?<=[.!?;])\s+|\n+/).map((f) => f.trim().replace(/[.!?;]+$/, '')).filter(Boolean);
  const r = { premissa: null, genero: null, sistema: null, estilo: null, tema: null, entendido: [], naoEntendido: [], faltando: [] };
  let metaP = null, metaA = null;
  for (const f of frases) {
    let m;
    if ((m = PROT.exec(f))) { metaP = m[1]; r.entendido.push({ frase: f, como: 'meta do protagonista' }); continue; }
    if ((m = ANT.exec(f))) { metaA = m[1]; r.entendido.push({ frase: f, como: 'meta do antagonista' }); continue; }
    if ((m = /^(?:o tema (?:é|e)|tema:|(?:é|e) uma história sobre)\s+(?:a |o )?(.+)$/i.exec(f))) { const t = TEMAS_CONHECIDOS[m[1].toLowerCase().trim()]; if (t) { r.tema = t; r.entendido.push({ frase: f, como: `tema ${t}` }); } else r.naoEntendido.push(f); continue; }
    const fs = sem(f); let achou = false;
    for (const [tipo, campo] of [['generos', 'genero'], ['sistemas', 'sistema'], ['estilos', 'estilo']]) { // uma frase pode trazer gênero e sistema juntos
      const c = Object.values(CAMADAS[tipo]).find((x) => fs.includes(sem(x.nome)) || fs.includes(sem(x.id).replace(/-/g, ' ')));
      if (c) { r[campo] = c.id; r.entendido.push({ frase: f, como: `${campo} ${c.id}` }); achou = true; }
    }
    if (!achou && /primeira pessoa/.test(fs)) { r.naoEntendido.push(f); continue; } // a composição só tem narrador limitado ou onisciente
    if (!achou) r.naoEntendido.push(f);
  }
  if (metaP) r.premissa = { id: 'premissa-livre', nome: 'premissa livre', descricao: frases.join('. ') + '.', metaDoProtagonista: metaP, ...(metaA ? { metaDoAntagonista: metaA } : {}), ...(r.tema ? { tema: r.tema } : {}) };
  else r.faltando.push('metaDoProtagonista');
  return r;
}
