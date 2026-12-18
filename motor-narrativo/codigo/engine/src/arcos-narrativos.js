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
 *  - fase: estabelecimento → desenvolvimento → complicação → resolução, pelo que aconteceu com o objetivo (avanços,
 *    falhas, desfecho). A transição por condições narrativas completas é a P07-A-02.
 * Por capítulo, o registro sabe quantos arcos e quais tipos estavam ativos ao mesmo tempo.
 *
 * Arcos encerrados guardam só o essencial (o histórico de fases vai junto quando o arco fecha). Sem estado de módulo.
 */
import { exporEstado } from './serializacao.js';

export const TIPOS_ARCO = ['pessoal', 'relacional', 'investigativo', 'politico', 'acao', 'progressao', 'ameaca'];
export const NIVEIS_ARCO = ['subarco', 'arco', 'volume'];
export const FASES_ARCO = ['estabelecimento', 'desenvolvimento', 'complicacao', 'resolucao'];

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

const FINAIS = { concluido: 'resolvido', cumpridoPorOutro: 'resolvido', frustrado: 'frustrado', abandonado: 'abandonado', impossivel: 'impossivel', substituido: 'substituido', alterado: 'substituido' };

/**
 * @param nomeDe (id) → nome, para exportar
 * @param limiteAdormecido capítulos sem avanço até o arco ativo virar adormecido
 */
export function criarArcos({ nomeDe = (x) => x, limiteAdormecido = 8 } = {}) {
  const arcos = new Map(); // id do objetivo → arco
  const abertos = new Set(); // ids dos arcos não encerrados (os que o capítulo examina)
  const CO = { capitulos: 0, maxSimultaneos: 0, maxTiposSimultaneos: 0, somaSimultaneos: 0, coocorrencia: {}, primeiroComTodos: null, ultimos: [] };
  const mudar = (a, campo, para, cap, causa) => { if (a[campo] === para) return; (a.historico ||= []).push({ cap, campo, de: a[campo], para, causa }); a[campo] = para; };

  /** Lê os objetivos depois do capítulo `cap`. focoId: objetivo que o capítulo perseguiu (o arco do capítulo). */
  function observar(cap, O, { focoId = null } = {}) {
    // filhos de cada objetivo (para o nível) — só entre os não curtos
    const temFilho = new Set(); for (const g of O.lista) if (g.escala !== 'curto' && g.pai) temFilho.add(g.pai);
    for (const g of O.lista) {
      if (g.escala === 'curto') continue;
      let a = arcos.get(g.id);
      if (!a) {
        if (FINAIS[g.estado] && arcos.size && (g.atualizadoEm ?? g.criadoEm) < cap - 1) continue; // encerrado antes do registro existir: não é arco desta leitura
        a = { id: 'arco:' + g.id, objetivo: g.id, tipo: tipoDeArco(g), nivel: null, titulo: g.descricao, dono: g.dono, pai: g.pai ? 'arco:' + g.pai : null, abertoEm: g.criadoEm ?? cap, ultimoAvanco: g.criadoEm ?? cap, avancos: 0, estado: 'ativo', fase: 'estabelecimento', historico: [{ cap: g.criadoEm ?? cap, campo: 'estado', de: null, para: 'ativo', causa: 'objetivo assumido' }] };
        arcos.set(g.id, a); abertos.add(g.id);
      }
      if (!abertos.has(g.id)) continue;
      a.nivel = temFilho.has(g.id) ? (g.escala === 'longo' ? 'volume' : 'arco') : g.escala === 'longo' ? 'arco' : 'subarco';
      const avancou = g.id === focoId || (g.tentativas || []).some((t) => t.cap === cap) || (g.atualizadoEm === cap && g.estado !== a.estadoObjetivo);
      a.estadoObjetivo = g.estado;
      if (avancou) { a.ultimoAvanco = cap; a.avancos++; }
      if (FINAIS[g.estado]) { // fecha: resolução e estado final, e o arco fica enxuto
        mudar(a, 'fase', 'resolucao', cap, 'desfecho do objetivo: ' + g.estado); mudar(a, 'estado', FINAIS[g.estado], cap, 'objetivo ' + g.estado);
        a.fechadoEm = cap; abertos.delete(g.id); delete a.estadoObjetivo; continue;
      }
      if (a.fase === 'estabelecimento' && a.avancos > 0) mudar(a, 'fase', 'desenvolvimento', cap, 'primeiro avanço');
      if ((g.falhas || 0) > 0 && a.fase === 'desenvolvimento') mudar(a, 'fase', 'complicacao', cap, 'tentativa falhou');
      if (g.estado === 'suspenso') mudar(a, 'estado', 'adormecido', cap, 'objetivo suspenso');
      else if (cap - a.ultimoAvanco >= limiteAdormecido) mudar(a, 'estado', 'adormecido', cap, `sem avanço há ${cap - a.ultimoAvanco} capítulos`);
      else if (a.estado === 'adormecido') mudar(a, 'estado', 'ativo', cap, avancou ? 'retomado' : 'objetivo retomado');
    }
    // simultaneidade: quantos arcos e quais tipos estavam ativos neste capítulo
    const ativos = [...abertos].map((id) => arcos.get(id)).filter((a) => a.estado === 'ativo');
    const tipos = [...new Set(ativos.map((a) => a.tipo))].sort();
    CO.capitulos++; CO.somaSimultaneos += ativos.length; CO.maxSimultaneos = Math.max(CO.maxSimultaneos, ativos.length); CO.maxTiposSimultaneos = Math.max(CO.maxTiposSimultaneos, tipos.length);
    for (const t of tipos) CO.coocorrencia[t] = (CO.coocorrencia[t] || 0) + 1;
    if (CO.primeiroComTodos == null && ['pessoal', 'relacional', 'investigativo', 'politico'].every((t) => tipos.includes(t))) CO.primeiroComTodos = cap;
    CO.ultimos.push({ cap, ativos: ativos.length, tipos }); if (CO.ultimos.length > 12) CO.ultimos.shift();
    return { cap, ativos: ativos.map((a) => a.id), tipos };
  }

  const vista = (a) => ({ id: a.id, tipo: a.tipo, nivel: a.nivel, titulo: a.titulo, dono: nomeDe(a.dono), pai: a.pai, estado: a.estado, fase: a.fase, abertoEm: a.abertoEm, fechadoEm: a.fechadoEm ?? null, avancos: a.avancos, ultimoAvanco: a.ultimoAvanco, historico: (a.historico || []).map((h) => ({ ...h })) });
  function exportar() {
    const L = [...arcos.values()];
    return { total: L.length, abertos: abertos.size, porTipo: Object.fromEntries(TIPOS_ARCO.map((t) => [t, L.filter((a) => a.tipo === t).length])), porNivel: Object.fromEntries(NIVEIS_ARCO.map((n) => [n, L.filter((a) => a.nivel === n).length])),
      porEstado: L.reduce((o, a) => ((o[a.estado] = (o[a.estado] || 0) + 1), o), {}), simultaneidade: { capitulos: CO.capitulos, media: CO.capitulos ? +(CO.somaSimultaneos / CO.capitulos).toFixed(2) : 0, maximo: CO.maxSimultaneos, maxTipos: CO.maxTiposSimultaneos, capitulosComTipo: { ...CO.coocorrencia }, primeiroComPessoalRelacionalInvestigativoPolitico: CO.primeiroComTodos, ultimos: CO.ultimos.map((x) => ({ ...x, tipos: [...x.tipos] })) },
      arcos: L.map(vista) };
  }
  return exporEstado({ observar, exportar, arco: (idObjetivo) => { const a = arcos.get(idObjetivo); return a ? vista(a) : null; }, ativos: () => [...abertos].map((id) => arcos.get(id)).filter((a) => a.estado === 'ativo').map(vista) }, { arcos, abertos, CO });
}
