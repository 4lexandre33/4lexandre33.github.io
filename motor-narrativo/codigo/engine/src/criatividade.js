/**
 * Motor narrativo — v4.0 · Criatividade combinatória e conteúdo novo (Fase 8, seções 55 e 56).
 *
 *  - compor: monta uma situação nova juntando peças (quem age, objetivo, ação, obstáculo, lugar, consequência) e só
 *    aceita a combinação se ela respeita as regras do mundo (vivo, presente, técnica disponível, lugar compatível com a
 *    ação, sem repetir situação já vista).
 *  - analogia: pega uma situação anterior, mantém a estrutura (papéis e relação entre eles) e troca os ocupantes por
 *    outros que cabem nos mesmos papéis.
 *  - novidade: distância da situação nova às anteriores, contada só se a situação for válida (incoerência não vale ponto).
 *  - gerarNome / gerarPersonagem / gerarLugar / gerarObjeto: conteúdo procedural com identidade, propriedades, regras,
 *    origem, relações e função narrativa. Nomes saem das sílabas do pacote e são conferidos (fonotática, palavra comum,
 *    nome já usado).
 *
 * Funções puras; o estado (o que já foi visto, nomes usados) vem de quem chama.
 */
import { maxDe } from './matematica.js';
const VOGAL = /[aeiouáéíóúâêôãõ]/i;
export const PECAS = {
  acoes: {
    investigar: { tipo: 'investigacao', precisa: [], lugar: ['ruina', 'rua', 'mato', 'casa'], verbo: 'seguir um rastro' },
    proteger: { tipo: 'luta', precisa: ['defesa'], lugar: ['rua', 'ruina', 'mato', 'campo'], verbo: 'proteger alguém' },
    treinar: { tipo: 'treino', precisa: [], lugar: ['campo', 'jardim', 'escola'], verbo: 'treinar' },
    negociar: { tipo: 'politica', precisa: [], lugar: ['casa', 'escola'], verbo: 'negociar' },
    esconder: { tipo: 'segredo', precisa: [], lugar: ['casa', 'jardim', 'ruina'], verbo: 'esconder uma prova' },
    perceber: { tipo: 'percepcao', precisa: ['percepcao'], lugar: ['jardim', 'casa', 'rua', 'ruina'], verbo: 'perceber o que os outros não veem' },
    cuidar: { tipo: 'cura', precisa: [], lugar: ['escola', 'casa'], verbo: 'cuidar de um ferido' },
    atravessar: { tipo: 'viagem', precisa: [], lugar: ['mato', 'rua', 'jardim'], verbo: 'atravessar território alheio' },
  },
  obstaculos: ['alguém vigia o lugar', 'o tempo é curto', 'um aliado discorda', 'o caminho está fechado', 'quem sabe a verdade mente', 'o poder falha na hora', 'há testemunhas demais', 'o preço é alto'],
  consequencias: ['uma pista nova', 'uma dívida com alguém', 'um ferimento', 'uma aliança frágil', 'um segredo exposto', 'uma suspeita a mais', 'um inimigo que lembra', 'uma promessa feita'],
};

const assinaturaSit = (s) => [s.agente, s.acao, s.alvo || '-', s.amb, s.obstaculo, s.consequencia];
function jaccard(a, b) { const A = new Set(a), B = new Set(b); let i = 0; for (const x of A) if (B.has(x)) i++; return i / (A.size + B.size - i || 1); }

/** Confere uma situação contra as regras do mundo. Devolve a lista de problemas (vazia = válida). */
export function validarSituacao(s, { P = {}, U = {}, historico = [] } = {}) {
  const prob = []; const ac = PECAS.acoes[s.acao];
  if (!ac) prob.push(`ação desconhecida: ${s.acao}`);
  for (const id of [s.agente, s.alvo].filter(Boolean)) { if (!P[id]) prob.push(`personagem inexistente: ${id}`); else if (P[id].vivo === false) prob.push(`${P[id].nome} está morto`); }
  if (s.agente && s.alvo && s.agente === s.alvo) prob.push('agente e alvo são a mesma pessoa');
  if (ac) {
    if (!ac.lugar.includes(s.amb)) prob.push(`"${ac.verbo}" não cabe num lugar de ambiente ${s.amb}`);
    const tecs = U.tecnicas?.[s.agente] || []; for (const t of ac.precisa) if (!tecs.some((x) => x.tipo === t && x.funciona !== false)) prob.push(`${P[s.agente]?.nome || s.agente} não tem técnica de ${t}`);
    if (s.acao === 'cuidar' && s.alvo && P[s.alvo] && !P[s.alvo].ferido && !s.hipotetico) prob.push(`${P[s.alvo].nome} não está ferido`);
  }
  if (s.agente && P[s.agente]?.papel === 'antagonista' && ['cuidar', 'proteger'].includes(s.acao) && s.alvo && P[s.alvo]?.papel === 'protagonista') prob.push('antagonista protegendo o protagonista contradiz o objetivo dele');
  if (historico.some((h) => jaccard(assinaturaSit(h), assinaturaSit(s)) === 1)) prob.push('situação idêntica a uma anterior');
  return prob;
}

/** Novidade de uma situação válida: 1 − maior semelhança com as anteriores. Situação inválida vale 0. */
export function novidade(s, historico, ctx = {}) {
  if (validarSituacao(s, { ...ctx, historico }).length) return 0;
  if (!historico.length) return 1;
  return +(1 - maxDe(historico.map((h) => jaccard(assinaturaSit(h), assinaturaSit(s))), 0)).toFixed(3);
}

/** Compõe até `n` situações válidas e novas (amostra combinações e guarda as melhores pela novidade). */
export function compor({ P, U, historico = [], rnd = Math.random, n = 3, tentativas = 200, agentes = null } = {}) {
  const ids = (agentes || Object.keys(P)).filter((k) => P[k]?.vivo !== false);
  const acoes = Object.keys(PECAS.acoes); const ambs = [...new Set((U.lugares || []).flatMap((l) => l.amb))];
  const pick = (xs) => xs[Math.floor(rnd() * xs.length)];
  const vistos = []; let invalidas = 0;
  for (let i = 0; i < tentativas && vistos.length < n * 4; i++) {
    const s = { agente: pick(ids), acao: pick(acoes), alvo: rnd() < 0.6 ? pick(ids) : null, amb: pick(ambs), obstaculo: pick(PECAS.obstaculos), consequencia: pick(PECAS.consequencias), origem: 'composição' };
    const prob = validarSituacao(s, { P, U, historico: [...historico, ...vistos] });
    if (prob.length) { invalidas++; continue; }
    s.novidade = novidade(s, [...historico, ...vistos], { P, U }); vistos.push(s);
  }
  const melhores = vistos.sort((a, b) => b.novidade - a.novidade).slice(0, n).map((s) => ({ ...s, lugar: (U.lugares || []).find((l) => l.amb.includes(s.amb))?.nome, resumo: resumir(s, P) }));
  return { situacoes: melhores, invalidas, tentativas: Math.min(tentativas, invalidas + vistos.length) };
}

/** Analogia estrutural: mesma estrutura (ação, relação de papéis, ambiente), outros ocupantes que cabem nos papéis. */
export function analogia(base, { P, U, historico = [], rnd = Math.random } = {}) {
  const papel = (id) => P[id]?.papel; const cands = (id, fora) => Object.keys(P).filter((k) => k !== id && !fora.includes(k) && papel(k) === papel(id) && P[k].vivo !== false);
  const pick = (xs) => xs[Math.floor(rnd() * xs.length)];
  for (let t = 0; t < 20; t++) {
    const ag = cands(base.agente, []).length && rnd() < 0.5 ? pick(cands(base.agente, [])) : base.agente;
    const al = base.alvo ? (cands(base.alvo, [ag]).length ? pick(cands(base.alvo, [ag])) : base.alvo) : null;
    if (ag === base.agente && al === base.alvo) continue;
    const s = { ...base, agente: ag, alvo: al, origem: 'analogia', base: resumir(base, P) };
    if (!validarSituacao(s, { P, U, historico }).length) return { ...s, novidade: novidade(s, historico, { P, U }), resumo: resumir(s, P) };
  }
  return null;
}

export function resumir(s, P = {}) { const nm = (id) => P[id]?.nome || id; const ac = PECAS.acoes[s.acao]; return `${nm(s.agente)} precisa ${ac?.verbo || s.acao}${s.alvo ? ` (com ${nm(s.alvo)})` : ''}, mas ${s.obstaculo}; o resultado traz ${s.consequencia}`; }

// ── conteúdo procedural ───────────────────────────────────────────────────────────────────────────────
function fonotaticaOk(n) { const w = n.toLowerCase(); return w.length >= 3 && w.length <= 10 && VOGAL.test(w) && !/[^aeiouáéíóúâêôãõ]{3}/i.test(w) && !/([aeiou])\1\1/.test(w) && !/(.)\1/.test(w.slice(-2)); }

/**
 * Gera um nome no estilo do universo: sílabas + final do pacote. Recusa nome com fonotática estranha, nome que é
 * palavra comum (`ehPalavra`) e nome já usado. Devolve null se não achar em `tentativas`.
 */
export function gerarNome(estilo, { rnd = Math.random, usados = new Set(), ehPalavra = () => false, tentativas = 60 } = {}) {
  if (!estilo?.silabas?.length) return null;
  for (let t = 0; t < tentativas; t++) {
    const k = 1 + Math.floor(rnd() * 2); let w = ''; for (let i = 0; i < k; i++) w += estilo.silabas[Math.floor(rnd() * estilo.silabas.length)];
    w += estilo.finais[Math.floor(rnd() * estilo.finais.length)];
    const nome = w.charAt(0).toUpperCase() + w.slice(1);
    if (!fonotaticaOk(nome) || usados.has(nome.toLowerCase()) || ehPalavra(nome.toLowerCase())) continue;
    return nome;
  }
  return null;
}

/** Personagem novo, com identidade, propriedades, origem, relações e função narrativa. */
export function gerarPersonagem({ U, rnd = Math.random, usados, ehPalavra, papel = 'figurante', funcao = 'testemunha', origem = null, ligadoA = null, oficio = null, genero = null }) {
  const nome = gerarNome(U.nomesGerador, { rnd, usados, ehPalavra }); if (!nome) return null;
  const g = genero || (/a$/.test(nome) ? 'f' : 'm');
  const TR = ['desconfiado', 'curioso', 'calado', 'leal', 'medroso', 'falador', 'orgulhoso', 'gentil'];
  return { id: 'N_' + nome.toLowerCase(), nome, genero: g, papel, tracos: [TR[Math.floor(rnd() * TR.length)]], oficio, origem: origem || U.faccoes?.[0]?.nome || U.nome, relacoes: ligadoA ? [{ com: ligadoA, tipo: 'conhece' }] : [], funcao, regras: ['não sabe do segredo do protagonista'], gerado: true };
}

/** Lugar novo do mesmo ambiente, recombinando sentidos de lugares existentes (nada inventado fora do pacote). */
export function gerarLugar({ U, amb, rnd = Math.random, nome }) {
  const base = (U.lugares || []).filter((l) => l.amb.includes(amb)); if (!base.length || !nome) return null;
  const tira = (k) => [...new Set(base.flatMap((l) => l[k]))].sort(() => rnd() - 0.5).slice(0, 2);
  return { nome, amb: [amb], curto: nome, tracos: base[0].tracos, som: tira('som'), cheiro: tira('cheiro'), luz: tira('luz'), tato: tira('tato'), origem: `recombinação de ${base.map((l) => l.nome).join(', ')}`, gerado: true };
}

/** Objeto novo com propriedades, origem, dono e função narrativa. */
export function gerarObjeto({ rnd = Math.random, nome, dono = null, origem = null, funcao = 'pista' }) {
  const PROP = ['velho', 'quebrado', 'escondido', 'valioso', 'marcado', 'emprestado'];
  return { id: 'O_' + nome.replace(/\s+/g, '_'), nome, tipo: 'objeto', propriedades: [PROP[Math.floor(rnd() * PROP.length)]], origem, dono, funcao, gerado: true };
}
