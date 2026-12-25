import { analisarIntencoes } from './intencoes.js';
import { analisarEmocoes } from './emocoes.js';
/**
 * T16–T19 · Contexto entre frases, transições, API pública e camada de IA opcional.
 *
 *   import { analisar } from 'motor-narrativo';
 *   const r = analisar(texto, { personagens: ['Gojo|Satoru', 'Megumi'] });
 *   r.frases[3].funcoes.focalizar.quem      // 'Megumi'
 *   r.frases[3].transicoes.focalizar        // 'muda'
 */
import { FUNCOES, VERSAO, LIMIAR_PADRAO, funcaoVazia } from './schema.js';
import { segmentar } from './segmentar.js';
import { preprocessar, detectarPersonagens } from './preprocessar.js';
import { identificarPersonagens } from './personagens.js';
import { casar, tamanhoDaBiblioteca, alternativas } from './casar.js';
import { reconhecerMundo } from './entidades.js';
import { anatomia, MAPA_SEMANTICO } from './classes.js';
import { CATEGORIAS } from './catalogo.js';
import { TAXONOMIA, BIBLIOTECA } from './biblioteca.js';
import { u } from './re.js';
import { sugerir, especificos, sinonimosFlexionados } from './sugestoes.js';
import { TAXONOMIA3, nome3, GESTOS_POR_EMOCAO, ATMOSFERAS } from './taxonomia3.js';
import { extrairEventos, TIPOS_EVENTO, descreverEvento } from './eventos.js';
import { carregarLexico, lexicoCarregado, analisarPalavra, tamanhoDoLexico, estatisticasLexico, SENTIDOS_PT, carregarAfixos, afixosCarregados, carregarRelacoes, relacoesCarregadas, estatisticasRelacoes, relacoesDe, flexionarComo, gerarFormas, conjugar, tempoEPessoa, NOMES_REL, analisesDaForma, TEMPOS, palavrasDe, generoDe, trocarComConcordancia } from './lexico-grande.js';
import { criarRegistro } from './registro.js';
import { DETECTORES } from './detectores/index.js';

export { FUNCOES, VERSAO } from './schema.js';
import { calcularCamadas } from './camadas.js';
export { lerSentido, vetorDeSentido, bancoDePrototipos } from './sentido.js';
export { escrever, escreverLonga, planejar, gerador, normalizarFicha, contarCombinacoes, catalogoDeCombinacoes, verificarMolde, fraseNumero, amostrarMolde, problemasDeForma, artigo, ehFem, BEATS, BANCO, EXIGE, TRACOS_LUGAR, TRACOS_OBJETO } from './escritor.js';
import { detectarEstrutura } from './estrutura.js';
import { construirMundo } from './continuidade.js';
import { resolverCorreferencia } from './correferencia.js';
export { resolverCorreferencia } from './correferencia.js';
export { escreverObra, medirCapitulo } from './obra.js';
export { PLANO_PILOTO, PLANO_PILOTO as PILOTO_JUJUTSU, UNIVERSO_PADRAO, NOMES_PILOTO } from './piloto.js';
export { UNIVERSOS, validarUniverso } from './universos.js';
export { construirMundo, estadoNaFrase, exportarMundo, NATUREZA, COMPONENTES } from './continuidade.js';
export { detectarEstrutura, compararEstrutura } from './estrutura.js';
export { calcularCamadas, PRIMITIVAS, FAMILIAS, ONTOLOGIA, TIPOS_SITUACAO, DISCURSO, MODELOS_PAPEL, nomePapel, TOTAL_PAPEIS, sugerirInsercao, inserirDepois, removerFrase, impactoDeRemover, transformarSituacao, listaDePapeis, contextoDaCena, lemasDeOperacao } from './camadas.js';
export { segmentar } from './segmentar.js';
export { criarRegistro, pontuar } from './registro.js';
export { DETECTORES } from './detectores/index.js';

/** Registro padrão com os 8 detectores. Pode ser trocado em opcoes.registro. */
export function registroPadrao() {
  const r = criarRegistro();
  for (const nome of FUNCOES) r.registrar(nome, DETECTORES[nome]);
  return r;
}

function pessoaDoNarrador(frases, pres) {
  let primeira = 0;
  let narr = 0;
  frases.forEach((f, i) => {
    if (f.tipo !== 'narracao') return;
    narr++;
    if (pres[i].primeiraPessoa > 0) primeira++;
  });
  return narr && primeira / narr >= 0.2 ? 1 : 3;
}

/**
 * Analisa um texto.
 * @param {string} texto
 * @param {Object} [opcoes]
 * @param {string[]} [opcoes.personagens]  nomes; use "Gojo|Satoru" para apelidos do mesmo personagem
 * @param {number}   [opcoes.limiar]       score mínimo para uma função ficar ativa (padrão 0,35)
 * @param {Object}   [opcoes.limiares]     limiar próprio por função, ex.: { avaliar: 0.45 }
 * @param {Array}    [opcoes.italicos]     faixas [inicio, fim] em itálico (vindas do HTML)
 * @param {string[]} [opcoes.funcoes]      funções ligadas (padrão: as 8)
 * @param {Object}   [opcoes.registro]     registro de detectores próprio
 * @returns {import('./schema.js').Resultado}
 */
export function analisar(texto, opcoes = {}) {
  const limiar = opcoes.limiar ?? LIMIAR_PADRAO;
  const limiares = opcoes.limiares || {};  // limiar por função (calibragem pelas correções)
  const ligadas = new Set(opcoes.funcoes || FUNCOES);
  const registro = opcoes.registro || registroPadrao();

  const base = segmentar(String(texto || ''));
  marcarItalicos(base, opcoes.italicos || []);
  const ident = identificarPersonagens(base, opcoes.personagens || []);
  const personagens = ident.mapa;
  // nomes que só o método antigo achava continuam valendo
  for (const [k, v] of detectarPersonagens(base, opcoes.personagens || [])) if (!personagens.has(k)) personagens.set(k, v);
  const pres = base.map((f) => preprocessar(f, personagens));
  const narrador = { pessoa: opcoes.pessoa || pessoaDoNarrador(base, pres) };
  const mundo = opcoes.mundo === false ? null : reconhecerMundo(base, ident, narrador);
  const extras = Array.isArray(opcoes.termosExtras) ? opcoes.termosExtras.filter((x) => x && x.chave && x.termo) : [];

  const ctx = {
    personagens,
    narrador,
    focoAtual: narrador.pessoa === 1 ? 'narrador' : null,
    ultimaMente: null,
    ultimoNome: null,
    ultimoPorGenero: { m: null, f: null },
    resolverPronome(p) {
      const g = p === 'ele' || p === 'eles' || p === 'dele' ? 'm' : p === 'ela' || p === 'elas' || p === 'dela' ? 'f' : null;
      if (!g) return null;
      const c = ctx.ultimoPorGenero[g];
      if (c) return c;
      // sem candidato desse gênero: o foco atual só serve se o gênero dele não contradiz
      const gf = ident.genero.get(ctx.focoAtual);
      return ctx.focoAtual && (!gf || gf === g) ? ctx.focoAtual : null;
    },
    anterior: null,
    depoisDeQuebra: true,
  };

  const frases = base.map((f, i) => {
    const brutos = registro.executar(f, pres[i], ctx);
    // No indireto livre, o juízo e a dúvida são da personagem, não do narrador
    if (brutos.interiorizar?.modo === 2 && brutos.interiorizar.score >= limiar && brutos.avaliar) {
      brutos.avaliar = { ...brutos.avaliar, score: brutos.avaliar.score * 0.5, pistas: [...brutos.avaliar.pistas, '(atenuado: juízo da personagem no indireto livre)'] };
      if (brutos.descrever) brutos.descrever = { ...brutos.descrever, score: brutos.descrever.score * 0.7, pistas: [...brutos.descrever.pistas, '(atenuado: dentro do pensamento)'] };
    }
    // Expor e descrever só acendem com dois sinais, ou um sinal forte (evita marcar demais)
    for (const nome of ['expor', 'descrever']) {
      const b = brutos[nome];
      if (b && b.score > 0 && b.score < 0.55 && (b.pistas || []).filter((p) => !p.startsWith('(')).length < 2) {
        brutos[nome] = { ...b, score: b.score * 0.7, pistas: [...b.pistas, '(atenuado: sinal único)'] };
      }
    }
    const funcoes = {};
    for (const nome of FUNCOES) {
      const r = ligadas.has(nome) && brutos[nome] ? brutos[nome] : funcaoVazia();
      funcoes[nome] = { ...r, ativo: r.score >= (limiares[nome] ?? limiar) };
    }

    // biblioteca: reforça as funções e escolhe o subtipo de cada uma
    const lex = f.tipo === 'quebra' || f.tipo === 'titulo' ? { porSub: {}, achados: [] } : casar(f.texto, extras);
    votarPorEntidades(lex, mundo ? mundo.mencoesPorFrase[i] : []);
    aplicarBiblioteca(funcoes, lex, f, pres[i], limiar, limiares, ligadas);
    falaLivre(funcoes, f, pres[i], narrador, limiar);
    reforcoPorTerceiroNivel(funcoes, lex, f, limiar, limiares, ligadas, mundo ? mundo.mencoesPorFrase[i] : []);

    // T16 · contexto: o foco vale até aparecer uma marca de mudança.
    // Uma marca fraca (abaixo do limiar) só define o foco quando ainda não há nenhum.
    const foc = funcoes.focalizar;
    if (foc.quem && (foc.ativo || !ctx.focoAtual)) {
      ctx.focoAtual = foc.quem;
      foc.marcado = foc.ativo;
    } else {
      foc.quem = ctx.focoAtual;
      foc.marcado = false;
      foc.ativo = false;
    }
    const intr = funcoes.interiorizar;
    if (intr.ativo) {
      if (!intr.quem) intr.quem = ctx.focoAtual;
      if (intr.quem) ctx.ultimaMente = intr.quem;
      // entrar no indireto livre ou no pensamento citado de alguém implica olhar por ele
      if (!ctx.focoAtual && intr.quem && intr.modo >= 2) {
        ctx.focoAtual = intr.quem;
        foc.quem = intr.quem;
      }
    } else {
      intr.quem = null;
      intr.modo = null;
    }

    const ordenadas = FUNCOES.map((n) => [n, funcoes[n].score]).sort((a, b) => b[1] - a[1]);
    let dominante = ordenadas[0][1] > 0 ? ordenadas[0][0] : (f.tipo === 'dialogo' ? 'representar' : 'representar');
    if (f.tipo === 'quebra' || f.tipo === 'titulo') dominante = funcoes.focalizar.marcado ? 'focalizar' : 'estruturar';
    const confianca = Math.max(0, ordenadas[0][1] - ordenadas[1][1]);

    for (const n of FUNCOES) if (!funcoes[n].ativo) funcoes[n].subtipo = null;
    // terceiro nível: o sub-subtipo mais votado pelas palavras da frase dentro do subtipo escolhido
    for (const n of FUNCOES) {
      const fn = funcoes[n];
      if (!fn.ativo || !fn.subtipo || !lex.n3) continue;
      const cont = {};
      for (const x of lex.n3) if (x.chave3.startsWith(`${n}.${fn.subtipo}.`)) cont[x.chave3] = (cont[x.chave3] || 0) + 1;
      const melhor = Object.entries(cont).sort((a, b) => b[1] - a[1])[0];
      if (melhor) fn.subsubtipo = melhor[0].split('.')[2];
    }
    const frase = {
      indice: i,
      texto: f.texto,
      inicio: f.inicio,
      fim: f.fim,
      paragrafo: f.paragrafo,
      tipo: f.tipo,
      ...(f.italicos ? { italicos: f.italicos } : {}),
      funcoes,
      termos: lex.achados.filter((a) => !a.entidade).slice(0, 12).map((a) => ({ chave: a.chave, termo: a.termo })),
      ...(lex.n3 && lex.n3.length ? { narrativa: [...new Set(lex.n3.map((x) => x.chave3))] } : {}),
      entidades: mundo ? mundo.mencoesPorFrase[i].map((m) => ({ nome: m.nome, categoria: m.categoria, subtipo: m.subtipo, ini: m.ini, fim: m.fim })) : [],
      dominante,
      confianca: Math.round(confianca * 100) / 100,
    };

    if (f.tipo === 'narracao' && pres[i].nomes.length) {
      ctx.ultimoNome = pres[i].nomes[0].nome;
      for (const n of [...pres[i].nomes].reverse()) { const g = ident.genero.get(n.nome); if (g) ctx.ultimoPorGenero[g] = n.nome; }
      const g0 = ident.genero.get(pres[i].nomes[0].nome);
      if (g0) ctx.ultimoPorGenero[g0] = pres[i].nomes[0].nome; // o sujeito pesa mais
    }
    if (f.tipo === 'quebra') ctx.focoAtual = narrador.pessoa === 1 ? 'narrador' : ctx.focoAtual;
    ctx.depoisDeQuebra = f.tipo === 'quebra' || f.tipo === 'titulo' ? true : (ctx.depoisDeQuebra && f.tipo !== 'narracao');
    ctx.anterior = f;
    return frase;
  });

  preencherFocoDaCena(frases);
  marcarGanchos(frases);
  marcarRepeticoes(frases);
  const transicoes = calcularTransicoes(frases);
  const resultado = {
    versao: VERSAO,
    narrador,
    personagens: [...new Set(personagens.values())],
    elenco: ident.lista.map((p) => ({ ...p, noFoco: 0, naMente: 0 })),
    frases,
    transicoes,
    cenas: cenas(frases, ident.genero),
    mundo: mundo ? { entidades: mundo.entidades, porCategoria: mundo.porCategoria, relacoes: mundo.relacoes } : null,
    estatisticas: estatisticas(frases, transicoes),
  };
  const narr = frases.filter((f) => f.tipo === 'narracao').length || 1;
  const maxMenc = Math.max(1, ...resultado.elenco.map((p) => p.mencoes));
  for (const p of resultado.elenco) {
    p.noFoco = resultado.estatisticas.focalizadores[p.nome] || 0;
    p.naMente = frases.filter((f) => f.funcoes.interiorizar.quem === p.nome).length;
    // papel na narrativa: principal (carrega o foco ou é o mais citado), secundário, figurante
    p.papel = p.tipo !== 'personagem' ? null : (p.noFoco / narr >= 0.3 || p.mencoes === maxMenc) && p.mencoes >= 2 ? 'principal' : p.mencoes >= 3 || p.falas >= 2 ? 'secundário' : 'figurante';
    const fi = mundo && mundo.entidades.find((e) => e.categoria === 'personagem' && e.nome === p.nome);
    if (fi) { p.natureza = fi.natureza || p.criatura || 'pessoa'; p.atributos = fi.atributos; }
    p.relacoes = mundo ? mundo.relacoes.filter((r) => r.a === p.nome || r.b === p.nome).slice(0, 6) : [];
  }
  if (opcoes.eventos !== false && mundo) {
    resultado.eventos = extrairEventos(frases, ident, mundo, narrador);
    for (const f of frases) f.eventos = [];
    for (const e of resultado.eventos.eventos) frases[e.frase].eventos.push(e.id);
    for (const p of resultado.elenco) {
      const meus = resultado.eventos.eventos.filter((e) => e.agente === p.nome && !e.relatado);
      p.acoes = meus.length;
      p.nucleos = meus.filter((e) => e.nucleo).length;
      p.ondeEsta = resultado.eventos.posicoes[p.nome] || null;
    }
  } else resultado.eventos = null;
  if (opcoes.camadas !== false) resultado.camadas = calcularCamadas(resultado);
  if (resultado.camadas && opcoes.estrutura !== false) resultado.estrutura = detectarEstrutura(resultado);
  if (resultado.eventos) resultado.correferencia = resolverCorreferencia(resultado, opcoes.personagens || []);
  // v1.8: intenções e desfechos (objetivos abertos, resolvidos, esquecidos)
  if (opcoes.objetivos !== false) resultado.objetivos = analisarIntencoes(texto, [...new Set([...(resultado.elenco || []).filter((e) => e.tipo === 'personagem').map((e) => e.nome), ...(opcoes.personagens || []).map((p) => String(p).split('|')[0])])]);
  if (opcoes.emocoes !== false) resultado.emocoes = analisarEmocoes(texto, [...new Set([...(resultado.elenco || []).filter((e) => e.tipo === 'personagem').map((e) => e.nome), ...(opcoes.personagens || [])])]);
  if (resultado.camadas && resultado.eventos && opcoes.continuidade !== false) resultado.continuidade = construirMundo(resultado, opcoes.mundoAnterior || null);
  if (opcoes.sugestoes !== false) resultado.sugestoes = sugerir(resultado);
  return resultado;
}

/**
 * Itálico vem do HTML (<em>, <i>), que o texto puro perde. O userscript passa as faixas
 * em opcoes.italicos = [[inicio, fim], ...]; cada frase guarda os trechos em itálico.
 */
function marcarItalicos(frases, faixas) {
  if (!faixas.length) return;
  for (const f of frases) {
    const trechos = [];
    for (const [a, b] of faixas) {
      const ini = Math.max(a, f.inicio);
      const fim = Math.min(b, f.fim);
      if (fim > ini) trechos.push(f.texto.slice(ini - f.inicio, fim - f.inicio));
    }
    if (trechos.length) f.italicos = trechos;
  }
}

/**
 * O ponto de vista de uma cena costuma se revelar nas primeiras frases.
 * Frases do começo da cena sem foco recebem o primeiro foco que aparecer nela.
 */
function preencherFocoDaCena(frases) {
  let inicio = 0;
  const fechar = (fim) => {
    const primeira = frases.slice(inicio, fim).find((f) => f.funcoes.focalizar.quem);
    if (!primeira) return;
    for (let k = inicio; k < fim && !frases[k].funcoes.focalizar.quem; k++) {
      if (frases[k].tipo !== 'quebra') frases[k].funcoes.focalizar.quem = primeira.funcoes.focalizar.quem;
    }
  };
  frases.forEach((f, i) => {
    if (f.tipo === 'quebra' || f.tipo === 'titulo') {
      fechar(i);
      inicio = i + 1;
    }
  });
  fechar(frases.length);
}

/** Valor de uma função numa frase, para comparar com a frase seguinte. */
export function valorDe(frase, nome) {
  const f = frase.funcoes[nome];
  if (nome === 'focalizar' || nome === 'interiorizar') return f.quem || null;
  return Boolean(f.ativo);
}

/**
 * T17 · Transições por função entre frases vizinhas.
 *  - mantem: mesmo valor da frase anterior
 *  - muda:   valor novo
 *  - alterna: volta ao valor de antes da última mudança (A → B → A)
 * Grava o tipo em cada frase (frase.transicoes[funcao]) e devolve as mudanças por função.
 */
export function calcularTransicoes(frases) {
  const porFuncao = {};
  for (const nome of FUNCOES) {
    porFuncao[nome] = [];
    let anterior;
    let antesDaUltimaMudanca;
    let temAntesDaMudanca = false;
    frases.forEach((f, i) => {
      f.transicoes = f.transicoes || {};
      const v = valorDe(f, nome);
      if (i === 0) {
        f.transicoes[nome] = 'mantem';
        anterior = v;
        return;
      }
      let tipo;
      if (v === anterior) tipo = 'mantem';
      else if (temAntesDaMudanca && v === antesDaUltimaMudanca) tipo = 'alterna';
      else tipo = 'muda';
      f.transicoes[nome] = tipo;
      if (tipo !== 'mantem') {
        porFuncao[nome].push({ de: i - 1, para: i, tipo, antes: anterior, depois: v });
        antesDaUltimaMudanca = anterior;
        temAntesDaMudanca = true;
      }
      anterior = v;
    });
  }
  return porFuncao;
}

function estatisticas(frases, transicoes) {
  const total = frases.length;
  const ativas = {};
  const dominantes = {};
  for (const n of FUNCOES) {
    ativas[n] = 0;
    dominantes[n] = 0;
  }
  const focalizadores = {};
  const modos = { 1: 0, 2: 0, 3: 0 };
  for (const f of frases) {
    for (const n of FUNCOES) if (f.funcoes[n].ativo) ativas[n]++;
    dominantes[f.dominante]++;
    const q = f.funcoes.focalizar.quem;
    if (q) focalizadores[q] = (focalizadores[q] || 0) + 1;
    const m = f.funcoes.interiorizar.modo;
    if (m) modos[m]++;
  }
  const foco = transicoes.focalizar || [];
  return {
    totalFrases: total,
    ativas,
    dominantes,
    focalizadores,
    modosInteriorizacao: modos,
    mudancasDeFoco: foco.filter((t) => t.tipo === 'muda' && t.antes).length,
    alternanciasDeFoco: foco.filter((t) => t.tipo === 'alterna').length,
  };
}

/* ---------------- Gabarito (T3 / T30) ---------------- */

/** Converte um resultado no formato de gabarito, para corrigir à mão e reaproveitar. */
export function paraGabarito(resultado, fonte = '') {
  return {
    fonte,
    versaoMotor: resultado.versao,
    frases: resultado.frases.map((f) => ({
      texto: f.texto,
      funcoes: FUNCOES.filter((n) => f.funcoes[n].ativo),
      dominante: f.dominante,
      focalizador: f.funcoes.focalizar.quem || null,
      interiorizado: f.funcoes.interiorizar.quem || null,
      modo: f.funcoes.interiorizar.modo || null,
      ...(f.corrigida ? { corrigida: true } : {}),
    })),
  };
}

/* ---------------- T19 · Camada de IA (opcional) ---------------- */

/** Monta o pedido para um modelo de linguagem revisar as frases incertas. */
export function promptParaIA(resultado, indices) {
  const linhas = indices.map((i) => {
    const f = resultado.frases[i];
    const ctxAnt = resultado.frases[i - 1]?.texto || '';
    return `#${i} [contexto: "${ctxAnt.slice(0, 160)}"]\n"${f.texto}"`;
  });
  return [
    'Você é um narratólogo. Para cada frase de ficção abaixo, diga quais destas 8 funções do narrador ela cumpre:',
    'representar (ação/fala em cena), expor (contexto, passado anterior, regras), enunciar (o narrador se mostra, fala com o leitor),',
    'descrever (espaço, aparência, sensação), interiorizar (entra na mente de alguém), estruturar (corte, transição de tempo/lugar),',
    'focalizar (marca por quais olhos se vê), avaliar (juízo de valor do narrador).',
    'Para interiorizar, diga o modo: 1 psiconarração, 2 indireto livre, 3 pensamento citado.',
    `Personagens conhecidos: ${resultado.personagens.join(', ') || 'nenhum'}.`,
    'Responda SÓ com JSON: [{"i": número, "funcoes": [..], "dominante": "..", "focalizador": "nome ou null", "interiorizado": "nome ou null", "modo": 1|2|3|null}]',
    '',
    ...linhas,
  ].join('\n');
}

/**
 * Revisa com IA as frases de baixa confiança.
 * @param {Object} resultado     saída de analisar()
 * @param {(prompt:string)=>Promise<string>} chamarLLM  função que envia o prompt e devolve o texto da resposta
 * @param {{limiar?:number, maxFrases?:number}} [opcoes]
 */
export async function refinarComIA(resultado, chamarLLM, opcoes = {}) {
  const limiar = opcoes.limiar ?? 0.2;
  const max = opcoes.maxFrases ?? 40;
  const indices = resultado.frases
    .filter((f) => f.tipo === 'narracao' && f.confianca < limiar)
    .slice(0, max)
    .map((f) => f.indice);
  if (!indices.length) return { resultado, revisadas: 0 };
  const resposta = await chamarLLM(promptParaIA(resultado, indices));
  const json = String(resposta).match(/\[[\s\S]*\]/);
  if (!json) throw new Error('A IA não devolveu JSON');
  const itens = JSON.parse(json[0]);
  let revisadas = 0;
  for (const it of itens) {
    const f = resultado.frases[it.i];
    if (!f || !Array.isArray(it.funcoes)) continue;
    for (const n of FUNCOES) {
      const ativo = it.funcoes.includes(n);
      f.funcoes[n].ativo = ativo;
      if (ativo) f.funcoes[n].score = Math.max(f.funcoes[n].score, 0.6);
    }
    if (FUNCOES.includes(it.dominante)) f.dominante = it.dominante;
    if (it.focalizador !== undefined) f.funcoes.focalizar.quem = it.focalizador || f.funcoes.focalizar.quem;
    f.funcoes.interiorizar.quem = it.interiorizado || null;
    f.funcoes.interiorizar.modo = it.modo || null;
    f.fonte = 'ia';
    revisadas++;
  }
  resultado.transicoes = calcularTransicoes(resultado.frases);
  resultado.estatisticas = estatisticas(resultado.frases, resultado.transicoes);
  return { resultado, revisadas };
}

export { estatisticas as calcularEstatisticas };

/* ---------------- Sugestão de personagens ---------------- */

import { STOPWORDS_NOMES } from './lexico.js';
import { palavras, tempoDe } from './preprocessar.js';

const NAO_NOMES = new Set(['Ontem', 'Hoje', 'Amanhã', 'Lá', 'Aqui', 'Ali', 'Agora', 'Então', 'Depois', 'Antes', 'Nunca', 'Sempre', 'Talvez', 'Ninguém', 'Alguém', 'Todos', 'Tudo']);

/**
 * Sugere nomes que o motor ainda não conhece: palavra com maiúscula que abre a frase
 * seguida de verbo ("Megumi saltou"), ou que aparece no meio da frase.
 * Não muda a análise: só devolve candidatos para a pessoa confirmar.
 */
export function sugerirPersonagens(texto, conhecidos = []) {
  const ja = new Set();
  for (const e of conhecidos) for (const f of String(e).split('|')) ja.add(f.trim().toLowerCase());
  const conta = new Map();
  for (const f of segmentar(String(texto || ''))) {
    if (f.tipo === 'quebra') continue;
    const ws = palavras(f.texto);
    ws.forEach((w, i) => {
      if (!/^[A-ZÀ-Ý][a-zà-ÿ]{2,}$/.test(w) || STOPWORDS_NOMES.has(w) || NAO_NOMES.has(w) || ja.has(w.toLowerCase())) return;
      const prox = ws[i + 1] || '';
      const sujeito = i === 0 && ['perfeito', 'imperfeito', 'mais_que_perfeito'].includes(tempoDe(prox));
      if (i > 0 || sujeito || f.tipo === 'titulo') conta.set(w, (conta.get(w) || 0) + 1);
    });
  }
  return [...conta.entries()].sort((a, b) => b[1] - a[1]).map(([nome, vezes]) => ({ nome, vezes }));
}

/**
 * Calibragem: compara o que o motor marcou com o que a pessoa corrigiu e sugere um limiar
 * por função. Função que a pessoa vive desmarcando sobe o limiar; a que ela vive marcando, desce.
 * @param {Array<{antes:string[], depois:string[]}>} pares
 */
export function calibrarLimiares(pares, base = LIMIAR_PADRAO) {
  const out = {};
  for (const n of FUNCOES) {
    let fp = 0, fn = 0;
    for (const { antes, depois } of pares) {
      const a = antes.includes(n), d = depois.includes(n);
      if (a && !d) fp++;
      if (!a && d) fn++;
    }
    const total = fp + fn;
    if (total < 2) continue;
    const ajuste = Math.max(-0.15, Math.min(0.2, 0.05 * (fp - fn)));
    if (ajuste) out[n] = Math.round((base + ajuste) * 100) / 100;
  }
  return out;
}

/* ---------------- Subtipos ---------------- */

export { TAXONOMIA, BIBLIOTECA, casar, tamanhoDaBiblioteca, identificarPersonagens, sugerir, alternativas, anatomia, MAPA_SEMANTICO, CATEGORIAS, reconhecerMundo, extrairEventos, TIPOS_EVENTO, descreverEvento, carregarLexico, lexicoCarregado, analisarPalavra, tamanhoDoLexico, estatisticasLexico, SENTIDOS_PT, carregarAfixos, afixosCarregados, carregarRelacoes, relacoesCarregadas, estatisticasRelacoes, relacoesDe, flexionarComo, gerarFormas, conjugar, tempoEPessoa, NOMES_REL, analisesDaForma, TEMPOS, especificos, sinonimosFlexionados, TAXONOMIA3, nome3, GESTOS_POR_EMOCAO, ATMOSFERAS, palavrasDe, generoDe, trocarComConcordancia };

/** As entidades da frase votam no subtipo: lugar → topografia, objeto → objeto, corpo → aparência, tempo → cronografia. */
const VOTO_ENTIDADE = {
  lugar: 'descrever.topografia', objeto: 'descrever.objeto', corpo: 'descrever.prosopografia', tempo: 'descrever.cronografia',
  'natureza.fenomeno': 'descrever.cronografia', 'natureza.materia': 'descrever.sensorial', poder: 'expor.regra_mundo', grupo: 'expor.relacao',
};
function votarPorEntidades(lex, mencoes) {
  for (const m of mencoes || []) {
    const ch = VOTO_ENTIDADE[`${m.categoria}.${m.subtipo}`] || VOTO_ENTIDADE[m.categoria];
    if (!ch) continue;
    lex.porSub[ch] = (lex.porSub[ch] || 0) + 0.3;
    lex.achados.push({ chave: ch, termo: m.nome, peso: 0.3, tipo: 'e', entidade: true });
  }
}

/** Discurso direto livre: 1ª ou 2ª pessoa no meio de uma narração em 3ª, sem travessão nem aspas. */
function falaLivre(funcoes, f, pre, narrador, limiar) {
  if (f.tipo !== 'narracao' || narrador.pessoa !== 3 || f.italicos?.length) return;
  if (!u(/\b(eu|me|mim|comigo|meu|minha|meus|minhas|você|vocês|te|teu|tua|contigo)\b/i).test(f.texto)) return;
  const r = funcoes.representar;
  r.score = Math.max(r.score, 0.55);
  r.ativo = r.score >= limiar;
  r.subtipo = 'fala_livre';
  r.pistas = [...(r.pistas || []), '1ª ou 2ª pessoa sem travessão (fala direta livre)'];
  // um "eu" solto na narração em 3ª pessoa não é o narrador se mostrando
  if (funcoes.enunciar.ativo && !funcoes.enunciar.pistas.some((p) => p.includes('leitor'))) { funcoes.enunciar.score *= 0.5; funcoes.enunciar.ativo = funcoes.enunciar.score >= limiar; }
}

/** Frequência repetitiva: a mesma coisa contada de novo mais adiante. */
function marcarRepeticoes(frases) {
  const sinal = (t) => new Set((t.toLowerCase().match(/[a-zà-ÿ]{4,}/g) || []));
  const conj = frases.map((f) => (f.tipo === 'narracao' ? sinal(f.texto) : new Set()));
  for (let i = 0; i < frases.length; i++) {
    if (conj[i].size < 4) continue;
    for (let j = 0; j < i - 2; j++) {
      if (conj[j].size < 4) continue;
      let n = 0;
      for (const w of conj[i]) if (conj[j].has(w)) n++;
      const jac = n / (conj[i].size + conj[j].size - n);
      if (jac >= 0.55) {
        const e = frases[i].funcoes.estruturar;
        e.score = Math.max(e.score, 0.5);
        e.ativo = true;
        e.subtipo = 'repeticao';
        e.pistas = [...(e.pistas || []), `retoma a frase ${j + 1}`];
        frases[i].repete = j;
        break;
      }
    }
  }
}

/** Pista do detector → subtipo, para quando a biblioteca não decide sozinha. */
const PISTA_SUBTIPO = {
  expor: [['passado anterior', 'antecedente'], ['mais-que-perfeito', 'antecedente'], ['regra', 'regra_mundo'], ['causal', 'causa'], ['fonte', 'rumor'], ['generalização', 'antecedente']],
  descrever: [['sensorial', 'sensorial'], ['espaço', 'topografia'], ['comparação', 'atmosfera'], ['estado', 'topografia'], ['durativo', 'topografia']],
  enunciar: [['leitor', 'apelo_leitor'], ['própria narração', 'metanarrativa'], ['presente da narração', 'intrusao'], ['1ª pessoa', 'intrusao']],
  avaliar: [['moral', 'moral'], ['ironia', 'ironia'], ['modalizador', 'modalizacao'], ['comparação', 'comparacao'], ['juízo', 'juizo']],
  interiorizar: [['emoção', 'emocao'], ['memória', 'pensamento'], ['pergunta', 'duvida'], ['pensamento', 'pensamento'], ['citado', 'pensamento'], ['interjeição', 'pensamento'], ['fragmento', 'pensamento']],
  focalizar: [['cabeçalho', 'cabecalho'], ['percepção', 'percepcao'], ['explícita', 'explicito'], ['abre a cena', 'percepcao']],
  representar: [['fala', 'fala_direta'], ['ação', 'acao']],
};

/**
 * O léxico grande sabe que "apavorada", "furioso", "angústia" são emoções e que "ouviu", "cheirou" são percepções.
 * Quando a frase diz o estado de alguém ("estava apavorada", "ficou furioso", "com medo") ou o que alguém
 * percebeu. O estado emocional dito pelo narrador basta para acender Interiorizar (psiconarração).
 */
const LIGA_ESTADO = u(/\b(estava|estavam|está|estão|ficou|ficaram|ficava|sentia|sentiu|sentiam|parecia|pareciam|andava|tomad[oa]s? de|chei[oa]s? de|de)\s+(\p{L}+\s+)?$/iu);
const PERGUNTA_A_SI = u(/\b(perguntou-se|perguntava-se|se perguntou|se perguntava|questionou-se|se questionava|indagou-se|se indagava)\b/i);
function reforcoPorTerceiroNivel(funcoes, lex, f, limiar, limiares, ligadas, mencoes = []) {
  if (f.tipo !== 'narracao' || !ligadas.has('interiorizar')) return;
  const n3 = lex.n3 || [];
  const toks = [...f.texto.matchAll(/[\p{L}]+(?:-[\p{L}]+)*/gu)];
  const it = funcoes.interiorizar;
  const acende = (sub, termo, pos, score) => {
    if (!it.ativo) {
      it.score = Math.max(it.score, score);
      it.ativo = it.score >= (limiares.interiorizar ?? limiar);
      it.modo = it.modo || 1;
      it.subtipo = sub;
    }
    it.pistas = [...(it.pistas || []), `interior pelo léxico: ${termo}`];
    // quem pensa ou sente pode ser qualquer ser: a menção de personagem ou criatura antes da palavra
    if (!it.quem && pos != null && toks[pos]) {
      const ini = f.inicio + toks[pos].index;
      const m = mencoes.find((x) => (x.categoria === 'personagem' || x.categoria === 'criatura') && x.fim <= ini);
      if (m) it.quem = m.nome;
    }
  };
  // 1. estado emocional ou do corpo dito pelo narrador: "estava apavorada", "sentia fome", "tremia de medo"
  const estado = n3.find((x) => /^interiorizar\.(emocao|corpo)\./.test(x.chave3) && (x.classe !== 'verbo' || x.participio) && toks[x.pos] && LIGA_ESTADO.test(f.texto.slice(0, toks[x.pos].index)));
  if (estado) { acende(estado.chave3.split('.')[1], estado.termo, estado.pos, 0.5); return; }
  // 2. verbo de vida interior conjugado: pensar, deduzir, lembrar, querer, decidir, duvidar, sonhar, pressentir...
  const ehNome = (x) => toks[x.pos] && mencoes.some((m) => m.categoria === 'personagem' && m.ini <= f.inicio + toks[x.pos].index && m.fim >= f.inicio + toks[x.pos].index + toks[x.pos][0].length);
  const verbo = n3.find((x) => x.forte && x.chave3.startsWith('interiorizar.') && !x.chave3.startsWith('interiorizar.emocao.') && x.classe === 'verbo' && !x.participio && !ehNome(x));
  // "você vai entender": o narrador fala com o leitor (enunciar), não é a mente de ninguém
  if (verbo && !/(^|[^\p{L}])vocês?(?![\p{L}])/iu.test(f.texto.slice(0, toks[verbo.pos] ? toks[verbo.pos].index : 0))) { acende(verbo.chave3.split('.')[1], verbo.termo, verbo.pos, 0.45); return; }
  // 3. pergunta a si mesmo
  if (PERGUNTA_A_SI.test(f.texto)) acende('duvida', 'pergunta a si mesmo', 0, 0.5);
}

function aplicarBiblioteca(funcoes, lex, f, pre, limiar, limiares, ligadas) {
  const porFuncao = {};
  const forca = {}; // evidência para reforçar o score: locução vale inteira, verbo 70%, palavra solta 35%
  for (const a of lex.achados) {
    const [fn, sub] = a.chave.split('.');
    (porFuncao[fn] ||= {})[sub] = ((porFuncao[fn] || {})[sub] || 0) + a.peso;
    forca[fn] = (forca[fn] || 0) + a.peso * (a.tipo === 'l' ? 1 : a.tipo === 'v' ? 0.7 : a.tipo === 'x' ? 0.2 : 0.35);
  }
  for (const nome of FUNCOES) {
    const fn = funcoes[nome];
    if (!ligadas.has(nome)) continue;
    const subs = porFuncao[nome] || {};
    // descrever precisa de duas pistas na biblioteca (uma palavra de lugar sozinha não descreve)
    const nAchados = lex.achados.filter((x) => x.chave.startsWith(nome + '.') && x.tipo !== 'x').length;
    const soma = nome === 'descrever' && nAchados < 2 ? 0 : forca[nome] || 0;
    // reforço moderado: a biblioteca confirma, os detectores continuam mandando
    const indiretoLivre = funcoes.interiorizar.ativo && funcoes.interiorizar.modo === 2;
    const pode = (f.tipo === 'narracao' || (f.tipo === 'dialogo' && nome === 'representar')) && nome !== 'focalizar' && nome !== 'estruturar' && !(nome === 'avaliar' && indiretoLivre);
    if (pode && soma > 0 && fn.score > 0.12) {
      fn.score = 1 - (1 - fn.score) * Math.exp(-0.22 * Math.min(soma, 3));
      fn.ativo = fn.score >= (limiares[nome] ?? limiar);
    }
    // locuções específicas ("diziam que", "mal sabia ela") bastam sozinhas
    // marcas de estrutura só valem no começo da frase ("Do outro lado da cidade, ...")
    const loc = lex.achados.filter((a) => a.chave.startsWith(nome + '.') && a.tipo === 'l' && (nome !== 'estruturar' || a.pos <= 1 || a.chave === 'estruturar.prolepse')).reduce((s, a) => s + a.peso, 0);
    if (f.tipo === 'narracao' && loc >= 1.2 && !(nome === 'avaliar' && indiretoLivre)) {
      const base = 1 - Math.exp(-0.4 * Math.min(loc, 4));
      if (base > fn.score) {
        fn.score = base;
        fn.pistas = [...(fn.pistas || []), 'locução da biblioteca'];
        fn.ativo = fn.score >= (limiares[nome] ?? limiar);
      }
    }
    // subtipo: a biblioteca vota; regras fortes e pistas desempatam
    let sub = null;
    const ordem = Object.entries(subs).sort((a, b) => b[1] - a[1]);
    if (ordem.length) sub = ordem[0][0];
    if (nome === 'representar') {
      if (f.tipo === 'dialogo') sub = 'fala_direta';
      else if (!sub || (sub === 'fala_direta' && !subs.fala_relatada)) sub = subs.fala_relatada ? 'fala_relatada' : (sub === 'fala_direta' ? 'fala_relatada' : sub || 'acao');
    }
    if (nome === 'estruturar' && fn.marca) {
      sub = { quebra: 'quebra', titulo: 'titulo', analepse: 'analepse', prolepse: 'prolepse' }[fn.marca] || (fn.marca === 'transicao' ? (subs.transicao_espaco ? 'transicao_espaco' : subs.paralela ? 'paralela' : 'elipse') : sub);
    }
    if (nome === 'focalizar' && f.tipo === 'titulo' && fn.quem) sub = 'cabecalho';
    if (nome === 'interiorizar' && pre.pergunta && f.tipo === 'narracao' && !subs.memoria) sub = 'duvida';
    if (!sub) {
      for (const [pista, s] of PISTA_SUBTIPO[nome] || []) if ((fn.pistas || []).some((p) => p.includes(pista))) { sub = s; break; }
    }
    if (!sub && fn.ativo) sub = Object.keys(TAXONOMIA[nome].subtipos)[0];
    fn.subtipo = fn.ativo ? sub : null;
    if (fn.ativo && Object.keys(subs).length) fn.subtiposVotos = subs;
  }
}

/** Fim de cena com tensão vira gancho (estruturar.gancho). */
function marcarGanchos(frases) {
  for (let i = 0; i < frases.length; i++) {
    const f = frases[i];
    const prox = frases[i + 1];
    const fimDeCena = !prox || prox.tipo === 'quebra' || prox.tipo === 'titulo';
    if (!fimDeCena || f.tipo !== 'narracao') continue;
    const tenso = /(\.\.\.|…|!)["”»]?$/.test(f.texto) || u(/\b(de repente|foi quando|até que|e então|então,? (a|o) )/i).test(f.texto);
    if (!tenso) continue;
    const e = f.funcoes.estruturar;
    e.score = Math.max(e.score, 0.5);
    e.ativo = true;
    e.subtipo = 'gancho';
    e.pistas = [...(e.pistas || []), 'fim de cena com tensão'];
  }
}

/**
 * Regime de focalização por cena (Genette):
 *   externa  ninguém pensa e ninguém percebe com nome: câmera
 *   interna fixa  uma só consciência na cena
 *   interna variável  o foco troca dentro da cena
 *   zero (onisciente)  a narração entra em duas ou mais mentes na mesma cena
 */
function cenas(frases) {
  const out = [];
  let ini = 0;
  const fechar = (fim) => {
    const fr = frases.slice(ini, fim).filter((f) => f.tipo === 'narracao' || f.tipo === 'dialogo');
    if (!fr.length) return;
    const mentes = new Set(fr.map((f) => f.funcoes.interiorizar.quem).filter(Boolean));
    const focos = new Set(fr.filter((f) => f.tipo === 'narracao').map((f) => f.funcoes.focalizar.quem).filter(Boolean));
    const marcas = fr.filter((f) => f.funcoes.focalizar.ativo).length;
    let regime;
    if (mentes.size >= 2) regime = 'zero';
    else if (focos.size >= 2) regime = 'interna variável';
    else if (!mentes.size && !marcas) regime = 'externa';
    else regime = 'interna fixa';
    // campo semântico da cena: a soma dos sub-subtipos das palavras dá emoções, sentidos e atmosfera
    const cont = {};
    for (const f of fr) for (const c of f.narrativa || []) cont[c] = (cont[c] || 0) + 1;
    const top = (prefixo) => Object.entries(cont).filter(([k]) => k.startsWith(prefixo)).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ chave: k, nome: nome3(k), vezes: v }));
    const pontos = ATMOSFERAS.map((a) => ({ nome: a.nome, p: a.sinais.reduce((s, x) => s + Object.entries(cont).filter(([k]) => k.endsWith('.' + x)).reduce((t, [, v]) => t + v, 0), 0) })).sort((a, b) => b.p - a.p);
    const perfil = {
      emocoes: top('interiorizar.emocao.').slice(0, 4),
      sentidos: [...top('focalizar.percepcao.'), ...top('descrever.sensorial.')].slice(0, 5),
      acao: [...top('representar.movimento.'), ...top('representar.acao.'), ...top('representar.gesto.')].slice(0, 4),
      juizo: top('avaliar.juizo.'),
      atmosfera: pontos[0] && pontos[0].p >= 2 ? pontos[0].nome : null,
    };
    out.push({ inicio: fr[0].indice, fim: fr[fr.length - 1].indice, regime, focalizadores: [...focos], mentes: [...mentes], perfil });
  };
  frases.forEach((f, i) => { if (f.tipo === 'quebra') { fechar(i); ini = i + 1; } });
  fechar(frases.length);
  return out;
}
export { avaliarQualidade, medirTexto, FAIXA_HUMANA, errosDeForma } from './qualidade.js';
export { analisarObra, analisarCapitulo, medidasDeSentido } from './analiseobra.js';
export { analisarIntencoes } from './intencoes.js';
export { analisarEmocoes, FAMILIAS as FAMILIAS_EMOCAO } from './emocoes.js';
export { criarAfeto, EMOCOES, TEMPERAMENTO, TIPOS_PENSAMENTO } from './afeto.js';
export { criarMotivos, DESEJOS, CAMADAS, gerarPerfil, perfisDoElenco } from './motivos.js';
/** Perfis do elenco do piloto (agora dados do universo jujutsu: universos/jujutsu/perfis.json). */
export { PERFIS } from './perfis-piloto.js';
export { criarObstaculos, OBSTACULOS, GATILHOS, GRAUS, CLASSES as CLASSES_OBSTACULO } from './obstaculos.js';
export { medidasAfetivas } from './analiseobra.js';
export { CATALOGOS, PLANOS, resumoDosCatalogos, contarPlanos, PAPEIS, VINCULOS, OPERACOES } from './catalogos/index.js';
export { criarSaga } from './saga.js';
export { criarMundo, consultarMundo, ONTOLOGIA as ONTOLOGIA_MUNDO, AFFORDANCES, EVENTOS, RELOGIOS, REQUISITOS, FUNCOES_NARRADOR, funcaoDe, tiposDe, affordancesDe } from './mundo.js';
export { CLASSES, resolver, linhagem, estenderClasses, classeDe, animar, afetar, pode, realizar as realizarComportamento, executar, ADJ_ATRIBUTO, adjetivoCabe } from './seres.js';
export { verificarComportamentos } from './leitorseres.js';
export { criarRelogio, distancia, MOMENTOS } from './tempo.js';
export { acharExcecao, usarExcecao, excecaoNarrativa, modificar, passarCena, GENEROS, PRECEDENCIA } from './seres.js';
export { temAnacronismo, ANACRONISMOS } from './mundo.js';
export { FORMAS, NOMES_FORMAS, arcoEmocional, classificarCurva, arcoDosDesfechos, sorteAlvo, suavizarDCT } from './arcos.js';
export { Objetivos, ESTADOS, narrarTransicao, DURABILIDADES, MUTABILIDADES, MUDANCAS_DE_VONTADE, classificarObjetivo, TRANSFORMACOES, narrarTransformacao } from './objetivos.js';
export { criarEnredo } from './enredo.js';
export { gerarObra } from './obra.js';
export { criarRede, operacaoDe } from './rede.js';
export { carregarCombinacoes, combinacoesCarregadas, estatisticasCombinacoes, descarregarCombinacoes, combinacoesDe, explicarCombinacao, sugerir as sugerirCombinacao, plausibilidade, papelTematico, nomeRelacao } from './combinacoes.js';
export { criarMetas, pesoObjetivo, papelDeOposicao, PAPEIS_OPOSICAO, DURABILIDADE } from './metas.js';
export { criarNucleo, aplicarEvento, ACOES, consultarNucleo, validarSaber, METODOS_SABER, TIPOS_CRENCA, NIVEIS_HABILIDADE, FAMILIAS_HABILIDADE, dominioEm } from './nucleo.js';
export { OPERADORES, FAMILIAS as FAMILIAS_ACAO, validarOperador, instalarAcoes, operador, executar as executarAcao, realizar as realizarAcao, planejar as planejarAcoes, verboDoMundo, acoesDoPacote, reentrarEmCena, custoDoOperador } from './acoes.js'; // v4.8 · P03-B: linguagem universal de ações
export { topK } from './memoria.js';
export { criarInferencia, fatosDoNucleo, REGRAS_BASE } from './inferencia.js'; // v4.13 · P03-F
export { criarMemoria, PESOS_RELEVANCIA, PESOS_LEMBRANCA, salvarObra, salvarObraPaginada, exportarTextoCompleto, exportarTextoPara, validarSalvo, lerSalvo, retomarObra, hashTexto, VERSAO_SALVO } from './memoria.js';
export { criarAgentes, planejarGOAP, personalidadeDe, chanceDeSucesso, ACOES_AGENTE, TRACOS, NECESSIDADES, DIMENSOES } from './agentes.js';
export { FAMILIAS as FAMILIAS_ATRIBUTO, EFEITOS as LUGARES_DE_EFEITO, SONDAS, validarDimensao, ablacao, montarRegistro, estenderAtributos } from './atributos.js'; // P18-I-01
export { ATRIBUTOS, SEM_EFEITO } from './dados/atributos.js';
export { ESTADOS_ACORDO, ACORDO_FINAIS, ACORDO_VIGENTES, ACOES_ACORDO, aplicarAcordo, checarAcordo, acordo, acordosPendentes, vencerAcordos, criarPendenciasDeAcordo, FONTES_SEM_TROCA, valorEsperado, avaliarAcordo, probabilidadeDeCumprir, termosPara, criarAvaliadorDeAcordos, negociar, fatoDaQuebra, quebrarAcordo, criarConsequenciasDeQuebra } from './acordos.js'; // P18-E-01
export { PROFUNDIDADE_PADRAO as PROFUNDIDADE_MOTIVOS, PROFUNDIDADE_MAXIMA as PROFUNDIDADE_MAXIMA_MOTIVOS, LEITURA_POR_CATEGORIA, lerMotivo, criarMenteMotivacional } from './mente-motivacional.js'; // P18-F-01
export { OBJETIVOS_DIRETOR, RESTRICOES_DIRETOR, pesoDaPrioridade, urgencias as urgenciasDoDiretor, criteriosDoDiretor, criarDiretor, FUNCAO_SERVE, opcaoDaFuncao, leitorDoCapitulo, deliberarFuncoes } from './diretor.js'; // P18-G-01
export { motivoSuficiente, criarIntencaoAutoral } from './intencao-autoral.js'; // P18-G-03
export { TIPOS_DE_FICHA, PAPEIS_FICHA, VOZES_FICHA, ARQUETIPOS, validarFicha, fichaParaAgente, elencoDasFichas } from './ficha.js'; // P18-I-02
export { deliberar, deliberarColetivo, lerDeliberacao, deveresDe, violacoesDe, DEVER_MINIMO, criteriosDoTipo, TIPOS_DE_AGENTE, REGRAS_COLETIVAS, CRITERIOS_CRIATURA, CRITERIOS_NARRADOR } from './deliberador.js'; // P18-D-01
export { CRITERIOS, avaliarOpcao, compararOpcoes, pesosDoAgente, estenderCriterios, opcaoDoObjetivo, PERFIL_CATEGORIA } from './criterios.js'; // P18-A-02
export { FONTES, SINAIS, criarFontesAgente, estenderFontes, validarFonte, intensidadeBase } from './fontes.js'; // P18-A-01
export { RAIZES, NOME_RAIZ, RAIZ_DA_FONTE, construirCadeia, validarCadeia, lerCadeia, ligacoesMotivacionais, criarIndiceDePorques, criarPoliticaDeMotivo } from './porques.js'; // P18-B-01, P18-B-03
export { criarNarrativa, ALTERNATIVAS_PREP, buscarOrdem, pontuarSequencia, alvoTensao, alvoTensaoAntigo, arcoDoCapitulo, PRECEDE, TENSAO_CENA, TENSAO_ARCO, DIMENSOES_RITMO, TRANSFORMA } from './narrativa.js';
export { criarGrafoCausal, criarCascata, TIPOS_LIGACAO, DIMENSOES as DIMENSOES_CONSEQUENCIA } from './causal.js';
export { resumirEventos, resumirCapitulo, consolidar, consolidarObra } from './consolidacao.js';
export { criarMemoriaDoLeitor, unidadesDaFrase, analisarLeitor } from './memoria-leitor.js';
export { decidirColetivo, organizacao, apoioDaFaccao, PESO_POSTO, ACOES_COLETIVAS } from './coletivos.js';
export { REGRA_DO_TIPO, PROPOSTAS_COLETIVAS, criarColetivosNaObra, IDEOLOGIA_DO_TIPO, membroContraGrupo } from './coletivos.js'; // P18-H-01
export { GATILHOS as GATILHOS_REPLANEJAMENTO, criarExecutorDePlano } from './replanejamento.js';
export { criarTeoriaDaMente, mentiraDescoberta } from './teoria-mente.js';
export { criarEmocional, avaliarOCC, MEIAS_VIDAS as MEIAS_VIDAS_EMOCIONAIS } from './emocoes-multitemporais.js';
export { criarForaDeCena } from './fora-de-cena.js';
export { fabulaDe, hashFabula, planoDeDiscurso, realizarDiscurso, historiaCanonica, hashHistoria } from './fabula-discurso.js';
export { CAMPOS_CONTRATO, FUNCOES_CENA, FUNCAO_DO_TIPO, BEATS as BEATS_CENA, criarContrato, validarContrato, ehContemplativa, contratoDoPlano, planejarBeats, realizarCena } from './cenas.js';
export { VOLUNTARIAS, realizarIntencaoAutoral, quadrosDeIntencao, acoesSemIntencao } from './ipocl.js';
export { NIVEIS_HTN, ESTADOS_HTN, criarPlanejadorHTN, validarPlanoHTN, metodosPadrao as metodosHTN } from './htn-niveis.js';
export { BIBLIOTECA_FRAMES, TIPOS_DE_PAPEL, EFEITOS_SEMANTICOS, tipoAceita, resolverFrame, validarFrame, instanciar as instanciarFrame, realizar as realizarFrame, expandirVerbos, frameDoVerbo, listarFrames, novaBiblioteca, perfeito3 } from './frames.js';
export { criarPsique, CAMADAS_PSIQUE, TRACOS_PSIQUE, VIESES as VIESES_COGNITIVOS, decidir as decidirPsique, estiloDeFala, estrategia as estrategiaPsique, conflitoInterno, criticoPsicologico, psiqueDoAgente } from './psicologia.js';
export { criarRecuperacaoHibrida, expandir as expandirConsulta, mrr as mrrRecuperacao, calibrarPesos, PESOS_HIBRIDOS } from './recuperacao-hibrida.js';
export { conjugar as conjugarPB, conjAntigo, plural, feminino, concordarAdj, contrairPrep, artigo as artigoPB, lematizar, trocarPessoa, registrarLemas, TEMPOS_VERBAIS } from './morfologia.js';
export * as SX from './sintaxe.js';
export { criarDiscurso, validarConectivo, relacaoEntre, juntar, refinarReferencia, RELACOES, CONECTIVOS } from './discurso.js';
export { criarDialogo, perfilVoz, ATOS as ATOS_FALA, PARES, tipoDePergunta, responderPergunta, respostaCompativel } from './dialogo.js';
export { assinatura, colocacao, ordenarPorColocacao, criarModeloNgramas, criarDiversidade, repeticaoSemantica } from './semantica.js';
export { criarFocalizacao } from './focalizacao.js';
// Fase 7 · crítica e autorrevisão (3.5)
export { criticarCapitulo, resumirCriticas, CRITICOS, DIMENSAO_DO_CRITICO, estatutoDe, MARCAS_ESTATUTO, contradicoesDeEstado } from './criticas.js';
export { pontuarCapitulo, calibrar, PESOS_INICIAIS, NOMES_DIMENSAO, ESTRAGOS } from './pontuacao.js';
export { revisarCapitulo, selecionar, PASSOS as PASSOS_REVISAO } from './revisao.js';
export { PESOS_CALIBRADOS, AUC as AUC_CALIBRACAO, VERSAO_CALIBRACAO } from './dados/calibracao.js';
// v4.64 · BUG-034: a validação da calibração tem duas partes — contra estragos sintéticos (AUC fora da amostra) e humana
// (avaliação cega; enquanto não houver respostas, o estado diz "sem avaliações humanas")
import { VALIDACAO as VALIDACAO_SINTETICA } from './dados/calibracao.js';
import { VALIDACAO_HUMANA } from './dados/validacao-humana.js';
// as entradas enumeráveis continuam sendo os estragos (como antes); sintetica e humana são propriedades nomeadas
export const VALIDACAO_CALIBRACAO = Object.freeze(Object.defineProperties({ ...VALIDACAO_SINTETICA }, { sintetica: { value: VALIDACAO_SINTETICA }, humana: { value: VALIDACAO_HUMANA } }));
export { VALIDACAO_HUMANA };
export { PROTOCOLO_HUMANO, montarPacote, analisarAvaliacoes, estadoValidacao, alfaKrippendorff, spearman, bootstrap as bootstrapIntervalo, SEM_DADOS_HUMANOS } from './avaliacao-humana.js';
// Fase 8 · motor universal (4.0)
export { validarPacote, carregarPacote, criarVocabulario, termosDoUniverso, PacoteInvalido, PAPEIS_PILOTO, ARQUIVOS_PACOTE, EIXOS_REGRAS, AMBIENTES, VERSAO_FORMATO_PACOTE } from './pacotes.js';
export { PACOTES } from './dados/pacotes.js';
export { compatibilidade, adaptarTecnica, exportarViajante, adaptarViajante, frasesDeChegada, avaliarCanone, aplicarCanoneAoPlano, viajarEmSequencia } from './multiverso.js';
export { configVazia, registrarAvaliacoes, registrarCorrecoes, registrarCriticas, mesclar, promover, construcoesRejeitadas, regrasValidas, criarAplicador, bigramas, bracoDe, trechoTrocado, amostraBeta, FORMATO_APRENDIZADO } from './aprendizado.js';
export { compor, analogia, novidade, validarSituacao, gerarNome, gerarPersonagem, gerarLugar, gerarObjeto, resumir as resumirSituacao, PECAS, comporSituacao, premissaDaSituacao, CENA_DA_CATEGORIA, CONSEQ_DO_CONFLITO } from './criatividade.js';
export { LIMITES_PADRAO, validarLimites, criarLRU } from './limites.js';
import { rastrear as rastrear0 } from './observabilidade.js';
/** v4.29 · P15-F-01: rastreio com a análise sintática da frase (o analisador fica aqui para não haver ciclo de import). */
export const rastrear = (obra, capitulo, i) => rastrear0(obra, capitulo, i, { analisar });
export { maxDe, minDe, normalizar, softmax, sortear } from './matematica.js';
export { restaurarNucleo, ESTADOS_ACAO, CONDICOES as CONDICOES_NUCLEO, EFEITOS as EFEITOS_NUCLEO } from './nucleo.js';
export { armazenamentoMemoria, armazenamentoArquivos, armazenamentoIndexedDB, armazenamentoSqlite, MIGRACOES_SQLITE, termosDoEvento, TIPOS_VINCULO, criarCacheLRU, SemEspaco } from './armazenamento.js';
export { codificar, decodificar, criarCheckpointer, mapaDeIdentidade, fabricar, exporEstado, FORMATO_CHECKPOINT, verificarCheckpoint, lerCheckpoint } from './serializacao.js';
export { VERSAO_CHECKPOINT, SUBSISTEMAS_DECISAO } from './obra.js';
export { criarFrio, baseMemoria as baseFrioMemoria, baseArquivo as baseFrioArquivo, baseOPFS } from './frio.js';
export { validarEvento, validarEntidade, validarHistorico, proposicaoDe, validarProposicao, CLASSES_ENTIDADE, PAPEIS_TEMATICOS, MODALIDADES } from './contratos.js';
export { CAMADAS_MEMORIA, validarCamada, validarCamadas, conferirCamadas } from './memoria-contratos.js'; // v4.21 · P04-A-01
export { planejarAEstrela, criarExecutorDeMetas, faltaDaMeta } from './planejador.js'; // v4.23 · P05-B
export { criarCalendario, criarTempoDoDiscurso, rota as rotaEntreLugares, perceptores, dentroDe, MEIOS, TIPOS_LUGAR } from './espaco-tempo.js'; // v4.24 · P03-E
export { contradiz as contradizEvento, menciona as mencionaEvento, cobertura as coberturaDeEventos } from './correspondencia.js'; // v4.26 · P03-G-03
export { RETORICA_PRECONDICOES, expressoesDe, fundamentar } from './retorica.js'; // v4.61 · BUG-027
export { gerarLote } from './lotes.js'; // v4.70 · P02-G-02
export { criarArcos, tipoDeArco, TIPOS_ARCO, NIVEIS_ARCO, FASES_ARCO, TRANSICOES, TENSAO_FASE } from './arcos-narrativos.js'; // v4.71 · P07-A-01, v4.73 · P07-A-02
export { criarDimensoes, medirTrecho, DIMENSOES as DIMENSOES_DIRETOR, FONTES_DIMENSAO, METAS_GENERO, METAS_FASE, METAS_TIPO_ARCO, METAS_CENA, metasDoGenero, alvoCapitulo, alvoCena, recomendar } from './dimensoes.js'; // v4.75 · P07-B-01 (DIMENSOES já é a lista da avaliação do texto)
export { criarLeitorInformacional, prever as preverLeitor, entropia, surpresaDe, EXPECTATIVA_FASE, RESULTADOS, plausibilidadeResultado, absurdo, LIMIAR_VETO } from './leitor-informacional.js'; // v4.79 · P07-D-01, v4.80 · P07-D-02
export { criarPerguntasNarrativas, CAMPOS_PERGUNTA, LIMITE_ESTAGNACAO } from './perguntas-narrativas.js'; // v4.81 · P07-E-01
export { criarTemas, temasDoPerfil, TEMAS } from './temas.js'; // v4.83 · P07-G-01
export { criarParalelos, detectarParalelos, formaDoArco, semelhancaForma, juntarTitulos } from './paralelos.js'; // v4.84 · P07-G-02
export { verificarPragmatica } from './pragmatica.js'; // v4.93 · P08-C-03
export { criarMemoriaDePreparacoes, quandoFoi, DONO_PREPARACOES } from './preparacoes-memoria.js'; // v4.85 · P07-F-01
export { compararLexicografico, escolherLexicografico, aceitaRevisao } from './pontuacao.js'; // P11-C-01
export { SUBSISTEMAS_ORCAMENTO, DEGRADACAO, NIVEL_MAXIMO, validarOrcamentos, criarOrcamentos } from './orcamentos.js'; // P15-D-01
export { ATOS_DE_FALA, NOMES_ATOS_DE_FALA, aplicarAto, estadoDeConversaVazio } from './atos-fala.js'; // P10-B-01
export { NOMES_OPERADORES as NOMES_OPERADORES_CRIATIVOS, OPERADORES_CRIATIVOS, aplicarOperador } from './operadores-criativos.js'; // P12-B-01
export { TIPOS_CAMADA, validarCamada as validarCamadaComposicao, comporUniverso, importarPremissa } from './composicao.js'; export { CAMADAS as CAMADAS_COMPOSICAO, comporObra, interpretarPremissaLivre } from './composicao-dados.js'; // P13-B-01
export { realizarPelaGramatica, frameDoModelo } from './gramatica.js'; // P09-B-01
export { FRAMES_VERBAIS, valenciaDe, verbosComValencia } from './valencia.js'; // KB-B-01
export { vizinhanca as vizinhancaConceitual, desambiguar as desambiguarPorRelacoes, coberturaConceitual } from './kb-conceitos.js'; // KB-C-01
export { BIBLIOTECAS, SITUACOES as SITUACOES_BIBLIOTECA, CONFLITOS as CONFLITOS_BIBLIOTECA, DILEMAS as DILEMAS_BIBLIOTECA, FUNCOES_NARRATIVAS, aplicaveis, instanciar as instanciarEntrada, validarEntrada } from './catalogos/bibliotecas.js'; // KB-D-01
export { fronteiraDePareto, escolherNaFronteira } from './pontuacao.js'; // P11-C-02
export { avaliarPar, reparar as repararConversa } from './reparo.js'; // P10-B-02
export { criarModeloDoLeitor } from "./focalizacao.js"; // P08-D-02
export { TIPOS_TECNICA, validarConceito, integrarConceito, podeUsar as podeUsarTecnica } from './conceitos-novos.js'; // P12-C-01
export { criarBanditDeEstrategias, ESCOPOS_APRENDIZADO, criarAprendizadoEscopado, impressaoDosParametros, criarRegistroDeParametros } from './aprendizado.js'; // P14-A-01, P14-B-01, P14-C-01
export { opcoesComBagagem, adaptarItem } from './multiverso.js'; // P13-D-01, P13-D-02
export { ESTRATEGIAS_SUBTEXTO, subtextoDaFala, silenciar } from './subtexto.js'; // P10-C-01
export { validarCanone, alterarCanone } from './canone.js'; // P13-E-01
export { simularEmModoSemantico, ELENCO_ESCALA } from './escala-semantica.js'; // P16-E-01
export { detectarConflitos, criarApostas, FASES_ARCO as FASES_ESCALADA, PESOS_DESFECHO, faseDaTentativa, planejarEscalada, criarCenaESequela, CRENCAS_POR_TRACO, arcoInterno, criseDoArco, criarOposicao, VIRADAS, detectarViradas, resolverClimax, investimentoDoLeitor, surpresaJusta, previsibilidade, entrelacarSubtramas } from './dramaturgia.js'; // P18-K-01…K-08
export { TRANSICOES_CENTERING, cbDe, transicaoCentering, escolherReferencia, avaliarReferencias } from './centering.js'; // P09-E-01
export { flexionarAdjetivo, REGENCIA, tracosDe, realizarSN, realizarOracao } from './arvore.js'; // P09-C-01
export { SENTIDOS, desambiguarSentido } from './sentidos.js'; // P09-C-02
export { criarModeloKN, perplexidadeDe, frasesDe } from './ngramas-kn.js'; // P09-D-01
export { LUGARES, criarPCFG, estimarPCFG } from './pcfg.js'; // P09-D-02
export { PERFIS_ESTILO, planejarEstilo, medirEstilo, preencherPorPreferencia } from './perfis-estilo.js'; // P09-F-01, P09-F-02
export { auc, medirDialogoTexto, calibrarComProsaHumana } from './calibracao-humana.js'; // P11-F-01
export { perfilLinguistico, perfisPorPersonagem, distanciaDeVoz, vozesDistintas, ajustarFalaAVoz, criarAjustadorDeVoz } from './perfil-linguistico.js'; // P10-D-01, P10-D-02
export { FORMATO_ANOTADO, anotarFrases, exportarAnotado } from './anotacao.js'; // P18-J-02
export { estadoPorCapitulo, relatorioDeViradas } from './viradas-obra.js'; // P18-J-01
export { benchmarkDeAgencia } from './benchmark-agencia.js'; // P18-J-03
export { medirParaBenchmark, faixasHumanas, compararComHumanos } from './benchmark-literario.js'; // P16-H-01
export { verificarFidelidade, alinharRevisao } from './fidelidade.js'; // P18-J-04
export { verificarConcordancia, verificarRegencia, verificarCrase, verificarColocacao, colocarPronome, VERIFICADORES } from './verificadores.js'; // P16-B-01
export { centrosDe, coesaoDoParagrafo, reordenarParagrafo, avaliarCenaDramatica, criarEditorDramatico } from './revisao-discursiva.js'; // P11-D-01, P11-D-02
export { revisarEConfirmar } from './confirmacao.js'; // P11-E-01, P11-E-02
export { assinaturaDeNivel, JANELAS_NIVEL, repeticaoPorNivel, itensDaObra } from './diversidade-niveis.js'; // P09-G-01
export { SUBSISTEMAS, SUBSISTEMAS_JANELA, ablar, instrumentar, diferencasDeEstado, ablarExplicando } from './ablacao.js'; // P17-A-01
export { ESQUEMAS, TIPOS_FORMAIS, validarTipo } from './tipos.js'; // P15-A-02
export { MODALIDADES as MODALIDADES_FATO, NIVEIS_PLANO, DOMINIOS, validarDominio, eventoDoNucleo, cenasDoCapitulo, capituloDoMotor } from './contratos-mn.js'; // MN-A05
export { REGRA_CONTAGEM, corpoDoCapitulo, contarPalavrasCorpo } from './contagem.js'; // MN-H11
export { ETAPAS_LOTE, ETAPAS_LOTE_GERADO, gravarLoteDuravel, gerarLoteDuravel, lerManifesto, arquivosOrfaos, selarVolume, conferirVolumes } from './lote-duravel.js'; // MN-M03, MN-B04
export { AUTORIDADE_CAMPOS, conferirPosse, conferirAutoridade, EFEITOS_MATERIAIS, origemDe, conferirConservacao } from './autoridade.js'; // MN-D01, MN-D03, MN-D05
export { CATEGORIAS_EPISTEMICAS, OPERADOR_DA_CATEGORIA, estatutoEpistemico } from './epistemico.js'; // MN-D02
export { TIPOS_ABSTRATOS, MODOS_RELATO, criarValidadorTemporal, validarLinhaDoTempo } from './temporal.js'; // MN-D04
export { criarAgendaDiferida, importarAgendaDiferida } from './diferidos.js'; // MN-D06
export { criarIndiceFrio, exportarEstadoFrio, restaurarFrio } from './indice-frio.js'; // MN-B07
export { NIVEIS_MEMORIA, criarMemoriaNiveis } from './memoria-niveis.js'; // MN-M05
export { FORMATO_PACOTE, converterPacoteV1, validarPacoteV2, validarPacoteProfundo, paraFormatoDoMotor } from './pacote-v2.js'; // MN-C01, MN-C02
export { criarCamadasDeCanone, impressaoDoCanone } from './camadas-canone.js'; // MN-C03
export { criarFinalAutoral } from './final-autoral.js'; // MN-F01
export { obrigacoesAbertas, recuperarParaCena } from './recuperacao-cena.js'; // MN-E03
export { VISOES, criarPerspectivas } from './perspectivas.js'; // MN-E02
export { indexarTextoDeEvento, buscaHibrida } from './busca-hibrida.js'; // MN-E04
export { consolidar as consolidarReversivel, expandir as expandirResumo, criarLembrancas } from './resumos-reversiveis.js'; // MN-E05
export { decidirComAcesso, falaAcessivel, registrarDecisao, explicarDecisao } from './decisao-acessivel.js'; // MN-E06, MN-N02
export { criarPlanoHierarquico } from './plano-hierarquico.js'; // MN-F02
export { CAMPOS_FICHA_MN, validarFichaMN, criarClasseDePersonagem, importarFicha } from './ficha-personagem.js'; // MN-O01
export { ACOES_SOCIAIS, deliberarBDI, MANEIRAS_PADRAO, gerarAlternativas } from './deliberacao-bdi.js'; // MN-O02, MN-F03
export { avaliarPerdaParaTodos } from './emocao-avaliada.js'; // MN-G02
export { criarVidaEmocional } from './vida-emocional.js'; // MN-Q04
export { criarConfianca } from './confianca-gradual.js'; // MN-G03
export { LEXICO_VERBOS, compilarEvento, lerProposicao } from './proposicoes.js'; // MN-H01
export { validarAlteracoes, validarEdicao } from './modelos-json.js'; // MN-P01
export { SEQUENCIAS_GENERO, planejarCurvas, recuperar as recuperarCurva } from './curvas-genero.js'; // MN-G01
export { verificarVinculos } from './vinculo-frases.js'; // MN-H02
export { responderPergunta as responderOnde } from './pergunta-resposta.js'; // MN-H05
export { criarReferenciador } from './expressao-referencial.js'; // MN-H04
export { VALENCIAS, concordanciaDoSujeito, realizarOracao as realizarOracaoPT } from './oracao.js'; // MN-H03
export { planejarRelato, conferirRelato } from './ordem-relato.js'; // MN-H07
export { avaliarContratos, propagarDivergencia } from './contratos-canonicos.js'; // MN-C06, MN-C07
export { criarRegistroDeAlmas } from './alma-corpo.js'; // MN-C04
export { criarInformacaoDoLeitor } from './informacao-leitor.js'; // MN-G04
export { criarConhecimentoDaObra } from './previsao-transmigrado.js'; // MN-E07
export { abrirObrigacao, situacaoDasObrigacoes, pagarObrigacao, adiarObrigacao } from './obrigacoes-futuras.js'; // MN-N05
export { COLECOES_BACKUP, exportarBackup, restaurarBackup } from './backup-obra.js'; // MN-B08
export { criarOrcamentoMemoria } from './orcamento-memoria.js'; // MN-L04
export { iniciarLoteEmWorker } from './lote-worker.js'; // MN-L05
export { OPCOES_CONHECIDAS, AMBIENTES as AMBIENTES_EXECUCAO, negociarOpcoes, comCota } from './opcoes-ambiente.js'; // MN-L02, MN-B10
export { criarConversaoEntreUniversos } from './conversao-universos.js'; // MN-C05
export { assistenteDeImportacao } from './assistente-importacao.js'; // MN-C08
export { validarCanoneNoDiario, impactoDeRetcon, aplicarRetcon } from './retcon.js'; // MN-D09
export { historiaDoFato } from './historia-fato.js'; // MN-N04
export { atoDeFala } from './atos-de-fala.js'; // MN-Q03
export { criarPlanejadorCausal } from './cadeia-causal.js'; // MN-F05
export { detectarConflitos as detectarConflitosDePlanos, resolverDisputa } from './planos-concorrentes.js'; // MN-F04
export { criarProjecao } from './projecoes-incrementais.js'; // MN-M06
export { adaptarFala } from './voz-interlocutor.js'; // MN-H06
export { EIXOS_EDITORIAIS, validarPerfilEditorial, decidirApresentacao } from './perfil-editorial.js'; // MN-P04
export { exportarPacoteEditorial, receberRetornosEditados } from './pacote-editorial.js'; // MN-I01, MN-I02
export { NIVEIS_DETALHE, nivelPara, criarNiveisDeDetalhe } from './niveis-detalhe.js'; // MN-O05
export { criarHTN, tentarObjetivo } from './htn-operadores.js'; // MN-O03, MN-F06
export { criarRastreadorDePreparacoes } from './preparacao-pagamento.js'; // MN-G05
export { simularFuturos } from './futuros-alternativos.js'; // MN-O04
export { registrarTransferencia, transferir } from './transferencia.js'; // MN-Q02
export { criarViagemEntreMundos } from './viagem-mundos.js'; // MN-P03
export { criarFilaForaDeCena } from './fila-fora-de-cena.js'; // MN-O06
