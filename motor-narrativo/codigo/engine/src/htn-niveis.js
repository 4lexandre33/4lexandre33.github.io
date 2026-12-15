/**
 * Motor narrativo — v4.39 · P06-A: planejamento hierárquico em níveis, com horizonte móvel (seção 55).
 *
 * Níveis: obra → macroera → era → megassaga → saga → volume → arco → subarco → capítulo → cena → sequência → beat →
 * acontecimento. Uma obra não precisa usar todos (um nível pode pular os de meio), mas o filho é sempre mais fundo que o pai.
 * Cada nó tem contrato: objetivos, restrições, dependências, estado, condição de conclusão, alternativas (os métodos
 * que poderiam decompô-lo), relações (pai, filhos) e orçamento (quantos capítulos/cenas/beats cabem nele).
 *
 * Planejamento progressivo: a obra começa só como esboço. Um nó só é decomposto quando um capítulo dentro do horizonte
 * precisa dele; os capítulos dentro do horizonte descem até o acontecimento; o resto fica esboço. Ao avançar, o capítulo
 * concluído é recolhido (fica o resumo) e o próximo entra no horizonte: o custo por capítulo é constante e o número de
 * nós vivos não cresce com a obra.
 *
 * Métodos alternativos: cada tarefa (nível + tipo) tem métodos em ordem de preferência, com pré-condição sobre o estado
 * do mundo. Se a pré-condição falha, ou se a execução de um filho falha, o próximo método é tentado — e o registro guarda
 * qual foi tentado, qual ficou e por quê.
 */

export const NIVEIS_HTN = ['obra', 'macroera', 'era', 'megassaga', 'saga', 'volume', 'arco', 'subarco', 'capitulo', 'cena', 'sequencia', 'beat', 'acontecimento'];
const prof = (n) => NIVEIS_HTN.indexOf(n);
const CAMPOS = ['objetivos', 'restricoes', 'dependencias', 'estado', 'conclusao', 'alternativas', 'orcamento'];
export const ESTADOS_HTN = ['esboco', 'detalhado', 'em_curso', 'concluido', 'falhou', 'recolhido'];

/** Métodos padrão. Cada um: { nome, pre?(mundo, no) → true | 'motivo da recusa', decompor(no, mundo) → [specs de filhos] }. */
const ARCOS = ['treino', 'investigacao', 'luta', 'conversa', 'aliado'];
const CENAS_DO_ARCO = { treino: ['treino', 'conversa', 'treino'], investigacao: ['investigacao', 'percepcao', 'conversa'], luta: ['ameaca', 'luta', 'cura'], conversa: ['conversa', 'proposta', 'decisao'], aliado: ['conversa', 'treino', 'decisao'] };
export function metodosPadrao() {
  const fatias = (no, nivelFilho, tam, tipo = () => null) => { const out = []; const [a, b] = no.faixa; for (let i = a, k = 0; i <= b; i += tam, k++) out.push({ nivel: nivelFilho, faixa: [i, Math.min(b, i + tam - 1)], tipo: tipo(k, i) }); return out; };
  return {
    obra: [{ nome: 'sagas de 100 capítulos', decompor: (no) => fatias(no, 'saga', 100) }],
    saga: [{ nome: 'arcos de 10 capítulos', decompor: (no) => fatias(no, 'arco', 10, (k, i) => ARCOS[Math.floor(i / 10) % ARCOS.length]) }],
    'arco:luta': [
      { nome: 'confronto direto', pre: (m) => (m.protagonistaFerido ? 'o protagonista está ferido' : true), decompor: (no) => fatias(no, 'capitulo', 1, () => 'luta') },
      { nome: 'emboscada com aliado', pre: (m) => (m.aliados > 0 ? true : 'sem aliado para a emboscada'), decompor: (no) => fatias(no, 'capitulo', 1, (k) => (k % 2 ? 'luta' : 'aliado')) },
      { nome: 'recuar, treinar e voltar', decompor: (no) => fatias(no, 'capitulo', 1, (k, i) => (i === no.faixa[1] ? 'luta' : 'treino')) },
    ],
    arco: [{ nome: 'capítulos do tipo do arco', decompor: (no) => fatias(no, 'capitulo', 1, () => no.tipo) }],
    'capitulo:investigacao': [
      { nome: 'seguir pistas', pre: (m) => (m.pistas > 0 ? true : 'nenhuma pista aberta'), decompor: () => ['investigacao', 'percepcao', 'conversa'].map((t) => ({ nivel: 'cena', tipo: t })) },
      { nome: 'interrogar quem sabe', pre: (m) => (m.testemunhas > 0 ? true : 'ninguém que saiba'), decompor: () => ['conversa', 'ameaca', 'decisao'].map((t) => ({ nivel: 'cena', tipo: t })) },
      { nome: 'esperar o próximo movimento', decompor: () => ['treino', 'percepcao', 'conversa'].map((t) => ({ nivel: 'cena', tipo: t })) },
    ],
    capitulo: [{ nome: 'cenas do arco', decompor: (no) => (CENAS_DO_ARCO[no.tipo] || CENAS_DO_ARCO.conversa).map((t) => ({ nivel: 'cena', tipo: t })) }],
    cena: [{ nome: 'objetivo, conflito, desfecho', decompor: (no) => ['objetivo', 'conflito', 'desfecho'].map((t) => ({ nivel: 'sequencia', tipo: `${no.tipo}:${t}` })) }],
    sequencia: [{ nome: 'dois beats', decompor: (no) => ['acao', 'reacao'].map((t) => ({ nivel: 'beat', tipo: `${no.tipo}/${t}` })) }],
    beat: [{ nome: 'um acontecimento', decompor: (no) => [{ nivel: 'acontecimento', tipo: no.tipo }] }],
  };
}
const CONCLUSAO = { obra: 'todas as sagas concluídas', saga: 'todos os arcos concluídos', arco: 'o objetivo do arco resolvido', capitulo: 'todas as cenas concluídas', cena: 'o desfecho registrado', sequencia: 'os beats aconteceram', beat: 'o acontecimento confirmado no núcleo', acontecimento: 'evento confirmado' };

export function criarPlanejadorHTN({ capitulos, horizonte = 3, metodos = metodosPadrao(), mundo = () => ({}) } = {}) {
  let seq = 0; const nos = new Map(); const registro = []; const custo = { decomposicoes: 0, porPasso: [], maxPasso: 0, minPasso: Infinity };
  const REG_MAX = 2000; const anotar = (r) => { registro.push(r); if (registro.length > 2 * REG_MAX) registro.splice(0, registro.length - REG_MAX); }; // o registro guarda os últimos (custo e memória constantes)
  function criar(spec, pai) {
    const no = { id: `${spec.nivel}#${++seq}`, nivel: spec.nivel, tipo: spec.tipo ?? null, faixa: spec.faixa ?? pai?.faixa ?? null, pai: pai?.id ?? null, filhos: [],
      objetivos: [spec.objetivo || `${spec.nivel}${spec.tipo ? ' de ' + spec.tipo : ''}${spec.faixa ? ` (caps. ${spec.faixa[0]}–${spec.faixa[1]})` : ''}`],
      restricoes: [...(pai?.restricoes || []).filter((r) => r.herda), ...(spec.restricoes || [])], dependencias: [], estado: 'esboco',
      conclusao: CONCLUSAO[spec.nivel] || 'filhos concluídos', alternativas: spec.nivel === 'acontecimento' ? ['primitivo: realizado no núcleo'] : (metodos[`${spec.nivel}:${spec.tipo}`] || metodos[spec.nivel] || []).map((m) => m.nome), metodo: null,
      orcamento: spec.faixa ? { capitulos: spec.faixa[1] - spec.faixa[0] + 1 } : spec.nivel === 'capitulo' ? { cenas: 3 } : spec.nivel === 'cena' ? { sequencias: 3 } : spec.nivel === 'sequencia' ? { beats: 2 } : { acontecimentos: 1 } };
    if (no.nivel === 'capitulo') no.orcamento = { capitulos: 1, cenas: 3 };
    nos.set(no.id, no); if (pai) { pai.filhos.push(no.id); const irmao = pai.filhos.length > 1 ? pai.filhos[pai.filhos.length - 2] : null; if (irmao) no.dependencias.push(irmao); } // ordem: depende do irmão anterior
    return no;
  }
  const raiz = criar({ nivel: 'obra', faixa: [1, capitulos], objetivo: `obra de ${capitulos} capítulos`, restricoes: [{ texto: 'a promessa central se paga até o fim', herda: true }] }, null);

  /** Decompõe um nó pelo primeiro método cuja pré-condição vale; registra as recusas. `pular` = métodos já tentados. */
  function decompor(no, pular = []) {
    const ms = metodos[`${no.nivel}:${no.tipo}`] || metodos[no.nivel]; if (!ms || no.filhos.length || no.estado === 'recolhido' || no.estado === 'concluido') return no.filhos; // o passado não se replaneja
    const m0 = mundo(no);
    for (const m of ms) {
      if (pular.includes(m.nome)) continue;
      const p = m.pre ? m.pre(m0, no) : true;
      if (p !== true) { anotar({ no: no.id, nivel: no.nivel, tipo: no.tipo, metodo: m.nome, resultado: 'recusado', motivo: String(p) }); continue; }
      no.metodo = m.nome; no.estado = 'detalhado'; custo.decomposicoes++;
      for (const s of m.decompor(no, m0)) criar(s, no);
      anotar({ no: no.id, nivel: no.nivel, tipo: no.tipo, metodo: m.nome, resultado: 'escolhido', motivo: pular.length ? `depois de falhar: ${pular.join(', ')}` : 'primeiro método válido' });
      return no.filhos;
    }
    no.estado = 'falhou'; anotar({ no: no.id, nivel: no.nivel, tipo: no.tipo, metodo: null, resultado: 'sem método', motivo: 'todas as alternativas recusadas' }); return [];
  }
  /** O capítulo n, decompondo só o caminho da raiz até ele. */
  function capitulo(n) {
    let no = raiz;
    while (no.nivel !== 'capitulo') { // filhos em ordem de faixa: busca binária (a obra pode ter mil sagas)
      const fs = decompor(no); let lo = 0, hi = fs.length - 1, ach = null;
      while (lo <= hi) { const mid = (lo + hi) >> 1; const f = nos.get(fs[mid]); if (!f?.faixa) { ach = fs.map((id) => nos.get(id)).find((g) => g.faixa && g.faixa[0] <= n && n <= g.faixa[1]); break; } if (n < f.faixa[0]) hi = mid - 1; else if (n > f.faixa[1]) lo = mid + 1; else { ach = f; break; } }
      if (!ach && no.estado === 'recolhido') return no; // o caminho já foi recolhido: devolve o resumo mais fundo
      no = ach; if (!no) return null; }
    return no;
  }
  /** Detalha um capítulo até o acontecimento. */
  function detalhar(cap) { const fila = [cap]; while (fila.length) { const x = fila.shift(); if (x.nivel === 'acontecimento') continue; fila.push(...decompor(x).map((id) => nos.get(id))); } }
  /** Recolhe a subárvore de um capítulo concluído: fica o nó do capítulo com o resumo; cenas, sequências e beats saem. */
  function recolher(cap) {
    const resumo = { cenas: 0, beats: 0, metodo: cap.metodo }; const fila = [...cap.filhos];
    while (fila.length) { const id = fila.pop(); const x = nos.get(id); if (!x) continue; if (x.nivel === 'cena') resumo.cenas++; if (x.nivel === 'beat') resumo.beats++; fila.push(...x.filhos); nos.delete(id); }
    cap.filhos = []; cap.estado = 'recolhido'; cap.resumo = resumo;
    // sobe: arco/saga cujos capítulos já foram todos recolhidos também se recolhe
    for (let p = nos.get(cap.pai); p && p.nivel !== 'obra'; p = nos.get(p.pai)) { if (!p.filhos.every((id) => ['recolhido', 'concluido'].includes(nos.get(id)?.estado))) break; const soma = { filhos: p.filhos.length, cenas: 0, beats: 0 }; for (const id of p.filhos) { const f = nos.get(id); soma.cenas += f?.resumo?.cenas || 0; soma.beats += f?.resumo?.beats || 0; nos.delete(id); } p.resumo = soma; p.filhos = []; p.estado = 'recolhido'; }
  }
  let atual = 1;
  function janela() { for (let n = atual; n < atual + horizonte && n <= capitulos; n++) { const c = capitulo(n); if (c && !c.filhos.length && c.estado !== 'recolhido') detalhar(c); } }
  /** Fecha o capítulo atual e move o horizonte. Devolve quanto custou (decomposições) este passo. */
  function avancar() {
    const d0 = custo.decomposicoes; const c = capitulo(atual); if (c) { c.estado = 'concluido'; recolher(c); }
    atual++; janela(); const passo = custo.decomposicoes - d0; custo.maxPasso = Math.max(custo.maxPasso, passo); custo.minPasso = Math.min(custo.minPasso, passo); if (custo.porPasso.length < 200) custo.porPasso.push(passo); return passo;
  }
  /** P06-A-03: a execução de um nó falhou (ex.: a cena não pôde acontecer) — o pai tenta o próximo método. */
  function falhar(id, motivo) {
    const no = nos.get(id); if (!no) return null; const pai = nos.get(no.pai); if (!pai) return null;
    anotar({ no: pai.id, nivel: pai.nivel, tipo: pai.tipo, metodo: pai.metodo, resultado: 'falhou na execução', motivo: `${no.nivel} ${no.tipo ?? ''}: ${motivo}`.trim() });
    const tentados = registro.filter((r) => r.no === pai.id && ['escolhido', 'falhou na execução'].includes(r.resultado)).map((r) => r.metodo).filter(Boolean);
    const apagar = (x) => { for (const f of x.filhos) { apagar(nos.get(f)); nos.delete(f); } x.filhos = []; }; apagar(pai);
    pai.estado = 'esboco'; decompor(pai, [...new Set(tentados)]);
    if (pai.nivel === 'capitulo' || pai.nivel === 'arco') for (const f of pai.filhos.map((x) => nos.get(x))) if (f.nivel === 'capitulo' && f.faixa[0] < atual + horizonte) detalhar(f); else if (f.nivel !== 'capitulo') detalhar(pai);
    return pai;
  }
  janela();
  return { raiz, nos, registro, custo, capitulo, avancar, falhar, get atual() { return atual; }, vivos: () => nos.size,
    detalhados: () => [...nos.values()].filter((x) => x.nivel === 'capitulo' && x.filhos.length).map((x) => x.faixa[0]).sort((a, b) => a - b),
    arvore: (id = raiz.id) => { const x = nos.get(id); return x ? { ...x, filhos: x.filhos.map((f) => planejadorArvore(nos, f)) } : null; } };
}
const planejadorArvore = (nos, id) => { const x = nos.get(id); return x ? { ...x, filhos: x.filhos.map((f) => planejadorArvore(nos, f)) } : null; };

/** P06-A-01 · validador: contrato completo em cada nó; filho mais fundo que o pai; orçamento dos filhos cabe no pai;
 * dependências existem; faixas dos filhos dentro da do pai e sem sobreposição; estado conhecido. */
export function validarPlanoHTN(nos) {
  const erros = [];
  for (const x of nos.values()) {
    for (const c of CAMPOS) if (x[c] == null || (Array.isArray(x[c]) && ['objetivos', 'alternativas'].includes(c) && !x[c].length)) erros.push(`${x.id}: falta ${c}`);
    if (!ESTADOS_HTN.includes(x.estado)) erros.push(`${x.id}: estado desconhecido ${x.estado}`);
    if (prof(x.nivel) < 0) erros.push(`${x.id}: nível desconhecido ${x.nivel}`);
    for (const d of x.dependencias || []) if (!nos.has(d)) erros.push(`${x.id}: depende de ${d}, que não existe`);
    const p = x.pai ? nos.get(x.pai) : null;
    if (x.pai && !p) erros.push(`${x.id}: pai ${x.pai} não existe`);
    if (p) {
      if (prof(x.nivel) <= prof(p.nivel)) erros.push(`${x.id}: ${x.nivel} não pode ficar abaixo de ${p.nivel}`);
      if (x.faixa && p.faixa && (x.faixa[0] < p.faixa[0] || x.faixa[1] > p.faixa[1])) erros.push(`${x.id}: faixa ${x.faixa} fora da do pai ${p.faixa}`);
    }
    const fs = (x.filhos || []).map((id) => nos.get(id)).filter(Boolean);
    const soma = fs.reduce((s, f) => s + (f.orcamento?.capitulos || 0), 0); if (x.orcamento?.capitulos != null && fs.some((f) => f.orcamento?.capitulos) && soma > x.orcamento.capitulos) erros.push(`${x.id}: filhos pedem ${soma} capítulos, o orçamento é ${x.orcamento.capitulos}`);
    const fx = fs.filter((f) => f.faixa).sort((a, b) => a.faixa[0] - b.faixa[0]); for (let i = 1; i < fx.length; i++) if (fx[i].faixa[0] <= fx[i - 1].faixa[1] && prof(fx[i].nivel) <= prof('capitulo')) erros.push(`${x.id}: filhos ${fx[i - 1].id} e ${fx[i].id} se sobrepõem`);
  }
  return erros;
}
