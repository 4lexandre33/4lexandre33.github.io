/**
 * Fase 7 · os 24 críticos especializados (seção 48) e a separação entre restrição obrigatória e preferência (seção 49).
 *
 * Cada crítico lê o capítulo como frases com metadados (tipo, quem, ato, emoção, evento…) e, quando há, o estado da
 * obra (núcleo, agentes, inteligência narrativa, mundo). Toda ocorrência é estruturada:
 *   { codigo, critico, severidade: 'grave'|'media'|'leve', evidencia, afetados, motivo, correcao, impacto, rejeitar, confianca, dura, dimensao, frase }
 * "dura" = viola uma restrição obrigatória (identidade, cronologia, estado de entidade, pré-condição, regra do universo,
 * continuidade, conhecimento do personagem, integridade de transação): nenhuma nota de estilo compensa.
 * Nenhum crítico devolve só uma nota: ele aponta a frase e diz o porquê.
 */
import { criticoConcordancia, criticoDialogo, criticoDescricao } from './criticos.js';
import { errosDeForma } from './qualidade.js';
import { lematizar, conjugar } from './morfologia.js';
import { assinatura } from './semantica.js';
import { validarConectivo, relacaoEntre } from './discurso.js';
import { PRECEDE } from './narrativa.js';
import { colocacao } from './semantica.js';

// v4.25 · P03-F-05: estatuto de uma proposição numa frase — fato, inferência, hipótese ou possibilidade
export const MARCAS_ESTATUTO = [
  [/\b(talvez|quem sabe|possivelmente|pode ter|poderia ter|podia ter|caso|se (?:\p{Ll}+ )?(?:tivesse|estivesse|fosse))\b/iu, 'possibilidade'],
  [/\b(provavelmente|parec(?:ia|eu|e)|suspeit\p{L}*|achava que|acreditava que|imaginou que|supôs|desconfiava|dizem que|diziam que|diz(?:ia)?-se|corria (?:o boato|a notícia) de que|teria|teriam|deve ter|devia ter)\b/iu, 'hipotese'],
  [/\b(portanto|logo|então concluiu|só podia|deduziu)\b/iu, 'inferencia'],
];
export function estatutoDe(f, prop = null, est = {}) {
  if (prop && est.estatutoDe) { const e = est.estatutoDe(prop); if (e) return e; }
  if (f.estatuto) return f.estatuto;
  for (const [re, e] of MARCAS_ESTATUTO) if (re.test(f.texto || '')) return e;
  return 'fato';
}
export const CRITICOS = ['gramatical', 'morfologico', 'sintatico', 'semantico', 'causal', 'temporal', 'espacial', 'epistemologico', 'psicologico', 'emocional', 'narrativo', 'estilistico', 'canonico', 'discursivo', 'lexical', 'repeticao', 'dialogos', 'relevancia', 'informacao', 'continuidade', 'perspectiva', 'planejamento', 'pendencias', 'transicoes'];
// dimensão da pontuação (seção 50) a que cada crítico pesa
export const DIMENSAO_DO_CRITICO = { gramatical: 'naturalidade', morfologico: 'naturalidade', sintatico: 'naturalidade', lexical: 'naturalidade', semantico: 'coesao', discursivo: 'coesao', transicoes: 'coesao', causal: 'causal', planejamento: 'causal', temporal: 'continuidade', espacial: 'continuidade', continuidade: 'continuidade', canonico: 'continuidade', epistemologico: 'continuidade', psicologico: 'personagens', emocional: 'personagens', perspectiva: 'personagens', dialogos: 'dialogos', narrativo: 'relevancia', relevancia: 'relevancia', informacao: 'relevancia', pendencias: 'relevancia', repeticao: 'diversidade', estilistico: 'diversidade' };
const DURAS = new Set(['CONT-MORTO-TEXTO', 'CANON-MORTO', 'TEMP-RETROCESSO', 'EPIST-REVELACAO-PRECOCE', 'ESP-PRECONDICAO', 'GRAM-GENERO', 'GRAM-NUMERO', 'PERSP-INTERIOR-ALHEIO', 'CANON-TECNICA']);
const IMPACTO = { grave: 3, media: 1, leve: 0.25 };

const oc = (critico, codigo, severidade, frase, evidencia, motivo, extra = {}) => ({ codigo, critico, severidade, evidencia: String(evidencia || '').slice(0, 160), afetados: extra.afetados || [], motivo, correcao: extra.correcao ?? null, impacto: IMPACTO[severidade], rejeitar: !!extra.rejeitar || DURAS.has(codigo), confianca: extra.confianca ?? 0.7, dura: DURAS.has(codigo), dimensao: DIMENSAO_DO_CRITICO[critico], frase: frase ?? null, entidade: extra.entidade ?? (extra.afetados || []).find((x) => x != null && !/^ev_/.test(x)) ?? null, evento: extra.evento ?? ((extra.afetados || []).find((x) => /^ev_/.test(String(x))) ?? (/^ev_\d+$/.test(String(evidencia)) ? String(evidencia) : null)) });
const fr = (frases) => frases.map((f, i) => ({ ...f, i })).filter((f) => f.tipo !== 'quebra' && f.tipo !== 'titulo');
const OPOSTOS = [['aceso', 'apagado'], ['aceso', 'apagada'], ['acesa', 'apagada'], ['aberto', 'fechado'], ['aberta', 'fechada'], ['cheio', 'vazio'], ['cheia', 'vazia'], ['seco', 'molhado'], ['seca', 'molhada'], ['quente', 'frio'], ['quente', 'fria'], ['silêncio', 'barulho']];
const IRREG_PERF = { fazer: 'fez', dizer: 'disse', trazer: 'trouxe', poder: 'pôde', querer: 'quis', saber: 'soube', pôr: 'pôs', ver: 'viu', vir: 'veio', ter: 'teve', estar: 'esteve', ser: 'foi', ir: 'foi', dar: 'deu', caber: 'coube' };
const NOITE = /\b(noite|madrugada|luar|lua cheia|estrelas)\b/i, DIA_SOL = /\bsol (batia|entrava|queimava|do meio-dia|forte)\b/i;

// ── v4.47 · P11-A-02: estado por entidade (sintagma nominal mínimo, cópula, oração, tempo, negação, modalidade) ──
const OPOSTO_DE = new Map(); for (const [a, b] of OPOSTOS) { OPOSTO_DE.set(a, b); OPOSTO_DE.set(b, a); }
const DETS = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'ao', 'à', 'pelo', 'pela', 'sobre', 'este', 'esta', 'esse', 'essa', 'aquele', 'aquela', 'seu', 'sua', 'meu', 'minha']);
const COPULAS = new Set(['estava', 'estavam', 'era', 'eram', 'ficou', 'ficaram', 'parecia', 'pareciam', 'está', 'estão', 'é', 'são', 'continuava', 'continuavam', 'seguia', 'seguiam', 'estivesse', 'estivessem', 'fosse', 'fossem', 'ficava', 'ficavam', 'permanecia']);
const GRAU = new Set(['tão', 'muito', 'bem', 'meio', 'toda', 'todo', 'inteira', 'inteiro', 'quase', 'completamente', 'totalmente', 'ainda']);
const QUEBRA_ORACAO = new Set(['e', 'mas', 'enquanto', 'que', 'porém', 'quando', 'onde', 'se']);
const TEMPO = /^(antes|depois|agora|já|logo|então|mais tarde|de repente|aos poucos|ontem|hoje|amanhã)$/;
const MODO = /^(talvez|parecia|pareciam|pensou|achou|imaginou|sonhou|se|quase|como se|dizem|diziam|supôs)$/;
/** Pares de estados opostos atribuídos à mesma entidade, na mesma frase, sem tempo, negação ou modalidade entre eles. */
export function contradicoesDeEstado(texto) {
  const toks = (texto.toLowerCase().match(/[\p{L}-]+|[,;:.!?—]/gu) || []); const atrib = []; let sujeito = null, ultimoNome = null, marcador = 0, aposCopula = false, neg = false, modal = false;
  for (let k = 0; k < toks.length; k++) {
    const w = toks[k];
    if (/^[;:.!?—]$/.test(w)) { sujeito = null; ultimoNome = null; aposCopula = false; neg = false; modal = false; marcador++; continue; }
    if (w === ',') { aposCopula = false; neg = false; continue; }
    if (TEMPO.test(w) || w === 'metade') { marcador++; continue; }
    if (w === 'não' || w === 'nunca' || w === 'nem') { neg = true; continue; } // a negação vale para o predicado da sua oração
    if (MODO.test(w)) { modal = true; continue; } // hipótese, aparência, pensamento: não afirma o estado
    if (QUEBRA_ORACAO.has(w)) { aposCopula = false; ultimoNome = null; neg = false; modal = false; if (DETS.has(toks[k + 1])) sujeito = null; continue; }
    if (COPULAS.has(w)) { aposCopula = true; if (ultimoNome) sujeito = ultimoNome; continue; }
    if (DETS.has(w)) { const n = toks[k + 1]; if (n && !OPOSTO_DE.has(n) && !DETS.has(n) && /^\p{L}/u.test(n)) { ultimoNome = n.replace(/s$/, ''); if (!aposCopula) sujeito = sujeito ?? ultimoNome; k++; } continue; }
    if (OPOSTO_DE.has(w)) {
      const ent = aposCopula ? sujeito ?? ultimoNome : ultimoNome ?? sujeito; if (!ent || neg || modal) continue;
      atrib.push({ entidade: ent, adj: w.replace(/[ao]s?$/, ''), forma: w, marcador });
      continue;
    }
    if (GRAU.has(w)) continue;
    if (!aposCopula && /^\p{L}{3,}$/u.test(w) && ultimoNome && !COPULAS.has(w)) { /* verbo ou nome solto: a oração segue */ }
  }
  const out = []; const visto = new Set();
  for (let a = 0; a < atrib.length; a++) for (let b = a + 1; b < atrib.length; b++) {
    const x = atrib[a], y = atrib[b];
    if (x.entidade !== y.entidade || x.marcador !== y.marcador) continue;
    if (OPOSTO_DE.get(x.forma) !== y.forma && !OPOSTOS.some(([p, q]) => (p.startsWith(x.adj) && q.startsWith(y.adj)) || (q.startsWith(x.adj) && p.startsWith(y.adj)))) continue;
    const key = x.entidade + '|' + x.forma + '|' + y.forma; if (visto.has(key)) continue; visto.add(key); out.push({ entidade: x.entidade, a: x.forma, b: y.forma });
  }
  return out;
}

/** v4.47 · P11-A-01 / seção 96: o que cada crítico conseguiu verificar neste capítulo (sem dados não é "válido"). */
function coberturaDosCriticos(cap, F, est) {
  const falas = F.filter((f) => f.tipo === 'fala').length, emocoes = F.filter((f) => f.tipo === 'emocao' && f.valencia != null).length;
  const sem = (motivo) => ({ estado: 'desconhecido', unidades: 0, motivo }), na = (motivo) => ({ estado: 'nao_aplicavel', unidades: 0, motivo }), ok = (n, motivo = null) => ({ estado: n ? 'verificado' : 'nao_aplicavel', unidades: n, motivo });
  return {
    gramatical: ok(F.length), morfologico: ok(F.length), sintatico: ok(F.length), semantico: ok(F.length), lexical: ok(F.length), estilistico: ok(F.length), repeticao: ok(F.length), relevancia: ok(F.length),
    causal: est.causal ? ok(est.causal.eventosNoCap ?? 1) : sem('sem grafo causal do capítulo'),
    temporal: est.eventosCap ? ok(est.eventosCap.length) : { estado: F.length ? 'parcial' : 'nao_aplicavel', unidades: F.length, motivo: 'só a luz da frase; sem eventos do núcleo para a ordem' },
    espacial: est.eventosCap ? ok(est.eventosCap.length) : sem('sem eventos do núcleo'),
    epistemologico: est.sabeFato || est.misterios ? ok(F.length) : sem('sem conhecimento dos personagens nem mistérios'),
    psicologico: est.tracos ? ok(falas, falas ? null : 'nenhuma fala') : sem('sem traços dos personagens'),
    emocional: emocoes ? ok(emocoes) : na('nenhuma emoção com valência'),
    narrativo: ok(F.length), canonico: est.mortosAntes || est.controle ? ok(F.length) : { estado: 'parcial', unidades: F.length, motivo: 'só a morte lida do texto' },
    discursivo: ok(Math.max(0, F.length - 1)), dialogos: falas ? ok(falas) : na('nenhuma fala'),
    informacao: ok(F.filter((f) => f.tipo === 'exposicao').length), continuidade: est.eventosCap || est.mortosAntes ? ok(F.length) : { estado: 'parcial', unidades: F.length, motivo: 'só o texto' },
    perspectiva: ok(F.filter((f) => f.quem).length), planejamento: ok((cap.plano || []).length), pendencias: est.pendenciasVencidas != null || est.abandonadas != null ? ok(1) : sem('sem pendências da obra'), transicoes: ok(F.length),
  };
}

/**
 * Críticos do capítulo. cap: { numero, frases, texto }; est (opcional): estado da obra no fim do capítulo.
 */
export function criticarCapitulo(cap, est = {}) {
  const F = fr(cap.frases || []); const texto = cap.texto || F.map((f) => f.texto).join(' ');
  const out = [];
  // 1 gramatical — concordância e erros de forma
  for (const f of F) for (const o of criticoConcordancia(f.texto)) out.push(oc('gramatical', o.codigo, o.severidade, f.i, o.evidencia, o.motivo, { correcao: o.correcao, confianca: o.confianca }));
  for (const e of errosDeForma(texto)) out.push(oc('gramatical', 'GRAM-FORMA', 'leve', null, e.exemplo, `${e.nome} (${e.n}×)`, { confianca: 0.8 }));
  // 2 morfológico — irregular conjugado como regular ("fazeu", "ponhou")
  for (const f of F) for (const w of f.texto.toLowerCase().match(/[\p{L}]+/gu) || []) {
    const l = lematizar(w); if (l?.adivinhado && IRREG_PERF[l.lema] && l.tempo === 'perfeito' && w !== IRREG_PERF[l.lema]) out.push(oc('morfologico', 'MORF-IRREGULAR', 'grave', f.i, w, `"${l.lema}" é irregular: o perfeito é "${IRREG_PERF[l.lema]}"`, { correcao: IRREG_PERF[l.lema], confianca: 0.85 }));
  }
  // 3 sintático — palavra funcional dobrada, conjunção pendurada no fim, frase sem verbo longa demais
  for (const f of F) {
    const m = f.texto.match(/\b(o|a|de|em|que|e|para|com)\s+\1\b/i); if (m) out.push(oc('sintatico', 'SINT-DOBRADA', 'media', f.i, m[0], 'palavra funcional repetida em sequência', { correcao: m[1] }));
    if (/[,;]\s*(e|mas|ou|que)\s*[.!?]$/.test(f.texto)) out.push(oc('sintatico', 'SINT-PENDURADA', 'media', f.i, f.texto.slice(-30), 'conjunção sem a oração que ela anuncia'));
    const ws = f.texto.match(/[\p{L}]+/gu) || [];
    if (ws.length > 14 && f.tipo !== 'fala' && !ws.some((w) => lematizar(w.toLowerCase())?.pessoa != null || /(ava|avam|ia|iam|ou|eu|iu|aram|eram|iram|ia|ão|á|é|ê)$/.test(w))) out.push(oc('sintatico', 'SINT-SEM-VERBO', 'leve', f.i, f.texto, 'frase longa sem verbo reconhecível', { confianca: 0.4 }));
  }
  // 4 semântico — predicados opostos sobre a MESMA entidade, no mesmo tempo e modo (v4.47 · P11-A-02: escopo por entidade)
  // cada adjetivo de estado é ligado ao núcleo que ele qualifica ("folha seca": folha; "a porta estava aberta": porta, sujeito
  // da oração); oração nova com sujeito próprio troca o escopo; marcador de tempo, negação ou modalidade separa os dois
  for (const f of F) for (const x of contradicoesDeEstado(f.texto)) out.push(oc('semantico', 'SEM-CONTRADICAO', 'grave', f.i, f.texto, `"${x.entidade}" está ${x.a} e ${x.b} ao mesmo tempo`, { entidade: x.entidade, confianca: 0.8 }));
  // 5 causal — do grafo causal (acontecimento importante sem causa; causa declarada sem caminho)
  if (est.causal) { const c = est.causal; if (c.semCausaNoCap) out.push(oc('causal', 'CAUSAL-SEM-CAUSA', 'media', null, `${c.semCausaNoCap} acontecimento(s)`, 'acontecimento importante sem causa nem motivação no grafo', { confianca: 0.6 })); if (c.suspeitasNoCap) out.push(oc('causal', 'CAUSAL-SUSPEITA', 'media', null, `${c.suspeitasNoCap}`, 'causa declarada entre agentes que não podiam saber um do outro', { confianca: 0.6 })); }
  // 6 temporal — o relógio não volta; sol forte numa cena de noite
  if (est.eventosCap) { // ordem pela cena (eventos transacionais são confirmados depois, mas pertencem à cena em que nasceram)
    const porCena = new Map(); for (const e of est.eventosCap) { if (!(e.instante.cena >= 0)) continue; const t0 = e.instante.dia * 1440 + (e.instante.m || 0); const x = porCena.get(e.instante.cena); if (!x || t0 < x.t) porCena.set(e.instante.cena, { t: t0, id: e.id }); }
    let ult = null; for (const [, x] of [...porCena].sort((a, b) => a[0] - b[0])) { if (ult != null && x.t < ult) out.push(oc('temporal', 'TEMP-RETROCESSO', 'grave', null, x.id, 'cena posterior começa num instante anterior ao da cena anterior', { afetados: [x.id] })); ult = Math.max(ult ?? x.t, x.t); } }
  for (const f of F) if (DIA_SOL.test(f.texto) && NOITE.test(f.texto)) out.push(oc('temporal', 'TEMP-LUZ', 'media', f.i, f.texto, 'sol forte e noite na mesma frase'));
  // 7 espacial — pré-condição de lugar ou objeto violada no núcleo
  for (const e of est.eventosCap || []) for (const v of e.violacoes || []) if (v === 'livre_ou_dono') out.push(oc('continuidade', 'CONT-POSSE', 'leve', null, e.id, 'objeto pego enquanto estava com outro dono', { afetados: [e.papeis?.objeto], confianca: 0.5, rejeitar: false }));
    else out.push(oc('espacial', 'ESP-PRECONDICAO', 'grave', null, e.id, `pré-condição "${v}" violada`, { afetados: [e.id] }));
  // 8 epistemológico — o narrador limitado não revela a verdade de um mistério antes da revelação
  for (const m of est.misterios || []) if (m.revelacaoFinal ? m.revelacaoFinal.cap > cap.numero : true) for (const f of F) if (f.tipo !== 'fala' && m.textoVerdade && f.texto.includes(m.textoVerdade)) out.push(oc('epistemologico', 'EPIST-REVELACAO-PRECOCE', 'grave', f.i, f.texto, `a verdade de "${m.pergunta}" aparece antes da revelação`));
  // v4.22 · P04-D-04: personagem não usa o que não sabe — fala que se apoia num fato que o falante não adquiriu
  if (est.sabeFato) for (const f of F) if (f.tipo === 'fala' && f.fatoFala && f.quem && !est.sabeFato(f.quem, f.fatoFala)) out.push(oc('epistemologico', 'EPIST-SABER-NAO-ADQUIRIDO', 'grave', f.i, f.texto, `${f.quem} fala de "${f.fatoFala}" sem ter como saber`, { afetados: [f.quem] }));
  // 9 psicológico — ato de fala que contradiz a personalidade, sem justificativa
  if (est.tracos) for (const f of F) if (f.tipo === 'fala' && f.ato && est.tracos[f.quem]) { const t = est.tracos[f.quem];
    if (f.ato === 'mentir' && t.honestidade > 0.72) out.push(oc('psicologico', 'PSI-MENTIRA-HONESTA', 'media', f.i, f.texto, 'personagem muito honesto mentindo sem motivo registrado', { afetados: [f.quem] }));
    if (f.ato === 'consolar' && t.empatia < 0.22) out.push(oc('psicologico', 'PSI-CONSOLO-FRIO', 'media', f.i, f.texto, 'personagem sem empatia consolando', { afetados: [f.quem] }));
    if (f.ato === 'ameacar' && t.agressividade < 0.2) out.push(oc('psicologico', 'PSI-AMEACA-MANSA', 'media', f.i, f.texto, 'personagem pouco agressivo ameaçando', { afetados: [f.quem] })); }
  // 10 emocional — salto de emoção sem acontecimento no meio
  for (let k = 0; k < F.length; k++) { const a = F[k]; if (a.tipo !== 'emocao' || a.valencia == null) continue; const j = F.slice(k + 1, k + 3).find((b) => b.tipo === 'emocao' && b.quem === a.quem && b.valencia != null); if (j && Math.sign(j.valencia) !== Math.sign(a.valencia) && Math.abs(j.valencia - a.valencia) > 1 && !F.slice(k + 1, F.indexOf(j)).some((x) => ['nucleo', 'obstaculo', 'interferencia', 'consequencia', 'fala'].includes(x.tipo))) out.push(oc('emocional', 'EMO-SALTO', 'media', j.i, j.texto, `${a.emocao} → ${j.emocao} sem nada acontecer entre as duas`, { afetados: [a.quem] })); }
  // 11 narrativo — capítulo sem desfecho; cenas sem transformação
  if (!F.some((f) => f.tipo === 'nucleo')) out.push(oc('narrativo', 'NARR-SEM-DESFECHO', 'media', null, cap.titulo || '', 'capítulo sem nenhum desfecho (núcleo)'));
  if (est.contratosCap) { const mortas = est.contratosCap.filter((c) => c.morta).length; if (mortas) out.push(oc('narrativo', 'NARR-CENA-MORTA', 'leve', null, `${mortas} cena(s)`, 'cena que não mudou nada (mundo, relação, conhecimento, emoção, objetivo)', { confianca: 0.6 })); }
  // 12 estilístico — monotonia de tamanho, começo repetido, advérbios em -mente
  { let run = 1; for (let k = 1; k < F.length; k++) { const a = (F[k - 1].texto.match(/\S+/g) || []).length, b = (F[k].texto.match(/\S+/g) || []).length; run = Math.abs(a - b) <= 2 && F[k].tipo !== 'fala' ? run + 1 : 1; if (run === 6) out.push(oc('estilistico', 'ESTI-MONOTONIA', 'leve', F[k].i, F[k].texto, 'seis frases seguidas do mesmo tamanho', { confianca: 0.6 })); } }
  for (let k = 2; k < F.length; k++) { const w = (x) => (x.texto.match(/^[\p{L}]+/u) || [''])[0]; if (w(F[k]) && w(F[k]) === w(F[k - 1]) && w(F[k]) === w(F[k - 2]) && !/^(—|Ele|Ela)$/.test(w(F[k])) && F[k].tipo !== 'fala') out.push(oc('estilistico', 'ESTI-COMECO', 'leve', F[k].i, F[k].texto, `três frases seguidas começando com "${w(F[k])}"`)); }
  { const mente = (texto.match(/\b\p{L}+mente\b/gu) || []).length, pal = (texto.match(/\S+/g) || []).length; if (pal && mente / pal > 0.012) out.push(oc('estilistico', 'ESTI-MENTE', 'leve', null, `${mente} em ${pal} palavras`, 'advérbios em -mente demais')); }
  // 13 canônico — morto agindo; técnica usada antes de existir
  { // v6 · BUG-019: continuidade lida do próprio texto, sem depender de metadados — quem morreu não volta a agir
    const mortos = new Map(); const VIVO_LEMBRA = /\b(corpo|cad[áa]ver|t[úu]mulo|enterr|lembr|mem[óo]ria|fantasma|esp[íi]rito|sonh|velório|luto|morto)/i;
    for (const f of F) { const t = f.texto; for (const [n] of mortos) if (new RegExp(`(^|[.!?—]\\s*)${n}\\b(?!,? (que|cujo))`, 'u').test(t) && !VIVO_LEMBRA.test(t) && !/^—/.test(t)) out.push(oc('continuidade', 'CONT-MORTO-TEXTO', 'grave', f.i, t, `${n} morreu antes no texto e aqui age`, { confianca: 0.7 }));
      // v4.25 · P03-F-05: só o que tem estatuto de fato registra a morte — hipótese, possibilidade ou boato não (o estatuto vem
      // do motor de inferência quando a proposição está nele; senão, da frase: modalizador, "dizem que", condicional)
      for (const m of t.matchAll(/(\p{Lu}\p{Ll}+) (morreu|foi morto|foi morta|caiu morto|caiu morta|estava morto|estava morta)\b/gu)) if (estatutoDe(f, { s: m[1], p: 'morreu' }, est) === 'fato') mortos.set(m[1], f.i); }
  }
  for (const f of F) if (f.quem && est.mortosAntes?.has(f.quem) && ['acao', 'fala'].includes(f.tipo) && !f.paralela) out.push(oc('canonico', 'CANON-MORTO', 'grave', f.i, f.texto, 'personagem morto age ou fala', { afetados: [f.quem] }));
  if (est.controle) for (const f of F) for (const [tec, nivel] of Object.entries(est.controle)) if (nivel === 0 && f.quem === 'G' && new RegExp(`\\b(usou|disparou|lançou) o ${tec}\\b`).test(f.texto)) out.push(oc('canonico', 'CANON-TECNICA', 'grave', f.i, f.texto, `"${tec}" usado antes de ser dominado`));
  // 14 discursivo — conectivo sem relação que sobrou; "enquanto isso" com o mesmo sujeito
  for (let k = 1; k < F.length; k++) { const v = validarConectivo(F[k].texto, F[k - 1], F[k], F.slice(Math.max(0, k - 4), k)); if (v.retirado) out.push(oc('discursivo', 'DISC-CONECTIVO', 'leve', F[k].i, F[k].texto, `"${v.conectivo}" pede ${v.relacao ? 'outra relação que não ' + v.relacao : 'uma relação que não existe'}`, { correcao: v.texto })); }
  for (const f of F) { const m = /^(\p{Lu}\p{Ll}+) [^;]+; enquanto isso, (\p{Lu}\p{Ll}+)/u.exec(f.texto); if (m && m[1] === m[2]) out.push(oc('discursivo', 'DISC-SIMULTANEO', 'media', f.i, f.texto, '"enquanto isso" ligando o mesmo sujeito')); }
  // 15 lexical — palavra incomum repetida perto; combinação improvável
  { const janela = []; const comuns = /^(enquanto|ninguém|alguém|alguma|algum|parecia|depois|sempre|ainda|porque|aquilo|naquela|naquele|corredor|devagar|pequeno|pequena)$/; for (const f of F) { const ws = (f.texto.match(/[\p{L}]{8,}/gu) || []).filter((w) => /^\p{Ll}/u.test(w)); for (const w of ws) { if (janela.filter((x) => x === w).length >= 2 && !comuns.test(w) && !/(mente|ção|dade|ções)$/.test(w)) out.push(oc('lexical', 'LEX-REPETIDA', 'leve', f.i, w, `"${w}" pela terceira vez em poucas frases`, { confianca: 0.6 })); janela.push(w); } while (janela.length > 25) janela.shift(); } }
  // 16 repetição — mesma assinatura de sentido em frases próximas; frase idêntica no capítulo
  { const vist = new Set(); const jan = []; for (const f of F) { if (vist.has(f.texto) && f.tipo !== 'fala') out.push(oc('repeticao', 'REP-IDENTICA', 'media', f.i, f.texto, 'frase idêntica no mesmo capítulo')); vist.add(f.texto); const a = assinatura(f.texto, f); if (a && jan.includes(a) && f.tipo !== 'fala') out.push(oc('repeticao', 'REP-SENTIDO', 'leve', f.i, f.texto, 'o mesmo sentido em frases próximas', { confianca: 0.6 })); if (a) { jan.push(a); if (jan.length > 6) jan.shift(); } } }
  // 17 diálogos — os críticos de diálogo + monólogo + verbo de fala repetido
  const linhas = texto; for (const o of criticoDialogo(linhas)) out.push(oc('dialogos', o.codigo, o.severidade, null, o.evidencia, o.motivo, { confianca: o.confianca }));
  { let run = 0, quem = null; for (const f of F) { if (f.tipo === 'fala') { run = f.quem === quem ? run + 1 : 1; quem = f.quem; if (run === 4) out.push(oc('dialogos', 'DIAL-MONOLOGO', 'leve', f.i, f.texto, 'quatro falas seguidas do mesmo personagem')); } else if (f.tipo !== 'acao') { run = 0; quem = null; } } }
  { const tags = F.filter((f) => f.tipo === 'fala').map((f) => (/—\s*([\p{Ll} ]+?)\s+\p{Lu}/u.exec(f.texto.split(' — ').slice(1).join(' — ') ? ' — ' + f.texto.split(' — ').slice(1).join(' — ') : '') || [])[1]); for (let k = 2; k < tags.length; k++) if (tags[k] && tags[k] === tags[k - 1] && tags[k] === tags[k - 2] && tags[k] !== 'disse') out.push(oc('dialogos', 'DIAL-TAG', 'leve', null, tags[k], `"${tags[k]}" três vezes seguidas`)); }
  // 18 relevância — sequência longa de descrição sem nada acontecer
  { let run = 0; for (const f of F) { run = ['descricao', 'ambiente', 'sumario'].includes(f.tipo) ? run + 1 : 0; if (run === 6) out.push(oc('relevancia', 'RELEV-ENCHIMENTO', 'media', f.i, f.texto, 'seis frases seguidas de descrição sem ação, fala ou acontecimento')); } }
  // 19 informação — a mesma exposição duas vezes no capítulo
  { const ex = new Map(); for (const f of F) if (f.tipo === 'exposicao' && f.fonte) { if (ex.has(f.fonte)) out.push(oc('informacao', 'INFO-REEXPOSICAO', 'media', f.i, f.texto, `"${f.fonte}" exposto de novo no mesmo capítulo`)); ex.set(f.fonte, f.i); } }
  if (est.misteriosInconsistentes) out.push(oc('informacao', 'INFO-REVELACAO-SEM-PISTA', 'grave', null, `${est.misteriosInconsistentes}`, 'revelação sem as pistas antes'));
  // 20 continuidade — fala de quem não está na cena (sem chegada narrada) é barrada na geração; aqui, o que sobrou
  if (est.ausentesSemReparo) out.push(oc('continuidade', 'CONT-AUSENTE', 'media', null, `${est.ausentesSemReparo}`, 'fala de personagem ausente sem chegada narrada'));
  // 21 perspectiva — interior de quem não é o focalizador no narrador limitado
  if (est.narrador !== 'onisciente') for (const f of F) if (f.quem && f.quem !== 'G' && !f.paralela && ((f.tipo === 'emocao' && ['nomeada', 'corpo'].includes(f.modo)) || f.tipo === 'interior')) out.push(oc('perspectiva', 'PERSP-INTERIOR-ALHEIO', 'grave', f.i, f.texto, 'o narrador limitado contou o que outro personagem sente por dentro', { afetados: [f.quem] }));
  // 22 planejamento — ordem das cenas contra a precedência
  { const pl = cap.plano || []; for (let k = 0; k < pl.length; k++) for (const [a, b] of PRECEDE) if (pl[k] === b && pl.includes(a) && !pl.slice(0, k).includes(a)) out.push(oc('planejamento', 'PLAN-PRECEDENCIA', 'leve', null, `${b} antes de ${a}`, 'cena fora da ordem causal', { confianca: 0.5 })); }
  // 23 pendências — perguntas vencidas e preparações abandonadas
  if (est.pendenciasVencidas) out.push(oc('pendencias', 'PEND-VENCIDA', 'leve', null, `${est.pendenciasVencidas}`, 'pendência passou do prazo sem resolução nem abandono narrado'));
  if (est.abandonadas) out.push(oc('pendencias', 'PEND-ABANDONADA', 'media', null, `${est.abandonadas}`, 'preparação relevante abandonada'));
  // 24 transições — começo de cena com pronome (ambíguo depois da quebra) ou sem orientação
  { // ordem: abertura de cena fora do lugar e falas soltas (uma fala isolada entre narrações costuma ser fala deslocada)
    const FF = cap.frases || [];
    FF.forEach((f, k) => { const q = FF[k - 1], n = FF[k + 1]; if (f.cena && k > 0 && q && q.tipo !== 'quebra' && q.tipo !== 'titulo' && !(q.tipo === 'transicao')) out.push(oc('transicoes', 'TRANS-ORDEM', 'leve', k, f.texto, 'abertura de cena no meio de outra cena, sem quebra', { confianca: 0.5 }));
      if (f.tipo === 'fala' && q?.tipo !== 'fala' && n?.tipo !== 'fala' && !/\?/.test(f.texto)) out.push(oc('dialogos', 'DIAL-FALA-SOLTA', 'leve', k, f.texto, 'fala isolada, sem troca antes nem depois', { confianca: 0.4 })); });
  }
  { // gênero do artigo: o capítulo ensina o gênero de cada substantivo (maioria dos determinantes); a minoria clara é erro
    const DET = { o: 'm', a: 'f', um: 'm', uma: 'f', do: 'm', da: 'f', no: 'm', na: 'f', pelo: 'm', pela: 'f', ao: 'm', 'à': 'f' };
    const re = /\b(o|a|um|uma|do|da|no|na|pelo|pela|ao|à) (\p{Ll}{3,})\b/gu; const cont = new Map(); const visto = [];
    for (const f of F) { if (f.tipo === 'fala') continue; for (const m of f.texto.matchAll(re)) { const n = m[2]; if (/(ndo|ar|er|ir|ou|eu|iu|ava|ia|mente)$/.test(n) || /^(não|mais|menos|cada|qual|tal|ponto|partir|fim|respeito|pé|cavalo|sós|esmo|gente|ser|toa|vez|meio|era|eram|ia|iam|tinha|seria|fora|foi|está|estava|havia|podia|queria|sabia)$/.test(n)) continue; /* verbos não são substantivos */ const g = DET[m[1]]; const c = cont.get(n) || { m: 0, f: 0 }; c[g]++; cont.set(n, c); visto.push([f.i, n, g, m[0]]); } }
    for (const [i, n, g, ev] of visto) { if (/^(a|à) /.test(ev)) continue; /* 'a' também é preposição: serve de indício, não de acusação */ const c = cont.get(n); const out0 = g === 'm' ? 'f' : 'm'; if (c[out0] >= 3 && c[g] === 1) out.push(oc('gramatical', 'GRAM-GENERO', 'grave', i, ev, `"${n}" aparece ${c[out0]} vezes com o outro gênero no capítulo`, { correcao: ev.replace(/^\S+/, (d) => Object.keys(DET).find((k) => DET[k] === out0 && k[0] === d[0] && k.length === d.length) || d), confianca: 0.75 })); }
  }
  for (let k = 1; k < (cap.frases || []).length; k++) { const q = cap.frases[k - 1], f = cap.frases[k]; if (q.tipo === 'quebra' && f && /^(Ele|Ela)\b/.test(f.texto)) out.push(oc('transicoes', 'TRANS-PRONOME', 'media', k, f.texto, 'cena começa com pronome: o leitor não sabe de quem', { correcao: 'nome' })); }
  // v4.47 · P11-A-01: evidência estruturada — trecho (da frase, quando há), e a cobertura do crítico que achou
  const cob = coberturaDosCriticos(cap, F, est);
  for (const o of out) { o.trecho = o.frase != null && cap.frases?.[o.frase]?.texto ? cap.frases[o.frase].texto.slice(0, 200) : o.evidencia; o.cobertura = cob[o.critico] ? { ...cob[o.critico] } : null; }
  // resultado por crítico (seção 96): inválido quando achou, válido só quando verificou e não achou
  const resultado = {}; for (const c of Object.keys(cob)) { const n = out.filter((o) => o.critico === c).length; resultado[c] = n ? 'invalido' : cob[c].estado === 'verificado' ? 'valido' : cob[c].estado === 'parcial' ? 'valido_parcial' : cob[c].estado; }
  Object.defineProperty(out, 'cobertura', { value: cob, enumerable: false }); Object.defineProperty(out, 'resultado', { value: resultado, enumerable: false });
  return out;
}

/** Resumo das ocorrências: por código, por crítico, duras, impacto por mil palavras. */
export function resumirCriticas(ocs, palavras = 1) {
  const porCodigo = {}, porCritico = Object.fromEntries(CRITICOS.map((c) => [c, 0]));
  for (const o of ocs) { porCodigo[o.codigo] = (porCodigo[o.codigo] || 0) + 1; porCritico[o.critico] = (porCritico[o.critico] || 0) + 1; }
  return { total: ocs.length, porCodigo, porCritico, duras: ocs.filter((o) => o.dura).length, graves: ocs.filter((o) => o.severidade === 'grave').length, impactoPorMil: +(1000 * ocs.reduce((a, o) => a + o.impacto, 0) / Math.max(1, palavras)).toFixed(2), exemplos: ocs.filter((o) => o.severidade !== 'leve').slice(0, 10) };
}
