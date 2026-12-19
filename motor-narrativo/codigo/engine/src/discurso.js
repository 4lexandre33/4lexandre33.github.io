/**
 * Fase 6 · planejador de discurso e correferência (seções 37 e 40).
 *
 * Relações discursivas (inspiradas na RST) entre frases vizinhas, inferidas do que cada frase é (tipo, quem age,
 * desfecho): causa, consequência, contraste, concessão, condição, explicação, elaboração, exemplificação,
 * comparação, sequência temporal, motivação, evidência, justificativa, preparação, transição e resolução.
 * O conectivo sai da relação: um conectivo que pede uma relação que não existe é retirado (só quando a relação é
 * conhecida); na frase composta, a junção é escolhida pela relação entre as duas partes (mesmo sujeito → elipse;
 * sujeitos diferentes ao mesmo tempo → "enquanto isso"; descrição do mesmo lugar → elaboração).
 * Correferência: sujeito oculto quando o tópico continua, pronome trocado pelo nome quando há outro personagem do
 * mesmo gênero na frase anterior, apelido controlado (não serve só para evitar repetir o nome).
 */
import { lematizar } from './morfologia.js';
import { exporEstado, escalarRng } from './serializacao.js';

export const RELACOES = ['causa', 'consequencia', 'contraste', 'concessao', 'condicao', 'explicacao', 'elaboracao', 'exemplificacao', 'comparacao', 'sequencia', 'motivacao', 'evidencia', 'justificativa', 'preparacao', 'transicao', 'resolucao'];
// conectivo no começo da frase → relações que ele expressa
export const CONECTIVOS = {
  mas: ['contraste', 'concessao'], 'porém': ['contraste', 'concessao'], 'no entanto': ['contraste', 'concessao'], entretanto: ['contraste', 'concessao'], contudo: ['contraste', 'concessao'], 'só que': ['contraste'],
  'mesmo assim': ['concessao'], 'ainda assim': ['concessao'], 'apesar disso': ['concessao'],
  'por isso': ['consequencia'], portanto: ['consequencia', 'resolucao'], 'com isso': ['consequencia', 'resolucao'], 'por causa disso': ['consequencia'], 'daí': ['consequencia'],
  porque: ['causa', 'explicacao', 'justificativa'], pois: ['causa', 'explicacao', 'justificativa'], afinal: ['justificativa', 'explicacao'],
  'por exemplo': ['exemplificacao'], 'ou seja': ['explicacao', 'elaboracao'], 'de fato': ['evidencia', 'elaboracao'], 'além disso': ['elaboracao'], 'aliás': ['elaboracao'],
  'por fim': ['resolucao'], enfim: ['resolucao'], 'no fim': ['resolucao'],
  'enquanto isso': ['sequencia'], 'ao mesmo tempo': ['sequencia'],
};
/**
 * v4.90 · P08-B-01 (seção 74): o conectivo decorre da relação. Para cada relação, as formas no começo da frase e na junção de
 * duas orações. A taxa é a chance de a relação ganhar conectivo quando ainda não tem (o resto fica implícito, como na prosa
 * humana, que deixa muita relação sem marca). Causa não abre frase ("Porque…" solto é fragmento): só entra na junção.
 */
export const CONECTIVO_DA_RELACAO = {
  causa: { inicio: [], juncao: [' porque '], taxa: 0 },
  explicacao: { inicio: [], juncao: [' porque ', ' — '], taxa: 0 },
  justificativa: { inicio: ['Afinal,'], juncao: [' porque '], taxa: 0.1 },
  consequencia: { inicio: ['Por isso,', 'Com isso,'], juncao: [', e por isso ', '; por isso, '], taxa: 0.12 },
  contraste: { inicio: ['Mas', 'Só que'], juncao: [', mas ', '; só que '], taxa: 0.35 },
  concessao: { inicio: ['Mesmo assim,', 'Ainda assim,'], juncao: [', mas mesmo assim ', '; ainda assim, '], taxa: 0.3 },
  evidencia: { inicio: ['De fato,'], juncao: [' — '], taxa: 0.08 },
  resolucao: { inicio: ['No fim,'], juncao: ['; no fim, '], taxa: 0 },
};
const PALAVRA_COMUM = /^(Ele|Ela|Eles|Elas|O|A|Os|As|Um|Uma|Ninguém|Alguém|Nada|Tudo|Havia|Houve|Foi|Era|Não|Isso|Aquilo|Na|No|Nas|Nos|Com|Sem|Para|Pela|Pelo|Mais|Todo|Toda|Todos|Ninguem|Dessa|Desta|Daquela|Daquele|Aquela|Aquele|Essa|Esse|Esta|Este|Seu|Sua)$/;
const ABRE_COM_CONECTIVO = /^(e|então|depois|agora|ainda|já|só|mas|porém|enfim|afinal|por isso|com isso|mesmo assim|de fato)\b/i;
/** Relações de contraste e concessão precisam de prova: se a relação não é conhecida, o texto tem de mostrar o contraste. */
const CONTRASTIVOS = new Set(['mas', 'porém', 'no entanto', 'entretanto', 'contudo', 'só que', 'mesmo assim', 'ainda assim', 'apesar disso']);
const negativa = (t) => /\b(não|nunca|nada|ninguém|nem|sem)\b/i.test(t || '');
const RE_CON = new RegExp(`^(${Object.keys(CONECTIVOS).sort((a, b) => b.length - a.length).join('|')})\\b,?\\s*`, 'i');

/** Relação entre a frase anterior e a atual, pelo que cada uma é. null = não dá para afirmar. */
export function relacaoEntre(prev, cur) {
  if (!prev || prev.tipo === 'quebra' || cur.tipo === 'quebra') return 'transicao';
  const p = prev.tipo, c = cur.tipo;
  if (c === 'obstaculo' && (prev.objetivo || p === 'orientacao' || p === 'aposta')) return 'contraste';
  if (c === 'nucleo' && ['obstaculo', 'aposta', 'selecao'].includes(p)) return ['sim', 'simMas'].includes(cur.resultado) ? 'concessao' : 'consequencia';
  if (c === 'nucleo' && p === 'nucleo') return null; // dentro do mesmo desfecho, o próprio texto do enredo decide
  if (['sequela', 'consequencia', 'pendencia'].includes(c) && ['nucleo', 'obstaculo', 'interferencia', 'consequencia'].includes(p)) return 'consequencia';
  if (c === 'interior' && ['nucleo', 'consequencia'].includes(p)) return 'consequencia';
  if (c === 'avaliacao') return 'preparacao';
  if (c === 'orientacao') return 'preparacao';
  if (c === 'exposicao') return 'elaboracao';
  if (c === 'pista') return 'evidencia';
  if (c === 'interferencia') return 'contraste';
  if (c === 'acao' && p === 'acao') return 'sequencia';
  if (c === 'acao' && (p === 'fala' || p === 'interior' || p === 'descricao' || p === 'sentimento')) return 'sequencia';
  if (c === 'descricao' && p === 'descricao') return 'elaboracao';
  return null;
}

/**
 * Confere o conectivo do começo da frase contra a relação com a anterior. Devolve { texto, retirado, conectivo, relacao }.
 * "Por fim" e "enfim" pedem um fechamento de verdade (pelo menos duas ações seguidas antes, ou um desfecho).
 */
export function validarConectivo(texto, prev, meta, recentes = []) {
  const m = RE_CON.exec(texto); if (!m) return { texto, retirado: false };
  const con = m[1].toLowerCase(); const rel = relacaoEntre(prev, meta);
  let ok = rel == null ? true : CONECTIVOS[con].includes(rel);
  // v4.90 · P08-B-01: contraste sem relação é erro — com a relação desconhecida, só fica se o texto mostra o contraste
  // (uma das duas frases nega e a outra afirma); senão sai
  if (rel == null && CONTRASTIVOS.has(con) && negativa(prev?.texto) === negativa(texto.slice(m[0].length))) ok = false;
  if (['por fim', 'enfim', 'no fim'].includes(con)) { const seq = recentes.slice(-3); ok = seq.length >= 2 && seq.every((f) => f.tipo === 'acao' && f.quem === meta.quem); }
  if (rel === 'transicao' && ['contraste', 'concessao', 'consequencia'].some((r) => CONECTIVOS[con].includes(r))) ok = false;
  if (ok) return { texto, retirado: false, conectivo: con, relacao: rel };
  const resto = texto.slice(m[0].length); if (!resto) return { texto, retirado: false };
  return { texto: resto.charAt(0).toUpperCase() + resto.slice(1), retirado: true, conectivo: con, relacao: rel };
}

const PESSOAS_RE = (P) => new RegExp(`^(${Object.values(P).flatMap((p) => [p.nome, ...(p.apelidos || [])]).filter(Boolean).sort((a, b) => b.length - a.length).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`);
/** Sujeito da frase (id do personagem) se ela começa por nome ou apelido. */
export function sujeitoInicial(texto, P, cacheRe) {
  const m = cacheRe.exec(texto); if (!m) return null;
  return Object.keys(P).find((k) => P[k].nome === m[1] || (P[k].apelidos || []).includes(m[1])) || null;
}

/**
 * Junção de uma frase composta pela relação entre as partes. a, b: textos (b ainda com maiúscula).
 * Devolve { texto, relacao, juncao } ou null se a junção não se sustenta.
 */
export function juntar(a, b, { P, re, foraDisponivel = false, escolher = (l) => l[0], relacao = null }) {
  const sa = sujeitoInicial(a, P, re), sb = sujeitoInicial(b, P, re);
  const corpoA = a.replace(/\.$/, '');
  // v4.90 · P08-B-01: relação conhecida entre as partes decide a junção (causa → "porque", contraste → "mas"…)
  if (relacao && CONECTIVO_DA_RELACAO[relacao]?.juncao.length) { const j = escolher(CONECTIVO_DA_RELACAO[relacao].juncao); const bm = sb ? b : b.charAt(0).toLowerCase() + b.slice(1); return { texto: corpoA + j + bm, relacao, juncao: j.trim() || '—' }; }
  if (sa && sb && sa === sb) { // mesmo sujeito: coordenação com elipse
    const nome = re.exec(b)[1]; const resto = b.slice(nome.length).trim();
    const v = resto.split(/\s/)[0]; if (!lematizar(v) || /^(se|não|nunca|já)$/.test(v)) return null;
    return { texto: `${corpoA} e ${resto}`, relacao: 'sequencia', juncao: 'elipse' };
  }
  const bMin = /^(Gojo|Yaga|Shoko|Megumi|Geto|Toji|Kiyoshi|Satoru|O Infinito|O Azul|Os Seis)/.test(b) || sb ? b : b.charAt(0).toLowerCase() + b.slice(1);
  if (sb && sa !== sb) { const j = escolher(['; enquanto isso, ', '; ao mesmo tempo, ', '; ']); return { texto: corpoA + j + bMin, relacao: 'sequencia', juncao: j.trim() || ';' }; }
  // b sem pessoa no começo: fala do lugar → elaboração; "lá fora" só se houver um fora
  const opcoes = ['; ', ' — ', ', e '];
  // "lá fora" é transição de espaço: só se a segunda parte fala de algo que está fora (céu, chuva, vento, pátio, rua…)
  if (foraDisponivel && !/lá fora|lado de fora/i.test(b) && /\b(céu|chuva|vento|pátio|rua|telhad|jardim|árvore|nuvem|nuvens|portão|muro|estrada|grilos|pássaros|sol|lua)/i.test(b)) opcoes.push('. Lá fora, ');
  const j = escolher(opcoes); const b2 = j === '. Lá fora, ' ? bMin : bMin;
  return { texto: corpoA + j + b2, relacao: j === '. Lá fora, ' ? 'transicao' : 'elaboracao', juncao: j.trim() || ';' };
}

/**
 * Correferência na frase aceita: sujeito oculto (tópico contínuo), desambiguação de pronome, apelido sob controle.
 * estado: { ultimaElipse, apelidoEm: Map(id → índice), i } (índice da frase no capítulo)
 */
export function refinarReferencia(texto, meta, prev, { P, re, estado }) {
  const out = { texto, mudanca: null };
  if (!meta.quem || !P[meta.quem] || meta.tipo === 'fala' || /^—/.test(texto)) return out;
  const p = P[meta.quem];
  // 1. pronome no começo com outro personagem do mesmo gênero citado na frase anterior → nome
  if (/^(Ele|Ela)\b/.test(texto) && prev && prev.tipo !== 'quebra') {
    const outro = Object.keys(P).find((k) => k !== meta.quem && P[k].genero === p.genero && new RegExp(`\\b${P[k].nome}\\b`).test(prev.texto || ''));
    if (outro) { out.texto = texto.replace(/^(Ele|Ela)\b/, p.nome); out.mudanca = 'pronome desambiguado'; return out; }
  }
  // 2. apelido de novo cedo demais → nome
  for (const ap of p.apelidos || []) if (texto.includes(ap)) {
    const ult = estado.apelidoEm.get(meta.quem); if (ult != null && estado.i - ult < 10) { const rival = prev && Object.keys(P).some((k) => k !== meta.quem && P[k].genero === p.genero && new RegExp(`\\b${P[k].nome}\\b`).test(prev.texto || '')); const pron = p.genero === 'f' ? 'ela' : 'ele'; const noInicio = texto.startsWith(ap) || texto.startsWith(ap.charAt(0).toUpperCase() + ap.slice(1)); out.texto = noInicio && !rival && prev?.quem === meta.quem ? texto.replace(new RegExp('^' + ap.charAt(0) + '?' + ap.slice(1), 'i'), pron.charAt(0).toUpperCase() + pron.slice(1)) : texto.replace(ap, p.nome); out.mudanca = 'apelido trocado'; } else estado.apelidoEm.set(meta.quem, estado.i);
    if (out.mudanca) return out;
  }
  // 3. sujeito oculto: mesma pessoa agindo na frase anterior do mesmo parágrafo, sem rival do mesmo gênero, sem elipse logo antes
  if (prev && prev.tipo !== 'quebra' && prev.tipo !== 'fala' && prev.quem === meta.quem && ['acao', 'interior', 'sentimento'].includes(meta.tipo) && estado.i - (estado.ultimaElipse ?? -9) > 2) {
    const m = re.exec(texto); const s0 = m ? m[1] : /^(Ele|Ela)\b/.exec(texto)?.[1];
    if (s0 && (s0 === p.nome || s0 === 'Ele' || s0 === 'Ela' || (p.apelidos || []).includes(s0))) {
      const resto = texto.slice(s0.length).trimStart(); const v = resto.split(/[\s,]/)[0];
      const rival = Object.keys(P).some((k) => k !== meta.quem && P[k].genero === p.genero && new RegExp(`\\b${P[k].nome}\\b`).test(prev.texto || ''));
      const lm = lematizar(v);
      if (!rival && lm && lm.pessoa === 2 && !/^(se|não|nunca|já|só)$/.test(v) && estado.semente() < 0.4) { out.texto = resto.charAt(0).toUpperCase() + resto.slice(1); out.mudanca = 'sujeito oculto'; estado.ultimaElipse = estado.i; }
    }
  }
  return out;
}

export function criarDiscurso({ P, rnd, gerar = true }) {
  const re = PESSOAS_RE(P);
  const stats = { conectivosRetirados: {}, conectivosMantidos: {}, conectivosGerados: {}, juncoes: {}, relacoes: {}, correferencia: {} };
  /** O conectivo que a relação pede, se a frase pode recebê-lo. */
  function conectivoPara(t, meta, prev, recentes) {
    if (!prev || ['fala', 'quebra'].includes(meta.tipo) || /^[—"«]/.test(t) || ABRE_COM_CONECTIVO.test(t)) return null;
    const rel = meta.relacao || relacaoEntre(prev, meta); const C = rel && CONECTIVO_DA_RELACAO[rel]; if (!C || !C.inicio.length || !C.taxa) return null;
    if (!meta.relacao && rel === 'consequencia' && !['consequencia', 'sequela', 'pendencia'].includes(meta.tipo)) return null; // o desfecho que falha não é 'por isso': às vezes é só o que se vê
    if (recentes.slice(-3).some((f) => RE_CON.test(f.texto || '') || ABRE_COM_CONECTIVO.test(f.texto || ''))) return null; // dois seguidos, não
    if (rnd() >= C.taxa) return null;
    // a primeira palavra só vai para minúscula se for palavra comum conhecida; nome próprio (de qualquer universo) fica como está
    const w0 = (t.match(/^\S+/) || [''])[0]; const comum = PALAVRA_COMUM.test(w0); const nome = re.exec(t);
    if (!comum && !nome) return null;
    const con = C.inicio[Math.floor(rnd() * C.inicio.length)]; const corpo = comum ? t.charAt(0).toLowerCase() + t.slice(1) : t;
    return { texto: `${con} ${corpo}`, conectivo: con.replace(/,$/, '').toLowerCase(), relacao: rel };
  }
  const estado = { apelidoEm: new Map(), ultimaElipse: null, i: 0, semente: rnd };
  return exporEstado({
    re, stats, estado,
    novoCapitulo() { estado.apelidoEm.clear(); estado.ultimaElipse = null; estado.i = 0; },
    /** Antes de aceitar a frase: conectivo e referência. Devolve o texto final. */
    preparar(texto, meta, prev, recentes) {
      let t = texto;
      const v = validarConectivo(t, prev, meta, recentes);
      if (v.conectivo) (v.retirado ? stats.conectivosRetirados : stats.conectivosMantidos)[v.conectivo] = ((v.retirado ? stats.conectivosRetirados : stats.conectivosMantidos)[v.conectivo] || 0) + 1;
      t = v.texto;
      // v4.90 · P08-B-01: relação conhecida sem marca pode ganhar o conectivo que decorre dela (com taxa, nunca dois seguidos)
      if (gerar && !v.conectivo) { const g = conectivoPara(t, meta, prev, recentes); if (g) { t = g.texto; stats.conectivosGerados[g.conectivo] = (stats.conectivosGerados[g.conectivo] || 0) + 1; } }
      const r = refinarReferencia(t, meta, prev, { P, re, estado }); if (r.mudanca) { stats.correferencia[r.mudanca] = (stats.correferencia[r.mudanca] || 0) + 1; t = r.texto; }
      const rel = relacaoEntre(prev, meta); if (rel) stats.relacoes[rel] = (stats.relacoes[rel] || 0) + 1;
      return t;
    },
    aceitou() { estado.i++; },
    juntar(a, b, op) { const j = juntar(a, b, { P, re, ...op }); if (j) stats.juncoes[j.juncao] = (stats.juncoes[j.juncao] || 0) + 1; return j; },
  }, { stats, estado }, {});
}
