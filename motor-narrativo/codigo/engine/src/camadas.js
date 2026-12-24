/**
 * Norma C · reconhecimento das 5 camadas da narrativa.
 *
 * Recebe o resultado do motor (frases, funções, entidades, acontecimentos) e devolve,
 * para o texto inteiro e para cada frase:
 *
 *   C5 Discurso     código D (D1–D8) e subtipo, ato de fala, foco, tempo, ritmo, distância
 *   C4 Situação     estados, eventos, ações, processos e relações concretas, com σ1 → σ2
 *   C3 Elementos    cada entidade com seu tipo O.E/O.S/O.R/O.G, estados e papéis no tempo
 *   C2 Função       o papel dramático de cada operação (gatilho, obstáculo, pista…)
 *   C1 Dinâmica     a operação primitiva (N1–N11) escolhida por um Viterbi de sequência,
 *                   com as questões Q abertas e fechadas, trajetórias T, conhecimento K,
 *                   curva de tensão, lacunas e arcos das personagens
 *
 * E liga tudo num grafo da história (frase ↔ situação ↔ elemento ↔ papel ↔ operação,
 * e frase ↔ frase), confere a coerência e oferece manipulação: inserir um papel,
 * medir o impacto de remover uma frase e reescrever a mesma situação em outra função D.
 */
import { formas, semCliticos } from './conjugar.js';
import { lerSentido } from './sentido.js';
import { tempoDe } from './preprocessar.js';
import { u } from './re.js';
import { analisarPalavra, lexicoCarregado, conjugar, generoDe, relacoesCarregadas, relacoesDe } from './lexico-grande.js';
import {
  PRIMITIVAS, ORDEM_N, FAMILIAS, nomePapel, VERBOS_OPERACAO, MOVIMENTO_FRACO, ONTOLOGIA, CATEGORIA_PARA_O, ESTADOS_TIPO,
  PADROES_RELACAO, LIGACAO, PADROES_REGRA, TIPOS_SITUACAO, INVOLUNTARIO, DURATIVO, DISCURSO, FUNCAO_PARA_D, SUBTIPO_PARA_D,
  ATOS_DE_FALA, MODELOS_PAPEL, TOTAL_PAPEIS, NOMES_OPERACAO, VERBOS_CAUSA, PARTICIPIOS, OPOSTOS, CENARIO, SENTIDO_PARA_O, FAMILIA_DO_O, CARGA,
} from './camadas-dados.js';
import { ESTATIVOS, FORMAS, FORMAS_CAUSA, FORMAS_SA, LEMAS, NOMES_NO_MEIO, OBJ_CENARIO, RX, RX_DUR, SER_COMUM, candidatos, cap, concordar, discursoDa, estadoAntes, estadosDa, falanteDe, lemasDe, mencoesLexicais, participio, regrasDa, relacoesDa, semAcento, sujeitoTexto, tokens, viterbi } from './camadas-tabelas.js';
export { entradasDe, lemasDeOperacao, SEM_MIN, definirSemelhancaMinima, contextoDaCena, sugerirInsercao, inserirDepois, removerFrase, impactoDeRemover, transformarSituacao, listaDePapeis } from './camadas-tabelas.js';


export { PRIMITIVAS, FAMILIAS, ONTOLOGIA, TIPOS_SITUACAO, DISCURSO, MODELOS_PAPEL, nomePapel, TOTAL_PAPEIS };

// ───────────────────────── léxico de operações ─────────────────────────

 // lema → [{n, papel, peso}]
 // forma → Set(lema)
for (const linha of VERBOS_OPERACAO.trim().split('\n')) {
  const m = linha.match(/^(N\d+)\.(\w+) ([\d.]+): (.+)$/);
  if (!m) continue;
  const [, n, papel, peso, vs] = m;
  for (const v0 of vs.trim().split(/\s+/)) {
    const v = v0.replace(/-se$/, '');
    if (!LEMAS.has(v)) LEMAS.set(v, []);
    const lst = LEMAS.get(v);
    if (!lst.some((x) => x.n === n && x.papel === papel)) lst.push({ n, papel, peso: Number(peso) });
    for (const f of [v, ...formas(v)]) {
      if (!FORMAS.has(f)) FORMAS.set(f, new Set());
      FORMAS.get(f).add(v);
    }
  }
}


for (const [f, ls] of FORMAS) { const k = semAcento(f); if (!FORMAS_SA.has(k)) FORMAS_SA.set(k, new Set()); for (const l of ls) FORMAS_SA.get(k).add(l); }
// v1.1 · operação herdada pelos sinônimos (S), verbos ligados (V) e hiperônimos (G) do léxico




for (const v of VERBOS_CAUSA) for (const f of [v, ...formas(v)]) FORMAS_CAUSA.set(f, v);


/** Lemas de operação de uma palavra (com e sem pronome colado; usa o léxico grande se houver). */






// ───────────────────────── sinais de contexto ─────────────────────────






 // desligado: com 0,5 não melhorou o cego 4 e custou 1 frase no texto real (ver README v1.3)



/** A posição cai dentro de uma oração subordinada (até a próxima vírgula)? */

/** Expressões fixas: o sentido vem do conjunto, não das palavras soltas. */









// Transições plausíveis entre operações (bônus em log): o "Viterbi" usa estas preferências
// para resolver frases ambíguas pela sequência — depois de uma oposição, uma ação de êxito
// tende a ser resolução; depois de uma resolução, um efeito tende a ser consequência.

 // força de "nenhuma operação"

// ───────────────────────── utilidades ─────────────────────────





/** "adaga" → "a adaga"; nomes próprios ficam sem artigo. */




/** Particípio ou estado concordando com quem muda ("a porta" → aberta). */










// ───────────────────────── C1 · candidatos por frase ─────────────────────────

/** v1.4: reação do corpo (as mãos tremiam, soltou o ar, cerrou os punhos) é interior, não operação de enredo. */






/** v1.1 · nomes de ação: "a fuga de Kenji deixou…" (causa) ou "a traição mudou tudo" (a própria operação). */



/** Viterbi sobre as frases: a operação principal de cada frase, pela evidência e pela sequência. */


// ───────────────────────── C3/C4 · extração por frase ─────────────────────────


for (const o of ['O.E7', 'O.E6', 'O.E5', 'O.E4', 'O.E3', 'O.E2']) for (const w of CENARIO[o].split(' ')) if (!OBJ_CENARIO.has(w)) OBJ_CENARIO.set(w, o);



 // v5.47: limpa em vez de reatribuir (o Set é o mesmo; sem reatribuição de estado de módulo)


/** v1.1 · elementos que o catálogo não traz: substantivos concretos (léxico + cenário) e nomes próprios novos. */


/** O sujeito como texto ("A Cripta das Três Chaves"), quando não é uma entidade reconhecida. */








// ───────────────────────── C5 · discurso ─────────────────────────



// ───────────────────────── montagem ─────────────────────────

/**
 * Calcula as 5 camadas a partir do resultado de analisar().
 * @returns {{porFrase:Object[], c1:Object, c2:Object, c3:Object, c4:Object, c5:Object, grafo:Object, coerencia:Object[], paragrafos:Object[], resumo:Object}}
 */
export function calcularCamadas(resultado) {
  const frases = resultado.frases || [];
  const evs = resultado.eventos ? resultado.eventos.eventos : [];
  const entidades = resultado.mundo ? resultado.mundo.entidades : [];
  const nomesSeres = new Set([
    ...(resultado.elenco || []).map((p) => p.nome),
    ...entidades.filter((e) => e.categoria === 'personagem' || e.categoria === 'criatura').map((e) => e.nome),
  ]);
  const idPorNome = new Map(entidades.map((e) => [e.nome, e.id]));
  NOMES_NO_MEIO.clear();
  for (const f of frases) for (const tk of tokens(f.texto).slice(1)) if (/^[\p{Lu}]/u.test(tk.t) && !/[.!?…—:]\s*$/.test(f.texto.slice(0, tk.ini))) NOMES_NO_MEIO.add(tk.t);
  for (const e of entidades) NOMES_NO_MEIO.add(e.nome.split(' ')[0]);

  // ── C3 · elementos
  const elementos = [];
  const vetados = [];
  const elPorId = new Map();
  for (const e of entidades) {
    if (e.categoria === 'evento') { vetados.push({ nome: e.nome, motivo: 'acontecimento nomeado é Situação (C4), não Elemento' }); continue; }
    if (e.categoria === 'tempo') { vetados.push({ nome: e.nome, motivo: 'marca de tempo é âncora da Situação (C4)' }); continue; }
    const [o, familia] = CATEGORIA_PARA_O[`${e.categoria}.${e.subtipo}`] || CATEGORIA_PARA_O[e.categoria] || ['O.E2', 'Objetos e tecnologia'];
    const el = { id: e.id, nome: e.nome, o, oNome: ONTOLOGIA[o].nome, grupo: ONTOLOGIA[o].grupo, familia, categoria: e.categoria, subtipo: e.subtipo, mencoes: e.mencoes, frases: e.frases || [], estados: [], papeis: [], relacoes: [] };
    elementos.push(el);
    elPorId.set(e.id, el);
  }
  const relacoes = [];
  const MAPA_REL = { possui: 'O.R4', 'está em': 'O.R8', conversam: 'O.R9' };
  for (const r of resultado.mundo ? resultado.mundo.relacoes : []) {
    const cod = MAPA_REL[r.tipo];
    if (!cod) continue;
    relacoes.push({ codigo: cod, nome: ONTOLOGIA[cod].nome, a: r.a, b: r.b, frase: null, marca: r.tipo, vezes: r.vezes });
  }
  const regras = [];

  // ── por frase: menções, estados, relações, regras, eventos
  let ultimoAgente = null;
  let falanteAnterior = null;
  const infos = frases.map((f, i) => {
    const menc0 = (f.entidades || []).map((m) => ({ ...m, id: idPorNome.get(m.nome) || m.nome })).filter((m) => m.categoria !== 'tempo' && m.categoria !== 'evento');
    const lexs = mencoesLexicais(f, (f.entidades || []));
    for (const m of lexs) {
      let el = elPorId.get(m.id) || elementos.find((e) => e.nome.toLowerCase() === m.nome.toLowerCase());
      if (!el) {
        el = { id: m.id, nome: m.nome, o: m.o, oNome: ONTOLOGIA[m.o].nome, grupo: ONTOLOGIA[m.o].grupo, familia: FAMILIA_DO_O[m.o], categoria: m.categoria, subtipo: m.subtipo, mencoes: 0, frases: [], estados: [], papeis: [], relacoes: [], novo: true };
        elementos.push(el); elPorId.set(el.id, el); idPorNome.set(el.nome, el.id);
      }
      m.id = el.id;
      if (el.novo) { el.mencoes++; if (!el.frases.includes(i)) el.frases.push(i); }
      if (el.o === 'O.E1') nomesSeres.add(el.nome);
    }
    const menc = [...menc0, ...lexs].sort((a, b) => a.ini - b.ini);
    const eventos = evs.filter((e) => e.frase === i);
    const estados = f.tipo === 'narracao' ? estadosDa(f, menc) : [];
    const rels = f.tipo !== 'quebra' ? relacoesDa(f, menc) : [];
    const rgs = regrasDa(f);
    let falante = null;
    if (f.tipo === 'dialogo') {
      falante = falanteDe(f);
      if (falante === 'ele' || falante === 'ela') falante = ultimoAgente;
      if (!falante) falante = falanteAnterior && frases[i - 2]?.tipo === 'dialogo' ? null : null;
      if (falante) falanteAnterior = falante;
    }
    const sujeito = menc.find((m) => m.categoria === 'personagem' || m.categoria === 'criatura');
    if (sujeito) ultimoAgente = sujeito.nome;
    return { menc, eventos, estados, relacoes: rels, regras: rgs, falante };
  });

  // ── C4 · situações
  const situacoes = [];
  const sitPorFrase = frases.map(() => []);
  const ultimoEstado = new Map(); // portador → valor
  frases.forEach((f, i) => {
    const info = infos[i];
    const dur = RX_DUR.test(f.texto);
    for (let e of info.eventos) {
      if (['encontrar', 'achar'].includes(e.lema) && /-se$/.test(e.verbo)) continue; // "encontram-se separados" = estar
      const tempo = tempoDe(e.verbo);
      {
        const pv = f.inicio + Math.max(0, f.texto.indexOf(e.verbo));
        const antesV = info.menc.filter((m) => m.fim <= pv).slice(-1)[0];
        if (antesV && !nomesSeres.has(antesV.nome) && pv - antesV.fim <= 25 && e.agente && !f.texto.slice(antesV.fim - f.inicio, pv - f.inicio).includes(e.agente)) e = { ...e, agente: null };
      }
      if (!e.agente) {
        const pos = f.texto.indexOf(e.verbo);
        const suj = info.menc.filter((m) => m.ini - f.inicio < pos && nomesSeres.has(m.nome)).slice(-1)[0];
        const sujT = !suj && pos > 0 ? sujeitoTexto(f.texto.slice(0, pos)) : null;
        if (suj) e.agente = suj.nome;
        else if (sujT && (SER_COMUM.test(sujT) || /^[\p{Lu}][\p{Ll}'-]+$/u.test(sujT) && !/^\s*(O|A|Os|As)\s/.test(f.texto))) e.agente = sujT;
      }
      const agenteSer = e.agente && (nomesSeres.has(e.agente) || SER_COMUM.test(e.agente) || /^[\p{Lu}]/u.test(e.agente));
      let tipo = e.frequencia === 'habitual' || ESTATIVOS.has(e.lema) ? 'EST'
        : dur || (tempo === 'imperfeito' && ['mundo', 'vida'].includes(e.tipo)) ? 'PRO'
        : agenteSer && !INVOLUNTARIO.has(e.lema) ? 'ACA' : 'EVE';
      const muda = ['mundo', 'vida', 'poder'].includes(e.tipo) || ['perda', 'ganho', 'troca', 'criacao', 'manipulacao', 'ruptura', 'aproximacao'].includes(e.subtipo);
      const posV = f.inicio + Math.max(0, f.texto.indexOf(e.verbo));
      const quem = e.alvo || info.menc.find((m) => m.ini > posV && !nomesSeres.has(m.nome))?.nome || e.agente || info.menc[0]?.nome || null;
      const sit = {
        id: situacoes.length, frase: i, tipo, tipoNome: TIPOS_SITUACAO[tipo].nome, subtipo: `${e.tipo}.${e.subtipo}`, lema: e.lema, verbo: e.verbo,
        agente: e.agente, alvo: e.alvo, lugar: e.lugar && f.texto.includes(e.lugar) ? e.lugar : null, lugarDaCena: e.lugar, quando: e.quando, ordem: e.ordem, modo: e.modo, relatado: e.relatado,
        habitual: e.frequencia === 'habitual', virtual: e.modo !== 'aconteceu', evento: e.id,
        participantes: [...new Set([e.agente, e.alvo, e.instrumento, e.lugar].filter(Boolean))],
        descricao: `${e.agente || cap(quem || '—')} · ${e.lema}${e.alvo ? ' → ' + e.alvo : ''}${e.lugar ? ' @ ' + e.lugar : ''}`,
      };
      if (muda && quem && !sit.virtual) {
        const dep = concordar(participio(e.lema), quem);
        sit.muda = { portador: quem, antes: ultimoEstado.get(quem) || (estadoAntes(participio(e.lema)) ? concordar(estadoAntes(participio(e.lema)), quem) : null), depois: dep };
        ultimoEstado.set(quem, sit.muda.depois);
      }
      sit.validacao = { realidade: !sit.virtual && !sit.relatado, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
      situacoes.push(sit); sitPorFrase[i].push(sit.id);
    }
    // estado posto por verbo estativo ("repousava sobre", "vigora no templo", "jaz")
    if (f.tipo === 'narracao' && !info.eventos.length) {
      const m = f.texto.match(u(/\b(repousava|repousavam|repousa|repousam|jazia|jaziam|jaz|permanecia|permaneciam|permanece|vigora|vigorava|vigoram|existia|existiam|existe|habitava|habitavam|habita|morava|moravam|mora|vivia|viviam|vive|mantinha-se|mantinham-se|mantém-se|ficava|ficavam)\b/i));
      if (m) {
        const quem = sujeitoTexto(f.texto) || info.menc[0]?.nome || null;
        const sit = { id: situacoes.length, frase: i, tipo: 'EST', tipoNome: 'Estado', subtipo: /vigor/i.test(m[0]) ? 'O.G3' : 'O.S1', valor: m[0], participantes: quem ? [quem] : [], descricao: `${quem || '—'} · ${m[0]}`, ordem: 'agora', virtual: false, relatado: false };
        sit.subtipoNome = ONTOLOGIA[sit.subtipo].nome;
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        situacoes.push(sit); sitPorFrase[i].push(sit.id);
      }
    }
    // verbo de ação ou processo que o catálogo de acontecimentos não traz
    if (f.tipo === 'narracao') {
      let feitos = 0;
      const jaVerbos = new Set(info.eventos.map((e) => e.verbo.toLowerCase()));
      for (const tk of tokens(f.texto)) {
        if (feitos >= 3 || jaVerbos.has(tk.t.toLowerCase())) continue;
        if (sitPorFrase[i].length && !/^(e|mas|depois|então)$/i.test(tokens(f.texto.slice(0, tk.ini)).slice(-1)[0]?.t || '') && !/,\s*$/.test(f.texto.slice(0, tk.ini))) continue;
        const tm = tempoDe(tk.t) || (/(ía|íam)$/.test(tk.t) ? 'imperfeito' : null);
        if (!tm || !['perfeito', 'imperfeito'].includes(tm) || /^(era|eram|estava|estavam|tinha|tinham|havia|ia|iam|foi|foram)$/i.test(tk.t)) continue;
        if (tm === 'imperfeito' && !RX_DUR.test(f.texto)) continue;
        const an = lexicoCarregado() ? analisarPalavra(tk.t) : null;
        const lema = an?.lema || tk.t.toLowerCase().replace(/(ou|ava|avam|aram)$/, 'ar').replace(/(eu|eram)$/, 'er').replace(/(iu|iram)$/, 'ir').replace(/ia(m)?$/, 'er');
        const suj = info.menc.filter((m) => m.ini - f.inicio < tk.ini && nomesSeres.has(m.nome)).slice(-1)[0]?.nome || sujeitoTexto(f.texto.slice(0, tk.ini));
        const ser = suj && (nomesSeres.has(suj) || SER_COMUM.test(suj) || /^[\p{Lu}][\p{Ll}'-]+$/u.test(suj) && !/^\s*(O|A|Os|As)\s/.test(f.texto));
        const tipo = tm === 'imperfeito' ? 'PRO' : ser && !INVOLUNTARIO.has(lema) ? 'ACA' : 'EVE';
        const sit = { id: situacoes.length, frase: i, tipo, tipoNome: TIPOS_SITUACAO[tipo].nome, subtipo: 'verbo', lema, verbo: tk.t, agente: ser ? suj : null, alvo: null, participantes: suj ? [suj] : [], descricao: `${suj || '—'} · ${lema}`, ordem: 'agora', modo: 'aconteceu', virtual: false, relatado: false };
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        situacoes.push(sit); sitPorFrase[i].push(sit.id);
        feitos++;
      }
    }
    // voz passiva sem acontecimento reconhecido: "a basílica foi fechada"
    if (f.tipo === 'narracao') {
      const pm = f.texto.match(/\b(foi|foram)\s+(\p{L}+?)(ad[oa]s?|id[oa]s?)\b/u);
      if (pm && !info.eventos.some((e) => f.texto.indexOf(e.verbo) >= pm.index)) {
        const raiz = pm[2];
        const lema = pm[3].startsWith('a') ? raiz + 'ar' : (LEMAS.has(raiz + 'ir') || /(ir|uir)$/.test(raiz + 'ir') && !LEMAS.has(raiz + 'er') ? raiz + 'ir' : raiz + 'er');
        const quem = sujeitoTexto(f.texto) || info.menc[0]?.nome || null;
        const por = f.texto.slice(pm.index).match(/\bpel[oa]s?\s+([\p{L}'-]+)/u);
        const sit = {
          id: situacoes.length, frase: i, tipo: por && nomesSeres.has(por[1]) ? 'ACA' : 'EVE', subtipo: 'passiva', lema, verbo: pm[0],
          agente: por ? por[1] : null, alvo: quem, participantes: [quem, por?.[1]].filter(Boolean), ordem: 'agora', modo: 'aconteceu', virtual: false, relatado: false,
          descricao: `${quem || '—'} · ${pm[2]}${pm[3]}`, muda: quem ? { portador: quem, antes: ultimoEstado.get(quem) || null, depois: pm[2] + pm[3] } : undefined,
        };
        sit.tipoNome = TIPOS_SITUACAO[sit.tipo].nome;
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        if (quem) ultimoEstado.set(quem, pm[2] + pm[3]);
        situacoes.push(sit); sitPorFrase[i].push(sit.id);
      }
    }
    for (const st of info.estados) {
      const sit = {
        id: situacoes.length, frase: i, tipo: 'EST', tipoNome: 'Estado', subtipo: st.codigo, subtipoNome: ONTOLOGIA[st.codigo].nome, valor: st.valor,
        participantes: st.portador ? [st.portador] : [], descricao: `${st.portador || '—'} · ${st.valor} (${ONTOLOGIA[st.codigo].nome.toLowerCase()})`,
        ordem: 'agora', virtual: false, relatado: false,
      };
      sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
      if (st.portador) ultimoEstado.set(st.portador, st.valor);
      situacoes.push(sit); sitPorFrase[i].push(sit.id);
      const el = elPorId.get(st.portadorId);
      if (el) el.estados.push({ frase: i, codigo: st.codigo, valor: st.valor });
    }
    for (const r of info.relacoes) {
      const sit = {
        id: situacoes.length, frase: i, tipo: 'REL', tipoNome: 'Relação concreta', subtipo: r.codigo, subtipoNome: ONTOLOGIA[r.codigo].nome,
        participantes: [r.a, r.b].filter(Boolean), descricao: `${r.a || '—'} ${r.marca} ${r.b || ''}`.trim(), ordem: 'agora', virtual: false, relatado: f.tipo === 'dialogo',
      };
      sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
      situacoes.push(sit); sitPorFrase[i].push(sit.id);
      relacoes.push({ codigo: r.codigo, nome: ONTOLOGIA[r.codigo].nome, a: r.a, b: r.b, frase: i, marca: r.marca });
      for (const id of [r.aId, r.bId]) { const el = elPorId.get(id); if (el) el.relacoes.push({ frase: i, codigo: r.codigo, com: id === r.aId ? r.b : r.a }); }
    }
    for (const g of info.regras) {
      regras.push({ codigo: g.codigo, nome: ONTOLOGIA[g.codigo].nome, frase: i, marca: g.marca, texto: f.texto, elementos: info.menc.map((m) => m.nome) });
    }
  });

  // ── C1 · operações (candidatos + Viterbi)
  const listas = frases.map((f, i) => candidatos(f, infos[i]));
  const quebras = frases.map((f) => f.tipo === 'quebra' || f.tipo === 'titulo');
  const trilha = viterbi(listas, quebras);
  const operacoes = [];
  const opPorFrase = frases.map(() => ({ principal: null, secundarias: [] }));
  const papelDoPortador = (op, i) => {
    const info = infos[i];
    const ev = info.eventos.find((e) => e.lema === op.lema) || null;
    const absIni = op.ini != null ? frases[i].inicio + op.ini : null;
    const antes = absIni != null ? info.menc.filter((m) => m.ini < absIni) : [];
    const depois = absIni != null ? info.menc.filter((m) => m.ini > absIni) : info.menc;
    const sujeito = antes.slice(-1)[0] || null;
    const objeto = depois[0] || null;
    const antesTxt = op.ini != null ? frases[i].texto.slice(0, op.ini) : '';
    const nomeColado = (antesTxt.match(/(?:^|[\s,;])([\p{Lu}][\p{L}'-]+)\s+$/u) || [])[1];
    const colado = absIni != null && sujeito && absIni - sujeito.fim <= 3 && (nomesSeres.has(sujeito.nome) || /^[\p{Lu}]/u.test(sujeito.nome));
    const sujeitoCoisa = sujeito && !nomesSeres.has(sujeito.nome) && absIni != null && absIni - sujeito.fim <= 25 && !/^\s*(ele|ela)\b/i.test(frases[i].texto);
    const pron = /^\s*(ele|ela|eles|elas)\b/i.test(frases[i].texto);
    const dono = pron ? (() => { for (let k = i - 1; k >= 0 && k >= i - 8; k--) { const o = opPorFrase[k].principal; if (o && o.n === 'N3' && o.agente) return o.agente; } return null; })() : null;
    const primeiroTok = tokens(frases[i].texto)[0];
    const pt = primeiroTok ? primeiroTok.t.toLowerCase() : '';
    const oculto = !sujeito && f2Narr(i) && primeiroTok && (op.ini === primeiroTok.ini || (op.ini == null && (tempoDe(pt) || lemasDe(pt).length || /^(precisava|tinha|queria|devia|podia|sabia|pensava)$/.test(pt)))) ? ultimoAgenteAte(i) : null; // sujeito oculto: "Precisava encontrar o pai."
    const agente = oculto ? oculto : sujeitoCoisa ? null : (colado ? sujeito.nome : null) || dono || (nomeColado && !/^(O|A|Os|As|Um|Uma|Ele|Ela|Mas|E|Então|Depois|Ninguém)$/.test(nomeColado) ? nomeColado : null) || ev?.agente || (sujeito && nomesSeres.has(sujeito.nome) ? sujeito.nome : null) || (/^\s*(ele|ela)\b/i.test(frases[i].texto) ? ultimoAgenteAte(i) : null) || infos[i].falante;
    const alvo = ev?.alvo || objeto?.nome || null;
    let portador = null;
    if (op.n === 'N4') portador = sujeito && !nomesSeres.has(sujeito.nome) ? sujeito.nome : (objeto?.nome || agente);
    else if (op.n === 'N5') portador = objeto?.nome || alvo;
    else if (op.n === 'N2') portador = sujeito?.nome || alvo || agente;
    else if (op.n === 'N3' || op.n === 'N6') portador = alvo;
    else portador = agente || sujeito?.nome || null;
    return { agente, alvo, portador };
  };
  function f2Narr(i) { return frases[i].tipo === 'narracao'; }
  function ultimoAgenteAte(i) {
    for (let k = i - 1; k >= 0 && k >= i - 6; k--) {
      const s = infos[k].menc.find((m) => nomesSeres.has(m.nome));
      if (s) return s.nome;
    }
    return null;
  }

  frases.forEach((f, i) => {
    const c = listas[i];
    const esc = trilha[i];
    const mk = (x, principal) => {
      const quem = papelDoPortador(x, i);
      const op = {
        id: operacoes.length, frase: i, n: x.n, sigla: PRIMITIVAS[x.n].sigla, nome: PRIMITIVAS[x.n].nome, papel: x.papel, papelNome: nomePapel(x.n, x.papel),
        score: Math.round(x.score * 100) / 100, principal, verbo: x.verbo || null, lema: x.lema || null, pistas: x.pistas, meta: x.meta || null, ...quem,
      };
      operacoes.push(op);
      return op;
    };
    if (esc !== '∅' && c.has(esc)) opPorFrase[i].principal = mk(c.get(esc), true);
    for (const x of [...c.values()].sort((a, b) => b.score - a.score)) {
      if (x.n === esc || x.score < 0.5 || opPorFrase[i].secundarias.length >= 2) continue;
      opPorFrase[i].secundarias.push(mk(x, false));
    }
  });

  // ── C4 ← C1: a situação usa o mesmo agente que a operação (uma só leitura de quem faz)
  frases.forEach((f, i) => {
    for (const op of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
      if (!op.lema || !op.agente) continue;
      const st = sitPorFrase[i].map((id) => situacoes[id]).find((x) => x.lema === op.lema);
      if (!st || st.agente === op.agente) continue;
      st.agente = op.agente;
      if (st.tipo === 'EVE' && (nomesSeres.has(op.agente) || /^[\p{Lu}]/u.test(op.agente)) && !INVOLUNTARIO.has(st.lema)) { st.tipo = 'ACA'; st.tipoNome = TIPOS_SITUACAO.ACA.nome; }
      st.participantes = [...new Set([op.agente, ...st.participantes])];
      st.descricao = `${op.agente} · ${st.lema}${st.alvo ? ' → ' + st.alvo : ''}${st.lugar ? ' @ ' + st.lugar : ''}`;
    }
  });

  // ── C2 · papel pelo contexto (gatilho, escalação, barramento…)
  let perNaCena = 0;
  let resDesde = true;
  frases.forEach((f, i) => {
    if (quebras[i]) { perNaCena = 0; resDesde = true; }
    for (const op of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
      if (op.n === 'N2') {
        const cx = listas[i].get('N2');
        if (cx && cx.multi && ['perda', 'gatilho'].includes(op.papel)) { op.detalhe = op.papelNome; op.papel = 'crise'; }
        if (perNaCena === 0 && op.principal) op.gatilho = true;
        else if (perNaCena > 0 && !resDesde && ['perda', 'gatilho'].includes(op.papel) && op.principal) { op.detalhe = op.papelNome; op.papel = 'escalacao'; }
        perNaCena++; resDesde = false;
      }
      if (op.n === 'N4' && ['obstaculo', 'bloqueio'].includes(op.papel) && op.portador && RX.barreira.test(op.portador)) { op.detalhe = op.papelNome; op.papel = 'barramento'; }
      if (op.n === 'N5' && op.papel === 'descoberta' && RX.pista.test(frases[i].texto)) { op.detalhe = op.papelNome; op.papel = 'pista'; }
      if (op.n === 'N7') resDesde = true;
      op.papelNome = nomePapel(op.n, op.papel);
    }
  });

  // ── Q (questões), T (trajetórias), K (conhecimento), tensão
  const questoes = [];
  const trajetorias = [];
  const conhecimento = {};
  const tensao = [];
  let t = 0;
  const abertas = () => questoes.filter((q) => !q.desfecho);
  const ligacoes = [];
  frases.forEach((f, i) => {
    const ops = [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean);
    for (const op of ops) {
      const quem = op.agente || op.portador || 'alguém';
      if (op.n === 'N2' || op.n === 'N9' || op.n === 'N10') {
        const pergunta = op.n === 'N2' ? (op.papel === 'ameaca' ? `A ameaça contra ${op.alvo || quem} vai se cumprir?` : `O que vai acontecer depois de "${op.verbo || op.papelNome.toLowerCase()}"${op.portador ? ` (${op.portador})` : ''}?`)
          : op.n === 'N9' ? `A verdade sobre ${op.portador || 'o que foi encoberto'} vai vir à tona?` : `Que caminho será tomado?`;
        questoes.push({ id: questoes.length, abre: i, op: op.id, tipo: op.n === 'N9' ? 'epistêmica' : op.n === 'N10' ? 'escolha' : 'mundo', pergunta, participantes: [op.agente, op.alvo, op.portador].filter(Boolean), desfecho: null, fecha: null, custos: [] });
        op.abre = questoes.length - 1;
      }
      const comMeta = op.meta || ['busca', 'fuga', 'perseguicao', 'plano', 'objetivo', 'intencao'].includes(op.papel) || RX.rumo.test(f.texto);
      if (op.n === 'N3' && op.principal && f.tipo === 'narracao' && comMeta) {
        const meta = op.meta ? op.meta.replace(/^(para|a fim de|de modo a)\s+/i, '') : op.alvo ? `${op.lema || 'chegar a'} ${op.alvo}` : op.papelNome.toLowerCase();
        trajetorias.push({ id: trajetorias.length, agente: op.agente, meta, inicio: i, op: op.id, papel: op.papel, oposicoes: [], desfecho: null, fim: null });
        const motivo = [...abertas()].reverse().find((x) => x.tipo === 'mundo' && x.resposta == null);
        if (motivo) { motivo.resposta = trajetorias.length - 1; ligacoes.push({ de: i, para: motivo.abre, tipo: 'responde à perturbação' }); }
        questoes.push({ id: questoes.length, abre: i, op: op.id, tipo: 'trajetória', pergunta: `${op.agente || 'A personagem'} vai conseguir ${meta}?`, participantes: [op.agente, op.alvo].filter(Boolean), desfecho: null, fecha: null, custos: [], trajetoria: trajetorias.length - 1 });
        op.abre = questoes.length - 1;
      }
      if (op.n === 'N4') {
        const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op.agente || !x.agente || x.agente === op.agente || x.agente === op.alvo)) || [...trajetorias].reverse().find((x) => !x.desfecho);
        if (tr) { tr.oposicoes.push(i); ligacoes.push({ de: i, para: tr.inicio, tipo: 'opõe-se à trajetória' }); op.trajetoria = tr.id; }
        const q = abertas().slice(-1)[0];
        if (q) q.custos.push(i);
      }
      if (op.n === 'N6') {
        const q = [...abertas()].reverse().find((x) => x.tipo === 'escolha');
        if (q) { q.desfecho = 'escolhido'; q.fecha = i; op.fecha = q.id; ligacoes.push({ de: i, para: q.abre, tipo: 'escolhe entre os caminhos' }); }
      }
      if (op.n === 'N5') {
        const q = [...abertas()].reverse().find((x) => x.tipo === 'epistêmica');
        if (q) { q.desfecho = 'revelado'; q.fecha = i; op.fecha = q.id; ligacoes.push({ de: i, para: q.abre, tipo: 'revela o encoberto' }); }
        const k = op.agente || 'leitor';
        const m = f.texto.match(/\bque\s+(.{3,80}?)[.!?…]?$/i);
        (conhecimento[k] ||= []).push({ frase: i, info: m ? m[1] : (op.alvo || op.verbo || ''), via: 'REV', papel: op.papel, corrige: op.papel === 'desmistificacao' });
      }
      if (op.n === 'N9') {
        const k = op.agente || op.alvo || 'leitor';
        (conhecimento[k] ||= []).push({ frase: i, info: op.alvo || op.verbo || '', via: 'OFU', papel: op.papel });
      }
      if ((op.n === 'N7' || op.n === 'N11') && op.principal) {
        const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op.agente || !x.agente || x.agente === op.agente)) || null;
        let q = tr ? questoes.find((x) => x.trajetoria === tr.id && !x.desfecho) : null;
        if (!q) q = [...abertas()].reverse().find((x) => !op.agente || x.participantes.includes(op.agente) || x.participantes.includes(op.alvo)) || (op.agente ? null : abertas().slice(-1)[0]);
        const desf = op.n === 'N11' ? 'dissolvida' : op.papel === 'fracasso' ? 'fracasso' : op.papel === 'abandono' ? 'abandono' : op.papel === 'impasse' ? 'impasse' : op.papel === 'acordo' ? 'acordo' : 'sucesso';
        if (tr) { tr.desfecho = desf === 'sucesso' ? 'alcançada' : desf === 'fracasso' ? 'frustrada' : desf; tr.fim = i; }
        if (q && desf !== 'impasse') { q.desfecho = desf; q.fecha = i; op.fecha = q.id; ligacoes.push({ de: i, para: q.abre, tipo: `resolve (${desf})` }); }
        if (tr) for (const m of questoes.filter((x) => x.resposta === tr.id && !x.desfecho)) { m.desfecho = desf === 'sucesso' ? 'contida' : desf; m.fecha = i; ligacoes.push({ de: i, para: m.abre, tipo: 'encerra a perturbação' }); }
        else if (!q) op.semQuestao = true;
      }
      if (op.n === 'N8') {
        let alvo = null;
        for (let k = i - 1; k >= 0 && k >= i - 8; k--) {
          const o = opPorFrase[k].principal;
          if (o && ['N7', 'N2', 'N4', 'N6'].includes(o.n)) { alvo = k; break; }
        }
        if (alvo != null) { op.decorreDe = alvo; ligacoes.push({ de: i, para: alvo, tipo: 'decorre de' }); }
        else op.semCausa = true;
      }
      if (op.portador) {
        const el = elementos.find((e) => e.nome === op.portador);
        if (el) el.papeis.push({ frase: i, n: op.n, papel: op.papel, nome: op.papelNome });
      }
    }
    const pr = opPorFrase[i].principal;
    const delta = pr ? PRIMITIVAS[pr.n].tensao * (0.6 + 0.4 * pr.score) : 0;
    const sec = opPorFrase[i].secundarias.reduce((s, o) => s + PRIMITIVAS[o.n].tensao * 0.3, 0);
    t = Math.max(0, Math.min(1, t * (quebras[i] ? 0.7 : 0.94) + delta + sec));
    tensao.push(Math.round(t * 1000) / 1000);
  });

  // pistas e pagamentos (C2 · F5 e D8.2): uma pista é paga por uma revelação ou resolução posterior que partilha elemento
  const pagamentos = [];
  for (const op of operacoes) {
    if (!((op.n === 'N5' && op.papel === 'pista') || (op.n === 'N2' && op.papel === 'ameaca'))) continue;
    const els = new Set([op.portador, op.alvo, op.agente].filter(Boolean));
    const paga = operacoes.find((o) => o.frase > op.frase && (o.n === 'N5' || o.n === 'N7') && o.papel !== 'pista' && [o.portador, o.alvo, o.agente].some((x) => x && els.has(x)));
    pagamentos.push({ semente: op.frase, papel: op.papelNome, pagamento: paga ? paga.frase : null });
    if (paga) ligacoes.push({ de: paga.frase, para: op.frase, tipo: 'paga a pista' });
  }
  // promessas (O.G6) esperam cumprimento
  for (const r of regras.filter((x) => x.codigo === 'O.G6')) {
    const els = new Set(r.elementos);
    const cumpre = operacoes.find((o) => o.frase > r.frase && ['N7', 'N8'].includes(o.n) && [o.agente, o.alvo, o.portador].some((x) => x && els.has(x)));
    pagamentos.push({ semente: r.frase, papel: 'Promessa vinculante', pagamento: cumpre ? cumpre.frase : null });
  }

  // ── v1.1 · C4: presença na cena, ordem da fábula e testes calculados
  {
    let presentes = new Set();
    let lugarCena = null;
    frases.forEach((f, i) => {
      if (quebras[i]) { presentes = new Set(); lugarCena = null; return; }
      for (const m of infos[i].menc) {
        if (nomesSeres.has(m.nome)) presentes.add(m.nome);
        if (m.categoria === 'lugar' || elPorId.get(m.id)?.o === 'O.E4') lugarCena = m.nome;
      }
      for (const id of sitPorFrase[i]) {
        const st = situacoes[id];
        st.presentes = [...presentes];
        st.lugarDaCena = st.lugarDaCena || lugarCena;
        st.validacao = {
          realidade: !st.virtual && !st.relatado,
          tempo: !!(st.quando || st.ordem),
          independencia: st.tipo !== 'EST' || st.subtipo !== 'O.S4' || !frases[i].funcoes?.avaliar?.ativo,
          cenico: (st.participantes.length > 0 || st.presentes.length > 0) && !!(st.lugar || st.lugarDaCena || st.tipo === 'REL' || st.tipo === 'EST'),
        };
        st.valida = Object.values(st.validacao).every(Boolean);
      }
    });
  }
  const RANK = { antes: 0, agora: 1, depois: 2 };
  const fabula = situacoes.filter((x) => !x.virtual && !x.relatado).map((x) => x.id).sort((a, b) => (RANK[situacoes[a].ordem] ?? 1) - (RANK[situacoes[b].ordem] ?? 1) || situacoes[a].frase - situacoes[b].frase);

  // ── v1.1 · C1: virada de cada cena (valor no início × no fim) e ritmo
  const carga = (o) => CARGA[`${o.n}.${o.papel}`] ?? CARGA[o.n] ?? 0;
  const sinal = (x) => (x > 0 ? '+' : x < 0 ? '−' : '=');
  const cenasC1 = [];
  {
    let ini = 0;
    const fechar = (a, b) => {
      const ops = [];
      for (let k = a; k <= b; k++) if (opPorFrase[k]?.principal) ops.push(opPorFrase[k].principal);
      if (!ops.length && b - a < 1) return;
      const cs = ops.map(carga).filter((x) => x !== 0);
      const inicio = cs.length ? cs[0] : 0;
      const fim = cs.length ? cs[cs.length - 1] : 0;
      cenasC1.push({ cena: cenasC1.length, frases: [a, b], operacoes: ops.map((o) => o.sigla), inicio: sinal(inicio), fim: sinal(fim), virada: cs.length >= 2 && inicio !== fim, tensaoMax: Math.max(0, ...tensao.slice(a, b + 1)) });
    };
    frases.forEach((f, i) => { if (quebras[i]) { if (i > ini) fechar(ini, i - 1); ini = i + 1; } });
    if (ini < frases.length) fechar(ini, frases.length - 1);
  }
  const ritmo = [];
  for (const c of cenasC1) if (c.frases[1] - c.frases[0] >= 5 && !c.virada) ritmo.push({ tipo: 'cena sem virada', frase: c.frases[0], gravidade: 'dica', mensagem: `A cena das frases ${c.frases[0] + 1}–${c.frases[1] + 1} termina com o mesmo valor com que começou (${c.inicio} → ${c.fim}). Uma cena costuma virar: algo melhora ou piora.` });
  for (const tr of trajetorias) if (tr.desfecho === 'alcançada' && !tr.oposicoes.length && tr.fim - tr.inicio <= 2) ritmo.push({ tipo: 'resolução fácil', frase: tr.fim, gravidade: 'dica', mensagem: `${tr.agente || 'A personagem'} conseguiu "${tr.meta}" sem nenhum obstáculo no caminho.` });
  const narrs = frases.filter((f) => f.tipo === 'narracao').length;
  const pp = operacoes.find((o) => o.n === 'N2' && o.principal);
  if (narrs >= 12 && pp && pp.frase / frases.length > 0.3) ritmo.push({ tipo: 'início lento', frase: 0, gravidade: 'dica', mensagem: `A primeira perturbação só aparece na frase ${pp.frase + 1} (${Math.round((pp.frase / frases.length) * 100)}% do texto).` });
  if (narrs >= 12 && !pp) ritmo.push({ tipo: 'sem perturbação', frase: 0, gravidade: 'dica', mensagem: 'Nada desestabiliza a situação inicial: falta um gatilho.' });

  // ── v1.1 · C2: actantes (Greimas)
  const cont = (arr) => { const m = new Map(); for (const x of arr.filter(Boolean)) m.set(x, (m.get(x) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1]).map(([k]) => k); };
  const sujeito = cont(trajetorias.map((t) => t.agente))[0] || cont(operacoes.filter((o) => o.principal && nomesSeres.has(o.agente)).map((o) => o.agente))[0] || null;
  const actantes = { sujeito, objeto: null, oponentes: [], adjuvantes: [], destinador: null, destinatario: null };
  if (sujeito) {
    const minhas = trajetorias.filter((t) => t.agente === sujeito);
    actantes.objeto = cont(minhas.map((t) => operacoes[t.op]?.alvo || t.meta))[0] || null;
    actantes.oponentes = cont([
      ...operacoes.filter((o) => o.n === 'N4' && (o.trajetoria != null && trajetorias[o.trajetoria]?.agente === sujeito || o.alvo === sujeito)).map((o) => (o.agente && o.agente !== sujeito ? o.agente : o.portador)),
      ...operacoes.filter((o) => ['N2', 'N9'].includes(o.n) && o.alvo === sujeito && o.agente !== sujeito).map((o) => o.agente),
    ]).filter((x) => x && x !== sujeito).slice(0, 4);
    actantes.adjuvantes = cont([
      ...operacoes.filter((o) => o.n === 'N7' && o.papel === 'resgate' && o.alvo === sujeito).map((o) => o.agente),
      ...evs.filter((e) => e.alvo === sujeito && e.agente && e.agente !== sujeito && ['aproximacao', 'cura', 'troca'].includes(e.subtipo)).map((e) => e.agente),
    ]).filter((x) => x && x !== sujeito && !actantes.oponentes.includes(x)).slice(0, 4);
    actantes.destinador = cont(evs.filter((e) => e.alvo === sujeito && e.subtipo === 'pedido' && e.agente !== sujeito).map((e) => e.agente))[0] || null;
    actantes.destinatario = cont(operacoes.filter((o) => o.agente === sujeito && ['N7', 'N8'].includes(o.n) && o.alvo && nomesSeres.has(o.alvo)).map((o) => o.alvo))[0] || null;
  }

  // ── v1.1 · C2: elementos de Tchekhov (apresentados com peso e nunca usados)
  const usados = new Set([...operacoes.flatMap((o) => [o.portador, o.alvo, o.agente]), ...situacoes.filter((x) => x.tipo === 'ACA' || x.tipo === 'EVE').flatMap((x) => x.participantes)].filter(Boolean));
  const tchekhov = elementos.filter((e) => ['O.E2', 'O.E7'].includes(e.o) && e.frases.length && e.frases[0] < frases.length / 2 && frases.length >= 8 && !usados.has(e.nome) && frases[e.frases[0]].funcoes?.descrever?.ativo && e.subtipo !== 'mobilia').slice(0, 6).map((e) => ({ elemento: e.nome, frase: e.frases[0] }));
  for (const t of tchekhov) ritmo.push({ tipo: 'Tchekhov', frase: t.frase, gravidade: 'dica', mensagem: `${t.elemento} é apresentado com destaque e não volta a ter papel na história.` });

  // ── C5 · foco (grau e estabilidade)
  const cenaDe = [];
  let cena = 0;
  frases.forEach((f, i) => { if (quebras[i] && i > 0) cena++; cenaDe.push(cena); });
  const mentesPorCena = new Map();
  frases.forEach((f, i) => {
    const q = f.funcoes?.interiorizar?.ativo ? f.funcoes.interiorizar.quem : null;
    if (q && q !== 'narrador') { if (!mentesPorCena.has(cenaDe[i])) mentesPorCena.set(cenaDe[i], new Set()); mentesPorCena.get(cenaDe[i]).add(q); }
  });
  const focosPorCena = new Map();
  const porFrase = frases.map((f, i) => {
    const foc = f.funcoes?.focalizar || {};
    const mentes = mentesPorCena.get(cenaDe[i]) || new Set();
    const grau = (resultado.narrador?.pessoa === 1) ? 'interna' : mentes.size >= 2 ? 'zero' : foc.quem && foc.quem !== 'narrador' ? 'interna' : 'externa';
    if (foc.quem) { if (!focosPorCena.has(cenaDe[i])) focosPorCena.set(cenaDe[i], new Set()); focosPorCena.get(cenaDe[i]).add(foc.quem); }
    const sits = sitPorFrase[i].map((id) => situacoes[id]);
    const c5 = discursoDa(f, sits, { grau, falante: infos[i].falante });
    const ops = opPorFrase[i];
    return {
      indice: i,
      c5,
      c4: sitPorFrase[i],
      c3: [...new Set(infos[i].menc.map((m) => m.id))].filter((id) => elPorId.has(id)),
      c2: [ops.principal, ...ops.secundarias].filter(Boolean).map((o) => ({ n: o.n, papel: o.papel, nome: o.papelNome, portador: o.portador })),
      c1: { principal: ops.principal ? ops.principal.id : null, secundarias: ops.secundarias.map((o) => o.id) },
      tensao: tensao[i],
      cena: cenaDe[i],
    };
  });
  const todosFocos = new Set([...focosPorCena.values()].flatMap((s) => [...s]));
  const estabilidade = [...focosPorCena.values()].some((s) => s.size > 1) ? 'múltipla' : todosFocos.size > 1 ? 'variável' : 'fixa';
  for (const p of pagamentos) {
    porFrase[p.semente].c5.informacional = 'semeadura';
    if (p.pagamento != null) porFrase[p.pagamento].c5.informacional = 'pagamento';
  }

  // ── ligações entre frases por participante comum (correlação local)
  for (let i = 1; i < frases.length; i++) {
    const a = new Set(porFrase[i].c3);
    for (let k = i - 1; k >= Math.max(0, i - 3); k--) {
      const comum = porFrase[k].c3.filter((x) => a.has(x));
      if (comum.length) { ligacoes.push({ de: i, para: k, tipo: 'mesmo elemento', elementos: comum.map((id) => elPorId.get(id)?.nome) }); break; }
    }
  }
  for (const e of evs) for (const c of e.causas || []) ligacoes.push({ de: e.frase, para: evs[c].frase, tipo: 'causa' });

  // ── parágrafos e continuidade
  const pars = new Map();
  frases.forEach((f, i) => { if (!pars.has(f.paragrafo)) pars.set(f.paragrafo, []); pars.get(f.paragrafo).push(i); });
  const paragrafos = [];
  let anterior = null;
  for (const [p, idx] of pars) {
    const els = new Set(idx.flatMap((i) => porFrase[i].c3));
    const conta = {};
    for (const i of idx) { const o = opPorFrase[i].principal; if (o) conta[o.n] = (conta[o.n] || 0) + 1; }
    const dom = Object.entries(conta).sort((a, b) => b[1] - a[1])[0];
    const inter = anterior ? [...els].filter((x) => anterior.has(x)).length : 0;
    const uniao = anterior ? new Set([...els, ...anterior]).size : 0;
    paragrafos.push({
      paragrafo: p, frases: idx, operacao: dom ? dom[0] : null, tensao: Math.round((idx.reduce((s, i) => s + tensao[i], 0) / idx.length) * 100) / 100,
      elementos: [...els].map((id) => elPorId.get(id)?.nome).filter(Boolean).slice(0, 6),
      continuidade: anterior ? Math.round((uniao ? inter / uniao : 0) * 100) / 100 : null,
    });
    anterior = els;
  }

  // ── curva, fases, lacunas, arcos
  let clima = 0;
  tensao.forEach((x, i) => { if (x > tensao[clima]) clima = i; });
  const primeiroPer = operacoes.find((o) => o.n === 'N2' && o.principal);
  const ultimoRes = [...operacoes].reverse().find((o) => o.n === 'N7');
  const fases = {
    exposicao: [0, primeiroPer ? Math.max(0, primeiroPer.frase - 1) : frases.length - 1],
    complicacao: primeiroPer ? [primeiroPer.frase, clima] : null,
    climax: operacoes.length ? clima : null,
    desfecho: ultimoRes && ultimoRes.frase >= clima ? [ultimoRes.frase, frases.length - 1] : null,
  };
  const lacunas = questoes.filter((q) => !q.desfecho).map((q) => ({ questao: q.id, frase: q.abre, pergunta: q.pergunta }));
  const arcos = {};
  for (const op of operacoes) {
    for (const nome of new Set([op.agente, op.alvo].filter((x) => x && (nomesSeres.has(x) || /^[\p{Lu}]/u.test(x))))) (arcos[nome] ||= []).push({ frase: op.frase, n: op.n, sigla: op.sigla, papel: op.papelNome, como: op.agente === nome ? 'agente' : 'paciente' });
  }
  const arcosResumo = Object.fromEntries(Object.entries(arcos).map(([k, v]) => [k, v.filter((x, j) => j === 0 || x.sigla !== v[j - 1].sigla).map((x) => x.sigla).join(' → ')]));

  // ── coerência
  const coerencia = [];
  for (const q of lacunas) coerencia.push({ tipo: 'lacuna', frase: q.frase, gravidade: 'aviso', mensagem: `Questão aberta sem desfecho: ${q.pergunta}` });
  for (const p of pagamentos.filter((x) => x.pagamento == null)) coerencia.push({ tipo: 'sem pagamento', frase: p.semente, gravidade: 'dica', mensagem: `${p.papel} sem pagamento depois (nada a revela, cumpre ou resolve).` });
  for (const op of operacoes.filter((o) => o.semQuestao)) coerencia.push({ tipo: 'resolução sem questão', frase: op.frase, gravidade: 'dica', mensagem: `"${op.verbo || op.papelNome}" resolve algo que o texto não abriu antes.` });
  for (const op of operacoes.filter((o) => o.semCausa && o.principal)) coerencia.push({ tipo: 'consequência sem causa', frase: op.frase, gravidade: 'dica', mensagem: 'Consequência sem desfecho ou perturbação perto dela.' });
  for (const op of operacoes.filter((o) => o.n === 'N4' && o.principal && o.trajetoria == null && ['obstaculo', 'bloqueio', 'barramento'].includes(o.papel))) coerencia.push({ tipo: 'oposição sem trajetória', frase: op.frase, gravidade: 'dica', mensagem: 'Obstáculo sem um objetivo claro para impedir: diga o que a personagem quer antes.' });
  const mortos = new Map();
  for (const e of evs) {
    if (e.tipo === 'vida' && e.subtipo === 'morte' && e.modo === 'aconteceu' && !e.relatado && e.ordem !== 'antes') {
      const quem = e.lema === 'morrer' || e.lema === 'falecer' ? e.agente : e.alvo;
      if (quem && nomesSeres.has(quem) && !mortos.has(quem)) mortos.set(quem, e.frase);
    }
  }
  for (const e of evs) {
    const m = mortos.get(e.agente);
    if (m != null && e.frase > m && e.modo === 'aconteceu' && !e.relatado && e.ordem === 'agora' && !(e.tipo === 'vida' && ['cura', 'nascimento'].includes(e.subtipo)) && e.tipo !== 'mente') {
      coerencia.push({ tipo: 'morto que age', frase: e.frase, gravidade: 'erro', mensagem: `${e.agente} morreu na frase ${m + 1}, mas aqui ${e.verbo}.` });
      mortos.delete(e.agente);
    }
  }
  const sabe = {};
  for (const [k, lst] of Object.entries(conhecimento)) for (const x of lst) {
    if (x.via !== 'REV' || !x.info) continue;
    const ch = `${k}|${x.info.toLowerCase().slice(0, 40)}`;
    if (sabe[ch] != null) coerencia.push({ tipo: 'revelação repetida', frase: x.frase, gravidade: 'dica', mensagem: `${k} já sabia disso desde a frase ${sabe[ch] + 1}.` });
    else sabe[ch] = x.frase;
  }
  coerencia.push(...ritmo);
  coerencia.sort((a, b) => a.frase - b.frase);

  // ── grafo da história
  const nos = [];
  const arestas = [];
  frases.forEach((f, i) => {
    if (quebras[i]) return;
    nos.push({ id: `f${i}`, camada: 5, rotulo: porFrase[i].c5.sub || porFrase[i].c5.d });
    for (const s of porFrase[i].c4) { arestas.push({ de: `f${i}`, para: `s${s}`, tipo: 'realiza' }); }
    for (const o of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
      arestas.push({ de: `f${i}`, para: `n${o.id}`, tipo: 'opera' });
      if (o.portador && idPorNome.has(o.portador)) arestas.push({ de: `n${o.id}`, para: `e${idPorNome.get(o.portador)}`, tipo: `papel: ${o.papelNome}` });
    }
  });
  for (const s of situacoes) {
    nos.push({ id: `s${s.id}`, camada: 4, rotulo: `${s.tipo} · ${s.descricao}` });
    for (const p of s.participantes) if (idPorNome.has(p)) arestas.push({ de: `s${s.id}`, para: `e${idPorNome.get(p)}`, tipo: 'envolve' });
  }
  for (const e of elementos) nos.push({ id: `e${e.id}`, camada: 3, rotulo: `${e.o} · ${e.nome}` });
  for (const o of operacoes) nos.push({ id: `n${o.id}`, camada: 1, rotulo: `${o.n} ${o.sigla} · ${o.papelNome}` });
  for (const l of ligacoes) arestas.push({ de: `f${l.de}`, para: `f${l.para}`, tipo: l.tipo });

  const contaN = Object.fromEntries(ORDEM_N.map((n) => [n, operacoes.filter((o) => o.n === n && o.principal).length]));
  const contaPapel = {};
  for (const o of operacoes) contaPapel[`${o.n}.${o.papel}`] = (contaPapel[`${o.n}.${o.papel}`] || 0) + 1;
  const contaD = {};
  for (const p of porFrase) if (!quebras[p.indice]) contaD[p.c5.d] = (contaD[p.c5.d] || 0) + 1;
  const contaS = {};
  for (const s of situacoes) contaS[s.tipo] = (contaS[s.tipo] || 0) + 1;
  const contaO = {};
  for (const e of elementos) contaO[e.o] = (contaO[e.o] || 0) + 1;

  return {
    porFrase,
    c1: { operacoes, porPrimitiva: contaN, questoes, trajetorias, conhecimento, tensao, fases, lacunas, arcos, arcosResumo, cenas: cenasC1 },
    c2: { porPapel: contaPapel, pagamentos, actantes, tchekhov },
    c3: { elementos, relacoes, regras, porTipo: contaO, vetados },
    c4: { situacoes, porTipo: contaS, fabula },
    c5: { porFuncao: contaD, estabilidade, focalizadores: [...todosFocos] },
    grafo: { nos, arestas, ligacoes },
    coerencia,
    paragrafos,
    resumo: {
      operacoes: operacoes.filter((o) => o.principal).length, papeis: Object.keys(contaPapel).length, elementos: elementos.length,
      situacoes: situacoes.length, regras: regras.length, relacoes: relacoes.length, questoes: questoes.length, lacunas: lacunas.length,
      climax: fases.climax, avisos: coerencia.length,
    },
  };
}

// ───────────────────────── manipular ─────────────────────────

/** Elementos da cena da frase i, para preencher frases-modelo. */


/** Frases-modelo para inserir um papel (ex.: 'N4.obstaculo') depois da frase i. */


/** Insere um texto depois da frase i (no mesmo parágrafo). */


/** Remove a frase i do texto. */


/** O que a história perde se a frase i sair. */


/**
 * A mesma situação (C4) escrita por outras funções do discurso (C5):
 * prova da independência discursiva e atalho para reescrever.
 */


/** Chaves de todos os papéis (para menus). */

