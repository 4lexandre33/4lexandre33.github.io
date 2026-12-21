/**
 * Cadeias de porquês (seção 145, P18-B-01): toda intenção voluntária tem um motivo, e todo motivo tem motivo, até uma raiz.
 *
 * Raízes: valor, identidade, necessidade básica, instinto ou pressão externa. A cadeia vai de baixo para cima:
 *   AÇÃO (o que faz agora) → objetivo (SEQUÊNCIA, quando é uma necessidade do momento; PROJETO, quando é meta de vida)
 *   → SER (a identidade que o projeto serve, quando o perfil a declara) → RAIZ (pela fonte motivacional, com o gatilho).
 * A raiz vem da fonte (fontes.js): necessidade → necessidade básica; dever, norma, coerção → pressão externa; impulso,
 * medo, emoção, hábito, prazer → instinto; ideologia, justiça, benevolência, reciprocidade → valor; o resto → identidade.
 *
 * `validarCadeia` confere a invariante: termina numa raiz conhecida, cada nó tem texto, a profundidade está entre 2 e 6
 * e nenhum nó se repete (sem ciclos). Módulo sem estado.
 */

import { TIPOS_LIGACAO } from './causal.js';
import { exporEstado } from './serializacao.js';

export const RAIZES = Object.freeze(['valor', 'identidade', 'necessidade', 'instinto', 'pressao']);
export const NOME_RAIZ = Object.freeze({ valor: 'valor', identidade: 'identidade', necessidade: 'necessidade básica', instinto: 'instinto', pressao: 'pressão externa' });

/** Fonte motivacional → tipo de raiz. Uma fonte de universo sem entrada aqui cai em identidade (o que ele é). */
export const RAIZ_DA_FONTE = Object.freeze({
  necessidade: 'necessidade', prazer: 'instinto', impulso: 'instinto', medo: 'instinto', emocao: 'instinto', habito: 'instinto',
  dever: 'pressao', norma: 'pressao', coercao: 'pressao',
  ideologia: 'valor', justica: 'valor', benevolencia: 'valor', reciprocidade: 'valor',
  desejo: 'identidade', missao: 'identidade', honra: 'identidade', lealdade: 'identidade', interesse: 'identidade', curiosidade: 'identidade',
});

/** Categoria de objetivo → chaves de SER que ela costuma servir (para achar a identidade no perfil). */
const SER_DA_CATEGORIA = {
  cuidado: ['proteger', 'familia', 'curar', 'formar', 'cuidar'], violencia: ['forte', 'vinganca', 'poder', 'proteger'], treino: ['forte', 'livre', 'provar'],
  politica: ['poder', 'cla', 'ordem', 'mundo'], ideal: ['mundo', 'livre', 'principal'], estudo: ['entender', 'livre'], trabalho: ['provar', 'cla'],
  social: ['proteger', 'principal'], engano: ['poder', 'cla'], descanso: [],
};

const fala = (s) => String(s || '').replace(/_/g, ' ').replace(/ G$/, ' o protagonista');

/**
 * Monta a cadeia de uma ação. `acao`: nome da ação; `objetivo`: { id, descricao, categoria, origem };
 * `fonte`: { fonte, nome, gatilho } (fontes.js); `agente`: { nome, papel, ser: { chave: descrição }, serDaMeta?: { meta: chave } }.
 */
export function construirCadeia({ acao, objetivo, fonte, agente = {} }) {
  const nos = [];
  if (acao) nos.push({ nivel: 'acao', chave: 'acao:' + acao, descricao: fala(acao) });
  if (objetivo) nos.push({ nivel: objetivo.origem === 'meta' ? 'projeto' : 'sequencia', chave: 'obj:' + (objetivo.id || objetivo.descricao), descricao: objetivo.descricao });
  // SER: a identidade que um projeto serve, se o perfil a declara (a necessidade do momento não passa pelo SER)
  if (objetivo?.origem === 'meta' && agente.ser) {
    const ks = SER_DA_CATEGORIA[objetivo.categoria] || []; const k = (agente.serDaMeta?.[objetivo.descricao] && agente.ser[agente.serDaMeta[objetivo.descricao]] ? agente.serDaMeta[objetivo.descricao] : null) || ks.find((x) => agente.ser[x]) || null;
    if (k && agente.ser[k] !== objetivo.descricao) nos.push({ nivel: 'ser', chave: 'ser:' + k, descricao: agente.ser[k] }); /* quando o projeto é a própria identidade, não repete */
  }
  const f = fonte?.fonte || 'impulso'; const tipo = RAIZ_DA_FONTE[f] || 'identidade';
  const porque = fonte?.gatilho || (objetivo?.origem === 'meta' && agente.papel ? `é ${agente.papel}` : 'sem motivo maior: agiu no impulso');
  nos.push({ nivel: 'raiz', tipo, chave: `raiz:${tipo}:${f}`, fonte: f, descricao: porque });
  return nos;
}

/** Confere a cadeia: { ok, erros[] }. */
export function validarCadeia(nos) {
  const erros = [];
  if (!Array.isArray(nos) || nos.length < 2) erros.push('cadeia curta demais (precisa de ação ou objetivo e de uma raiz)');
  else {
    if (nos.length > 6) erros.push('cadeia funda demais');
    const r = nos[nos.length - 1]; if (r.nivel !== 'raiz' || !RAIZES.includes(r.tipo)) erros.push('não termina numa raiz conhecida');
    const vistas = new Set(); for (const n of nos) { if (!n.descricao) erros.push(`nó sem texto (${n.nivel})`); if (vistas.has(n.chave)) erros.push(`ciclo em ${n.chave}`); vistas.add(n.chave); }
    if (nos.slice(0, -1).some((n) => n.nivel === 'raiz')) erros.push('raiz no meio da cadeia');
  }
  return { ok: !erros.length, erros };
}

/** Texto de uma cadeia ("ensinar alunos ← formar os alunos ← … ← valor: acredita em disciplina"). */
export function lerCadeia(nos) {
  return nos.map((n) => (n.nivel === 'raiz' ? `${NOME_RAIZ[n.tipo]}: ${n.descricao}` : n.descricao)).join(' ← ');
}

/** Ligações do grafo causal (tipo "motivacao", lidas como "por que") de cada nó para o de cima. */
export function ligacoesMotivacionais(nos) {
  const out = []; for (let i = 0; i + 1 < nos.length; i++) out.push({ de: nos[i].chave, para: nos[i + 1].chave, tipo: 'motivacao', le: TIPOS_LIGACAO.motivacao });
  return out;
}

/**
 * v5.1 · P18-B-03: consultas "por quê" (para cima) e "para quê" (para baixo) sobre as cadeias registradas.
 * `criarIndiceDePorques` guarda, por agente, a última cadeia de cada ação e as ligações de cada nó para os de baixo
 * (o que ele motiva). Tudo em objetos simples (entra no checkpoint); o tamanho é limitado pelo número de ações,
 * objetivos e identidades de cada agente, que é finito.
 */
export function criarIndiceDePorques(E = { ultima: {}, desce: {} }, { maxFilhos = 24 } = {}) {
  const k = (id, chave) => `${id}|${chave}`;
  return {
    registrar(id, nos) {
      const acao = nos.find((n) => n.nivel === 'acao'); if (acao) E.ultima[k(id, acao.chave.slice(5))] = nos;
      for (let i = 1; i < nos.length; i++) { const l = (E.desce[k(id, nos[i].chave)] ||= []); if (!l.includes(nos[i - 1].chave)) { l.push(nos[i - 1].chave); if (l.length > maxFilhos) l.shift(); } }
    },
    /** Por que o agente fez a ação: a cadeia em níveis, de baixo (a ação) para cima (a raiz). */
    porQue(id, acao) { const c = E.ultima[k(id, acao)]; return c ? c.map((n) => ({ nivel: n.nivel, descricao: n.descricao, ...(n.tipo ? { raiz: n.tipo } : {}) })) : null; },
    /** Para que serve um nó (objetivo, SER, raiz): a árvore do que ele motiva, até a ação. */
    paraQue(id, chave, prof = 4) {
      const vistos = new Set(); const rec = (c, d) => { vistos.add(c); return { chave: c, motiva: d <= 0 ? [] : (E.desce[k(id, c)] || []).filter((x) => !vistos.has(x)).map((x) => rec(x, d - 1)) }; };
      return E.desce[k(id, chave)] ? rec(chave, prof) : null;
    },
    estado: () => E,
  };
}

/**
 * Política do narrador para o motivo (seção 145): a cadeia existe inteira por dentro, mas o texto só revela o porquê quando
 * isso serve à cena: na primeira vez que o leitor vê aquele agente agir por aquele motivo, ou numa cena importante, e
 * sempre dentro de um limite de proporção das ações narradas. O resto fica no subtexto, para o leitor inferir.
 */
export function criarPoliticaDeMotivo(E = { narradas: 0, explicadas: 0, revelados: {}, porMotivo: { primeira: 0, importante: 0 }, subtexto: 0, omitidas: 0, ultimo: {} }, { limite = 0.5, janelaRepeticao = 3 } = {}) {
  return exporEstado({
    decidir({ agente, motivo, importancia = 0 }) {
      const chave = `${agente}|${motivo}`; const primeira = !E.revelados[chave];
      // a primeira vez de um motivo tem folga maior (o leitor precisa vê-lo uma vez); a repetição só se for importante e dentro do limite
      const cabe = E.narradas < 2 || (E.explicadas + 1) / (E.narradas + 1) <= (primeira ? Math.max(limite, 0.75) : limite);
      return cabe && (primeira || importancia >= 0.7);
    },
    /** Conta a interferência que de fato foi narrada (a decisão só vale se a frase entrou). */
    /** A mesma pessoa agindo de novo pouco depois, sem nada novo a revelar: o narrador cala (o ato acontece, o texto não repete). */
    calar({ agente, cap }) { const u = E.ultimo[agente]; const calou = u != null && cap - u < janelaRepeticao; if (calou) E.omitidas++; return calou; },
    registrar({ agente, motivo, revelou, cap = null }) {
      const chave = `${agente}|${motivo}`; const primeira = !E.revelados[chave]; if (cap != null) E.ultimo[agente] = cap;
      E.narradas++; if (revelou) { E.explicadas++; E.revelados[chave] = true; E.porMotivo[primeira ? 'primeira' : 'importante']++; } else E.subtexto++;
    },
    relatorio: () => ({ narradas: E.narradas, explicadas: E.explicadas, subtexto: E.subtexto, omitidas: E.omitidas, proporcao: E.narradas ? +(E.explicadas / E.narradas).toFixed(3) : 0, limite, porque: { ...E.porMotivo } }),
    estado: () => E,
  }, { E }); /* o estado entra no checkpoint da obra */
}
