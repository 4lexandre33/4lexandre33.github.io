/**
 * Fontes motivacionais (seção 144, P18-A-01) — O QUE move o agente; o COMO ele julga fica em criterios.js.
 *
 * Cada fonte tem definição operacional:
 *  - gatilhos: os sinais observáveis do estado do agente que a acendem (necessidade alta, dívida, medo de alguém…);
 *  - intensidade: valor base mudado pelos traços (0–1), multiplicado pela força do sinal;
 *  - decaimento: fração perdida por capítulo sem gatilho;
 *  - satisfação: o que a apaga (o objetivo da categoria cumprido, a dívida paga, o perigo longe…).
 * As 19 fontes da especificação estão em FONTES (dados). Um universo acrescenta as suas por `estenderFontes` (fontes.json).
 *
 * `criarFontesAgente` lê e escreve, num objeto do agente, a ativação de cada fonte com o gatilho que a acendeu, e responde qual fonte
 * está por trás de uma escolha (até a ação "sem motivo" tem fonte e gatilho: impulso, hábito, emoção do momento).
 * Nenhum sorteio: a ativação é função do estado, para não mexer no texto.
 */

import { DESEJOS } from './motivos.js';

const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const r3 = (x) => +x.toFixed(3);

/**
 * As 19 fontes. `gatilhos`: ids de sinais (ver SINAIS); `tracos`: efeito de cada traço (centrado em 0,5) na intensidade;
 * `decaimento`: fração perdida por capítulo; `satisfazem`: categorias de objetivo cujo cumprimento a satisfaz;
 * `categorias`: categorias de objetivo que esta fonte costuma mover (`movesMetas`: também as metas de vida, de qualquer categoria); `deliberada`: false = age sem pesar (impulso, hábito…).
 */
export const FONTES = Object.freeze({
  necessidade: { nome: 'necessidade', definicao: 'falta algo básico: corpo, segurança, pertencimento, estima ou realização', gatilhos: ['corpoEmFalta', 'faltaRecursos', 'solidao'], intensidade: 0.7, tracos: {}, decaimento: 0.15, satisfazem: ['descanso', 'trabalho', 'social'], categorias: ['descanso', 'trabalho', 'social'], porCategoria: { descanso: 'corpoEmFalta', trabalho: 'faltaRecursos', social: 'solidao' }, deliberada: true, satisfacao: 'a falta é suprida (descansa, junta recursos, encontra alguém)' },
  desejo: { nome: 'desejo', definicao: 'um dos 16 desejos básicos, forte no perfil, puxa para um tipo de objetivo', gatilhos: ['desejoForte'], intensidade: 0.5, tracos: { ambicao: 0.3 }, decaimento: 0.05, satisfazem: [], categorias: ['treino', 'estudo', 'social', 'politica', 'cuidado', 'ideal'], deliberada: true, satisfacao: 'o desejo nunca se apaga de vez: diminui depois de cada objetivo cumprido' },
  dever: { nome: 'dever e obrigação', definicao: 'uma promessa, dívida, papel ou juramento que obriga', gatilhos: ['obrigacao', 'papelDeDever'], intensidade: 0.6, tracos: { disciplina: 0.5, lealdade: 0.3 }, decaimento: 0.04, satisfazem: ['cuidado', 'trabalho'], categorias: ['cuidado', 'trabalho', 'politica'], deliberada: true, satisfacao: 'a obrigação é cumprida ou desfeita' },
  missao: { nome: 'missão e vocação', definicao: 'um propósito assumido, de longo prazo, que organiza a vida', gatilhos: ['metaDeVida'], intensidade: 0.6, tracos: { disciplina: 0.3, ambicao: 0.3 }, decaimento: 0.01, satisfazem: ['ideal'], categorias: ['ideal', 'cuidado', 'treino'], movesMetas: true, deliberada: true, satisfacao: 'só a meta de vida cumprida' },
  benevolencia: { nome: 'benevolência e altruísmo', definicao: 'ajudar sem esperar volta, por compaixão', gatilhos: ['alguemPrecisa'], intensidade: 0.5, tracos: { empatia: 0.8 }, decaimento: 0.2, satisfazem: ['cuidado'], categorias: ['cuidado', 'social'], deliberada: true, satisfacao: 'quem precisava foi ajudado' },
  reciprocidade: { nome: 'reciprocidade e acordo', definicao: 'ajudar para ser ajudado, pagar o que recebeu, cumprir a troca', gatilhos: ['gratidao'], intensidade: 0.5, tracos: { honestidade: 0.4 }, decaimento: 0.08, satisfazem: ['social', 'cuidado'], categorias: ['social', 'cuidado'], deliberada: true, satisfacao: 'a troca fica quite' },
  lealdade: { nome: 'lealdade e pertencimento', definicao: 'estar ao lado de uma pessoa, família, grupo ou causa', gatilhos: ['vinculoForte'], intensidade: 0.6, tracos: { lealdade: 0.8 }, decaimento: 0.03, satisfazem: ['cuidado'], categorias: ['cuidado', 'violencia', 'social'], deliberada: true, satisfacao: 'o vínculo está seguro' },
  honra: { nome: 'honra, identidade e autoimagem', definicao: 'manter a imagem de si e o nome diante dos outros', gatilhos: ['nomeManchado', 'desejoHonra'], intensidade: 0.5, tracos: { orgulho: 0.8 }, decaimento: 0.06, satisfazem: ['treino', 'violencia'], categorias: ['treino', 'violencia', 'politica'], deliberada: true, satisfacao: 'a imagem é restaurada' },
  justica: { nome: 'justiça, vingança e reparação', definicao: 'fazer pagar quem fez mal, reparar o que foi feito', gatilhos: ['ressentimento'], intensidade: 0.6, tracos: { agressividade: 0.4, empatia: -0.2 }, decaimento: 0.03, satisfazem: ['violencia'], categorias: ['violencia', 'politica'], deliberada: true, satisfacao: 'o culpado paga ou é perdoado' },
  medo: { nome: 'medo, aversão e evitação', definicao: 'evitar um perigo, uma pessoa, uma perda', gatilhos: ['temeAlguem', 'ferido'], intensidade: 0.7, tracos: { prudencia: 0.4, risco: -0.4 }, decaimento: 0.12, satisfazem: ['descanso'], categorias: ['descanso', 'engano', 'trabalho'], deliberada: false, satisfacao: 'o perigo fica longe' },
  impulso: { nome: 'instinto e impulso', definicao: 'reação imediata, sem deliberar', gatilhos: ['provocado', 'impulsivo'], intensidade: 0.5, tracos: { impulsividade: 0.9, autocontrole: -0.5 }, decaimento: 0.5, satisfazem: [], categorias: ['violencia', 'social'], deliberada: false, satisfacao: 'passa sozinho, logo depois do ato' },
  habito: { nome: 'hábito, compulsão e vício', definicao: 'repetir o que já fez tantas vezes que escapa ao controle; compulsão quando repete mesmo contra o próprio valor', gatilhos: ['repeticao', 'compulsao'], intensidade: 0.5, tracos: { disciplina: -0.2 }, decaimento: 0.1, satisfazem: [], categorias: ['treino', 'estudo', 'trabalho', 'social'], deliberada: false, satisfacao: 'só se quebra a sequência' },
  coercao: { nome: 'coerção', definicao: 'agir sob ameaça, chantagem ou ordem de quem manda pela força', gatilhos: ['sobAutoridadeTemida'], intensidade: 0.7, tracos: { orgulho: -0.3 }, decaimento: 0.1, satisfazem: [], categorias: ['politica', 'trabalho', 'violencia'], deliberada: true, satisfacao: 'a ameaça some ou é enfrentada' },
  curiosidade: { nome: 'curiosidade e busca de conhecimento', definicao: 'querer entender o que não entende', gatilhos: ['naoEntende'], intensidade: 0.5, tracos: { curiosidade: 0.9 }, decaimento: 0.1, satisfazem: ['estudo'], categorias: ['estudo'], deliberada: true, satisfacao: 'entendeu' },
  ideologia: { nome: 'ideologia, fé e valores', definicao: 'agir pelo que acredita ser certo, mesmo contra o próprio interesse', gatilhos: ['valorForte'], intensidade: 0.5, tracos: { disciplina: 0.2 }, decaimento: 0.01, satisfazem: ['ideal'], categorias: ['ideal', 'politica', 'cuidado'], deliberada: true, satisfacao: 'o mundo fica mais perto do que acredita' },
  emocao: { nome: 'emoção do momento', definicao: 'raiva, paixão ou pânico que tomam a decisão', gatilhos: ['abalado'], intensidade: 0.6, tracos: { autocontrole: -0.6, impulsividade: 0.3 }, decaimento: 0.4, satisfazem: [], categorias: ['violencia', 'social', 'descanso'], deliberada: false, satisfacao: 'a emoção baixa' },
  norma: { nome: 'norma social e expectativa alheia', definicao: 'fazer o que esperam dele, o que o costume manda', gatilhos: ['costume'], intensidade: 0.4, tracos: { adaptabilidade: -0.4, sociabilidade: 0.2 }, decaimento: 0.03, satisfazem: ['politica', 'trabalho'], categorias: ['politica', 'trabalho', 'social'], deliberada: true, satisfacao: 'cumpriu o que se esperava' },
  interesse: { nome: 'interesse material, poder e status', definicao: 'ganhar dinheiro, poder, posição', gatilhos: ['ambicioso', 'faltaRecursos'], intensidade: 0.5, tracos: { ambicao: 0.8, competitividade: 0.3 }, decaimento: 0.05, satisfazem: ['politica', 'trabalho'], categorias: ['politica', 'trabalho', 'engano'], deliberada: true, satisfacao: 'ganhou o que queria (por um tempo)' },
  prazer: { nome: 'prazer e conforto', definicao: 'buscar o que é bom e evitar o desconforto', gatilhos: ['cansado', 'gostoForte'], intensidade: 0.4, tracos: { autocontrole: -0.3 }, decaimento: 0.2, satisfazem: ['descanso'], categorias: ['descanso', 'social'], deliberada: false, satisfacao: 'está à vontade' },
});

/** Sinais: (contexto do agente) → força 0–1 e a descrição do gatilho. Contexto: ver `criarFontesAgente`. */
export const SINAIS = Object.freeze({
  corpoEmFalta: (c) => [c.necessidades.fisica ?? 0, 'o corpo pede descanso'],
  faltaRecursos: (c) => [c.necessidades.material ?? 0, 'faltam recursos'],
  solidao: (c) => [c.necessidades.social ?? 0, 'está sozinho demais'],
  desejoForte: (c) => { const [d, v] = topo(c.desejos); return [d ? lim((v - 5) / 5) : 0, d ? `deseja ${DESEJOS[d]?.nome || d}` : '']; },
  obrigacao: (c) => { const [b, v] = maior(c.rel, (r) => Math.max(r.obrigacao || 0, r.divida || 0)); return [lim(v / 6), b ? `deve algo a ${c.nomes[b] || b}` : '']; },
  papelDeDever: (c) => [['mentor', 'guardiao', 'protetor', 'curandeira', 'curandeiro'].includes(c.papel) ? 0.6 : 0, `o papel de ${c.papel} obriga`],
  metaDeVida: (c) => [c.metas > 0 ? 0.7 : 0, 'tem uma meta de vida'],
  alguemPrecisa: (c) => { const [b, v] = maior(c.rel, (r) => r.afeto || 0); return [b && c.feridos.includes(b) ? lim(0.5 + v / 10) : lim(v / 12), b ? `${c.nomes[b] || b} pode precisar dele` : '']; },
  gratidao: (c) => { const [b, v] = maior(c.rel, (r) => r.gratidao || 0); return [lim(v / 6), b ? `recebeu ajuda de ${c.nomes[b] || b}` : '']; },
  vinculoForte: (c) => { const [b, v] = maior(c.rel, (r) => r.lealdade || r.afeto || 0); return [lim(v / 8), b ? `está ligado a ${c.nomes[b] || b}` : '']; },
  nomeManchado: (c) => [lim(-(c.fama ?? 0) / 5), 'o nome dele está manchado'],
  desejoHonra: (c) => [lim(((c.desejos.honra ?? 0) - 5) / 5), 'preza a honra'],
  ressentimento: (c) => { const [b, v] = maior(c.rel, (r) => Math.max(r.ressentimento || 0, r.hostilidade || 0)); return [lim(v / 6), b ? `guarda rancor de ${c.nomes[b] || b}` : '']; },
  temeAlguem: (c) => { const [b, v] = maior(c.rel, (r) => r.medo || 0); return [lim(v / 6), b ? `tem medo de ${c.nomes[b] || b}` : '']; },
  ferido: (c) => [c.ferido ? 0.8 : 0, 'está ferido'],
  impulsivo: (c) => [lim((c.tracos.impulsividade ?? 0.5) * 1.6 - 0.6), 'é de agir sem pensar'],
  repeticao: (c) => [lim(((c.repeticao ?? 0) - 1) / 4), c.acaoRepetida ? `vem fazendo sempre a mesma coisa (${fala(c.acaoRepetida)})` : 'vem fazendo sempre a mesma coisa'],
  // v4.98 · P18-A-03 (ajustado na v4.99): compulsão = o hábito que continua depois de agir contra o próprio valor (dissonância); rotina longa sozinha é hábito
  compulsao: (c) => { const h = c.acaoRepetida && (c.habitos || []).includes(c.acaoRepetida); const d = c.dissonancias ?? 0; const v = h && d > 0 ? lim(0.6 + d * 0.35 + Math.max(0, ((c.repeticao ?? 0) - 4) / 6), 0, 1.6) : 0; /* repetir, mesmo muito, é rotina: é compulsão quando o hábito continua depois de agir contra o próprio valor; pode passar de 1, porque escapa ao controle mais que o hábito */ return [v, `não consegue parar de ${fala(c.acaoRepetida || 'repetir')}`]; },
  // impulso disparado por algo que acabou de acontecer (um abalo, uma ferida), na medida da impulsividade
  provocado: (c) => [lim(((c.abalo ?? 0) * 0.6 + (c.ferido ? 0.3 : 0)) * (0.4 + (c.tracos.impulsividade ?? 0.5))), (c.abalo ?? 0) > 0 ? 'reagiu na hora ao que acabou de acontecer' : 'reagiu na hora à dor'],
  sobAutoridadeTemida: (c) => { const [b, v] = maior(c.rel, (r) => Math.min(r.autoridade || 0, r.medo || 0)); return [lim(v / 4), b ? `${c.nomes[b] || b} manda e ele teme` : '']; },
  naoEntende: (c) => [Math.max(c.necessidades.intelectual ?? 0, lim((c.tracos.curiosidade ?? 0.5) - 0.3)), 'há algo que não entende'],
  valorForte: (c) => { const [v, n] = topo(Object.fromEntries(Object.entries(c.padroes).map(([k, x]) => [k, Math.abs(x)]))); return [v ? lim((n - 6) / 4) : 0, v ? `acredita em ${v}` : '']; },
  abalado: (c) => [lim((c.abalo ?? 0) / 3), 'acabou de passar por algo que o abalou'],
  costume: (c) => [lim(((c.padroes.tradicao ?? 0) + (c.padroes.obediencia ?? 0)) / 12), 'é o que o costume manda'],
  ambicioso: (c) => [lim((c.tracos.ambicao ?? 0.5) * 1.5 - 0.5), 'quer subir'],
  cansado: (c) => [lim((c.necessidades.fisica ?? 0) - 0.3), 'quer conforto'],
  gostoForte: (c) => { const [g, v] = topo(c.gostos); return [g ? lim((v - 5) / 5) : 0, g ? `gosta de ${g}` : '']; },
});
const fala = (acao) => String(acao).replace(/_/g, ' ').replace(/ G$/, ' o protagonista');
const topo = (o = {}) => Object.entries(o).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] || [null, 0];
const maior = (rel = {}, f) => { let m = [null, 0]; for (const [b, r] of Object.entries(rel).sort((x, y) => x[0].localeCompare(y[0]))) { const v = f(r); if (v > m[1]) m = [b, v]; } return m; };

/** Fontes de um universo: { id: { nome, definicao, gatilhos[] (de SINAIS), intensidade, decaimento, categorias[], … } }. */
export function estenderFontes(extra = {}, base = FONTES) {
  const out = { ...base };
  for (const [id, f] of Object.entries(extra || {})) {
    const erros = validarFonte(f); if (erros.length) throw new Error(`fonte ${id}: ${erros.join('; ')}`);
    out[id] = Object.freeze({ ...(f.movesMetas ? { movesMetas: true } : {}), ...(f.porCategoria ? { porCategoria: { ...f.porCategoria } } : {}), nome: f.nome || id, definicao: f.definicao || '', gatilhos: [...f.gatilhos], intensidade: f.intensidade ?? 0.5, tracos: { ...(f.tracos || {}) }, decaimento: f.decaimento ?? 0.1, satisfazem: [...(f.satisfazem || [])], categorias: [...(f.categorias || [])], deliberada: f.deliberada !== false, satisfacao: f.satisfacao || '' });
  }
  return Object.freeze(out);
}
export function validarFonte(f) {
  const e = [];
  if (!f || typeof f !== 'object') return ['deve ser um objeto'];
  if (!Array.isArray(f.gatilhos) || !f.gatilhos.length) e.push('falta "gatilhos" (lista de sinais)');
  else for (const g of f.gatilhos) if (!SINAIS[g]) e.push(`gatilho desconhecido "${g}"`);
  if (f.intensidade != null && !(f.intensidade > 0 && f.intensidade <= 1)) e.push('"intensidade" deve estar entre 0 e 1');
  if (f.decaimento != null && !(f.decaimento >= 0 && f.decaimento <= 1)) e.push('"decaimento" deve estar entre 0 e 1');
  return e;
}

/** Intensidade base da fonte para estes traços. */
export function intensidadeBase(f, tracos = {}) { const fin = (x, d) => (typeof x === 'number' && Number.isFinite(x) ? x : d); let v = fin(f.intensidade, 0); for (const [k, w] of Object.entries(f.tracos || {})) v *= 1 + fin(w, 0) * (Math.max(0, Math.min(1, fin(tracos[k], 0.5))) - 0.5) * 2; return lim(v); } /* P15-B-01: entradas inválidas viram neutras */

/**
 * Estado das fontes de um agente. `atualizar(contexto, cap)` aplica gatilhos e decaimento; `satisfazer(categoria, cap)`
 * apaga as fontes que a categoria cumprida satisfaz; `fonteDe(categoria)` diz que fonte move uma escolha e por quê.
 */
export function criarFontesAgente(fontes = FONTES, E = { at: {}, n: 0 }) {
  // o estado é um objeto simples (E.at: fonte → { i, gatilho, desde, ultimo }; E.n: ativações), guardado pelo dono (o agente)
  // para entrar no checkpoint junto com ele
  const at = E.at;
  return {
    atualizar(c, cap) {
      for (const [id, f] of Object.entries(fontes)) {
        let melhor = [0, null]; const base = intensidadeBase(f, c.tracos); const pg = f.porCategoria ? {} : null;
        for (const g of f.gatilhos) { const [v, txt] = SINAIS[g](c); if (v > melhor[0]) melhor = [v, txt]; if (pg && v > 0.05) pg[g] = [r3(Math.min(1, base * v)), txt]; }
        const alvo = r3(Math.min(1, base * melhor[0])); const x = at[id];
        if (alvo > 0.05 && (!x || alvo >= x.i)) { if (!x || x.i < 0.05) E.n++; at[id] = { i: alvo, gatilho: melhor[1], desde: x && x.i >= 0.05 ? x.desde : cap, ultimo: cap, ...(pg ? { pg } : {}) }; }
        else if (x) { x.i = r3(x.i * (1 - f.decaimento)); if (x.pg) for (const g of Object.keys(x.pg)) x.pg[g][0] = r3(x.pg[g][0] * (1 - f.decaimento)); if (x.i < 0.02) delete at[id]; }
      }
    },
    satisfazer(categoria, cap) { const apagadas = []; for (const [id, f] of Object.entries(fontes)) if (at[id] && f.satisfazem.includes(categoria)) { at[id].i = r3(at[id].i * 0.4); if (at[id].pg) for (const g of Object.keys(at[id].pg)) at[id].pg[g][0] = r3(at[id].pg[g][0] * 0.4); at[id].satisfeita = cap; apagadas.push(id); } return apagadas; },
    fonteDe(categoria, { meta = false, excluir = [] } = {}) {
      let m = null;
      for (const [id, x] of Object.entries(at)) {
        if (excluir.includes(id)) continue;
        const f = fontes[id]; let i = x.i; let gat = x.gatilho;
        // a fonte com sub-tipos (necessidade) responde pelo gatilho da categoria: a vontade de companhia não vem do corpo cansado
        if (f.porCategoria) { const g = f.porCategoria[categoria]; const sub = g && x.pg?.[g]; if (sub) { i = sub[0]; gat = sub[1]; } else i *= 0.25; }
        const v = i * (f.categorias.includes(categoria) || (meta && f.movesMetas) ? 1 : 0.25); if (!m || v > m.v || (v === m.v && id < m.fonte)) m = { fonte: id, v, gatilho: gat, intensidade: i, deliberada: f.deliberada };
      }
      return m && m.v > 0 ? { fonte: m.fonte, nome: fontes[m.fonte].nome, gatilho: m.gatilho, intensidade: m.intensidade, deliberada: m.deliberada } : { fonte: 'impulso', nome: fontes.impulso?.nome || 'impulso', gatilho: 'sem motivo maior: agiu no impulso', intensidade: 0, deliberada: false };
    },
    ativas(k = 3) { return Object.entries(at).sort((a, b) => b[1].i - a[1].i || a[0].localeCompare(b[0])).slice(0, k).map(([id, x]) => ({ fonte: id, intensidade: x.i, gatilho: x.gatilho, desde: x.desde })); },
    /** A ativação de uma fonte: { fonte, nome, intensidade, gatilho, deliberada } ou null. */
    ler(id) { const x = at[id]; const f = fontes[id]; return x && f ? { fonte: id, nome: f.nome, intensidade: x.i, gatilho: x.gatilho, deliberada: f.deliberada } : null; },
    ativacoes: () => E.n,
    estado: () => E,
  };
}
