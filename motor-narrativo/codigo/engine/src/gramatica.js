/**
 * Motor narrativo — v5.31 · P09-B-01: realização pela gramática, de intenção a frame, sintaxe e morfologia.
 *
 * Os operadores da linguagem de ações (acoes.js) trazem frases-modelo como "{agente} caminhou até {destino}.". Este módulo
 * não preenche o modelo como texto pronto. Ele o lê uma vez como um frame:
 * - verbo (lema, pela morfologia);
 * - perífrase, se houver ("passar a suspeitar");
 * - advérbio anteposto;
 * - constituintes em ordem: papel com preposição, objeto direto, oração completiva "que …" e adjuntos fixos.
 *
 * Depois a frase é gerada pela gramática:
 * - intenção: operador + papéis + tempo + número do agente;
 * - frame: os papéis vão para as funções;
 * - sintaxe: sujeito, sintagma verbal, sintagmas preposicionais, com contração de preposição;
 * - morfologia: conjugação no tempo e na pessoa pedidos, e concordância com sujeito composto.
 * O mesmo operador sai em qualquer tempo e número, coisa que o modelo fixo não fazia. Nada guarda estado no módulo.
 */
import { conjugar, contrairPrep, lematizar } from './morfologia.js';
import { operador } from './acoes.js';

const PREPS = new Set(['a', 'até', 'com', 'de', 'em', 'para', 'por', 'sobre', 'contra', 'sem', 'entre', 'dentro de', 'perto de', 'longe de', 'diante de', 'atrás de', 'sob']);
const ADVERBIOS = new Set(['enfim', 'já', 'ainda', 'só', 'logo', 'finalmente', 'quase']);

/** Lê o modelo de um operador como frame. → { lema, perifrase, adv, constituintes, impessoal } ou { impessoal: true } */
export function frameDoModelo(modelo) {
  if (!/^\{agente\}/.test(modelo || '') && !/,\s*\{agente\}/.test(modelo || '') && !/^[A-ZÀ-Úa-zà-ú]+ [a-zà-ú]+ \{agente\}/.test(modelo || '')) return frameDeSujeitoFixo(modelo);
  const mm = /^(.*?)\{agente\}\s+(.*?)\.?$/.exec(modelo || ''); if (!mm) return { impessoal: true, modelo };
  const ler = (txt) => txt.match(/\{[^}]+\}|[^\s{}:,]+|[:,]/g) || [];
  const antes = ler(mm[1]); const toks = ler(mm[2]); let i = 0; let adv = null; let coSujeito = null; let pronominal = false;
  if (toks[i] === 'e' && /^\{\w+\}$/.test(toks[i + 1] || '')) { coSujeito = toks[i + 1].slice(1, -1); i += 2; } // sujeito composto: "{agente} e {paciente} …"
  if (ADVERBIOS.has(toks[i])) adv = toks[i++];
  if (toks[i] === 'se') { pronominal = true; i++; } // próclise do pronominal: "se aproximou"
  const vform = toks[i++]; const lx = lematizar(vform); if (!lx?.lema) return { impessoal: true, modelo, motivo: `verbo não reconhecido: ${vform}` };
  let lema = pronominal ? `${lx.lema}-se` : lx.lema; let perifrase = null;
  if (lx.lema === 'passar' && toks[i] === 'a' && toks[i + 1] && /r$/.test(toks[i + 1])) { perifrase = { aux: 'passar', prep: 'a', infinitivo: toks[i + 1] }; i += 2; }
  const anteposto = antes.length ? lerConstituintes(antes, 0) : [];
  const constituintes = lerConstituintes(toks, i);
  return { lema, tempoDoModelo: lx.tempo ?? 'perfeito', perifrase, adv, coSujeito, anteposto, constituintes };
}
/** Modelo cujo sujeito não é o agente ("As horas passaram para {agente}."): o sujeito é um SN fixo e o verbo concorda com ele. */
function frameDeSujeitoFixo(modelo) {
  const toks = (modelo || '').replace(/\.$/, '').match(/\{[^}]+\}|[^\s{}:,]+|[:,]/g) || [];
  for (let i = 1; i < Math.min(toks.length, 4); i++) { const lx = lematizar(toks[i]); if (lx?.lema && !toks.slice(0, i).some((t) => t.startsWith('{'))) return { lema: lx.lema, tempoDoModelo: lx.tempo ?? 'perfeito', sujeitoFixo: toks.slice(0, i).join(' '), pessoaFixa: lx.pessoa ?? 2, perifrase: null, adv: null, coSujeito: null, anteposto: [], constituintes: lerConstituintes(toks, i + 1) }; }
  return { impessoal: true, modelo };
}
function lerConstituintes(toks, i0) {
  const constituintes = []; let pendente = [];
  const soltar = () => { if (pendente.length) { constituintes.push({ tipo: 'fixo', texto: pendente.join(' ') }); pendente = []; } };
  for (let i = i0; i < toks.length; i++) {
    const t = toks[i];
    if (t.startsWith('{')) {
      const dentro = t.slice(1, -1).trim().split(/\s+/); const papel = dentro.pop(); const prepInterna = dentro.join(' ');
      if (prepInterna) { soltar(); constituintes.push({ tipo: 'papel', papel, prep: prepInterna, opcional: true }); continue; }
      let prep = null; const ult2 = pendente.slice(-2).join(' ');
      if (PREPS.has(ult2.toLowerCase()) && pendente.length >= 2) { prep = ult2.toLowerCase(); pendente = pendente.slice(0, -2); } else if (PREPS.has((pendente[pendente.length - 1] || '').toLowerCase())) prep = pendente.pop().toLowerCase();
      if (pendente[pendente.length - 1] === 'que' && !prep) { pendente.pop(); soltar(); constituintes.push({ tipo: 'completiva', papel }); continue; }
      soltar(); constituintes.push({ tipo: 'papel', papel, prep });
    } else if (t === ':' || t === ',') { soltar(); constituintes.push({ tipo: 'pontuacao', texto: t }); } else pendente.push(t);
  }
  soltar();
  return constituintes;
}

/** sintagmas de uma lista de constituintes: preposição contraída com o SN, completiva, adjuntos fixos */
function montar(cs, papeis) {
  const partes = [], arvore = [];
  for (const c of cs) {
    if (c.tipo === 'fixo' || c.tipo === 'pontuacao') { partes.push(c.texto); arvore.push({ fixo: c.texto }); continue; }
    const v = nomeDe(papeis[c.papel]);
    if (!v) { if (c.opcional) continue; return null; }
    if (c.tipo === 'completiva') { partes.push(`que ${v}`); arvore.push({ completiva: v }); continue; }
    partes.push(c.prep ? contrairPrep(c.prep, v) : v); arvore.push(c.prep ? { SP: { prep: c.prep, SN: v, papel: c.papel } } : { OD: v, papel: c.papel });
  }
  return { partes, arvore };
}
const nomeDe = (v) => (Array.isArray(v) ? (v.length > 1 ? `${v.slice(0, -1).join(', ')} e ${v[v.length - 1]}` : v[0] ?? '') : v ?? '');

/**
 * realizarPelaGramatica(id, papeis, { tempo, pacote }) → { texto, frame, arvore } | null
 * papeis: { agente: 'Gojo' | ['Gojo', 'Shoko'], destino: 'o templo', ... } (já nomeados; agente em lista = sujeito composto)
 * tempo: 'perfeito' (padrão), 'imperfeito', 'presente', 'futuro', 'mais-que-perfeito', 'futuro do pretérito'.
 */
export function realizarPelaGramatica(id, papeis = {}, { tempo = 'perfeito', pacote = null, extras = [] } = {}) {
  const o = operador(id, extras); if (!o) return null;
  const modelo = (o.realizacoes || [])[0]; const fr = frameDoModelo(modelo);
  if (fr.impessoal) return null;
  // sintaxe: sujeito (SN, simples ou composto) + SV + complementos na ordem do frame
  const ags = [].concat(papeis.agente ?? []).filter(Boolean); if (fr.coSujeito) { if (!papeis[fr.coSujeito]) return null; ags.push(...[].concat(papeis[fr.coSujeito])); }
  const plural = fr.sujeitoFixo ? fr.pessoaFixa === 5 : ags.length > 1; const pessoa = plural ? 5 : 2;
  const sujeito = fr.sujeitoFixo || nomeDe(ags); if (!sujeito || (fr.sujeitoFixo && !ags.length)) return null;
  const verbo = fr.perifrase ? `${conjugar(fr.perifrase.aux, tempo, pessoa)} ${fr.perifrase.prep} ${fr.perifrase.infinitivo}` : conjugar(fr.lema, tempo, pessoa);
  const pre = montar(fr.anteposto, papeis); if (pre == null) return null;
  const partes = [...pre.partes, sujeito, fr.adv, verbo]; const arvore = { O: { SN: sujeito, SV: { V: { lema: fr.lema, tempo, pessoa: plural ? '3pl' : '3sg', forma: verbo }, compl: [] } } };
  if (pre.arvore.length) arvore.O.anteposto = pre.arvore;
  const pos = montar(fr.constituintes, papeis); if (pos == null) return null; partes.push(...pos.partes); arvore.O.SV.compl.push(...pos.arvore);
  let texto = partes.filter(Boolean).join(' ').replace(/ ([:,])/g, '$1').replace(/\s+/g, ' ').trim();
  texto = texto.charAt(0).toUpperCase() + texto.slice(1) + '.';
  return { texto, frame: fr, arvore };
}
