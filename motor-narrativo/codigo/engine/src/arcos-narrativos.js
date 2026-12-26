/**
 * Motor narrativo — v4.71 · P07-A-01: arcos narrativos simultâneos, de vários tipos e escalas (seções 62 e 63).
 *
 * Um arco é uma linha de trama com identidade estável: nasce de um objetivo de médio ou longo prazo (do protagonista,
 * de um antagonista, de um aliado, de um livro da saga) e vive enquanto ele vive. O registro não inventa arcos: ele lê
 * a árvore de objetivos que a simulação já mantém, e dá a cada linha de trama
 *  - tipo: pessoal, relacional, investigativo, político, ação, progressão ou ameaça (pelo que o objetivo diz, pelo tipo
 *    dele e, nos arcos da saga, pelo desejo que ele serve — nada de chaves do elenco do piloto);
 *  - nível: subarco, arco ou volume (pela escala do objetivo e por ele ter ou não arcos filhos);
 *  - estado: ativo, adormecido (sem avançar há `limiteAdormecido` capítulos), resolvido ou encerrado sem sucesso
 *    (frustrado, abandonado, impossível…), com a causa de cada mudança;
 *  - fase (v4.73 · P07-A-02, seção 63): as onze fases do ciclo de vida, e cada transição só acontece quando a condição
 *    narrativa vale, nunca por posição de capítulo (veja TRANSICOES). Reversões, crises múltiplas, resoluções parciais
 *    (um arco filho resolvido) e interrupções (abandono, substituição) ficam contadas no arco;
 *  - depois do clímax o arco continua observado: consequência, resolução (quando não sobra arco filho aberto) e novo
 *    equilíbrio (quando o dono já persegue outra coisa, ou a história ficou quieta em torno dele).
 * Por capítulo, o registro sabe quantos arcos e quais tipos estavam ativos ao mesmo tempo, e qual arco a história está
 * seguindo (o que se moveu por último): é a fase dele que dá a tensão-alvo do diretor (faseParaRitmo).
 *
 * Arcos encerrados guardam só o essencial (o histórico de fases vai junto quando o arco fecha). Sem estado de módulo.
 */
import { exporEstado } from './serializacao.js';

export const TIPOS_ARCO = ['pessoal', 'relacional', 'investigativo', 'politico', 'acao', 'progressao', 'ameaca'];
export const NIVEIS_ARCO = ['subarco', 'arco', 'volume'];
export const FASES_ARCO = ['estabelecimento', 'incidente', 'comprometimento', 'desenvolvimento', 'complicacao', 'escalada', 'crise', 'climax', 'consequencia', 'resolucao', 'novoEquilibrio'];
/** Condição de cada transição (o que tem de valer no capítulo para a fase mudar). Documentação e teste leem daqui. */
export const TRANSICOES = {
  incidente: 'o arco entra em jogo: vira foco do capítulo, recebe a primeira tentativa, ganha ou perde um arco filho, ou o objetivo muda de estado',
  comprometimento: 'o dono age pelo objetivo (primeira tentativa: o objetivo passa a "em andamento")',
  desenvolvimento: 'uma tentativa dá certo (sim, sim mas) ou um arco filho se resolve; vindo de complicação, escalada ou crise, é uma reversão',
  complicacao: 'uma tentativa falha (não), um arco filho fracassa, ou o objetivo fica suspenso',
  escalada: 'o fracasso piora: "não, e pior", duas falhas acumuladas, ou o custo passa de 3/4 do valor',
  crise: 'em escalada, tudo fica em jogo: prazo a 2 capítulos ou menos, custo igual ao valor, três falhas, ou um novo "não, e pior"',
  climax: 'o objetivo chega a um desfecho decisivo (concluído, cumprido por outro, frustrado, impossível)',
  consequencia: 'o capítulo seguinte ao clímax',
  resolucao: 'depois da consequência, nenhum arco filho continua aberto',
  novoEquilibrio: 'depois da resolução, o dono já tem outro arco aberto depois do clímax, ou três capítulos passaram sem o arco se mover',
};
// quanto cada fase pede de tensão (0..1, escala dentro da faixa do diretor)
export const TENSAO_FASE = { estabelecimento: 0.12, incidente: 0.34, comprometimento: 0.42, desenvolvimento: 0.5, complicacao: 0.64, escalada: 0.76, crise: 0.9, climax: 1, consequencia: 0.5, resolucao: 0.3, novoEquilibrio: 0.16 };
const IFASE = Object.fromEntries(FASES_ARCO.map((f, i) => [f, i]));
const POSITIVOS = new Set(['sim', 'simMas']), NEGATIVOS = new Set(['nao', 'naoEPior']);

// o que o objetivo diz → tipo do arco (verbos e nomes do português; a ordem decide os casos ambíguos)
const PISTAS_TIPO = [
  ['investigativo', /\b(descobrir|investigar|desvendar|entender (?:quem|o que|por que|como)|achar (?:quem|o culpado)|saber (?:quem|a verdade)|revelar|solucionar|rastrear|encontrar (?:a|o|os|as) [^,]*?(?:secret|escondid|perdid|desaparecid|entrada|passagem|paradeiro))/],
  ['politico', /\b(conselho|cl[ãa]|trono|reino|poder sobre|governar|liderar|derrubar|expor|eleger|alian[çc]a pol[ií]tica|controlar o|tomar o controle|herdeiro e, com ele)\b/],
  ['relacional', /\b(confian[çc]a de|conquistar|reconciliar|aproximar|perdoar (?:a|o)\b|trazer .+ para o lado|para o lado (?:dele|dela)|amizade|casar|reatar|ganhar o respeito)\b/],
  ['progressao', /\b(dominar|treinar|aprender (?!a confiar|a perdoar|a aceitar)|aperfei[çc]oar|ficar mais forte|despertar|t[ée]cnica)\b/],
  ['pessoal', /\b(aprender a (?:confiar|perdoar|aceitar|amar)|superar|aceitar|perdoar a si|encontrar (?:o|um) (?:sentido|lugar)|ser livre|mudar de vida)\b/],
  ['acao', /\b(sobreviver|proteger|deter|vencer|conter|limpar|derrotar|salvar|resgatar|fugir|defender|acabar com|impedir|matar)\b/],
];
// arcos da saga dizem a que desejo servem (16 desejos básicos): desejo → tipo, quando o texto não decide
const DESEJO_TIPO = { curiosidade: 'investigativo', poder: 'politico', status: 'politico', ordem: 'politico', familia: 'relacional', romance: 'relacional', aceitacao: 'relacional', contato: 'relacional', honra: 'pessoal', idealismo: 'pessoal', independencia: 'pessoal', tranquilidade: 'pessoal', vinganca: 'acao', atividade: 'acao', poupanca: 'progressao', alimentacao: 'acao' };

/** Tipo de arco de um objetivo: pelo texto, pelo tipo (necessidade → pessoal, ameaça → ameaça) e pelo desejo. */
export function tipoDeArco(g) {
  if (!g) return 'pessoal';
  if (g.tipo === 'ameaca') return 'ameaca';
  const d = String(g.descricao || '').toLowerCase();
  if (g.tipo === 'necessidade') return /\b(descobrir|saber)\b/.test(d) ? 'investigativo' : 'pessoal';
  for (const [t, re] of PISTAS_TIPO) if (re.test(d)) return t;
  return DESEJO_TIPO[g.desejo] || 'pessoal';
}

const FINAIS = { concluido: 'resolvido', cumpridoPorOutro: 'resolvido', frustrado: 'frustrado', abandonado: 'abandonado', impossivel: 'impossivel', substituido: 'substituido', expirado: 'abandonado', alterado: 'substituido' };
const DECISIVOS = new Set(['concluido', 'cumpridoPorOutro', 'frustrado', 'impossivel']); // abandono e substituição interrompem: sem clímax

/**
 * @param nomeDe (id) → nome, para exportar
 * @param limiteAdormecido capítulos sem avanço até o arco ativo virar adormecido
 */
export function criarArcos({ nomeDe = (x) => x, limiteAdormecido = 8 } = {}) {
  const arcos = new Map(); // id do objetivo → arco
  const abertos = new Set(); // ids dos arcos não encerrados (os que o capítulo examina)
  const pos = new Set(); // ids dos arcos encerrados com clímax, ainda em consequência ou resolução
  const CO = { capitulos: 0, maxSimultaneos: 0, maxTiposSimultaneos: 0, somaSimultaneos: 0, coocorrencia: {}, primeiroComTodos: null, ultimos: [] };
  const RIT = { observado: 0, plano: {} }; // fase que o ritmo usou para cada capítulo (a do arco seguido antes dele)
  const mudar = (a, campo, para, cap, causa) => { if (a[campo] === para) return false; (a.historico ||= []).push({ cap, campo, de: a[campo], para, causa }); a[campo] = para; if (campo === 'fase') a.movidoEm = cap; return true; };
  const marcar = (a, ev, cap, causa) => { (a.historico ||= []).push({ cap, campo: 'evento', de: null, para: ev, causa }); (a.eventos ||= {})[ev] = (a.eventos[ev] || 0) + 1; a.movidoEm = cap; };
  const fase = (a, para, cap, causa) => mudar(a, 'fase', para, cap, causa);

  /** Arco a que pertence um objetivo: ele mesmo, ou o primeiro ancestral médio ou longo (as tarefas curtas servem a um arco). */
  function raiz(idObjetivo, O) { let g = O.porId(idObjetivo), n = 0; while (g && g.escala === 'curto' && g.pai && n++ < 20) g = O.porId(g.pai); return g && g.escala !== 'curto' && arcos.has(g.id) ? g.id : null; }
  /** v4.74 · P07-A-03: pergunta de um arco ainda aberto (ativo ou adormecido) não vence por prazo — o arco a leva consigo. */
  const arcoDaPergunta = (q, O) => (q.arco ? raiz(q.arco, O) : null); // o arco foi decidido quando a pergunta nasceu (não depende do que ainda está na memória)
  function preserva(q, O) { const r = arcoDaPergunta(q, O); return r != null && abertos.has(r); }

  /** Lê os objetivos depois do capítulo `cap`. focoId: objetivo que o capítulo perseguiu (o arco do capítulo). questoes: as perguntas do leitor. */
  function observar(cap, O, { focoId = null, questoes = [] } = {}) {
    const temFilho = new Set(); for (const g of O.lista) if (g.escala !== 'curto' && g.pai) temFilho.add(g.pai);
    const filhos = new Map(); // desfechos dos arcos filhos neste capítulo, por pai
    const novos = new Set();
    for (const g of O.lista) {
      if (g.escala === 'curto') continue;
      let a = arcos.get(g.id);
      if (!a) {
        if (FINAIS[g.estado] && arcos.size && (g.atualizadoEm ?? g.criadoEm) < cap - 1) continue; // encerrado antes do registro existir: não é arco desta leitura
        a = { id: 'arco:' + g.id, objetivo: g.id, tipo: tipoDeArco(g), nivel: null, titulo: g.descricao, dono: g.dono, pai: g.pai ? 'arco:' + g.pai : null, abertoEm: g.criadoEm ?? cap, ultimoAvanco: g.criadoEm ?? cap, movidoEm: g.criadoEm ?? cap, avancos: 0, estado: 'ativo', fase: 'estabelecimento', eventos: {}, historico: [{ cap: g.criadoEm ?? cap, campo: 'estado', de: null, para: 'ativo', causa: 'objetivo assumido' }] };
        arcos.set(g.id, a); abertos.add(g.id); novos.add(g.id);
        if (g.pai) { const f = filhos.get(g.pai) || filhos.set(g.pai, { novo: 0, bom: 0, mau: 0 }).get(g.pai); f.novo++; }
      }
      if (!abertos.has(g.id)) continue;
      a.nivel = temFilho.has(g.id) ? (g.escala === 'longo' ? 'volume' : 'arco') : g.escala === 'longo' ? 'arco' : 'subarco';
      const tent = (g.tentativas || []).filter((t) => t.cap === cap); const mudouEstado = g.atualizadoEm === cap && g.estado !== a.estadoObjetivo;
      const avancou = g.id === focoId || tent.length > 0 || mudouEstado;
      a.estadoObjetivo = g.estado; a.g = g;
      if (avancou) { a.ultimoAvanco = cap; a.avancos++; }
      a.tent = tent; a.avancou = avancou; a.mudouEstado = mudouEstado;
      if (FINAIS[g.estado] && g.pai) { const f = filhos.get(g.pai) || filhos.set(g.pai, { novo: 0, bom: 0, mau: 0 }).get(g.pai); if (FINAIS[g.estado] === 'resolvido') f.bom++; else f.mau++; }
    }
    // perguntas abertas de cada arco (as das cenas e pendências dos objetivos dele e das tarefas curtas que o servem)
    const abertasDoArco = new Map();
    for (const q of questoes) { if (q.desfecho || !q.arco) continue; const r = arcoDaPergunta(q, O); if (r == null) continue; (abertasDoArco.get(r) || abertasDoArco.set(r, []).get(r)).push(q); }
    /* MN-L07: as perguntas de cada arco já saem na ordem de `questoes` — sem refiltrar a lista inteira por arco aberto */
    for (const id of abertos) { const a = arcos.get(id); a.perguntas = (abertasDoArco.get(id) || []).map((q) => ({ id: q.id, pergunta: q.pergunta, desde: q.cap, origem: q.origem })); }
    const fechadas = []; // perguntas que o desfecho do arco responde (quem chama fecha)
    for (const id of [...abertos]) {
      const a = arcos.get(id); const g = a.g; if (!g) continue; const fl = filhos.get(id) || { novo: 0, bom: 0, mau: 0 }; const tent = a.tent || [];
      const faseAntes = a.fase;
      delete a.g; const p0 = () => IFASE[a.fase];
      // 1. entrar em jogo e comprometer-se
      const interrompe = FINAIS[g.estado] && !DECISIVOS.has(g.estado); // ser abandonado ou substituído não é entrar em jogo
      if (a.fase === 'estabelecimento' && !interrompe && (a.avancou || fl.novo || fl.bom || fl.mau)) fase(a, 'incidente', cap, a.avancou ? (tent.length ? 'primeira tentativa' : id === focoId ? 'virou foco do capítulo' : 'o objetivo mudou de estado') : 'um arco filho entrou em jogo');
      if (a.fase === 'incidente' && (tent.length || g.estado === 'andamento')) fase(a, 'comprometimento', cap, 'o dono agiu pelo objetivo');
      // 2. desfecho: clímax ou interrupção
      if (FINAIS[g.estado]) {
        if (DECISIVOS.has(g.estado)) { fase(a, 'climax', cap, 'desfecho decisivo: ' + g.estado); pos.add(id); for (const q of a.perguntas || []) fechadas.push({ questao: q.id, desfecho: FINAIS[g.estado] === 'resolvido' ? 'resolvida' : 'perdida', arco: a.id }); }
        else marcar(a, 'interrupcao', cap, 'objetivo ' + g.estado);
        delete a.pausa;
        mudar(a, 'estado', FINAIS[g.estado], cap, 'objetivo ' + g.estado); a.fechadoEm = cap; abertos.delete(id); delete a.estadoObjetivo; delete a.tent; continue;
      }
      // 3. sorte e azar do capítulo (só depois do comprometimento)
      if (p0() >= IFASE.comprometimento) {
        const bons = tent.filter((t) => POSITIVOS.has(t.resultado)).length + fl.bom, maus = tent.filter((t) => NEGATIVOS.has(t.resultado)).length + fl.mau;
        const pior = tent.some((t) => t.resultado === 'naoEPior');
        if (fl.bom) marcar(a, 'resolucaoParcial', cap, `arco filho resolvido (${fl.bom})`);
        if (maus > bons || (maus && !bons) || (g.estado === 'suspenso' && a.mudouEstado)) {
          const custo = (g.custo || 0) / Math.max(1, g.valor || 1);
          const grave = pior || (g.falhas || 0) >= 2 || custo > 0.75;
          const emJogo = (g.prazo && g.prazo - cap <= 2) || custo >= 1 || (g.falhas || 0) >= 3 || (pior && a.fase === 'escalada');
          if (a.fase === 'escalada' && emJogo) { fase(a, 'crise', cap, pior ? 'novo "não, e pior" em escalada' : (g.prazo && g.prazo - cap <= 2) ? 'prazo a ' + (g.prazo - cap) + ' capítulo(s)' : custo >= 1 ? 'o custo já iguala o valor' : 'três falhas'); marcar(a, 'crise', cap, 'crise nº ' + ((a.eventos.crise || 0) + 1)); }
          else if (p0() < IFASE.escalada && grave) fase(a, 'escalada', cap, pior ? 'não, e pior' : (g.falhas || 0) >= 2 ? `${g.falhas} falhas acumuladas` : 'custo passou de 3/4 do valor');
          else if (p0() < IFASE.complicacao) fase(a, 'complicacao', cap, g.estado === 'suspenso' && !maus ? 'objetivo suspenso' : fl.mau && !tent.length ? 'arco filho fracassou' : 'tentativa falhou');
        } else if (bons) {
          if (p0() >= IFASE.complicacao) { const de = a.fase; fase(a, 'desenvolvimento', cap, `reversão: ${tent.length ? 'tentativa deu certo' : 'arco filho resolvido'} em ${de}`); marcar(a, 'reversao', cap, 'de ' + de); }
          else if (a.fase === 'comprometimento') fase(a, 'desenvolvimento', cap, tent.length ? 'tentativa deu certo' : 'arco filho resolvido');
        }
      }
      delete a.tent;
      const pausar = (causa) => { if (mudar(a, 'estado', 'adormecido', cap, causa)) a.pausa = { desde: cap, fase: a.fase, perguntas: (a.perguntas || []).map((q) => q.id), estadoObjetivo: g.estado, ultimo: [...(a.historico || [])].reverse().find((h) => h.campo === 'fase') ?? null }; };
      if (g.estado === 'suspenso') pausar('objetivo suspenso');
      else if (cap - a.ultimoAvanco >= limiteAdormecido) pausar(`sem avanço há ${cap - a.ultimoAvanco} capítulos`);
      else if (a.estado === 'adormecido') {
        mudar(a, 'estado', 'ativo', cap, a.avancou ? 'retomado' : 'objetivo retomado'); marcar(a, 'retomada', cap, 'voltou a se mover');
        // volta com o que tinha: a fase em que parou e as perguntas que deixou abertas
        const P0 = a.pausa; if (P0) { const ainda = new Set((abertasDoArco.get(id) || []).map((q) => q.id)); (a.retomadas ||= []).push({ desde: P0.desde, em: cap, duracao: cap - P0.desde, fase: P0.fase, faseAoVoltar: faseAntes, faseMantida: faseAntes === P0.fase, perguntas: P0.perguntas.length, preservadas: P0.perguntas.filter((x) => ainda.has(x)).length, ...(() => { const r = { respondidas: 0, perdidas: 0 }; for (const x of P0.perguntas) { if (ainda.has(x)) continue; const q = questoes.find((y) => y.id === x); if (q && q.desfecho === 'abandonada') r.perdidas++; else r.respondidas++; } return r; })(), estadoObjetivo: P0.estadoObjetivo }); delete a.pausa; }
      }
    }
    // 4. depois do clímax: consequência, resolução, novo equilíbrio
    for (const id of [...pos]) {
      const a = arcos.get(id); if (a.fechadoEm >= cap) continue;
      if (a.fase === 'climax') { fase(a, 'consequencia', cap, 'capítulo seguinte ao clímax'); continue; }
      const filhosAbertos = [...abertos].some((x) => arcos.get(x).pai === a.id);
      if (a.fase === 'consequencia' && !filhosAbertos) { fase(a, 'resolucao', cap, 'nenhum arco filho continua aberto'); continue; }
      if (a.fase === 'resolucao') {
        const outro = [...abertos].some((x) => { const b = arcos.get(x); return b.dono === a.dono && b.abertoEm >= a.fechadoEm; });
        if (outro || cap - a.movidoEm >= 3) { fase(a, 'novoEquilibrio', cap, outro ? 'o dono já persegue outra coisa' : 'três capítulos sem o arco se mover'); pos.delete(id); }
      }
    }
    // simultaneidade: quantos arcos e quais tipos estavam ativos neste capítulo
    const ativos = [...abertos].map((id) => arcos.get(id)).filter((a) => a.estado === 'ativo');
    const tipos = [...new Set(ativos.map((a) => a.tipo))].sort();
    CO.capitulos++; CO.somaSimultaneos += ativos.length; CO.maxSimultaneos = Math.max(CO.maxSimultaneos, ativos.length); CO.maxTiposSimultaneos = Math.max(CO.maxTiposSimultaneos, tipos.length);
    for (const t of tipos) CO.coocorrencia[t] = (CO.coocorrencia[t] || 0) + 1;
    if (CO.primeiroComTodos == null && ['pessoal', 'relacional', 'investigativo', 'politico'].every((t) => tipos.includes(t))) CO.primeiroComTodos = cap;
    CO.ultimos.push({ cap, ativos: ativos.length, tipos }); if (CO.ultimos.length > 12) CO.ultimos.shift();
    RIT.observado = cap;
    return { cap, ativos: ativos.map((a) => a.id), tipos, fechadas };
  }

  /** O arco que a história está seguindo: entre os ativos e os em consequência, o que se moveu por último (desempate: fase mais adiantada, nível maior). */
  const NV = { subarco: 0, arco: 1, volume: 2 };
  function seguido() {
    let m = null;
    for (const id of [...abertos, ...pos]) { const a = arcos.get(id); if (a.estado === 'adormecido') continue;
      if (!m || a.movidoEm > m.movidoEm || (a.movidoEm === m.movidoEm && (IFASE[a.fase] > IFASE[m.fase] || (IFASE[a.fase] === IFASE[m.fase] && (NV[a.nivel] ?? 0) > (NV[m.nivel] ?? 0))))) m = a; }
    return m;
  }
  /**
   * Fase que o ritmo usa no capítulo `cap`: a do arco seguido ao fim do capítulo anterior (o capítulo ainda não foi
   * escrito, então só o que já aconteceu decide). Fica guardada, para a medição do capítulo usar a mesma.
   */
  function faseParaRitmo(cap) {
    if (RIT.plano[cap]) return RIT.plano[cap];
    if (cap <= RIT.observado) return null; // capítulo já observado sem plano (obra retomada de versão anterior)
    const a = seguido(); if (!a) return null;
    const r = { arco: a.id, fase: a.fase, nivel: a.nivel, tipo: a.tipo, tensao: TENSAO_FASE[a.fase] };
    RIT.plano[cap] = r; for (const k of Object.keys(RIT.plano)) if (+k < cap - 6) delete RIT.plano[k];
    return r;
  }

  const vista = (a) => ({ id: a.id, tipo: a.tipo, nivel: a.nivel, titulo: a.titulo, dono: nomeDe(a.dono), pai: a.pai, estado: a.estado, fase: a.fase, abertoEm: a.abertoEm, fechadoEm: a.fechadoEm ?? null, avancos: a.avancos, ultimoAvanco: a.ultimoAvanco, eventos: { ...a.eventos }, pergunta: `${nomeDe(a.dono)} vai conseguir ${a.titulo}?`, perguntas: (a.perguntas || []).map((q) => ({ ...q })), pausa: a.pausa ? { ...a.pausa, perguntas: [...a.pausa.perguntas], ultimo: a.pausa.ultimo ? { ...a.pausa.ultimo } : null } : null, retomadas: (a.retomadas || []).map((r) => ({ ...r })), historico: (a.historico || []).map((h) => ({ ...h })) });
  /* MN-L07: só os arcos, para os paralelos a cada capítulo. Arco fora de `abertos` e de `pos` não muda mais: a vista
     dele é guardada (refeita se o nome do dono mudar) em vez de copiada de novo todo capítulo. */
  const cacheVista = new Map();
  function exportarArcos() { const out = []; for (const a of arcos.values()) { if (abertos.has(a.objetivo) || pos.has(a.objetivo)) { cacheVista.delete(a.id); out.push(vista(a)); continue; }
    const nome = nomeDe(a.dono); const c = cacheVista.get(a.id); if (c && c.nome === nome) { out.push(c.v); continue; } const v = vista(a); cacheVista.set(a.id, { nome, v }); out.push(v); } return out; }
  function exportar() {
    const L = [...arcos.values()];
    return { total: L.length, abertos: abertos.size, porTipo: Object.fromEntries(TIPOS_ARCO.map((t) => [t, L.filter((a) => a.tipo === t).length])), porNivel: Object.fromEntries(NIVEIS_ARCO.map((n) => [n, L.filter((a) => a.nivel === n).length])),
      porEstado: L.reduce((o, a) => ((o[a.estado] = (o[a.estado] || 0) + 1), o), {}), porFase: L.reduce((o, a) => ((o[a.fase] = (o[a.fase] || 0) + 1), o), {}),
      eventos: L.reduce((o, a) => { for (const [k, v] of Object.entries(a.eventos || {})) o[k] = (o[k] || 0) + v; return o; }, {}), ritmo: Object.entries(RIT.plano).map(([cap, r]) => ({ cap: +cap, ...r })), simultaneidade: { capitulos: CO.capitulos, media: CO.capitulos ? +(CO.somaSimultaneos / CO.capitulos).toFixed(2) : 0, maximo: CO.maxSimultaneos, maxTipos: CO.maxTiposSimultaneos, capitulosComTipo: { ...CO.coocorrencia }, primeiroComPessoalRelacionalInvestigativoPolitico: CO.primeiroComTodos, ultimos: CO.ultimos.map((x) => ({ ...x, tipos: [...x.tipos] })) },
      arcos: L.map(vista) };
  }
  /** v4.79 · P07-D-01: os arcos ativos agora (objetivo, fase, nível), para o modelo do leitor. */
  const resumoAtivos = () => [...abertos].map((id) => arcos.get(id)).filter((a) => a.estado === 'ativo').map((a) => ({ objetivo: a.objetivo, fase: a.fase, nivel: a.nivel }));
  /** v4.75 · P07-B-01: o que os arcos fizeram no capítulo `cap` (para as dimensões do diretor). */
  function doCapitulo(cap) {
    const r = { ativos: 0, crise: 0, escalada: 0, reversoes: 0, avancos: 0, parciais: 0, resolvidos: 0, frustrados: 0, climax: 0, movidos: [], niveis: {} };
    for (const id of abertos) { const a = arcos.get(id); if (a.estado !== 'ativo') continue; r.ativos++; if (a.fase === 'crise') r.crise++; if (a.fase === 'escalada') r.escalada++; r.niveis[a.objetivo] = a.nivel; }
    for (const a of arcos.values()) {
      const hs = (a.historico || []).filter((h) => h.cap === cap); if (!hs.length) continue; r.movidos.push(a.id);
      for (const h of hs) {
        if (h.campo === 'evento') { if (h.para === 'reversao') r.reversoes++; if (h.para === 'resolucaoParcial') r.parciais++; }
        if (h.campo === 'fase') { if (['desenvolvimento', 'resolucao', 'novoEquilibrio'].includes(h.para) && h.de !== 'climax') r.avancos++; if (h.para === 'climax') { r.climax++; (r.climaxNiveis ||= []).push(a.nivel); } }
        if (h.campo === 'estado') { if (h.para === 'resolvido') r.resolvidos++; if (h.para === 'frustrado' || h.para === 'impossivel') r.frustrados++; }
      }
    }
    return r;
  }

  /** v4.81 · P07-E-01: os arcos para o registro de perguntas (abertos e os fechados no capítulo `cap`). */
  const paraPerguntas = (cap) => [...arcos.values()].filter((a) => abertos.has(a.objetivo) || a.fechadoEm === cap).map(vista);
  return exporEstado({ observar, exportar, exportarArcos, preserva, doCapitulo, resumoAtivos, paraPerguntas, faseParaRitmo, seguido: () => { const a = seguido(); return a ? vista(a) : null; }, arco: (idObjetivo) => { const a = arcos.get(idObjetivo); return a ? vista(a) : null; }, ativos: () => [...abertos].map((id) => arcos.get(id)).filter((a) => a.estado === 'ativo').map(vista) }, { arcos, abertos, pos, CO, RIT });
}
