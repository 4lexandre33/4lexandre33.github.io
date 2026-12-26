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

/**
 * v4.91 · P08-B-02 (seção 74): progressão temática. Informação conhecida (dada) vem antes da nova: a frase abre pelo que o
 * leitor já tem (pronome, nome conhecido, algo já mencionado, a moldura de tempo e lugar). Um referente que já apareceu deixa
 * de ser "um X" e passa a ser "o X". E a mudança de cena é explícita: a primeira frase depois da quebra diz quando ou onde.
 */
export const MARCA_TEMPO = /^(Mais tarde|Depois|Logo|No dia seguinte|Na manhã|Na mesma|Naquela|Naquele|Na noite|Na tarde|À noite|À tarde|De manhã|Pela manhã|Ao amanhecer|Ao anoitecer|Ao entardecer|Ao cair|Horas|Dias|Duas horas|Dois dias|Três dias|Uma hora|Meia hora|Semanas|Quando|Enquanto|Antes|Perto d[ao]|No fim|No começo|Numa|Num|Na volta|No caminho|De volta|Ainda naquel|Já de noite|Já tarde|Ao meio-dia|Era |Fazia |Nos dias|No meio|Naqueles|Naquelas|Em seguida|Pouco depois|Minutos|Ao voltar|Ao chegar|Bem cedo|Cedo|Assim que|Logo que|Depois que|Antes que|Mal |Tarde da noite|De madrugada|De tarde|De noite|Ao fim|Mal o sol|Com o sol)/;
/** Moldura anteposta: até quatro palavras antes da primeira vírgula, sem verbo de ação de pessoa ("Bem cedo,", "Sob a chuva fina,"). */
const MOLDURA_ANTEPOSTA = /^(?![A-ZÁÉÍÓÚ]\p{Ll}+ (?:disse|olhou|foi|voltou))(?:\S+ ){0,3}\S+, /u;
const MARCA_LUGAR = /\b(n[oa]s?|em|pel[oa]s?|ao|à|até|para [oa]s?|d[oa]s?|[oa]s?) (\p{L}+ )?(mansão|jardim|campo|quarto|cozinha|templo|corredor|pátio|rua|cidade|escola|estrada|varanda|sala|casa|porto|farol|praia|aldeia|mercado|ilha|cais|enfermaria|biblioteca|mata|floresta|portão|telhado|dojo|salão|vila|barco|vale|colina|rio|poço|celeiro|oficina|loja|solar|doca|píer|trapiche|armazém|capela|igreja|sobrado|quintal|horta|rochedo|enseada)\b/iu;
/** Como a frase abre: pelo conhecido (pronome, nome, algo mencionado), pela moldura (tempo, lugar) ou pelo novo (indefinido). */
export function inicioDaFrase(texto, { conhecidos = new Set(), re = null } = {}) {
  const t = (texto || '').replace(/^[—«"\s]+/, '');
  if (MARCA_TEMPO.test(t) || MOLDURA_ANTEPOSTA.test(t) || /^(N[oa]s?|Em|Pel[oa]|Lá|Ali|Aqui|Do lado|Dentro|Fora|Longe|Perto)\b/.test(t)) return 'moldura';
  if (/^(Ele|Ela|Eles|Elas|Isso|Aquilo|Isto|Ninguém|Todos)\b/.test(t) || (re && re.exec(t))) return 'conhecido';
  const ind = /^(Um|Uma|Uns|Umas) (\p{L}+(?: d[eao]s? \p{L}+)?)/u.exec(t); if (ind) return conhecidos.has(ind[2].toLowerCase()) ? 'conhecido-como-novo' : 'novo';
  const def = /^(O|A|Os|As) (\p{L}+)/u.exec(t); if (def) return 'definido';
  return 'outro';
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
/* MN-L07: a expressão de cada nome é feita uma vez por discurso (sem flag g, test não guarda posição: mesmo resultado); o cache não entra no estado exportado */
const reNome = (c, nome) => { let r = c.get(nome); if (!r) { const re = new RegExp(`\\b${nome}\\b`); const literal = /^[\p{L}\p{M} '’-]+$/u.test(String(nome));
  /* nome sem metacaractere: sem a palavra no texto, a expressão não casa — o includes poupa o teste (mesmo resultado) */
  r = literal ? { test: (t) => t.includes(nome) && re.test(t) } : re; c.set(nome, r); } return r; };
export function refinarReferencia(texto, meta, prev, { P, re, estado, cacheRe = new Map(), pronomeDeContinuidade = false, elipse = 0.4 }) {
  const out = { texto, mudanca: null };
  if (!meta.quem || !P[meta.quem] || meta.tipo === 'fala' || /^—/.test(texto)) return out;
  const p = P[meta.quem];
  // 1. pronome no começo com outro personagem do mesmo gênero citado na frase anterior → nome
  if (/^(Ele|Ela)\b/.test(texto) && prev && prev.tipo !== 'quebra') {
    const outro = Object.keys(P).find((k) => k !== meta.quem && P[k].genero === p.genero && reNome(cacheRe, P[k].nome).test(prev.texto || ''));
    if (outro) { out.texto = texto.replace(/^(Ele|Ela)\b/, p.nome); out.mudanca = 'pronome desambiguado'; return out; }
  }
  // 2. apelido de novo cedo demais → nome
  for (const ap of p.apelidos || []) if (texto.includes(ap)) {
    const ult = estado.apelidoEm.get(meta.quem); if (ult != null && estado.i - ult < 10) { const rival = prev && Object.keys(P).some((k) => k !== meta.quem && P[k].genero === p.genero && reNome(cacheRe, P[k].nome).test(prev.texto || '')); const pron = p.genero === 'f' ? 'ela' : 'ele'; const noInicio = texto.startsWith(ap) || texto.startsWith(ap.charAt(0).toUpperCase() + ap.slice(1)); out.texto = noInicio && !rival && prev?.quem === meta.quem ? texto.replace(new RegExp('^' + ap.charAt(0) + '?' + ap.slice(1), 'i'), pron.charAt(0).toUpperCase() + pron.slice(1)) : texto.replace(ap, p.nome); out.mudanca = 'apelido trocado'; } else estado.apelidoEm.set(meta.quem, estado.i);
    if (out.mudanca) return out;
  }
  // 3. sujeito oculto: mesma pessoa agindo na frase anterior do mesmo parágrafo, sem rival do mesmo gênero, sem elipse logo antes
  if (prev && prev.tipo !== 'quebra' && prev.tipo !== 'fala' && prev.quem === meta.quem && ['acao', 'interior', 'sentimento'].includes(meta.tipo) && estado.i - (estado.ultimaElipse ?? -9) > 2) {
    const m = re.exec(texto); const s0 = m ? m[1] : /^(Ele|Ela)\b/.exec(texto)?.[1];
    if (s0 && (s0 === p.nome || s0 === 'Ele' || s0 === 'Ela' || (p.apelidos || []).includes(s0))) {
      const resto = texto.slice(s0.length).trimStart(); const v = resto.split(/[\s,]/)[0];
      const rival = Object.keys(P).some((k) => k !== meta.quem && P[k].genero === p.genero && reNome(cacheRe, P[k].nome).test(prev.texto || ''));
      const lm = lematizar(v);
      if (!rival && lm && lm.pessoa === 2 && !/^(se|não|nunca|já|só)$/.test(v) && estado.semente() < elipse) { out.texto = resto.charAt(0).toUpperCase() + resto.slice(1); out.mudanca = 'sujeito oculto'; estado.ultimaElipse = estado.i; }
      /* MN-K03 · candidato de gramática (experimento comPronomeDeContinuidade): a mesma pessoa de novo, sem rival, abrindo pelo nome → pronome */
      else if (pronomeDeContinuidade && !rival && s0 === p.nome && (p.genero === 'f' || p.genero === 'm')) { out.texto = (p.genero === 'f' ? 'Ela' : 'Ele') + texto.slice(s0.length); out.mudanca = 'pronome de continuidade'; }
    }
  }
  return out;
}

export function criarDiscurso({ P, rnd, gerar = true, progressao = true, pronomeDeContinuidade = false, elipse = 0.4 }) {
  const re = PESSOAS_RE(P);
  const stats = { conectivosRetirados: {}, conectivosMantidos: {}, conectivosGerados: {}, juncoes: {}, relacoes: {}, correferencia: {}, inicios: {}, retomadas: 0, transicoesExplicitadas: 0 };
  const conhecidos = new Set(); // v4.91: referentes já apresentados no capítulo ("aprendiz de jardineiro", "mensageiro sem brasão")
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
  const estado = { apelidoEm: new Map(), ultimaElipse: null, i: 0, semente: rnd }; const cacheRe = new Map();
  return exporEstado({
    re, stats, estado,
    novoCapitulo() { estado.apelidoEm.clear(); estado.ultimaElipse = null; estado.i = 0; conhecidos.clear(); },
    /** Antes de aceitar a frase: conectivo e referência. Devolve o texto final. */
    preparar(texto, meta, prev, recentes) {
      let t = texto;
      const v = validarConectivo(t, prev, meta, recentes);
      if (v.conectivo) (v.retirado ? stats.conectivosRetirados : stats.conectivosMantidos)[v.conectivo] = ((v.retirado ? stats.conectivosRetirados : stats.conectivosMantidos)[v.conectivo] || 0) + 1;
      t = v.texto;
      // v4.90 · P08-B-01: relação conhecida sem marca pode ganhar o conectivo que decorre dela (com taxa, nunca dois seguidos)
      if (gerar && !v.conectivo) { const g = conectivoPara(t, meta, prev, recentes); if (g) { t = g.texto; stats.conectivosGerados[g.conectivo] = (stats.conectivosGerados[g.conectivo] || 0) + 1; } }
      if (progressao && meta.tipo !== 'fala' && !/^[—«"]/.test(t)) {
        // dado → novo: referente já apresentado não volta como "um X"; vira "o X"
        const ind = /^(Um|Uma|Uns|Umas) (\p{L}+(?: d[eao]s? \p{L}+)?)/u.exec(t);
        if (ind && conhecidos.has(ind[2].toLowerCase())) { t = { Um: 'O', Uma: 'A', Uns: 'Os', Umas: 'As' }[ind[1]] + t.slice(ind[1].length); stats.retomadas++; }
        // mudança de cena explícita: depois da quebra, a primeira frase diz quando ou onde (se não diz, ganha "Mais tarde,")
        if (prev?.tipo === 'quebra' && ['transicao', 'descricao', 'acao'].includes(meta.tipo) && inicioDaFrase(t, { re }) !== 'moldura' && !MARCA_TEMPO.test(t) && !MARCA_LUGAR.test(t)) { const w0 = (t.match(/^\S+/) || [''])[0]; const nome = re.exec(t); if (PALAVRA_COMUM.test(w0) || nome) { t = 'Mais tarde, ' + (nome ? t : t.charAt(0).toLowerCase() + t.slice(1)); stats.transicoesExplicitadas++; } }
        const k = inicioDaFrase(t, { conhecidos, re }); stats.inicios[k] = (stats.inicios[k] || 0) + 1;
      }
      const r = refinarReferencia(t, meta, prev, { P, re, estado, cacheRe, pronomeDeContinuidade, elipse }); if (r.mudanca) { stats.correferencia[r.mudanca] = (stats.correferencia[r.mudanca] || 0) + 1; t = r.texto; }
      const rel = relacaoEntre(prev, meta); if (rel) stats.relacoes[rel] = (stats.relacoes[rel] || 0) + 1;
      return t;
    },
    aceitou(texto = '') { estado.i++; if (progressao) for (const m of String(texto).matchAll(/\b(?:um|uma|uns|umas) (\p{L}+(?: d[eao]s? \p{L}+)?)/giu)) { conhecidos.add(m[1].toLowerCase()); if (conhecidos.size > 200) conhecidos.delete(conhecidos.values().next().value); } },
    juntar(a, b, op) { const j = juntar(a, b, { P, re, ...op }); if (j) stats.juncoes[j.juncao] = (stats.juncoes[j.juncao] || 0) + 1; return j; },
  }, { stats, estado }, {});
}
