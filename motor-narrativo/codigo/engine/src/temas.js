/**
 * Temas e motivos (seção 71 · P07-G-01).
 *
 * O tema é um eixo de valor (Truby, McKee): um polo onde a história começa (a mentira do protagonista) e um polo para onde
 * ela pode ir (a necessidade). O motor não escreve o tema em voz alta. O tema pesa nas escolhas:
 *  - no plano do capítulo: quando o tema principal fica dois capítulos sem uma cena que o trabalhe, o planejador ganha um
 *    método que troca uma cena de enchimento por uma cena alinhada (o método disputa com os outros; não é obrigado a vencer);
 *  - no pensamento: entre os assuntos possíveis de um pensamento, os alinhados ao tema ganham peso (mais uma cópia na
 *    lista sorteada), sem tirar os outros;
 *  - nos motivos recorrentes (experimento `motivoTema`, desligado: no A/B a nota emocional subiu, mas as globais caíram): uma imagem concreta ligada ao tema volta de tempos em tempos (no máximo uma vez por
 *    capítulo, com pelo menos dois capítulos de intervalo, nunca com a mesma frase seguida), e o sentido dela acompanha
 *    a transformação do valor: enquanto a crença falsa é forte, a imagem aparece pelo polo de partida; quando enfraquece,
 *    pelo polo de chegada.
 *
 * O tema principal e os secundários vêm do manifesto do universo (campo `temas`) ou, sem ele, do perfil do protagonista
 * (necessidade, mentira, ferida, nível SER e padrões morais), pelo catálogo abaixo. Textos escritos para o motor.
 */
import { exporEstado } from './serializacao.js';

/** Catálogo de temas: polos do eixo, afinidade de cada tipo de cena, assuntos de pensamento alinhados, pistas no perfil e motivos. */
export const TEMAS = {
  confianca: {
    nome: 'confiança', polos: ['solidão', 'confiança'], chaves: /confia|ningu[eé]m|sozinh|precisar de|depender|apeg|chegar perto|ajuda/i, padroes: ['lealdade', 'cuidado'],
    cenas: { alianca: 1, cura: 0.8, conversa: 0.6, proposta: 0.5, pausa: 0.4 }, pensamentos: { amizade: 1, identidade: 0.3 },
    motivos: {
      porta: { neg: ['{S} fechou a porta atrás de si sem olhar para trás, como fazia desde sempre.', 'A porta do quarto ficou fechada a noite inteira, e ninguém bateu.', '{S} passou a tranca na porta antes de se deitar, mais por costume do que por medo.'],
        pos: ['Dessa vez, {s} deixou a porta entreaberta.', '{S} não passou a tranca na porta; se alguém precisasse, que entrasse.', 'Alguém bateu na porta, e {s} abriu sem perguntar quem era.'] },
      mesa: { neg: ['{S} comeu de costas para a sala, no canto de sempre, e não sentiu falta de nada.', 'Na mesa havia lugar para mais gente, mas {s} preferiu o canto de sempre.'],
        pos: ['Alguém pôs mais um prato na mesa, e {s} não reclamou.', '{S} chegou para o lado no banco, e sobrou espaço para mais um.'] },
    },
  },
  liberdade: {
    nome: 'liberdade', polos: ['controle', 'liberdade'], chaves: /livre|liberdade|regra|imposta|obedi|mandar|decidir sozinho/i, padroes: ['liberdade', 'independencia'],
    cenas: { decisao: 1, politica: 0.8, segredo: 0.6, viagem: 0.5, portal: 0.5 }, pensamentos: { meta: 1, determinacao: 0.6 },
    motivos: {
      ceu: { neg: ['Pela janela estreita, o céu parecia um pedaço recortado de outra coisa.', '{S} olhou para cima: o muro era mais alto do que o céu deixava ver.'],
        pos: ['{S} olhou para o céu sem muro nenhum no caminho, e achou que dava para ir longe.', 'O céu estava aberto de um lado a outro, e {s} não teve pressa de voltar para dentro.'] },
    },
  },
  poder: {
    nome: 'poder', polos: ['fraqueza', 'força'], chaves: /forte|poder|valer|medir|energia/i, padroes: ['exercicio', 'status'],
    cenas: { treino: 1, percepcao: 0.8, luta: 0.6 }, pensamentos: { poder: 1, determinacao: 0.4 },
    motivos: {
      maos: { neg: ['{S} olhou para as próprias mãos e achou que eram pequenas demais para o que pediam delas.', 'As mãos de {s} ainda tremiam um pouco, e ele as escondeu nos bolsos.'],
        pos: ['{S} fechou as mãos devagar; já não tremiam.', 'As mãos de {s} ficaram firmes, e ele não precisou olhar para elas.'] },
    },
  },
  protecao: {
    nome: 'proteção', polos: ['perda', 'proteção'], chaves: /proteg|salvar|cuidar|morre|perder/i, padroes: ['protecaoDosFortes', 'familia'],
    cenas: { ameaca: 0.9, cura: 0.8, luta: 0.6 }, pensamentos: { medo: 1, identidade: 0.3 },
    motivos: {},
  },
  verdade: {
    nome: 'verdade', polos: ['engano', 'verdade'], chaves: /verdade|segredo|mentir|descobr|esconder/i, padroes: ['justica', 'franqueza', 'verdade'],
    cenas: { investigacao: 1, segredo: 0.9, conversa: 0.3 }, pensamentos: { meta: 0.5 },
    motivos: {},
  },
  pertencimento: {
    nome: 'pertencimento', polos: ['exclusão', 'pertencimento'], chaves: /\bclã\b|fam[ií]lia|em casa|esperava|aceita|lugar/i, padroes: ['tradicao', 'familia'],
    cenas: { politica: 0.7, conversa: 0.6, alianca: 0.6 }, pensamentos: { identidade: 1 },
    motivos: {},
  },
};
/** Assunto de pensamento (o tema de `pensar` em obra.js) → proposição usada pela prosa. */
export const PENSAMENTO_DO_TEMA = { amizade: 'amizade' };
const ALINHADA = 0.7; // afinidade a partir da qual uma cena trabalha o tema
const CENAS_DE_MOTIVO = new Set(['interior', 'pausa', 'viagem']); // fora de conversa e de cura: no A/B, o motivo no meio do diálogo piorou os diálogos

/** Pontua cada tema pelo perfil do protagonista (necessidade pesa mais; depois a mentira, a ferida, o SER e os padrões). */
export function temasDoPerfil(perfil) {
  if (!perfil) return [];
  const pts = {};
  for (const [id, T] of Object.entries(TEMAS)) {
    let s = 0;
    if (T.chaves.test(perfil.necessidade || '')) s += 3;
    if (T.chaves.test(perfil.mentira || '')) s += 2;
    if (T.chaves.test(perfil.ferida || '')) s += 1;
    for (const v of Object.values(perfil.ser || {})) if (T.chaves.test(v)) s += 1;
    for (const p of T.padroes) { const v = perfil.padroes?.[p] ?? perfil.desejos?.[p]; if (v > 0) s += v / 9; }
    pts[id] = +s.toFixed(2);
  }
  return Object.entries(pts).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([id, s]) => ({ id, s }));
}

/**
 * Cria o sistema de temas de uma obra.
 * @param {{ perfil?: object, declarados?: { principal?: string, secundarios?: string[] }, genero?: string, rnd?: () => number }} o
 */
export function criarTemas({ perfil = null, declarados = null, genero = 'm', rnd = Math.random } = {}) {
  const ranking = temasDoPerfil(perfil);
  const principal = (declarados?.principal && TEMAS[declarados.principal]) ? declarados.principal : ranking[0]?.id || null;
  const secundarios = (declarados?.secundarios || ranking.slice(1).map((x) => x.id)).filter((x) => TEMAS[x] && x !== principal).slice(0, 2);
  const origem = declarados?.principal && TEMAS[declarados.principal] ? 'manifesto' : 'perfil';
  const planos = []; // { cap, cenas, alinhadas, metodo }
  const motivosUsados = []; // { cap, cena, motivo, polo, texto }
  const pensamentos = { total: 0, alinhados: 0 };
  const resumo = { planejados: 0, comCena: 0, pedidas: {}, metodos: [] };

  /** Afinidade 0–1 de um tipo de cena com o tema principal (secundários valem metade). */
  function afinidade(tipo) {
    if (!principal) return 0;
    const a = TEMAS[principal].cenas[tipo] || 0;
    const b = Math.max(0, ...secundarios.map((s) => (TEMAS[s].cenas[tipo] || 0) / 2));
    return Math.max(a, b);
  }
  const alinhadas = (cenas) => cenas.filter((t) => (TEMAS[principal]?.cenas[t] || 0) >= ALINHADA).length;
  /** Fome do tema: 1 se os dois últimos capítulos planejados não tiveram cena alinhada ao principal; 0,5 se só o último. */
  function fome(cap) {
    const ult = planos.filter((p) => p.cap < cap).slice(-2);
    if (ult.length < 2) return 0;
    const sem = ult.map((p) => p.alinhadas === 0);
    return sem[0] && sem[1] ? 1 : sem[1] ? 0.5 : 0;
  }
  /**
   * Sugestão ao planejador: o tipo de cena mais alinhado que ainda não está no capítulo, com o peso do método.
   * Nada quando o tema já está no capítulo ou quando não há fome (sem menção forçada).
   */
  function sugerir(cap, cenas, { disponiveis = null } = {}) {
    if (!principal) return null;
    const f = fome(cap); if (!f || alinhadas(cenas)) return null;
    const cand = Object.entries(TEMAS[principal].cenas).filter(([tp, a]) => a >= ALINHADA && !cenas.includes(tp) && (!disponiveis || disponiveis.includes(tp))).sort((a, b) => b[1] - a[1]);
    if (!cand.length) return null;
    // entre as cenas alinhadas, a que o tema pediu menos vezes vem primeiro (o tema volta por caminhos diferentes)
    const pedidas = new Map(Object.entries(resumo.pedidas));
    cand.sort((a, b) => (pedidas.get(a[0]) || 0) - (pedidas.get(b[0]) || 0) || b[1] - a[1]);
    return { tipo: cand[0][0], peso: +(f * cand[0][1]).toFixed(2), tema: principal };
  }
  function registrarPlano(cap, cenas, metodo = null) {
    // memória limitada (BUG-031): os planos guardam só o necessário (o tema lê os dois últimos e o rodízio de cenas pedidas)
    planos.push({ cap, alinhadas: alinhadas(cenas), metodo }); if (planos.length > 12) planos.splice(0, planos.length - 12);
    resumo.planejados++; if (planos[planos.length - 1].alinhadas) resumo.comCena++;
    const m = /^tema: (\S+)/.exec(metodo || ''); if (m) { resumo.pedidas[m[1]] = (resumo.pedidas[m[1]] || 0) + 1; if (resumo.metodos.length < 100) resumo.metodos.push(cap); }
  }
  /** Pensamento: devolve a lista com os assuntos alinhados repetidos conforme o peso (mais chance, sem tirar os outros). */
  function pesarPensamentos(lista) {
    if (!principal) return lista;
    const P = TEMAS[principal].pensamentos; const out = [...lista];
    for (const x of lista) if ((P[x] || 0) >= 0.6) out.push(x);
    for (const [x, w] of Object.entries(P)) if (w >= 1 && !lista.includes(x) && PENSAMENTO_DO_TEMA[x]) out.push(x); // o assunto do próprio tema entra na disputa
    return out;
  }
  function registrarPensamento(x) { pensamentos.total++; if ((TEMAS[principal]?.pensamentos[x] || 0) >= 0.6) pensamentos.alinhados++; }
  /**
   * Motivo recorrente: a imagem do tema, pelo polo que a transformação de valor indica (crença 0–10: forte = polo de partida).
   * Recusa quando a cena não comporta, quando já houve motivo no capítulo ou nos dois anteriores, ou quando todas as frases
   * do polo foram usadas há pouco.
   */
  function motivo(cap, tipoCena, crenca, nome) {
    if (!principal) return null;
    const M = TEMAS[principal].motivos; const ids = Object.keys(M); if (!ids.length || !CENAS_DE_MOTIVO.has(tipoCena)) return null;
    const ult = motivosUsados[motivosUsados.length - 1]; if (ult && cap - ult.cap < 3) return null;
    const polo = crenca == null || crenca >= 5 ? 'neg' : 'pos';
    const recentes = new Set(motivosUsados.slice(-6).map((m) => m.texto0));
    const opcoes = []; for (const id of ids) for (const t of M[id][polo]) if (!recentes.has(t)) opcoes.push([id, t]);
    if (!opcoes.length) return null;
    const usadosId = new Map(); for (const m of motivosUsados) usadosId.set(m.motivo, (usadosId.get(m.motivo) || 0) + 1);
    // a imagem que voltou menos vem primeiro (o motivo circula entre as suas imagens); entre as frases dela, sorteio
    const menos = Math.min(...opcoes.map(([id]) => usadosId.get(id) || 0)); const pool = opcoes.filter(([id]) => (usadosId.get(id) || 0) === menos);
    const [id, t0] = pool[Math.floor(rnd() * pool.length)];
    const pron = genero === 'f' ? 'ela' : 'ele';
    const texto = t0.replace(/\{S\}/g, nome || pron.replace(/^./, (c) => c.toUpperCase())).replace(/\{s\}/g, pron).replace(/\bele\b(?= as escondeu| não precisou)/g, pron);
    return { motivo: id, polo, texto, texto0: t0 };
  }
  function registrarMotivo(cap, tipoCena, m) { motivosUsados.push({ cap, cena: tipoCena, motivo: m.motivo, polo: m.polo, texto0: m.texto0 }); if (motivosUsados.length > 12) motivosUsados.splice(0, motivosUsados.length - 12); }

  function exportar() {

    return {
      principal: principal && { id: principal, nome: TEMAS[principal].nome, polos: TEMAS[principal].polos }, secundarios: secundarios.map((s) => ({ id: s, nome: TEMAS[s].nome })), origem,
      ranking: ranking.slice(0, 4), capitulosComCenaDoTema: resumo.comCena, capitulosPlanejados: resumo.planejados,
      metodosTema: [...resumo.metodos],
      pensamentos: { ...pensamentos }, motivos: motivosUsados.map(({ cap, cena, motivo: m, polo }) => ({ cap, cena, motivo: m, polo })),
    };
  }
  return exporEstado({ principal, secundarios, afinidade, fome, sugerir, registrarPlano, pesarPensamentos, registrarPensamento, motivo, registrarMotivo, exportar }, { planos, motivosUsados, pensamentos, resumo });
}
