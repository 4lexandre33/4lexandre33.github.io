import { REF } from './serializacao.js';
/**
 * Motor narrativo — v2.2 · Seres e coisas: atributos, comportamentos, herança e polimorfismo (Parte 26).
 *
 * Tudo o que existe numa história é uma ENTIDADE de uma CLASSE. As classes formam uma árvore (herança):
 *   entidade
 *   ├─ inanimado ─ coisa ─ { recipiente, escrito, vestimenta, arma, fragil, assento, passagem, comida }
 *   │              ├─ luz ─ { luz.chama, luz.eletrica }          ← polimorfismo: o vento apaga a chama, não a lâmpada
 *   │              └─ fenomeno (chuva, vento, fogo)              ← inanimado que AGE
 *   └─ animado ─ vivo ─ { planta, animal ─ { ave, mamifero, peixe, anfibio, inseto }, pessoa }
 *              └─ nao-vivo (fantasma, robô, golem…)             ← age, mas não come, não dorme, não sangra
 *
 * Cada classe declara (e as filhas herdam, podendo SOBRESCREVER):
 *   atributos       { nome: {ini, min, max} } — números que sobem e descem (energia, integridade, umidade, cera…)
 *   comportamentos  { nome: {verbos, efeitos, custo} } — o que a coisa pode fazer; `verbos` é a realização
 *                    POLIMÓRFICA: "mover" é andar (pessoa), voar (ave), nadar (peixe), rastejar (cobra)
 *   remove          comportamentos herdados que esta classe NÃO tem (planta é viva, mas não se move)
 *   bloqueios       [{ quando(e), bloqueia: [...], porque }] — condições que DESABILITAM comportamentos
 *                    (ferido não corre; apagada não ilumina; quebrado não contém; morto não faz nada; molhado não acende)
 *   adjetivos       atributo → faixa que cada adjetivo exige (o atributo decide o que se pode dizer da coisa)
 *
 * Em nível morfológico, a classe também decide a forma das palavras: animado/inanimado (quem pode "dizer", "sorrir",
 * "correr"), gênero e número (concordância, já na prosa) e os verbos próprios de cada tipo (o corvo grasna, o gato mia,
 * a porta range, o sino toca).
 */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ───────────────────────── a árvore de classes (dados: qualquer universo pode estender) ─────────────────────────
export const CLASSES = {
  entidade: { pai: null, atributos: { integridade: { ini: 100, min: 0, max: 100 }, umidade: { ini: 10, min: 0, max: 100 }, temperatura: { ini: 20, min: -20, max: 300 } }, comportamentos: { 'ser percebido': { verbos: ['estava ali'] } },
    bloqueios: [{ quando: (e) => e.estado.sumiu, bloqueia: ['*'], porque: 'sumiu' }] },
  inanimado: { pai: 'entidade', animado: false,
    comportamentos: { cair: { verbos: ['caiu', 'tombou'] }, molhar: { verbos: ['ficou molhado'], efeitos: { umidade: +60 } }, secar: { verbos: ['secou'], efeitos: { umidade: -30 } } } },
  coisa: { pai: 'inanimado', comportamentos: { ranger: { verbos: ['rangeu'] } } },
  recipiente: { pai: 'coisa', atributos: { cheio: { ini: 0, min: 0, max: 100 } }, comportamentos: { conter: { verbos: ['guardava'] }, abrir: { verbos: ['se abriu'] } },
    bloqueios: [{ quando: (e) => e.attr.integridade < 30, bloqueia: ['conter'], porque: 'quebrado' }] },
  escrito: { pai: 'coisa', comportamentos: { 'ser lido': { verbos: ['dizia'] } }, bloqueios: [{ quando: (e) => e.attr.umidade > 70, bloqueia: ['ser lido'], porque: 'a tinta borrou' }, { quando: (e) => e.attr.integridade < 20, bloqueia: ['ser lido'], porque: 'rasgado ou queimado' }] },
  vestimenta: { pai: 'coisa', comportamentos: { 'ser vestido': { verbos: ['cabia'] } } },
  arma: { pai: 'coisa', atributos: { fio: { ini: 80, min: 0, max: 100 } }, comportamentos: { ferir: { verbos: ['cortou', 'feriu'] } }, bloqueios: [{ quando: (e) => e.attr.fio < 15, bloqueia: ['ferir'], porque: 'sem fio' }] },
  fragil: { pai: 'coisa', comportamentos: { quebrar: { verbos: ['se partiu', 'se quebrou'], efeitos: { integridade: -85 } } } },
  assento: { pai: 'coisa', comportamentos: { 'sustentar alguém': { verbos: ['aguentou o peso'] } }, bloqueios: [{ quando: (e) => e.attr.integridade < 40, bloqueia: ['sustentar alguém'], porque: 'quebrado' }] },
  passagem: { pai: 'coisa', comportamentos: { 'deixar passar': { verbos: ['dava passagem'] } }, bloqueios: [{ quando: (e) => e.estado.bloqueada, bloqueia: ['deixar passar'], porque: 'bloqueada' }] },
  comida: { pai: 'coisa', atributos: { frescor: { ini: 90, min: 0, max: 100 } }, comportamentos: { 'ser comido': { verbos: ['foi comido'] } }, bloqueios: [{ quando: (e) => e.attr.frescor < 15, bloqueia: ['ser comido'], porque: 'estragou' }] },
  luz: { pai: 'coisa', comportamentos: { iluminar: { verbos: ['brilhava', 'iluminava'] }, piscar: { verbos: ['piscou'] } },
    bloqueios: [{ quando: (e, W) => !acesa(e, W), bloqueia: ['iluminar', 'piscar', 'tremer a chama'], porque: 'apagada' }, { quando: (e) => e.attr.integridade < 30, bloqueia: ['iluminar', 'piscar', 'tremer a chama'], porque: 'quebrada' }] },
  // polimorfismo: a chama treme, gasta cera, se apaga com vento e com chuva; a luz elétrica zumbe e só falha
  'luz.chama': { pai: 'luz', atributos: { cera: { ini: 100, min: 0, max: 100 } }, comportamentos: { 'tremer a chama': { verbos: ['tremia'] }, iluminar: { verbos: ['tremeluzia', 'iluminava'], efeitos: { cera: -4 } } },
    bloqueios: [{ quando: (e) => e.attr.cera <= 0, bloqueia: ['iluminar', 'tremer a chama', 'piscar'], porque: 'a cera acabou' }, { quando: (e) => e.attr.umidade > 60, bloqueia: ['acender'], porque: 'molhada' }] },
  'luz.eletrica': { pai: 'luz', comportamentos: { zumbir: { verbos: ['zumbia'] }, piscar: { verbos: ['piscou', 'falhou'] } }, remove: ['tremer a chama'] },
  fenomeno: { pai: 'inanimado', comportamentos: { agir: { verbos: ['passou'] } } },
  // ── animados
  animado: { pai: 'entidade', animado: true, atributos: { energia: { ini: 100, min: 0, max: 100 } }, comportamentos: { mover: { verbos: ['se moveu'], custo: { energia: 2 } }, perceber: { verbos: ['percebeu'] } },
    bloqueios: [{ quando: (e) => e.estado.preso, bloqueia: ['mover', 'fugir', 'correr', 'voar', 'nadar'], porque: 'preso' }] },
  vivo: { pai: 'animado', atributos: { saude: { ini: 100, min: 0, max: 100 }, sono: { ini: 10, min: 0, max: 100 } }, comportamentos: { comer: { verbos: ['comeu'] }, dormir: { verbos: ['dormiu'], efeitos: { sono: -60, energia: +40 } }, respirar: { verbos: ['respirou'] } },
    bloqueios: [{ quando: (e) => e.estado.morto, bloqueia: ['*'], porque: 'morto', estrita: true }, { quando: (e) => e.estado.dormindo, bloqueia: ['mover', 'falar', 'perceber', 'correr', 'lutar', 'emitir som'], porque: 'dormindo' }] },
  planta: { pai: 'vivo', animado: false, comportamentos: { crescer: { verbos: ['cresceu'] }, murchar: { verbos: ['murchou'] }, balancar: { verbos: ['balançava', 'farfalhava'] } }, remove: ['mover', 'comer', 'dormir', 'perceber'] },
  animal: { pai: 'vivo', comportamentos: { fugir: { verbos: ['fugiu'], custo: { energia: 5 } }, 'emitir som': { verbos: ['fez um barulho'] } } },
  ave: { pai: 'animal', comportamentos: { mover: { verbos: ['voou', 'pousou'] }, voar: { verbos: ['voou'] }, 'emitir som': { verbos: ['cantou', 'piou'] } } },
  corvo: { pai: 'ave', comportamentos: { 'emitir som': { verbos: ['grasnou'] } } },
  // exceção por subclasse: o pinguim é ave, mas não voa
  pinguim: { pai: 'ave', comportamentos: { mover: { verbos: ['andou bamboleando', 'nadou'] }, nadar: { verbos: ['nadou'] } }, remove: ['voar'] },
  mamifero: { pai: 'animal', comportamentos: { mover: { verbos: ['andou', 'correu'] }, correr: { verbos: ['correu'], custo: { energia: 8 } } } },
  gato: { pai: 'mamifero', comportamentos: { 'emitir som': { verbos: ['miou'] }, mover: { verbos: ['passou sem barulho', 'pulou para o muro'] } } },
  peixe: { pai: 'animal', comportamentos: { mover: { verbos: ['nadou'] }, nadar: { verbos: ['nadou'] } }, remove: ['emitir som', 'correr'] },
  anfibio: { pai: 'animal', comportamentos: { mover: { verbos: ['pulou'] }, 'emitir som': { verbos: ['coaxou'] } } },
  inseto: { pai: 'animal', comportamentos: { mover: { verbos: ['voou', 'pousou'] }, 'emitir som': { verbos: ['zumbiu', 'cantou'] } } },
  pessoa: { pai: 'vivo', atributos: { fome: { ini: 20, min: 0, max: 100 } }, comportamentos: { ler: { verbos: ['leu'] }, mover: { verbos: ['andou', 'foi'] }, correr: { verbos: ['correu'], custo: { energia: 8 } }, saltar: { verbos: ['pulou', 'saltou'], custo: { energia: 6 } }, escalar: { verbos: ['subiu', 'escalou'], custo: { energia: 6 } }, lutar: { verbos: ['lutou'], custo: { energia: 15 } }, falar: { verbos: ['disse'] }, pensar: { verbos: ['pensou'] }, sentir: { verbos: ['sentiu'] }, 'emitir som': { verbos: ['suspirou'] }, pegar: { verbos: ['pegou'] } },
    bloqueios: [{ quando: (e, W) => W?.escuro?.(), bloqueia: ['perceber', 'ler'], porque: 'escuro' }, { quando: (e) => e.estado.ferido, bloqueia: ['correr', 'saltar', 'escalar'], porque: 'ferido' }, { quando: (e) => e.attr.energia < 15, bloqueia: ['correr', 'saltar', 'escalar', 'lutar'], porque: 'sem energia' }] },
  // ── animados não-vivos e criaturas (para outros gêneros; nenhum é usado pelo piloto, todos são testados)
  'nao-vivo': { pai: 'animado', comportamentos: { mover: { verbos: ['se moveu'] } } },
  fantasma: { pai: 'nao-vivo', comportamentos: { mover: { verbos: ['flutuou', 'atravessou a parede'] }, 'atravessar paredes': { verbos: ['atravessou a parede'] }, falar: { verbos: ['sussurrou'] } }, remove: ['pegar'], bloqueios: [{ quando: (e, W) => W?.sit?.hora === 'manha', bloqueia: ['mover', 'falar'], porque: 'some com a luz do dia' }] },
  robo: { pai: 'nao-vivo', atributos: { bateria: { ini: 100, min: 0, max: 100 } }, comportamentos: { mover: { verbos: ['avançou', 'rodou'], custo: { bateria: 3 } }, falar: { verbos: ['anunciou'] }, calcular: { verbos: ['calculou'] } },
    bloqueios: [{ quando: (e) => e.attr.bateria <= 0, bloqueia: ['*'], porque: 'sem bateria' }, { quando: (e) => e.attr.umidade > 80, bloqueia: ['mover', 'falar'], porque: 'curto-circuito' }] },
  dragao: { pai: 'animal', imune: ['fogo'], atributos: { fogo: { ini: 100, min: 0, max: 100 } }, comportamentos: { mover: { verbos: ['voou', 'pousou pesado'] }, voar: { verbos: ['voou'] }, 'cuspir fogo': { verbos: ['cuspiu fogo'], custo: { fogo: 30 }, efeitos: { alvo: { integridade: -50, temperatura: +200 } } }, 'emitir som': { verbos: ['rugiu'] } },
    bloqueios: [{ quando: (e) => e.attr.fogo < 30, bloqueia: ['cuspir fogo'], porque: 'sem fogo' }, { quando: (e) => e.estado.asaFerida, bloqueia: ['voar'], porque: 'asa ferida' }] },
};
CLASSES.robo.animado = true; CLASSES['nao-vivo'].animado = true;

/** Ancestrais de uma classe (dela até a raiz). */
export function linhagem(c) { const r = []; for (let x = c; x; x = CLASSES[x]?.pai) r.push(x); return r; }
const cache = new Map();
/**
 * Resolve uma classe com herança: atributos e comportamentos da raiz para a folha (a mais específica ganha —
 * polimorfismo), `remove` tira comportamentos herdados, bloqueios se acumulam.
 */
export function resolver(c) {
  if (cache.has(c)) return cache.get(c);
  const cadeia = linhagem(c).reverse();
  const r = { classe: c, linhagem: cadeia.slice().reverse(), animado: false, atributos: {}, comportamentos: {}, origem: {}, bloqueios: [] };
  for (const k of cadeia) {
    const d = CLASSES[k]; if (!d) continue;
    if (d.animado !== undefined) r.animado = d.animado;
    Object.assign(r.atributos, d.atributos || {});
    for (const [n, b] of Object.entries(d.comportamentos || {})) { r.comportamentos[n] = b; r.origem[n] = k; }
    for (const n of d.remove || []) { delete r.comportamentos[n]; delete r.origem[n]; }
    r.bloqueios.push(...(d.bloqueios || []));
  }
  Object.defineProperty(r, REF, { value: 'classe:' + c }); // v4.3: no checkpoint, gravado só pelo nome
  cache.set(c, r); return r;
}
/** Universos novos estendem a árvore (ex.: { sereia: { pai: 'pessoa', comportamentos: { nadar: … }, remove: ['correr'] } }). */
export function estenderClasses(novas) { Object.assign(CLASSES, novas); cache.clear(); }

// ───────────────────────── nomes da prosa → classe ─────────────────────────
const ESPECIE = { corvo: 'corvo', 'pena de corvo': null, pardal: 'ave', 'gato de rua': 'gato', 'gato da casa': 'gato', carpa: 'peixe', sapo: 'anfibio', cigarra: 'inseto', libélula: 'inseto', vespa: 'inseto', esquilo: 'mamifero' };
const CHAMA = /^(vela|lamparina|lampião|candelabro|lanterna de papel|lanterna de pedra|vela de cera|incensário|lanterna)$/;
const ELETRICA = /^(poste|letreiro|semáforo|máquina de bebidas|lanterna de mão|vitrine)$/;
/** Classe mais específica de um nome da prosa (pelas classes do nome e por tabelas de espécie e de luz). */
export function classeDe(n) {
  if (ESPECIE[n.s] !== undefined && ESPECIE[n.s]) return ESPECIE[n.s];
  const c = new Set(n.cl);
  if (c.has('luz') || CHAMA.test(n.s) || ELETRICA.test(n.s)) return CHAMA.test(n.s) ? 'luz.chama' : ELETRICA.test(n.s) ? 'luz.eletrica' : 'luz';
  if (c.has('ser')) return 'animal';
  if (c.has('veg') && !c.has('peq')) return 'planta';
  if (c.has('com')) return 'comida';
  if (c.has('pass')) return 'passagem';
  if (c.has('pap') && c.has('peq')) return 'escrito';
  if (/^(punhal|adaga|katana|espada|faca|lança)$/.test(n.s)) return 'arma';
  if (/^(manto|chapéu|cinto|lenço bordado|faixa de pano)$/.test(n.s)) return 'vestimenta';
  if (c.has('abr') || /^(bule|xícara|tigela|caixa|baú|gaveta|urna|vaso|frasco|garrafa|bolsa|pote|cesto|bacia|jarro|relicário)/.test(n.s)) return 'recipiente';
  if (c.has('vid') || c.has('cer')) return 'fragil';
  if (c.has('sent')) return 'assento';
  if (c.has('pass')) return 'passagem';
  return 'coisa';
}
/** Uma luz está acesa? (estado explícito, senão a hora). */
export function acesa(e, W) { return e?.estado?.aceso ?? (W?.sit ? W.sit.hora === 'noite' : true); }

// ───────────────────────── a entidade (instância com atributos e estado) ─────────────────────────
/** Prepara uma instância do mundo (ou um personagem) para o sistema: classe, atributos iniciais e histórico. */
export function animar(e, classe) {
  if (e.R) return e;
  e.R = resolver(classe); e.classe = classe; if (CLASSES[classe]?.imune) e.imune = [...(e.imune || []), ...CLASSES[classe].imune];
  e.attr ||= {}; for (const [k, a] of Object.entries(e.R.atributos)) if (e.attr[k] === undefined) e.attr[k] = a.ini;
  e.estado ||= {}; e.historico ||= [];
  return e;
}
/** Muda um atributo (com limites) e registra a causa — subir, descer, zerar. */
export function afetar(e, atributo, delta, causa, cap) {
  const a = e.R?.atributos[atributo]; if (!a) return null;
  // imunidade (X6): o fogo não queima o dragão; a umidade não afeta o fantasma
  if (delta < 0 && ['integridade', 'saude'].includes(atributo) && (e.imune || []).some((i) => String(causa || '').includes(i))) return null;
  const antes = e.attr[atributo]; const depois = clamp(antes + delta, a.min, a.max);
  if (depois === antes) return null;
  e.attr[atributo] = depois;
  // v4.14 · BUG-031: o histórico registra as 60 primeiras mudanças, mas só as 6 últimas delas são lidas (exportação) — guarda essas 6 e conta
  if ((e.nHistorico ?? e.historico.length) < 60) { e.nHistorico = (e.nHistorico ?? e.historico.length) + 1; e.historico.push({ cap, atributo, antes: Math.round(antes), depois: Math.round(depois), causa }); if (e.historico.length > 6) e.historico.shift(); }
  return { antes, depois };
}
/**
 * A entidade pode fazer o comportamento agora? Não pode se a classe não o tem (herança/remove) ou se um bloqueio vale.
 * Devolve {pode, porque}.
 */
export function pode(e, comportamento, W) {
  if (!e?.R) return { pode: true };
  if (!(comportamento in e.R.comportamentos) && comportamento !== 'acender') {
    const x = acharExcecao(e, comportamento, `${e.classe} não faz isso`, false, W);
    return x ? { pode: true, excecao: x } : { pode: false, porque: `${e.classe} não faz isso` };
  }
  for (const b of e.R.bloqueios) {
    if (!(b.bloqueia.includes('*') || b.bloqueia.includes(comportamento)) || !b.quando(e, W)) continue;
    const x = acharExcecao(e, comportamento, b.porque, !!b.estrita, W);
    if (x) return { pode: true, excecao: x };
    return { pode: false, porque: b.porque, estrita: !!b.estrita };
  }
  return { pode: true };
}

// ───────────────────────── exceções (toda regra padrão pode ter uma) ─────────────────────────
/**
 * Fontes de exceção, da mais específica para a mais geral (X1):
 *   indivíduo  e.excecoes        — esta entidade é assim (Gojo vê no escuro; este corvo tem a asa quebrada)
 *   condição   e.condicoes       — vale por pouco tempo e cobra depois (adrenalina: ferido corre uma vez)
 *   universo   W.excecoesUniverso — o gênero muda a regra (fábula: animais falam)
 * A subclasse (pinguim) já é exceção pela herança. Regra ESTRITA (morto não age) só cede a exceção marcada `estrita`.
 * Cada exceção tem `porque` (X2), pode ter `custo` (X3) e as de condição/narrativa gastam orçamento (X4).
 */
export const PRECEDENCIA = { indivíduo: 4, condição: 3, universo: 2 };
function cabe(x, comportamento, porque) { return (x.permite || []).some((c) => c === '*' || c === comportamento) && (!x.contra || x.contra.includes('*') || x.contra.includes(porque)); }
export function acharExcecao(e, comportamento, porque, estrita, W) {
  const cands = [];
  for (const x of e.excecoes || []) if (cabe(x, comportamento, porque)) cands.push({ ...x, fonte: 'indivíduo' });
  for (const x of e.condicoes || []) if ((x.usos ?? 1) > 0 && cabe(x, comportamento, porque)) cands.push({ ...x, fonte: x.narrativa ? 'narrativa' : 'condição', ref: x });
  for (const x of W?.excecoesUniverso || []) if ((!x.classe || e.R.linhagem.includes(x.classe)) && cabe(x, comportamento, porque)) cands.push({ ...x, fonte: 'universo' });
  const ok = cands.filter((x) => !estrita || x.estrita).filter((x) => !(x.fonte === 'condição' || x.fonte === 'narrativa') || !W?.orcamento || W.orcamento.usados < W.orcamento.limite);
  if (!ok.length) return null;
  ok.sort((a, b) => (PRECEDENCIA[b.fonte] || 3) - (PRECEDENCIA[a.fonte] || 3));
  return { ...ok[0], regra: porque, comportamento };
}
/** Usa a exceção: paga o custo, gasta um uso e o orçamento, registra a justificativa. */
export function usarExcecao(e, x, W, { cap = 0, quem = null } = {}) {
  if (!x) return null;
  for (const [k, v] of Object.entries(x.custo || {})) afetar(e, k, v, 'custo da exceção: ' + x.porque, cap);
  if (x.ref && x.ref.usos != null) x.ref.usos--;
  if (W?.orcamento && (x.fonte === 'condição' || x.fonte === 'narrativa')) W.orcamento.usados++;
  const reg = { cap, quem, comportamento: x.comportamento, regra: x.regra, fonte: x.fonte, porque: x.porque, custo: x.custo || null, primeira: !x.plantada };
  if (W?.excecoesUsadas) W.excecoesUsadas.push(reg);
  return reg;
}
/** Exceção por intenção do autor (milagre, reviravolta): uma vez, com justificativa e custo. */
export function excecaoNarrativa(e, comportamento, porque, custo = null) { (e.condicoes ||= []).push({ id: 'narrativa', permite: [comportamento], contra: ['*'], usos: 1, porque, custo, narrativa: true }); }
/** Modificador com duração (veneno, bênção): muda um atributo por cena; empilha até `teto` cópias iguais (X6). */
export function modificar(e, mod) { e.mods ||= []; const iguais = e.mods.filter((m) => m.id === mod.id).length; if (iguais >= (mod.teto || 3)) return false; e.mods.push({ ...mod }); return true; }
export function passarCena(e, cap) { if (!e.mods?.length) return; for (const m of e.mods) { afetar(e, m.atributo, m.delta, m.porque || m.id, cap); m.cenas--; } e.mods = e.mods.filter((m) => m.cenas > 0); }

// ───────────────────────── pacotes de gênero (exceções de universo) ─────────────────────────
export const GENEROS = {
  realista: { nome: 'realista', excecoes: [] },
  fabula: { nome: 'fábula', excecoes: [{ classe: 'animal', permite: ['falar', 'pensar'], porque: 'numa fábula, os animais falam' }], personificacao: true },
  fantasia: { nome: 'fantasia', excecoes: [{ classe: 'coisa', permite: ['mover', 'emitir som'], porque: 'objetos encantados agem' }, { classe: 'animal', permite: ['falar'], porque: 'há animais que falam' }] },
  terror: { nome: 'terror', excecoes: [{ classe: 'pessoa', permite: ['mover', 'falar'], contra: ['morto'], estrita: true, porque: 'os mortos não descansam' }] },
  ficcao: { nome: 'ficção científica', excecoes: [{ classe: 'robo', permite: ['pensar', 'sentir'], porque: 'máquinas conscientes' }] },
};

/** Realização polimórfica: o verbo de um comportamento para esta classe (o corvo grasna, o gato mia). */
export function realizar(e, comportamento, rnd = Math.random) { const b = e?.R?.comportamentos[comportamento]; if (!b) return null; return b.verbos[Math.floor(rnd() * b.verbos.length)]; }
/** Executa um comportamento: paga o custo, aplica efeitos no próprio e no alvo. */
export function executar(e, comportamento, { alvo = null, causa = comportamento, cap = 0 } = {}) {
  const b = e?.R?.comportamentos[comportamento]; if (!b) return false;
  for (const [k, v] of Object.entries(b.custo || {})) afetar(e, k, -v, causa, cap);
  for (const [k, v] of Object.entries(b.efeitos || {})) { if (k === 'alvo') { if (alvo) for (const [k2, v2] of Object.entries(v)) afetar(alvo, k2, v2, causa, cap); } else afetar(e, k, v, causa, cap); }
  return true;
}

// ───────────────────────── atributos → adjetivos (o que se pode dizer da coisa) ─────────────────────────
/** Cada adjetivo exige uma faixa de atributo; o atributo, mudado por eventos, decide o que vale dizer agora. */
export const ADJ_ATRIBUTO = {
  seco: ['umidade', 0, 39], 'úmido': ['umidade', 40, 100], 'molhado': ['umidade', 55, 100],
  frio: ['temperatura', -20, 15], gelado: ['temperatura', -20, 8], morno: ['temperatura', 25, 45], 'ainda quente': ['temperatura', 40, 300],
  rachado: ['integridade', 0, 85], lascado: ['integridade', 0, 85], 'quebradiço': ['integridade', 0, 80], amassado: ['integridade', 0, 85], remendado: ['integridade', 0, 90],
  novo: ['integridade', 90, 100], 'bem cuidado': ['integridade', 85, 100], polido: ['integridade', 80, 100],
};
/** Ao escolher um adjetivo pela primeira vez, o atributo passa a valer o que ele diz (e fica). */
export const AJUSTE_POR_ADJ = { seco: ['umidade', 10], 'úmido': ['umidade', 60], molhado: ['umidade', 75], frio: ['temperatura', 10], gelado: ['temperatura', 4], morno: ['temperatura', 35], 'ainda quente': ['temperatura', 60], rachado: ['integridade', 70], lascado: ['integridade', 75], 'quebradiço': ['integridade', 60], amassado: ['integridade', 75], remendado: ['integridade', 80], novo: ['integridade', 100], 'bem cuidado': ['integridade', 95], polido: ['integridade', 92] };
export function adjetivoCabe(e, adj) { const r = ADJ_ATRIBUTO[adj]; if (!r || !e?.attr) return true; const v = e.attr[r[0]]; return v === undefined || (v >= r[1] && v <= r[2]); }

// ───────────────────────── verbos do texto → comportamentos (para conferir frases) ─────────────────────────
/** Verbo conjugado no texto → comportamento exigido do sujeito. */
export const VERBO_COMPORTAMENTO = [
  [/\b(brilhava|brilhou|iluminava|iluminou|tremeluzia|cintilava)\b/, 'iluminar'],
  [/\b(piscava|piscou)\b/, 'piscar'],
  [/\b(tremia|tremeu)\b/, 'tremer a chama'],
  [/\b(correu|corria|disparou a correr|saiu correndo)\b/, 'correr'],
  [/\b(pulou|pulava|saltou|saltava|se jogou|rolou pelo chão)\b/, 'saltar'],
  [/\b(escalou|escalava|trepou)\b/, 'escalar'],
  [/\b(voou|voava)\b/, 'voar'], [/\b(nadou|nadava)\b/, 'nadar'],
  [/\b(disse|falou|respondeu|perguntou|gritou|sussurrou|murmurou)\b/, 'falar'],
  [/\b(leu|lia|enxergou|reparou|notou|distinguiu)\b/, 'perceber'],
];
/** Verbos que só animados fazem (o leitor avisa "personificação ou erro?" quando o sujeito é uma coisa). */
export const SO_ANIMADOS = /^(disse|dizia|falou|falava|respondeu|perguntou|sorriu|sorria|riu|ria|chorou|chorava|pensou|pensava|decidiu|correu|corria|andou|andava|comeu|comia|dormiu|dormia|gritou|gritava|olhou|olhava|sonhou|sonhava|lembrou|lembrava|esperou|suspirou|suspirava|gemeu|sussurrou|murmurou)$/;
