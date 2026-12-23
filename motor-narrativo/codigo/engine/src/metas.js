/**
 * Parte 29 · objetivos com peso, aposta e urgência; oposição com papéis e objetivos próprios; ponto de vista.
 *
 *  OB1 peso = valor × durabilidade + urgência + aposta   (curto: cena · médio: arco · longo: livro/saga)
 *  OB3 urgência: o prazo perto aparece no texto como pressão
 *  OB4 aposta: o que se perde se falhar, dito antes da tentativa
 *  IM  obstáculo passivo (sem vontade) × oposição ativa (alguém com objetivo próprio)
 *  PA  hierarquia: vilão, tenente/mercenário, capanga, rival, aliado ambíguo — cada um com objetivo próprio,
 *      que interfere direta (confronto) ou indiretamente (manda capanga, corta apoio, espalha boato)
 *  PV  quem pode ser ponto de vista e o que cada cena focaliza
 */

import { exporEstado, escalarRng } from './serializacao.js';
export const DURABILIDADE = { curto: 1, medio: 2, longo: 3 };
/** v5.3 · P18-C-01: o peso pela durabilidade declarada (mesmos valores da escala: momentâneo e temporário 1, duradouro 2, permanente 3). */
export const PESO_DURABILIDADE = { momentaneo: 1, temporario: 1, duradouro: 2, permanente: 3 };
/** OB1 · peso de um objetivo para decidir o que pesa mais agora. */
export function pesoObjetivo(g, cap, urgencia = 0) {
  if (!g) return 0;
  /* P15-B-01: valor, urgência e prazo não finitos viram o neutro (6, 0, sem prazo) */
  const fin = (x, d) => (typeof x === 'number' && Number.isFinite(x) ? x : d); g = { ...g, valor: fin(g.valor, 6), prazo: fin(g.prazo, null) }; urgencia = fin(urgencia, 0); if (!Number.isFinite(cap)) cap = null;
  return +((g.valor ?? 6) * ((g.escala ? DURABILIDADE[g.escala] : PESO_DURABILIDADE[g.durabilidade]) || 1) + urgencia + (g.aposta ? 3 : 0) + (g.prazo && cap != null ? Math.max(0, 4 - (g.prazo - cap)) : 0)).toFixed(1);
}

const APOSTA = {
  luta: ['alguém ia sair ferido por culpa dele', 'quem estava atrás dele pagaria pelo erro', 'a maldição continuaria solta'],
  treino: ['o conselho ia ter razão sobre ele', 'o Infinito continuaria fora do alcance por mais um mês'],
  investigacao: ['a pista esfriaria de vez', 'quem pagou o assassino ia continuar sem rosto'],
  politica: ['o conselho decidiria a vida dele sem ouvi-lo', 'perderia o pouco espaço que tinha conquistado na casa'],
  conversa: ['perderia a única pessoa que ainda falava com ele com franqueza', 'aquilo que não foi dito ia virar distância'],
  segredo: ['o clã saberia que ele não era o mesmo menino', 'a mentira desabaria na frente de todos'],
  proposta: ['ficaria devendo a quem não devia', 'a porta que o monge abria se fecharia para sempre'],
  cura: ['a próxima luta o pegaria pela metade'], alianca: ['enfrentaria o resto sozinho'], ameaca: ['a ameaça viraria fato'], viagem: ['chegaria tarde demais'],
  _: ['perderia mais do que o dia', 'teria de começar tudo de novo'],
};
const MOLDE_APOSTA = [(a) => `Se falhasse, ${a}.`, (a) => `O que estava em jogo era simples: se desse errado, ${a}.`, (a, s) => `${s} sabia o preço de errar: ${a}.`, (a) => `Errar ali significava uma coisa só: ${a}.`, (a) => `E, se não desse certo, ${a}.`, (a) => `Não havia muita margem: um erro, e ${a}.`];
const MOLDE_PRESSAO = [(d, n) => `O prazo apertava: ${n === 0 ? 'era agora ou nunca' : 'faltava pouco'} para ${d}.`, (d) => `O tempo corria contra ele; ${d} não podia esperar.`, (d) => `Cada hora contava, e ${d} ainda estava longe de acontecer.`];

// PA · hierarquia de oposição
export const PAPEIS_OPOSICAO = {
  'vilão': { nivel: 3, como: 'planeja de longe e age por outros' },
  tenente: { nivel: 2, como: 'executa o plano do vilão; às vezes tem preço próprio' },
  'mercenário': { nivel: 2, como: 'trabalha para quem paga; o objetivo é cumprir o contrato' },
  capanga: { nivel: 1, como: 'cumpre ordens; aparece em número' },
  rival: { nivel: 2, como: 'quer o mesmo lugar que o protagonista' },
  'aliado ambíguo': { nivel: 1, como: 'ajuda quando convém; tem objetivo que às vezes cruza o do protagonista' },
};
/** Papel de oposição de um personagem pelo que a ficha diz. */
export function papelDeOposicao(p) {
  if (!p) return null;
  if (p.papelOposicao) return p.papelOposicao;
  const tr = (p.tracos || []).join(' ') + ' ' + (p.apelidos || []).join(' ') + ' ' + (p.metas || []).join(' ');
  if (p.papel === 'antagonista') return /contrat|assassin|pag/.test(tr) ? 'mercenário' : 'vilão';
  if (p.papel === 'figurante' && /control|ambic|consel|ancião/.test(tr)) return 'rival';
  if (p.papel === 'oponente') return 'vilão';
  return null;
}
const INTERF = {
  capanga: (ch, meta) => `Naquela semana, gente de ${ch} rondou a casa sem esconder que vigiava; ${ch} queria ${meta}, e para isso precisava saber cada passo dele.`,
  apoio: (ch, meta) => `Alguém tinha falado com o conselho antes dele: ${ch} queria ${meta}, e o caminho mais curto passava por deixá-lo sem apoio.`,
  boato: (ch, meta) => `Corria pela casa um boato sobre ele, e não era difícil adivinhar de onde vinha: ${ch}, que queria ${meta}.`,
  armadilha: (ch, meta) => `${ch} não apareceu, mas deixou o caminho preparado; quem queria ${meta} não perdia tempo com aviso.`,
  // Fase 4: só chega pelo agente que de fato tentou se aproximar fora de cena (não entra no sorteio antigo)
  recado: (ch, meta) => `Um desconhecido trouxe um recado de ${ch}: queria conversar, sem pressa e sem testemunhas. Quem queria ${meta} sabia esperar.`,
};
/** v5.1 · P18-B-03 (seção 145): a mesma interferência sem dizer o motivo (subtexto): o leitor vê o ato e infere o porquê. */
const INTERF_SUBTEXTO = {
  capanga: [(ch) => `Naquela semana, gente de ${ch} rondou a casa sem esconder que vigiava.`, (ch) => `Os mesmos dois homens de ${ch} voltaram a aparecer na esquina, como quem não tem pressa.`, (ch) => `Alguém da gente de ${ch} passou a dormir perto demais da casa.`],
  apoio: [(ch) => `Alguém tinha falado com o conselho antes dele, e o nome de ${ch} apareceu mais de uma vez.`, (ch) => `No conselho, as portas que antes se abriam ficaram encostadas; ${ch} tinha passado por ali primeiro.`, (ch) => `Dois conselheiros mudaram de ideia na mesma semana, e os dois tinham jantado com ${ch}.`],
  boato: [(ch) => `Corria pela casa um boato sobre ele, e não era difícil adivinhar de onde vinha: ${ch}.`, (ch) => `A história que contavam dele tinha mudado de novo, e quem a contava primeiro era sempre alguém perto de ${ch}.`, (ch) => `Ninguém disse o nome de ${ch}, mas o boato tinha o jeito dele.`],
  armadilha: [(ch) => `${ch} não apareceu, mas deixou o caminho preparado.`, (ch) => `O caminho estava limpo demais, do jeito que ${ch} gostava de deixar.`, (ch) => `Havia marcas de ${ch} no caminho, frescas, e nenhum sinal dele.`],
  recado: [(ch) => `Um desconhecido trouxe um recado de ${ch}: queria conversar, sem pressa e sem testemunhas.`, (ch) => `Chegou outro recado de ${ch}, mais curto que o primeiro.`, (ch) => `${ch} mandou dizer que a conversa continuava de pé.`],
};
const TIPO_INTERF = { 'vilão': ['capanga', 'boato', 'armadilha'], tenente: ['armadilha', 'capanga'], 'mercenário': ['armadilha'], rival: ['apoio', 'boato'], 'aliado ambíguo': ['boato'], capanga: ['armadilha'] };

export function criarMetas({ rnd }) {
  const pick = (l) => l[Math.floor(rnd() * l.length)];
  const apostas = [], pressoes = [], interferencias = [], obstaculos = { passivo: 0, ativo: 0, comDono: 0 }, pov = {}, subtexto = {};
  return exporEstado({
    apostas, pressoes, interferencias, obstaculos, pov,
    aposta(tipo, sujeito, g, cap) { const a = pick(APOSTA[tipo] || APOSTA._); return { texto: pick(MOLDE_APOSTA)(a, sujeito).replace(/^./, (x) => x.toUpperCase()), registrar: () => { if (g) g.aposta ||= a; apostas.push({ cap, tipo, aposta: a, objetivo: g?.descricao }); } }; },
    pressao(g, cap) { const n = Math.max(0, (g.prazo ?? cap) - cap); return { texto: pick(MOLDE_PRESSAO)(g.descricao, n), registrar: () => pressoes.push({ cap, objetivo: g.descricao, prazo: g.prazo }) }; },
    /** PA3 · um opositor avança o próprio objetivo e atrapalha o do protagonista */
    interferencia(id, p, cap) {
      const papel = papelDeOposicao(p); if (!papel) return null;
      const tipo = pick(TIPO_INTERF[papel] || ['boato']);
      const meta = (p.metas || [])[0] || 'tirar o herdeiro do caminho';
      return { texto: INTERF[tipo](p.nome, meta), tipo, papel, direta: false, registrar: () => interferencias.push({ cap, quem: p.nome, papel, tipo, meta }) };
    },
    /** Fase 4: a interferência que um agente realmente executou fora de cena (tipo e meta vêm da simulação, sem sorteio). */
    interferenciaDe(p, tipo, meta, { revelar = true } = {}) {
      const papel = papelDeOposicao(p) || 'opositor'; const vs = INTERF_SUBTEXTO[tipo]; const f = revelar ? INTERF[tipo] : vs && vs[(subtexto[tipo] = (subtexto[tipo] ?? -1) + 1) % vs.length]; if (!f) return null; /* o subtexto gira as formas, sem sorteio */
      return { texto: f(p.nome, meta || (p.metas || [])[0] || 'tirar o herdeiro do caminho'), tipo, papel, direta: false, revelou: revelar, registrar: () => interferencias.push({ cap: null, quem: p.nome, papel, tipo, meta, simulada: true, motivo: revelar ? 'explicado' : 'subtexto' }) };
    },
    obstaculo(o, dono) { if (!o) return; o.ativo ? obstaculos.ativo++ : obstaculos.passivo++; if (o.ativo && dono) obstaculos.comDono++; },
    focaliza(id) { pov[id] = (pov[id] || 0) + 1; },
    exportar(P) {
      const papeis = Object.fromEntries(Object.entries(P).map(([id, p]) => [p.nome, papelDeOposicao(p)]).filter(([, x]) => x));
      return { apostas: apostas.slice(-30), nApostas: apostas.length, pressoes: pressoes.slice(-20), nPressoes: pressoes.length, interferencias: interferencias.slice(-30), nInterferencias: interferencias.length, obstaculos, papeisDeOposicao: papeis, pov };
    },
  }, { apostas, pressoes, interferencias, obstaculos, pov, subtexto }, {});
}
