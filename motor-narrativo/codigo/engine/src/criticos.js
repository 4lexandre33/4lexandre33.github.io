/**
 * v2.6 · críticos especializados (seção 48 da especificação), primeira leva.
 *
 * Cada crítico devolve ocorrências estruturadas, não uma nota solta:
 *   { codigo, critico, severidade: 'grave'|'media'|'leve', evidencia, motivo, correcao, rejeitar, confianca }
 *
 *  - gramatical/concordância: "A mansão … ficava vazio", "O reflexo … ficou mais fraca", "os gatos … corria"
 *  - diálogo: pergunta sem resposta; resposta que só repete a proposição da fala anterior
 *  - descrição: o mesmo elemento duas vezes na mesma frase; acúmulo de orações descritivas coladas por ";"
 *
 * Usados em dois pontos: no gerador (rejeitam o candidato antes de ele entrar no texto) e na avaliação de qualidade
 * (descontam e limitam a nota: estilo não compensa erro grave).
 */
import { ADJETIVOS, NOMES } from './prosa.js';

// adjetivos biformes → gênero de cada forma (do banco da prosa + os de estado mais comuns)
const GEN_ADJ = new Map();
for (const a of ADJETIVOS) if (a.m && a.f && a.m !== a.f && !a.m.includes(' ')) { GEN_ADJ.set(a.m, 'm'); GEN_ADJ.set(a.f, 'f'); }
for (const par of ('vazio/vazia fraco/fraca quieto/quieta cheio/cheia aberto/aberta fechado/fechada escuro/escura frio/fria molhado/molhada seco/seca velho/velha novo/nova ' +
  'pesado/pesada silencioso/silenciosa calmo/calma sujo/suja limpo/limpa cansado/cansada sozinho/sozinha parado/parada apagado/apagada aceso/acesa ' +
  'quente/quente branco/branca preto/preta vermelho/vermelha amarelo/amarela cinzento/cinzenta torto/torta úmido/úmida largo/larga estreito/estreita ' +
  'baixo/baixa alto/alta pequeno/pequena tranquilo/tranquila assustado/assustada preocupado/preocupada ferido/ferida morto/morta vivo/viva').split(' ')) {
  const [m, f] = par.split('/'); if (m !== f) { GEN_ADJ.set(m, 'm'); GEN_ADJ.set(f, 'f'); }
}
const GEN_NOME = new Map(); for (const n of NOMES) { if (n.s && n.g) GEN_NOME.set(n.s.split(' ')[0], n.g); }
const ART = { o: ['m', false], a: ['f', false], os: ['m', true], as: ['f', true], um: ['m', false], uma: ['f', false] };
const LIGA_SG = 'ficava|ficou|estava|era|parecia|continuava|está|é|fica|permanecia|tinha ficado|andava';
const LIGA_PL = 'ficavam|ficaram|estavam|eram|pareciam|continuavam|estão|são|ficam|permaneciam|tinham ficado|andavam';
const PALAVRA_SN = '(?!(?:e|ou|que|se|não)\\s)(?!\\p{L}+(?:ava|avam|ia|iam|ou|aram|eram|iu)\\s)\\p{Ll}[\\p{L}-]*';
const RX_CONC = new RegExp(`(?<=^|[.;:!?]\\s+|,\\s+|[—–]\\s+|\\n)(o|a|os|as|um|uma)\\s+(\\p{Ll}[\\p{L}-]*)((?:\\s+(?:de|do|da|dos|das|sobre|no|na|nos|nas|em)\\s+(?:${PALAVRA_SN}\\s+){0,3}?${PALAVRA_SN})?)\\s+(?:quase nunca\\s+|não\\s+|nunca\\s+|sempre\\s+|ainda\\s+|já\\s+)?(${LIGA_SG}|${LIGA_PL})\\s+(?:mais\\s+|muito\\s+|tão\\s+|bem\\s+|meio\\s+|quase\\s+|um pouco\\s+)?(\\p{Ll}+)(?![\\p{L}])`, 'giu');
const PLURAL_VERBO = new RegExp(`^(${LIGA_PL})$`);

/** Crítico gramatical: concordância de gênero e número entre o sujeito (artigo + nome) e o predicativo/verbo. */
export function criticoConcordancia(texto) {
  const r = [];
  for (const m of String(texto).matchAll(RX_CONC)) {
    const [, art, nome, , verbo, adj] = m; const [gArt, plArt] = ART[art.toLowerCase()];
    const gNome = GEN_NOME.get(nome) || gArt;
    const plVerbo = PLURAL_VERBO.test(verbo);
    if (plArt !== plVerbo && !/^(gente|turma|família)$/.test(nome)) r.push({ codigo: 'GRAM-NUMERO', critico: 'gramatical', severidade: 'grave', evidencia: m[0], motivo: `sujeito ${plArt ? 'no plural' : 'no singular'} com verbo ${plVerbo ? 'no plural' : 'no singular'}`, correcao: null, rejeitar: true, confianca: 0.8 });
    const gAdj = GEN_ADJ.get(adj);
    if (!gAdj) continue;
    const adjSemPl = adj.replace(/s$/, ''); const gA2 = GEN_ADJ.get(adjSemPl) || gAdj;
    if (gA2 !== gNome) {
      const certo = [...GEN_ADJ.entries()].find(([w, g]) => g === gNome && w.slice(0, -1) === adjSemPl.slice(0, -1))?.[0];
      r.push({ codigo: 'GRAM-GENERO', critico: 'gramatical', severidade: 'grave', evidencia: m[0], motivo: `"${nome}" é ${gNome === 'f' ? 'feminino' : 'masculino'} e "${adj}" está no ${gA2 === 'f' ? 'feminino' : 'masculino'}`, correcao: certo ? m[0].replace(new RegExp(adj + '$'), certo + (adj.endsWith('s') ? 's' : '')) : null, rejeitar: true, confianca: 0.85 });
    }
  }
  return r;
}

const CONTEUDO = (s) => (s.toLowerCase().match(/[\p{L}]{4,}/gu) || []).filter((w) => !/^(para|como|mais|mesmo|muito|isso|esse|essa|aquilo|ainda|quando|depois|antes|agora|sobre|tinha|estava|disse|falou|devolveu|respondeu|perguntou|comentou|porque|sempre|nunca|nada|tudo|alguma|algum)$/.test(w));
/** Crítico de diálogo: pergunta sem resposta e eco artificial entre falas seguidas. */
export function criticoDialogo(texto) {
  const linhas = String(texto).split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const r = [];
  const fala = (l) => /^[—–]/.test(l);
  const conteudoFala = (l) => l.replace(/^[—–]\s*/, '').split(/\s[—–]\s/)[0];
  for (let i = 0; i < linhas.length; i++) {
    if (!fala(linhas[i])) continue;
    const c = conteudoFala(linhas[i]);
    // pergunta: a próxima fala precisa vir em até duas linhas (resposta, recusa ou desvio)
    if ((/\?\s*$/.test(c) || /\?\s*[—–]/.test(linhas[i])) && !/\b(né|não é|hein|certo)\?/.test(c)) {
      const prox = linhas.slice(i + 1, i + 3);
      const desvio = (l) => /\b(pergunta|respondeu|não respondeu|deu de ombros|desviou|gesto vago|fingiu não ter ouvido|silêncio)\b/.test(l.split(/[.!?]/)[0]);
      if (!prox.some(fala) && !desvio(prox[0] || '')) r.push({ codigo: 'DIAL-SEM-RESPOSTA', critico: 'dialogos', severidade: 'media', evidencia: linhas[i].slice(0, 120), motivo: 'pergunta sem resposta, recusa ou desvio logo depois', correcao: null, rejeitar: false, confianca: 0.6 });
    }
    // eco: a fala seguinte repete 3+ palavras de conteúdo seguidas da anterior ("continua de pé" / "ela continua de pé")
    const j = [i + 1, i + 2].find((x) => x < linhas.length && fala(linhas[x])); if (j != null) {
      const a = conteudoFala(linhas[i]).toLowerCase(), b = conteudoFala(linhas[j]).toLowerCase();
      const wa = a.match(/[\p{L}]+/gu) || [];
      for (let k = 0; k + 3 <= wa.length; k++) { const tri = wa.slice(k, k + 3).join(' '); if (CONTEUDO(tri).length >= 1 && b.includes(tri) && !/^(eu não sei|não sei se|o que você)/.test(tri)) { r.push({ codigo: 'DIAL-ECO', critico: 'dialogos', severidade: 'media', evidencia: `${linhas[i].slice(0, 70)} / ${linhas[j].slice(0, 70)}`, motivo: `a resposta só repete "${tri}" da fala anterior`, correcao: null, rejeitar: false, confianca: 0.55 }); break; } }
    }
  }
  return r;
}

/** Crítico de descrição: o mesmo elemento duas vezes na frase; acúmulo de orações descritivas. */
export function criticoDescricao(texto) {
  const r = [];
  for (const f of String(texto).split(/(?<=[.!?])\s+/)) {
    const sns = [...f.toLowerCase().matchAll(/(?<![\p{L}])(?:o|a|os|as)\s+(\p{L}{4,}(?:\s+de\s+\p{L}{3,})?)/gu)].map((m) => m[1]);
    const vistos = new Set();
    for (const s of sns) { if (vistos.has(s) && !/^(mesma|mesmo|outra|outro|coisa|vez|hora)/.test(s)) { r.push({ codigo: 'DESC-REPETIDO', critico: 'descricao', severidade: 'media', evidencia: f.slice(0, 140), motivo: `"${s}" aparece duas vezes na mesma frase`, correcao: null, rejeitar: true, confianca: 0.75 }); break; } vistos.add(s); }
    if ((f.match(/;/g) || []).length >= 3) r.push({ codigo: 'DESC-ACUMULO', critico: 'descricao', severidade: 'leve', evidencia: f.slice(0, 140), motivo: 'quatro ou mais orações coladas por ponto e vírgula', correcao: null, rejeitar: false, confianca: 0.6 });
  }
  return r;
}

/** Todos os críticos sobre um texto. */
export function criticar(texto) {
  const ocorrencias = [...criticoConcordancia(texto), ...criticoDialogo(texto), ...criticoDescricao(texto)];
  const por = {}; for (const o of ocorrencias) por[o.codigo] = (por[o.codigo] || 0) + 1;
  return { ocorrencias, porCodigo: por, graves: ocorrencias.filter((o) => o.severidade === 'grave').length, medias: ocorrencias.filter((o) => o.severidade === 'media').length, leves: ocorrencias.filter((o) => o.severidade === 'leve').length };
}

/** Para o gerador: a frase candidata tem erro que obriga rejeição? */
export function rejeitarCandidato(frase) {
  const o = [...criticoConcordancia(frase), ...criticoDescricao(frase)].find((x) => x.rejeitar);
  return o || null;
}
