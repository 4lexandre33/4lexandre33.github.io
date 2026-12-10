/**
 * Identificação de personagens.
 *
 * 1. Candidatos: palavras com maiúscula (e sequências delas: "Satoru Gojo"), honoríficos ("Gojo-sensei",
 *    "Sr. Ito"), cabeçalhos de POV e a lista que a pessoa deu.
 * 2. Evidência de que é gente: sujeito de verbo, nome na atribuição de fala ("— disse Megumi"),
 *    vocativo dentro da fala ("— Megumi, espera!"), cabeçalho de POV, honorífico.
 *    Evidência de que é lugar ou grupo: preposição de lugar antes ("em Sendai", "para Tóquio"),
 *    palavra de lugar antes ("cidade de", "escola"), "clã", "time".
 * 3. Apelidos: partes de um nome composto e formas com honorífico apontam para o mesmo personagem.
 * 4. Gênero provável: artigo ("a Nobara"), concordância ("Nobara estava cansada"), pronome da frase
 *    seguinte quando o nome é sujeito, honorífico ("Sra.", "-kun"), substantivo ao lado ("a garota Lia").
 * 5. Pronomes: resolverPronome("ela") devolve a personagem feminina mais recente como sujeito.
 */
import { STOPWORDS_NOMES, FALA, POV_CABECALHO } from './lexico.js';
import { tempoDe } from './preprocessar.js';
import { CATEGORIAS } from './catalogo.js';

const CRIATURAS = new Set(Object.values(CATEGORIAS.criatura.subtipos).flatMap((s) => s.p.trim().split(/\s+/)));

const HONORIFICOS_SUF = /-(sensei|senpai|sama|san|kun|chan|dono|tan|nii|nee|niisan|neesan)$/i;
const HONORIFICOS_PRE = { 'sr': 'm', 'senhor': 'm', 'dom': 'm', 'sra': 'f', 'senhora': 'f', 'srta': 'f', 'dona': 'f', 'dr': null, 'dra': 'f', 'prof': null, 'profa': 'f', 'mestre': 'm', 'mestra': 'f', 'lorde': 'm', 'lady': 'f', 'rei': 'm', 'rainha': 'f', 'príncipe': 'm', 'princesa': 'f', 'capitão': 'm', 'capitã': 'f' };
const GENERO_SUF = { kun: 'm', chan: 'f' };
const PREP_LUGAR = new Set(['em', 'no', 'na', 'nos', 'nas', 'para', 'pra', 'até', 'rumo', 'pelo', 'pela', 'desde']);
const NOME_LUGAR = new Set(['cidade', 'vila', 'aldeia', 'escola', 'academia', 'colégio', 'rua', 'avenida', 'reino', 'império', 'país', 'distrito', 'templo', 'monte', 'rio', 'lago', 'ilha', 'clã', 'time', 'equipe', 'grupo', 'guilda', 'ordem', 'bairro', 'estação', 'hospital', 'castelo', 'floresta', 'universidade', 'empresa', 'loja', 'mar', 'oceano', 'continente', 'planeta', 'mundo', 'região', 'província', 'capital']);
const SUBST_GENERO = { garoto: 'm', menino: 'm', rapaz: 'm', homem: 'm', velho: 'm', jovem: null, garota: 'f', menina: 'f', moça: 'f', mulher: 'f', velha: 'f', irmão: 'm', irmã: 'f', pai: 'm', mãe: 'f', filho: 'm', filha: 'f' };
const LIGA = new Set(['estava', 'ficou', 'parecia', 'era', 'continuava', 'permanecia', 'seguia', 'andava', 'sentia-se', 'mostrava-se']);
const NAO_NOMES = new Set(['Garoto', 'Fique', 'Pode', 'Fala', 'Lembre', 'Lembre-se', 'Cuidado', 'Mesmo', 'Todo', 'Engraçado', 'Imagina', 'Vai', 'Respira', 'Pensa', 'Escute', 'Atenção', 'Muito', 'Tá', 'Hum', 'Sério', 'Valeu', 'Obrigado', 'Perdão', 'Jovem', 'Desde', 'Ninguém', 'Acontece', 'Eu', 'Retire-se', 'Postura', 'Errar', 'Força', 'Nada', 'Passo', 'Relaxa', 'Tenta', 'Isso', 'Quanto', 'Quem', 'Por', 'Precisa', 'Impressionante', 'Alguém', 'Venha', 'Seria', 'Toda', 'Há', 'Os', 'Não', 'Escuta', 'Olha', 'Havia', 'Dava', 'Veja', 'Espera', 'Calma', 'Relaxa', 'Ouvia-se', 'Ontem', 'Hoje', 'Amanhã', 'Lá', 'Aqui', 'Ali', 'Agora', 'Então', 'Depois', 'Antes', 'Nunca', 'Sempre', 'Talvez', 'Ninguém', 'Alguém', 'Todos', 'Tudo', 'Nada', 'Cada', 'Sim', 'Não', 'Caro', 'Cara', 'Querido', 'Querida', 'Finalmente', 'Rápido', 'Teimoso', 'Mais', 'Menos', 'Por', 'Pra', 'Mal', 'Será', 'Certo', 'Errado', 'Ótimo', 'Claro',
  // v1.4: palavras de função que abrem frase ('Pouco depois', 'De madrugada', 'Algumas horas depois') não são nomes
  ...'Pouco Muito Algumas Alguns Algum Alguma Horas Dias Meses Anos Semanas Dois Duas Três Quatro Cinco De Do Da Dos Das Naquela Naquele Naquelas Ao Aos À Às Sem Com Para Em No Na Nos Nas Quando Ainda Uma Um Uns Umas Desde Até Enquanto Durante Após Logo Como Assim Mesmo Foi Era Entre Sobre Contra Dentro Fora Perto Longe Atrás Diante Pela Pelo Num Numa Esse Essa Este Esta Aquele Aquela Isso Aquilo Ninguém Nenhum Nenhuma Quase Somente Apenas Só Também Por Aos Deste Desta Daquele Daquela Muitos Muitas Poucos Poucas Outro Outra Outros Outras Vários Várias Nuvens Anos'.split(' ')]);

const palavrasCom = (t) => t.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*\.?/g) || [];
const ehMaiuscula = (w) => /^[A-ZÀ-Ý][a-zà-ÿ]/.test(w);
const limparPonto = (w) => w.replace(/\.$/, '');

function generoDeAdjetivo(w) {
  const x = w.toLowerCase();
  if (/(ada|ida|osa|ita|ona|eira|ora|nta|a)$/.test(x) && !/(ista|ema|ama|eta)$/.test(x)) return 'f';
  if (/(ado|ido|oso|ito|ão|eiro|or|nto|o)$/.test(x)) return 'm';
  return null;
}

/**
 * @param {Array<{texto, tipo, fala?}>} frases  saída de segmentar()
 * @param {string[]} conhecidos  lista da pessoa ("Gojo|Satoru")
 * @returns {{lista: Array, mapa: Map<string,string>, genero: Map<string,string>}}
 */
export function identificarPersonagens(frases, conhecidos = []) {
  const C = new Map(); // nome canônico → registro
  const apelido = new Map(); // forma minúscula → canônico
  const reg = (nome) => {
    if (!C.has(nome)) C.set(nome, { nome, apelidos: new Set([nome]), pessoa: 0, lugar: 0, mencoes: 0, falas: 0, sujeito: 0, primeira: Infinity, g: { m: 0, f: 0 }, dado: false });
    return C.get(nome);
  };
  const ligar = (forma, nome) => { apelido.set(forma.toLowerCase(), nome); reg(nome).apelidos.add(forma); };

  for (const e of conhecidos) {
    const formas = String(e).split('|').map((s) => s.trim()).filter(Boolean);
    if (!formas.length) continue;
    const r = reg(formas[0]);
    r.dado = true;
    r.pessoa += 10;
    for (const f of formas) {
      ligar(f, formas[0]);
      // só partes com maiúscula ("Gojo Satoru" → Gojo, Satoru); "o assassino sem energia" não vira "sem"
      for (const p of f.split(/\s+/)) if (p.length > 2 && /^\p{Lu}/u.test(p)) ligar(p, formas[0]);
    }
  }

  const canon = (w) => apelido.get(w.toLowerCase()) || null;

  // passo 1: candidatos e evidências
  frases.forEach((f, iFrase) => {
    if (f.tipo === 'quebra') return;
    if (f.tipo === 'titulo') {
      for (const re of POV_CABECALHO) {
        const m = f.texto.match(re);
        if (m) {
          const nome = canon(m[1]) || m[1].split(/\s+/)[0];
          const r = reg(nome);
          ligar(m[1], nome);
          r.pessoa += 5;
          r.mencoes++;
          r.primeira = Math.min(r.primeira, iFrase);
        }
      }
      return;
    }
    const ws = palavrasCom(f.texto);
    for (let i = 0; i < ws.length; i++) {
      let w = ws[i];
      let suf = null;
      const hs = w.match(HONORIFICOS_SUF);
      if (hs) { suf = hs[1].toLowerCase(); w = w.replace(HONORIFICOS_SUF, ''); }
      w = limparPonto(w);
      if (!ehMaiuscula(w) || STOPWORDS_NOMES.has(w) || NAO_NOMES.has(w) || w.length < 2) continue;
      // honorífico antes ("Sr. Ito", "Dona Maria") é palavra comum, o nome vem depois
      if (HONORIFICOS_PRE[w.toLowerCase()] !== undefined && i + 1 < ws.length && ehMaiuscula(limparPonto(ws[i + 1]))) continue;
      // nome composto: junta maiúsculas seguidas ("Satoru Gojo")
      let nomeComp = w;
      let j = i + 1;
      while (j < ws.length && ehMaiuscula(limparPonto(ws[j])) && !STOPWORDS_NOMES.has(limparPonto(ws[j])) && !/\.$/.test(ws[j - 1]) && j - i < 3) {
        nomeComp += ' ' + limparPonto(ws[j].replace(HONORIFICOS_SUF, ''));
        j++;
      }
      const nome = canon(nomeComp) || canon(w) || nomeComp;
      const r = reg(nome);
      if (nomeComp !== w) { ligar(nomeComp, nome); for (const p of nomeComp.split(' ')) if (!canon(p)) ligar(p, nome); }
      else ligar(w, nome);
      r.mencoes++;
      r.primeira = Math.min(r.primeira, iFrase);
      if (!(i === 0 || /[—–]$/.test(ws[i - 1] || '') || /[.!?…]$/.test(ws[i - 1] || ''))) r.meio = (r.meio || 0) + 1;

      const ant = (ws[i - 1] || '').toLowerCase().replace(/\.$/, '');
      const ant2 = (ws[i - 2] || '').toLowerCase();
      const prox = (ws[j] || '').toLowerCase();
      const prox2 = (ws[j + 1] || '').toLowerCase();

      if (suf) { r.pessoa += 2; if (GENERO_SUF[suf]) r.g[GENERO_SUF[suf]] += 2; }
      if (HONORIFICOS_PRE[ant] !== undefined) { r.pessoa += 2; if (HONORIFICOS_PRE[ant]) r.g[HONORIFICOS_PRE[ant]] += 3; }
      if (FALA.has(ant)) { r.pessoa += 3; r.falas++; }
      if (i === 0 || /[—–]/.test(ws[i - 1] || '')) {
        if (tempoDe(prox) || FALA.has(prox) || /^(se|não|já|também|ainda)$/.test(prox)) { r.pessoa += 2; r.sujeito++; }
      } else if (tempoDe(prox) && !PREP_LUGAR.has(ant)) { r.pessoa += 1; r.sujeito++; }
      // vocativo dentro da fala: "— Megumi, espera!" ou "..., Megumi!"
      if (f.tipo === 'dialogo' && (/^[,!?]/.test(f.texto.slice(f.texto.indexOf(w) + w.length).trim()) || /,\s*$/.test(f.texto.slice(0, f.texto.indexOf(w))))) r.pessoa += 1.5;
      if (PREP_LUGAR.has(ant)) r.lugar += 2;
      if (NOME_LUGAR.has(ant) || (ant === 'de' && NOME_LUGAR.has(ant2))) r.lugar += 3;
      if (ant === 'a' || ant === 'da' || ant === 'na' || ant === 'pela') r.g.f += 1;
      if (ant === 'o' || ant === 'do' || ant === 'no' || ant === 'pelo') r.g.m += 1;
      if (SUBST_GENERO[ant] !== undefined && SUBST_GENERO[ant]) { r.g[SUBST_GENERO[ant]] += 3; r.pessoa += 2; }
      // "o dragão Ignis": criatura com nome é personagem
      if (CRIATURAS.has(ant)) { r.pessoa += 2.5; r.criatura = ant; }
      // concordância: "Nobara estava cansada", "Gojo, cansado,"
      if (LIGA.has(prox) && prox2) { const g = generoDeAdjetivo(prox2); if (g) r.g[g] += 1.5; }
      if (prox === ',' || /,$/.test(ws[j - 1] || '')) { const g = generoDeAdjetivo(prox); if (g) r.g[g] += 0.5; }
      i = j - 1;
    }
    // pronome nas frases seguintes quando esta frase abre com um nome
    const prim = ws[0] && canon(limparPonto(ws[0]).replace(HONORIFICOS_SUF, ''));
    for (const seg of [frases[iFrase + 1], frases[iFrase + 2]]) {
      if (!prim || !seg || seg.tipo !== 'narracao') break;
      const p = (seg.texto.match(/^[A-Za-zÀ-ÿ]+/) || [''])[0].toLowerCase();
      if (p === 'ele') { reg(prim).g.m += 1; break; }
      if (p === 'ela') { reg(prim).g.f += 1; break; }
      if (/^[A-ZÀ-Ý]/.test(seg.texto) && canon((seg.texto.match(/^[A-Za-zÀ-ÿ]+/) || [''])[0])) break;
    }
  });

  // passo 2: decide quem é personagem
  // palavra que só aparece maiúscula no começo de frase/fala e também aparece minúscula no texto é palavra comum ("Pronto", "Fica")
  const minusculas = new Set();
  for (const f of frases) for (const w of String(f.texto || '').match(/(?<![\p{L}])\p{Ll}[\p{L}-]*/gu) || []) minusculas.add(w);
  const lista = [];
  for (const r of C.values()) {
    if (!r.dado && !r.meio && !r.nome.includes(' ') && minusculas.has(r.nome.toLowerCase())) continue;
    // pista fraca pela terminação do nome (Lia, Nobara → f; Teo, Gojo → m)
    const ult = r.nome.split(' ').pop().toLowerCase();
    if (/a$/.test(ult)) r.g.f += 0.6;
    else if (/o$/.test(ult)) r.g.m += 0.6;
    const repetido = r.mencoes >= 2 ? 1 : 0;
    const nota = r.pessoa + repetido - r.lugar;
    const tipo = r.lugar > r.pessoa && !r.dado ? 'lugar ou grupo' : 'personagem';
    const ok = r.dado || (tipo === 'personagem' && (nota >= 2 || (r.mencoes >= 2 && r.lugar === 0)));
    if (!ok && tipo === 'personagem') continue;
    const genero = r.g.f > r.g.m + 0.5 ? 'f' : r.g.m > r.g.f + 0.5 ? 'm' : null;
    lista.push({
      nome: r.nome, apelidos: [...r.apelidos].filter((a) => a !== r.nome), tipo, genero,
      mencoes: r.mencoes, falas: r.falas, sujeito: r.sujeito, primeira: r.primeira === Infinity ? null : r.primeira, criatura: r.criatura || null,
      confianca: r.dado ? 1 : Math.max(0.2, Math.min(1, nota / 6)), informado: r.dado,
    });
  }
  lista.sort((a, b) => (b.tipo === 'personagem') - (a.tipo === 'personagem') || b.mencoes - a.mencoes);

  const mapa = new Map();
  const genero = new Map();
  for (const p of lista) {
    if (p.tipo !== 'personagem') continue;
    mapa.set(p.nome.toLowerCase(), p.nome);
    for (const a of p.apelidos) mapa.set(a.toLowerCase(), p.nome);
    if (p.genero) genero.set(p.nome, p.genero);
  }
  return { lista, mapa, genero };
}
