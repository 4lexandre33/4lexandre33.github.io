/**
 * Motor de blocos — BL-C03 a BL-C07: vinculação, seleção, faixa de palavras, dramaturgia e rastro.
 *
 * Caminho de uma história:
 *   ficha → estado (estado.js) → escalada de desfechos (dramaturgia.planejarEscalada, do motor anterior)
 *   → para cada função do roteiro: blocos da função → vinculação dos papéis → condições no estado → texto preenchido
 *     → faixa de palavras (contagem.js, a mesma regra do motor) → escolha por semente, sem repetir → efeitos no estado
 *   → ramificações do bloco escolhido (se a condição valer e o sorteio deixar, a função da ramificação entra em seguida)
 * O roteiro segue cena e sequela (objetivo, conflito, desfecho; reação, dilema, decisão), conferido por
 * dramaturgia.criarCenaESequela, e cada decisão sai do deliberador do motor anterior (deliberador.deliberar).
 * Tudo vive dentro de `escreverComBlocos`: nada fica guardado no módulo. Mesma ficha e mesma semente, mesmo texto.
 */
import { FUNCOES_BLOCO, FAIXA_PADRAO, FUNCAO_DO_DESFECHO, conexoesDe } from './esquema.js';
import { preencher, pessoaCtx, nomeCtx } from './variaveis.js';
import { criarEstadoBlocos, condicoesValem, aplicarEfeitos, relDe, avaliarCondicao } from './estado.js';
import { BIBLIOTECA_BLOCOS } from './biblioteca.js';
import { planejarEscalada, criarCenaESequela } from '../dramaturgia.js';
import { deliberar } from '../deliberador.js';
import { contarPalavrasCorpo } from '../contagem.js';
import { artigo, contrairPrep } from '../morfologia.js';

const rndDe = (semente) => { let h = 0x811c9dc5; for (const ch of String(semente)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } let a = h || 1; return () => { a = (Math.imul(a ^ (a >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; a ^= a >>> 12; return (a >>> 0) / 4294967296; }; };
const lim = (n, a, b) => Math.max(a, Math.min(b, n));
const NOME_EMOCAO = { medo: 'medo', raiva: 'raiva', alivio: 'alívio', culpa: 'culpa', esperanca: 'esperança', tristeza: 'tristeza', determinacao: 'determinação', vergonha: 'vergonha', desconfianca: 'desconfiança' };
const EMOCAO_DO_DESFECHO = { sim: 'alivio', simMas: 'desconfianca', nao: 'raiva', naoEPior: 'medo' };
const sn = (n, def = true) => `${artigo(def, n.genero, !!n.plural)} ${n.nome}`;

/** Valores da situação ({objetivo}, {aposta}...), escritos a partir do estado. */
function valoresDe(E) {
  const X = E.objeto; const prot = E.pessoas[E.protagonista]; const dono = X.com ? E.pessoas[X.com] : null;
  const L = E.lugares[E.lugar];
  const objetivo = X.com === E.protagonista ? `proteger ${sn(X)}` : dono ? `tomar ${sn(X)} de volta das mãos de ${dono.nome}` : `encontrar ${sn(X)} antes que seja tarde`;
  const aposta = { aventura: `o futuro ${contrairPrep('de', sn(L))}`, drama: `tudo o que ainda prende ${prot.nome} às pessoas que ama`, terror: `a vida de quem ainda resta ${contrairPrep('em', sn(L))}`, romance: 'a única chance de não perder quem importa' }[E.tom];
  const motivo = { aventura: 'porque ninguém mais teria coragem de ir', drama: 'porque uma promessa antiga pesa mais do que o medo', terror: 'porque fugir já não adianta', romance: 'porque não suporta a ideia de perder quem ama' }[E.tom];
  const perigo = { aventura: 'uma armadilha que ninguém tinha previsto', drama: 'uma verdade que ninguém queria dizer em voz alta', terror: 'alguma coisa que não devia existir', romance: 'o medo de dizer em voz alta o que sentia' }[E.tom];
  const emocao = NOME_EMOCAO[prot.emocao] || NOME_EMOCAO[EMOCAO_DO_DESFECHO[E.desfecho]] || 'inquietação';
  const aliado = E.ordem.map((id) => E.pessoas[id]).find((p) => p.vivo && (p.papel === 'aliado' || p.papel === 'mentor'));
  const ant = E.antagonista && E.pessoas[E.antagonista];
  const decisao = { insistir: 'tentar de novo pelo mesmo caminho, só que com mais cuidado', ajuda: aliado ? `pedir ajuda a ${aliado.nome}` : 'pedir ajuda a quem ainda confia', negociar: ant ? `propor um acordo a ${ant.nome}` : 'buscar um acordo em vez de briga', recuar: 'recuar e esperar a hora certa', arriscar: 'arriscar tudo num único golpe' }[E.decisao] || null;
  let segredo = null; if (E.segredo) { try { segredo = preencher(E.segredo.molde, ctxDe(E, E.segredo.vinc, false)).replace(/[.]$/, ''); segredo = segredo[0].toLowerCase() + segredo.slice(1); } catch { segredo = null; } }
  return { objetivo, aposta, motivo, perigo, emocao, decisao, segredo };
}
function ctxDe(E, vinc, comValores = true) {
  const papeis = {};
  for (const [p, id] of Object.entries(vinc)) papeis[p] = pessoaCtx(E.pessoas[id]);
  papeis.L = nomeCtx(E.lugares[E.lugar]); papeis.L2 = nomeCtx(E.lugares[proximoLugar(E)]); papeis.X = nomeCtx(E.objeto, 'objeto');
  return { papeis, valores: comValores ? valoresDe(E) : {} };
}
const proximoLugar = (E) => (E.lugares.length > 1 ? (E.lugar + 1) % E.lugares.length : E.lugar);

/** Todas as vinculações possíveis dos papéis do bloco, da preferida para a menos preferida. */
export function vinculacoes(b, E, { anterior = null, forcar = {} } = {}) {
  const papeis = Object.entries(b.papeis || {});
  const pref = (p, id) => (anterior?.vinc?.[p] === id ? 4 : 0) + (p === 'A' && id === E.protagonista ? 3 : 0) + (p !== 'A' && id === E.antagonista ? 2 : 0) + (p !== 'A' && E.pessoas[id].papel === 'aliado' ? 1 : 0);
  const listas = papeis.map(([p, r]) => {
    let l = E.ordem.filter((id) => (r.morto ? !E.pessoas[id].vivo : E.pessoas[id].vivo));
    if (r.foco) l = l.filter((id) => id === E.protagonista);
    if (r.papelFicha) l = l.filter((id) => r.papelFicha.includes(E.pessoas[id].papel));
    if (forcar[p]) l = l.filter((id) => id === forcar[p]);
    const vin = b.vinculos?.[p]; if (vin) { const q = anterior?.vinc?.[vin.split('.')[1]]; l = q ? l.filter((id) => id === q) : []; }
    return [p, r, [...l].sort((x, y) => pref(p, y) - pref(p, x) || E.ordem.indexOf(x) - E.ordem.indexOf(y))];
  });
  const out = [];
  const rec = (i, v, usados) => {
    if (out.length >= 40) return;
    if (i === listas.length) { out.push({ ...v }); return; }
    const [p, r, l] = listas[i];
    for (const id of l) { if (usados.has(id) || (r.naoE && v[r.naoE] === id)) continue; v[p] = id; usados.add(id); rec(i + 1, v, usados); usados.delete(id); delete v[p]; }
  };
  rec(0, {}, new Set());
  return out;
}

/** Valores de um bloco preenchido nesta situação: texto, palavras e se cabe na faixa. */
export function prepararBloco(b, E, vinc) {
  const texto = preencher(b.texto, ctxDe(E, vinc));
  const palavras = contarPalavrasCorpo(texto); const fx = b.palavras || FAIXA_PADRAO;
  return { texto, palavras, faixa: fx, cabe: palavras >= fx.min && palavras <= fx.max };
}

const TRACOS = ['prudencia', 'risco', 'impulsividade', 'honestidade', 'empatia', 'lealdade', 'orgulho', 'ambicao', 'inteligencia', 'disciplina', 'paciencia', 'adaptabilidade', 'criatividade', 'sociabilidade'];
/** BL-C06: a decisão da sequela sai do deliberador do motor anterior, com as opções que o estado permite. */
export function decidir(E, t, semente, anterior = null) {
  const prot = E.pessoas[E.protagonista]; const r = rndDe(`${semente}|tracos|${prot.nome}`); const ruido = rndDe(`${semente}|decisao|${t.tentativa}`);
  const tracos = Object.fromEntries(TRACOS.map((k) => [k, Math.round((0.25 + r() * 0.5) * 100) / 100]));
  const aliado = E.ordem.find((id) => E.pessoas[id].vivo && ['aliado', 'mentor'].includes(E.pessoas[id].papel) && relDe(E, E.protagonista, id) >= 1);
  const ant = E.antagonista && E.pessoas[E.antagonista].vivo ? E.antagonista : null;
  const falhou = t.desfecho === 'nao' || t.desfecho === 'naoEPior'; const tarde = ['agravamento', 'crise'].includes(t.fase);
  const ops = [
    { descricao: 'insistir', categoria: 'meta', beneficio: 0.6, custo: 0.3 + 0.05 * t.obstaculo, chance: falhou ? 0.35 : 0.6, risco: 0.4, recursos: 0.6, prazo: 0.5, reversivel: 0.5 },
    aliado ? { descricao: 'ajuda', categoria: 'social', beneficio: 0.65, custo: 0.25, chance: 0.6, risco: 0.3, recursos: 0.7, confianca: lim(relDe(E, E.protagonista, aliado) / 3, 0, 1), prazo: 0.5 } : null,
    ant && !E.fatos.some((f) => f.startsWith('acordo(')) ? { descricao: 'negociar', categoria: 'social', beneficio: 0.55, custo: 0.2, chance: 0.4, risco: 0.35, recursos: 0.5, confianca: 0.2, prazo: 0.4 } : null,
    t.fase !== 'crise' && (falhou || prot.ferido) ? { descricao: 'recuar', categoria: 'meta', beneficio: 0.25, custo: 0.1, chance: 0.85, risco: 0.1, recursos: 0.8, reversivel: 0.9, prazo: 0.2 } : null,
    tarde ? { descricao: 'arriscar', categoria: 'meta', beneficio: 0.9, custo: 0.5, chance: 0.3, risco: 0.8, recursos: 0.4, prazo: 0.9, janela: 0.8 } : null,
  ].filter(Boolean);
  const base = ops.map((o) => (o.descricao === 'negociar' && E.destino === 'acordo' && tarde ? 0.3 : 0) + (o.descricao === 'arriscar' && E.destino !== 'acordo' ? 0.15 : 0) + (o.descricao === 'recuar' && t.desfecho === 'naoEPior' ? 0.15 : 0) + (o.descricao === 'ajuda' && falhou ? 0.1 : 0) - (o.descricao === anterior ? 0.25 : 0) + ruido() * 0.08);
  const d = deliberar({ nome: prot.nome, tracos }, ops, { base });
  return { escolha: d.escolha, explicacao: d.explicacao, ranking: d.ranking.map((x) => ({ opcao: x.descricao, pontos: x.pontos })), dilema: d.dilema };
}

/** Escreve uma história com os blocos. `ficha` é a mesma do "Escrever a história" do site. */
export function escreverComBlocos(ficha = {}, opcoes = {}) {
  const biblioteca = opcoes.biblioteca || BIBLIOTECA_BLOCOS;
  let E;
  try { E = criarEstadoBlocos(ficha); } catch (e) { return { erro: e.message, texto: '', blocos: [] }; }
  const semente = String(ficha.semente ?? '1'); const rnd = rndDe('blocos|' + semente);
  const n = lim(Math.round(Number(ficha.cenas) || 5), 3, 12);
  const escalada = planejarEscalada({ tentativas: n, semente }).map((t) => (t.fase === 'climax' ? { ...t, desfecho: E.destino === 'fracasso' ? 'naoEPior' : 'sim', pelo: 'destino escolhido na ficha' } : t));
  const cs = criarCenaESequela(); const blocos = []; const usados = new Map(); const erros = []; const deliberacoes = []; const foraDaFaixa = [];
  let anterior = null;
  const emitir = (funcao, { forcar = {}, causa = null } = {}) => {
    const avaliados = [];
    for (const b of biblioteca.filter((x) => x.funcao === funcao)) {
      for (const vinc of vinculacoes(b, E, { anterior, forcar })) {
        if (!condicoesValem(b.condicoes, E, vinc)) continue;
        let p; try { p = prepararBloco(b, E, vinc); } catch (e) { erros.push(`${b.id}: ${e.message}`); break; }
        if (!p.cabe) { foraDaFaixa.push({ id: b.id, palavras: p.palavras, faixa: p.faixa }); continue; }
        avaliados.push({ b, vinc, ...p }); break;
      }
    }
    if (!avaliados.length) { erros.push(`nenhum bloco de ${funcao} serve aqui (tentativa ${E.tentativa}, fase ${E.fase})`); return null; }
    const menor = Math.min(...avaliados.map((a) => usados.get(a.b.id) || 0));
    const pool = avaliados.filter((a) => (usados.get(a.b.id) || 0) === menor);
    const tot = pool.reduce((s, a) => s + (a.b.peso || 1), 0); let x = rnd() * tot; let esc = pool[pool.length - 1];
    for (const a of pool) { x -= a.b.peso || 1; if (x < 0) { esc = a; break; } }
    const antes = E; const { estado, mudancas } = aplicarEfeitos(E, esc.b.efeitos, esc.vinc, { lugarDe: proximoLugar });
    E = Object.freeze({ ...estado, usadas: [...estado.usadas, funcao] });
    usados.set(esc.b.id, (usados.get(esc.b.id) || 0) + 1);
    const conectado = !anterior || conexoesDe(anterior.bloco).includes(funcao) || (anterior.bloco.ramificacoes || []).some((r) => r.funcao === funcao);
    const entrada = {
      ordem: blocos.length + 1, id: esc.b.id, funcao, nomeFuncao: FUNCOES_BLOCO[funcao].nome, familia: FUNCOES_BLOCO[funcao].familia, narrador: FUNCOES_BLOCO[funcao].narrador,
      tentativa: antes.tentativa, fase: antes.fase, papeis: Object.fromEntries(Object.entries(esc.vinc).map(([p, id]) => [p, antes.pessoas[id].nome])), vinc: esc.vinc,
      condicoes: (esc.b.condicoes || []).map((c) => ({ condicao: JSON.stringify(c), valor: avaliarCondicao(c, antes, esc.vinc) })), efeitos: mudancas,
      candidatos: avaliados.map((a) => a.b.id), usoAntes: menor, palavras: esc.palavras, faixa: esc.faixa, texto: esc.texto,
      causa: causa || (anterior ? { tipo: 'sequência', de: anterior.id, ordem: anterior.ordem } : { tipo: 'início' }), conectado, bloco: esc.b,
    };
    blocos.push(entrada); anterior = entrada; return entrada;
  };
  const ramificar = (ent) => {
    if (!ent) return null;
    for (const r of ent.bloco.ramificacoes || []) {
      if (!condicoesValem(r.quando, E, ent.vinc)) continue;
      if (rnd() >= (r.peso ?? 0.5)) continue;
      const v = emitir(r.funcao, { causa: { tipo: 'ramificação', de: ent.id, ordem: ent.ordem, funcao: r.funcao } });
      if (v) return v;
      erros.pop();
    }
    return null;
  };
  emitir('abertura');
  emitir('apresentacao', { forcar: { A: E.protagonista } });
  const outros = [E.antagonista, ...E.ordem.filter((id) => id !== E.protagonista && id !== E.antagonista)].filter(Boolean).slice(0, 3);
  for (const id of outros) { if (!emitir('apresentacao', { forcar: { A: id } })) erros.pop(); }
  emitir('objetivo');
  let objetivoChave = 'objetivo: ' + valoresDe(E).objetivo;
  for (let i = 0; i < escalada.length; i++) {
    const t = escalada[i];
    if (i > 0) { if (t.fase === 'crise') emitir('crise'); else emitir('transicao'); }
    E = Object.freeze({ ...E, fase: t.fase, tentativa: t.tentativa, desfecho: t.desfecho });
    let conflito;
    if (t.fase === 'climax') conflito = emitir('climax');
    else {
      emitir('tentativa');
      const querConfronto = E.antagonista && E.pessoas[E.antagonista].vivo && (t.fase === 'agravamento' || t.fase === 'crise' || rnd() < 0.4);
      conflito = (querConfronto && emitir('confronto')) || (querConfronto && erros.pop() && null) || emitir('obstaculo');
    }
    const des = emitir(FUNCAO_DO_DESFECHO[t.desfecho]);
    const c = cs.cena({ objetivo: objetivoChave, conflito: conflito?.id || 'sem bloco', desfecho: t.desfecho });
    if (!c.ok) erros.push('cena e sequela: ' + c.motivo);
    ramificar(des);
    if (t.fase === 'climax') { emitir('resolucao'); emitir('fecho'); break; }
    const reacao = emitir('reacao'); const dilema = emitir('dilema');
    const d = decidir(E, t, semente, deliberacoes.at(-1)?.escolha); deliberacoes.push({ tentativa: t.tentativa, ...d });
    E = Object.freeze({ ...E, decisao: d.escolha });
    const dec = emitir('decisao'); if (dec) dec.deliberacao = d;
    const s = cs.sequela({ reacao: reacao?.id || 'sem bloco', dilema: dilema?.id || 'sem bloco', decisao: 'decisão: ' + d.escolha });
    if (!s.ok) erros.push('cena e sequela: ' + s.motivo);
    objetivoChave = 'decisão: ' + d.escolha;
    ramificar(dec);
  }
  const texto = blocos.map((b) => b.texto).join('\n\n');
  return {
    texto, blocos: blocos.map(({ bloco, ...b }) => b), palavras: contarPalavrasCorpo(texto), escalada, deliberacoes,
    cenaSequela: cs.sequencia(), recusasCenaSequela: cs.recusas(), erros, foraDaFaixa, estadoFinal: E, semente,
  };
}

/** Elencos de medida: nomes curtos e longos, todos os papéis, os dois gêneros (BL-C05, BL-E01, BL-D03). */
export const FICHAS_DE_MEDIDA = Object.freeze([
  { personagens: [{ nome: 'Ana', genero: 'f', papel: 'protagonista' }, { nome: 'Rui', genero: 'm', papel: 'antagonista' }, { nome: 'Leo', genero: 'm', papel: 'aliado' }, { nome: 'Bia', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'porto'], objeto: 'chave' },
  { personagens: [{ nome: 'Bartolomeu Aurélio da Silva', genero: 'm', papel: 'protagonista' }, { nome: 'Maria Eduarda Fonseca', genero: 'f', papel: 'antagonista' }, { nome: 'João Pedro Albuquerque', genero: 'm', papel: 'aliado' }, { nome: 'Teresa Cristina Moraes', genero: 'f', papel: 'mentor' }], lugares: ['floresta das sombras antigas', 'mosteiro abandonado no alto da serra'], objeto: 'espada de prata do primeiro rei' },
  { personagens: [{ nome: 'Sora', genero: 'f', papel: 'protagonista' }, { nome: 'Ruka', genero: 'f', papel: 'antagonista' }, { nome: 'Mei', genero: 'f', papel: 'aliado' }, { nome: 'Hana', genero: 'f', papel: 'mentor' }], lugares: ['cidade', 'torre'], objeto: 'carta' },
  { personagens: [{ nome: 'Kai', genero: 'm', papel: 'protagonista' }, { nome: 'Toji', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Gen', genero: 'm', papel: 'mentor' }], lugares: ['templo', 'montanha'], objeto: 'amuleto' },
]);
const TOM_DE = ['aventura', 'drama', 'terror', 'romance'];
/**
 * Mede um bloco com os elencos de medida, sem olhar as condições (só as restrições dos papéis): o texto preenchido
 * precisa caber na faixa com qualquer elenco. Serve à biblioteca, ao importador de blocos novos e ao relatório.
 */
export function medirBloco(b, fichas = FICHAS_DE_MEDIDA) {
  const medidas = []; const erros = [];
  fichas.forEach((f, i) => {
    let E = criarEstadoBlocos({ ...f, tom: TOM_DE[i % 4] });
    const decisao = (b.condicoes || []).find((c) => c.decisao)?.decisao?.[0] || 'arriscar';
    const mortos = Object.values(b.papeis || {}).some((r) => r.morto);
    E = { ...E, decisao, desfecho: 'nao', segredo: { molde: 'alguém muito próximo vinha contando tudo a quem não devia', vinc: {} } };
    if (mortos) { const alvo = E.ordem.find((id) => id !== E.protagonista && E.pessoas[id].papel !== 'antagonista'); if (alvo) E = { ...E, pessoas: { ...E.pessoas, [alvo]: { ...E.pessoas[alvo], vivo: false } } }; }
    const v = vinculacoes({ ...b, vinculos: undefined }, E)[0];
    if (!v) return;
    try { const p = prepararBloco(b, E, v); medidas.push({ ficha: i, palavras: p.palavras, cabe: p.cabe }); } catch (e) { erros.push(`elenco ${i + 1}: ${e.message}`); }
  });
  const ps = medidas.map((m) => m.palavras); const fx = b.palavras || FAIXA_PADRAO;
  return { id: b.id, faixa: fx, min: ps.length ? Math.min(...ps) : null, max: ps.length ? Math.max(...ps) : null, medidas, erros, cabe: !erros.length && medidas.length > 0 && medidas.every((m) => m.cabe) };
}
