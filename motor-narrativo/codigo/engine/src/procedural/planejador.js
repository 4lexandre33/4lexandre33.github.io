/**
 * Motor procedural — BP-E01 a BP-E03: a história montada só com blocos compostos.
 *
 *   arco       abertura → apresentações → chamado ou incidente → objetivo → tentativas → viradas → clímax → resolução → fecho
 *   sequência  cada tentativa: ação, conflito, desfecho (escalada do motor anterior); reação, dilema, decisão (deliberador)
 *   interlúdio entre as sequências, funções escolhidas pelo grafo de relações, pelos fios abertos e pela memória
 *   bloco      cada função vira um bloco composto (montagem.js), na faixa de palavras, sem repetir movimento
 * Fios obrigatórios abertos são pagos antes do clímax. Tudo vive dentro de escreverProcedural; nada fica no módulo.
 */
import { POR_ID, FIOS } from './catalogo.js';
import { reservasDe, montarBloco, tomDe, quadrigramas } from './montagem.js';
import { moldesDe, ORDENS, ORDEM_DA_FAMILIA } from './escalas.js';
import { VAGAS, INTERLUDIOS, pesoTransicao, fiosQuePaga, afinidade, correlacao } from './relacoes.js';
import { escolherPonderado, lerMemoriaEntreHistorias, atualizarMemoriaEntreHistorias, pesoDoMovimento, criarMemoriaHistoria } from './memoria.js';
import { criarEstadoBlocos, condicoesValem, aplicarEfeitos, avaliarCondicao } from '../blocos/estado.js';
import { pessoaCtx, nomeCtx } from '../blocos/variaveis.js';
import { planejarEscalada, criarCenaESequela } from '../dramaturgia.js';
import { decidir } from '../blocos/motor.js';
import { contarPalavrasCorpo } from '../contagem.js';
import { artigo, contrairPrep } from '../morfologia.js';

const rndDe = (semente) => { let h = 0x811c9dc5; for (const ch of String(semente)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } let a = h || 1; return () => { a = (Math.imul(a ^ (a >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; a ^= a >>> 12; return (a >>> 0) / 4294967296; }; };
const lim = (n, a, b) => Math.max(a, Math.min(b, n));
const sn = (n) => `${artigo(true, n.genero, false)} ${n.nome}`;
const NOME_EMOCAO = { medo: 'medo', raiva: 'raiva', alivio: 'alívio', culpa: 'culpa', esperanca: 'esperança', tristeza: 'tristeza', determinacao: 'determinação', vergonha: 'vergonha', desconfianca: 'desconfiança', alegria: 'alegria', ternura: 'ternura', curiosidade: 'curiosidade' };
const proximoLugar = (E) => (E.lugares.length > 1 ? (E.lugar + 1) % E.lugares.length : E.lugar);

function valoresDe(E, tom, fanfic) {
  const X = E.objeto; const prot = E.pessoas[E.protagonista]; const dono = X.com ? E.pessoas[X.com] : null; const L = E.lugares[E.lugar];
  const objetivo = X.com === E.protagonista ? `proteger ${sn(X)}` : dono && dono.vivo ? `tomar ${sn(X)} de volta das mãos de ${dono.nome}` : `encontrar ${sn(X)} antes que seja tarde`;
  const aposta = { aventura: `o futuro ${contrairPrep('de', sn(L))}`, drama: `tudo o que ainda prende ${prot.nome} às pessoas que ama`, terror: `a vida de quem ainda resta ${contrairPrep('em', sn(L))}`, romance: 'a única chance de não perder quem importa', misterio: 'a verdade sobre o que aconteceu', comedia: 'o pouco de dignidade que ainda restava' }[tom];
  const motivo = { aventura: 'porque ninguém mais teria coragem de ir', drama: 'porque uma promessa antiga pesa mais do que o medo', terror: 'porque fugir já não adianta', romance: 'porque não suporta a ideia de perder quem ama', misterio: 'porque não consegue deixar uma pergunta sem resposta', comedia: 'porque, sinceramente, ninguém mais se ofereceu' }[tom];
  const perigo = { aventura: 'uma armadilha que ninguém tinha previsto', drama: 'uma verdade que ninguém queria dizer em voz alta', terror: 'alguma coisa que não devia existir', romance: 'o medo de dizer em voz alta o que sentia', misterio: 'alguém que sabia mais do que devia', comedia: 'uma sequência de azares quase cômica' }[tom];
  const aliado = E.ordem.map((id) => E.pessoas[id]).find((p) => p.vivo && (p.papel === 'aliado' || p.papel === 'mentor'));
  const ant = E.antagonista && E.pessoas[E.antagonista];
  const decisao = { insistir: 'tentar de novo pelo mesmo caminho, só que com mais cuidado', ajuda: aliado ? `pedir ajuda a ${aliado.nome}` : 'pedir ajuda a quem ainda confia', negociar: ant ? `propor um acordo a ${ant.nome}` : 'buscar um acordo em vez de briga', recuar: 'recuar e esperar a hora certa', arriscar: 'arriscar tudo num único golpe' }[E.decisao] || 'seguir em frente, um passo de cada vez';
  const ff = typeof fanfic === 'object' && fanfic ? fanfic : {};
  return {
    objetivo, aposta, motivo, perigo, decisao, emocao: NOME_EMOCAO[prot.emocao] || 'inquietação',
    segredo: ant ? `alguém muito próximo vinha contando a ${ant.nome} cada passo de ${prot.nome}` : 'nada era o que parecia desde o começo',
    origem: ff.origem ? String(ff.origem) : 'o mundo de antes', universo: ff.universo ? String(ff.universo) : 'aquele mundo',
  };
}

/** Escreve uma história procedural com blocos compostos. `ficha` é a do "Escrever a história" do site. */
export function escreverProcedural(ficha = {}, opcoes = {}) {
  let E;
  try { E = criarEstadoBlocos(ficha); } catch (e) { return { erro: e.message, texto: '', blocos: [] }; }
  const tom = tomDe(ficha.tom || opcoes.tom); const fanfic = opcoes.fanfic ?? ficha.fanfic ?? false; const viajante = !!fanfic;
  const temperatura = opcoes.modo === 'deterministico' ? 0 : Number.isFinite(opcoes.temperatura) ? Math.max(0, opcoes.temperatura) : 1;
  const semente = String(ficha.semente ?? '1'); const rnd = rndDe('procedural|' + semente);
  const sorte = (p) => escolherPonderado([p, 1 - p], rnd, temperatura) === 0;
  const memEntre = lerMemoriaEntreHistorias(opcoes.memoria); const mem = criarMemoriaHistoria();
  const n = lim(Math.round(Number(ficha.cenas) || 5), 3, 12);
  const escalada = planejarEscalada({ tentativas: n, semente }).map((t) => (t.fase === 'climax' ? { ...t, desfecho: E.destino === 'fracasso' ? 'naoEPior' : 'sim' } : t));
  const cs = criarCenaESequela(); const blocos = []; const erros = []; const deliberacoes = []; const fiosFechados = []; const fiosEncerrados = [];
  let anterior = null; let ultimoAmbiente = 0; const ngramas = new Set();
  const apresentado = (id) => id === E.protagonista || mem.apresentados.includes(id);
  const vivos = () => E.ordem.filter((id) => E.pessoas[id].vivo);
  function vincular(f, forcar = {}) {
    const v = { A: E.protagonista }; const usados = new Set([E.protagonista]);
    for (const papel of f.papeis.split('')) {
      if (papel === 'P') { v.P = forcar.P || E.protagonista; continue; }
      let l = vivos().filter((id) => !usados.has(id) && apresentado(id));
      if (papel === 'B') l = l.filter((id) => E.pessoas[id].papel === 'antagonista');
      if (papel === 'C') l = l.filter((id) => ['aliado', 'mentor'].includes(E.pessoas[id].papel) && (f.id === 'reencontro' || !E.fatos.includes(`longe(${id})`)));
      if (papel === 'O') l = l.filter((id) => !E.fatos.includes(`longe(${id})`));
      if (forcar[papel]) l = l.filter((id) => id === forcar[papel]);
      if (!l.length) return null;
      const id = papel === 'O' && !forcar.O && l.length > 1 ? l[escolherPonderado(l.map((x) => 1 / (1 + (mem.historico.filter((h) => h.O === x).length))), rnd, temperatura)] : l[0];
      v[papel] = id; usados.add(id);
    }
    return condicoesValem(f.condicoes, E, v) ? v : null;
  }
  function ctxDe(v) {
    const papeis = {}; for (const [p, id] of Object.entries(v)) papeis[p] = pessoaCtx(E.pessoas[id]);
    papeis.L = nomeCtx(E.lugares[E.lugar]); papeis.L2 = nomeCtx(E.lugares[proximoLugar(E)]); papeis.X = nomeCtx(E.objeto, 'objeto');
    return { papeis, valores: valoresDe(E, tom, fanfic) };
  }
  function emitir(id, { forcar = {}, vaga = 'interlúdio', motivo = '' } = {}) {
    const f = POR_ID[id]; if (!f) { erros.push(`função desconhecida: ${id}`); return null; }
    if (f.vezes != null && (mem.usosFuncao[id] || 0) >= f.vezes) return null;
    if (f.fanfic && !viajante) return null;
    const fioForca = {}; for (const fi of fiosQuePaga(id, mem.fios)) for (const [p, x] of Object.entries(fi.vinc)) if (p !== 'A' && f.papeis.includes(p) && !forcar[p]) fioForca[p] = x;
    const v = vincular(f, { ...fioForca, ...forcar }) || (Object.keys(fioForca).length ? vincular(f, forcar) : null);
    if (!v) return null;
    if (f.exigeFio && !fiosQuePaga(id, mem.fios).length) return null;
    const ctx = ctxDe(v); const emo = f.emocao === 'neutra' && E.pessoas[E.protagonista].emocao ? E.pessoas[E.protagonista].emocao : f.emocao;
    const R = reservasDe(id, { tom, emocao: emo, extra: opcoes.movimentos || null });
    const ambienteOk = !anterior || ['transicao', 'estabelecimento', 'passagemDeTempo', 'viagem', 'travessia', 'chegada', 'reencarnacao', 'elipse'].includes(anterior.funcao) || vaga === 'ação' || f.familia === 2 || f.familia === 3 || id === 'climax' || blocos.length - ultimoAmbiente >= 7;
    const fechoOk = ['desfecho', 'decisão', 'arco', 'fio'].includes(vaga);
    let moldes = moldesDe(f.familia, { ambiente: ambienteOk, fecho: fechoOk });
    const melhor = (camada) => Math.max(...R[camada].map((m) => pesoDoMovimento(m.id, mem.usosMovimento, memEntre)));
    let pesoMolde = moldes.map((m) => m.filter((c) => c !== 'nucleo').reduce((a, c) => a * melhor(c), 1) * (m.length === 5 ? 1 : 0.3) * (m.includes('ambiente') ? 1.5 : 1) * (m.includes('fecho') ? 1.3 : 1));
    let bloco = null; const tentados = new Set();
    for (let k = 0; k < 60 && !bloco; k++) {
      if (k === 40) { moldes = moldesDe(f.familia); pesoMolde = moldes.map((m) => (m.length === 5 ? 3 : 1)); } /* nada coube: libera ambiente e fecho */
      if (k === 52) { moldes = [ORDENS[ORDEM_DA_FAMILIA[f.familia] || 'padrao']]; pesoMolde = [1]; } /* ainda curto: todas as camadas */
      const T = k ? Math.max(temperatura, 1) : temperatura;
      const esc = { molde: moldes[escolherPonderado(pesoMolde.map((p, i) => (k > 6 && moldes[i].length === 5 ? p * 3 : p)), rnd, T)] };
      for (const camada of esc.molde) {
        const lista = R[camada];
        const novo = (m) => !mem.usosMovimento[m.id] && !tentados.has(m.id); const temNovo = k < 20 && lista.some(novo);
        const pesos = lista.map((m) => (temNovo && !novo(m) ? 0 : 1) * (tentados.has(m.id) ? 0.05 : 1) * pesoDoMovimento(m.id, mem.usosMovimento, memEntre) * Math.pow(0.05, Math.min(6, quadrigramas(m.texto).filter((q) => ngramas.has(q)).length)));
        esc[camada] = lista[escolherPonderado(pesos, rnd, T)];
        if (mem.usosMovimento[esc[camada].id]) (esc.repetidos = esc.repetidos || []).push({ id: esc[camada].id, forcado: !temNovo });
      }
      let b; try { b = montarBloco(id, esc, ctx); } catch (e) { erros.push(`${id}: ${e.message}`); return null; }
      if (b.cabe) bloco = { ...b, repetidos: esc.repetidos || [] }; else b.movimentos.forEach((m) => tentados.add(m));
    }
    if (!bloco) { erros.push(`${id}: nenhuma combinação coube na faixa`); return null; }
    const condicoes = f.condicoes.map((c) => ({ condicao: JSON.stringify(c), valor: avaliarCondicao(c, E, v) }));
    const ef = [...f.efeitos]; if (f.emocao !== 'neutra') ef.push({ emocao: ['A', f.emocao] });
    const { estado, mudancas } = aplicarEfeitos(E, ef, v, { lugarDe: proximoLugar });
    E = Object.freeze({ ...estado, tensao: Math.max(0, estado.tensao + f.tensao), usadas: [...estado.usadas, id] });
    const fechou = [];
    for (const tipo of f.fecha) { const i = mem.fios.findIndex((x) => x.tipo === tipo); if (i >= 0) { fechou.push(mem.fios[i]); fiosFechados.push({ ...mem.fios[i], por: id, ordem: blocos.length + 1 }); mem.fios.splice(i, 1); } }
    let abriu = null; if (f.abre && FIOS[f.abre]) { abriu = { tipo: f.abre, de: id, vinc: { ...v }, ordem: blocos.length + 1 }; mem.fios.push(abriu); }
    if (id === 'apresentacao' && v.P && !mem.apresentados.includes(v.P)) mem.apresentados.push(v.P);
    mem.usosFuncao[id] = (mem.usosFuncao[id] || 0) + 1; for (const m of bloco.movimentos) mem.usosMovimento[m] = (mem.usosMovimento[m] || 0) + 1;
    if (bloco.molde.includes('ambiente')) ultimoAmbiente = blocos.length;
    for (const q of quadrigramas(bloco.texto)) ngramas.add(q);
    mem.historico.push({ id, O: v.O });
    const ent = {
      ordem: blocos.length + 1, funcao: id, familia: f.familia, nomeFamilia: f.nomeFamilia, escala: vaga === 'arco' ? 'arco' : vaga === 'interlúdio' ? 'bloco' : 'sequencia', vaga, motivo,
      papeis: Object.fromEntries(Object.entries(v).map(([p, x]) => [p, E.pessoas[x].nome])), vinc: v, molde: bloco.molde, movimentos: bloco.movimentos, palavras: bloco.palavras, texto: bloco.texto,
      condicoes, repetidos: bloco.repetidos, efeitos: mudancas, fioAberto: abriu ? abriu.tipo : null, fiosFechados: fechou.map((x) => x.tipo), tentativa: E.tentativa, fase: E.fase, de: anterior?.funcao || null,
    };
    blocos.push(ent); anterior = ent; return ent;
  }
  const progresso = () => Math.min(1, (E.tentativa || 0) / n);
  function escolherDe(lista, vaga, extra = () => 1) {
    const cands = lista.filter((id) => { const f = POR_ID[id]; return f && !(f.vezes != null && (mem.usosFuncao[id] || 0) >= f.vezes) && !(f.fanfic && !viajante) && vincular(f) && (!f.exigeFio || fiosQuePaga(id, mem.fios).length); });
    if (!cands.length) return null;
    const pesos = cands.map((id) => pesoTransicao(anterior?.funcao || 'abertura', id, { tom, abertos: mem.fios, progresso: progresso(), usos: mem.usosFuncao, fanfic: viajante }) * extra(id) * (id === anterior?.funcao ? 0.05 : 1) || 0.01);
    const id = cands[escolherPonderado(pesos, rnd, temperatura)];
    const pq = fiosQuePaga(id, mem.fios).map((x) => x.tipo);
    return emitir(id, { vaga, motivo: `${vaga}: ${cands.length} candidatas${pq.length ? '; paga o fio ' + pq.join(', ') : ''}` });
  }
  function interludios(k) {
    for (let i = 0; i < k; i++) {
      const prev = anterior?.funcao || 'abertura';
      const cands = INTERLUDIOS.map((id) => [id, pesoTransicao(prev, id, { tom, abertos: mem.fios, progresso: progresso(), usos: mem.usosFuncao, fanfic: viajante, ultimaFamilia: anterior?.familia })]).filter(([id, p]) => p > 0 && vincular(POR_ID[id]));
      const okAbre = (id) => { const t = POR_ID[id].abre; if (!t || !FIOS[t]?.obrigatorio) return true; return FIOS[t].pagam.some((pg) => POR_ID[pg] && (!POR_ID[pg].vezes || !(mem.usosFuncao[pg] >= POR_ID[pg].vezes))); };
      const lista = cands.filter(([id]) => okAbre(id) && !(progresso() >= 0.8 && FIOS[POR_ID[id].abre]?.obrigatorio));
      if (!lista.length) return;
      const j = escolherPonderado(lista.map((x) => x[1]), rnd, temperatura); const [id] = lista[j];
      const pq = fiosQuePaga(id, mem.fios).map((x) => x.tipo);
      emitir(id, { vaga: 'interlúdio', motivo: `grafo: depois de ${prev} (afinidade ${afinidade(POR_ID[prev]?.familia ?? 1, POR_ID[id].familia)}, correlação ${correlacao(prev, id)})${pq.length ? '; paga o fio ' + pq.join(', ') : ''}` });
    }
  }
  function pagarFios() {
    for (let volta = 0; volta < 4; volta++) {
      const obrig = mem.fios.filter((fi) => FIOS[fi.tipo]?.obrigatorio);
      if (!obrig.length) return;
      for (const fi of obrig) {
        if (!mem.fios.includes(fi)) continue;
        const ordem = [...FIOS[fi.tipo].pagam]; const pg0 = []; while (ordem.length) pg0.push(ordem.splice(escolherPonderado(ordem.map(() => 1), rnd, temperatura), 1)[0]);
        const ok = pg0.some((pg) => emitir(pg, { vaga: 'fio', motivo: `fio ${fi.tipo} aberto por ${fi.de} no bloco ${fi.ordem}` }));
        if (!ok) { mem.fios.splice(mem.fios.indexOf(fi), 1); fiosEncerrados.push({ ...fi, motivo: 'nenhum pagamento possível (personagem ausente ou morto)' }); }
      }
    }
  }
  const arco = (id, extra = {}) => emitir(id, { vaga: 'arco', motivo: `arco: ${POR_ID[id]?.nomeFamilia}`, ...extra });
  /* abertura */
  if (sorte(0.25)) arco('prologo');
  arco('abertura');
  if (viajante) arco(sorte(0.5) ? 'chegada' : 'reencarnacao');
  if (sorte(0.35)) arco('rotina');
  arco('apresentacao', { forcar: { P: E.protagonista } });
  for (const id of [E.antagonista, ...E.ordem.filter((x) => x !== E.protagonista && x !== E.antagonista)].filter(Boolean).slice(0, 3)) arco('apresentacao', { forcar: { P: id } });
  if (E.antagonista && sorte(0.5)) arco('apresentacaoDoAntagonista');
  if (viajante) arco('reconhecimentoDoCanone');
  arco(sorte(0.5) ? 'chamado' : 'incidenteIncitante');
  if (sorte(0.3)) arco('recusa');
  arco('objetivo');
  interludios(1 + (sorte(0.5) ? 1 : 0));
  let objetivoChave = 'objetivo';
  const meio = Math.floor(n / 2);
  for (let i = 0; i < escalada.length; i++) {
    const t = escalada[i];
    E = Object.freeze({ ...E, fase: t.fase, tentativa: t.tentativa, desfecho: t.desfecho });
    if (t.fase === 'crise') { arco('tudoPerdido'); arco('crise'); }
    if (t.fase === 'climax') { pagarFios(); arco('segundaVirada'); if (E.lugares.length > 1 && sorte(0.5)) arco('transicao'); }
    else if (i > 0 && t.fase !== 'crise') { if (E.lugares.length > 1 && sorte(0.45)) arco('transicao'); else if (sorte(0.5)) arco('estabelecimento'); }
    let conflito;
    if (t.fase === 'climax') { arco('climax'); conflito = E.antagonista && E.pessoas[E.antagonista].vivo && sorte(0.7) ? escolherDe(VAGAS.climaxConflito, 'conflito') : null; }
    else {
      escolherDe(VAGAS.acao, 'ação', (id) => (['luta', 'duelo'].includes(id) && !['agravamento', 'crise'].includes(t.fase) ? 0.3 : 1));
      conflito = escolherDe(VAGAS.conflito, 'conflito', (id) => (['batalha', 'despertar'].includes(id) && !['agravamento', 'crise'].includes(t.fase) ? 0 : 1));
    }
    const lista = t.fase === 'climax' ? [t.desfecho] : VAGAS.desfecho[t.desfecho];
    const des = escolherDe(lista, 'desfecho', (id) => (id === t.desfecho ? 3 : 1));
    const c = cs.cena({ objetivo: objetivoChave, conflito: conflito?.funcao || anterior?.funcao || 'sem bloco', desfecho: t.desfecho });
    if (!c.ok) erros.push('cena e sequela: ' + c.motivo);
    if (t.fase === 'climax') {
      if (E.destino === 'sacrificio') emitir('sacrificioPorOutro', { vaga: 'arco', motivo: 'destino da ficha: sacrifício' });
      arco('resolucao');
      for (const id of ['fimDeSubtrama', 'retorno', 'novoNormal', 'epilogo']) if (sorte(0.35)) arco(id);
      const fim = escolherPonderado([0.6, 0.2, 0.2], rnd, temperatura);
      arco(['fecho', 'ganchoDeSequencia', 'perguntaAberta'][fim]) || arco('fecho');
      break;
    }
    if (i === 0) arco('primeiraVirada');
    if (i === meio && i > 0 && !escalada.slice(0, i + 1).some((x) => x.fase === 'crise')) arco('pontoMedio');
    if (['sim', 'simMas'].includes(t.desfecho) && ['ponto-medio', 'agravamento'].includes(t.fase) && sorte(0.4)) arco('falsaVitoria');
    if (t.desfecho === 'naoEPior' && t.fase === 'agravamento' && sorte(0.4)) arco('falsaDerrota');
    const reacao = escolherDe(VAGAS.reacao[t.desfecho], 'reação', (id) => (id === 'reacao' ? 2 : 1));
    const dilema = escolherDe(VAGAS.dilema, 'dilema', (id) => (id === 'dilema' ? 2 : 1));
    const d = decidir(E, t, semente, deliberacoes.at(-1)?.escolha); deliberacoes.push({ tentativa: t.tentativa, ...d });
    E = Object.freeze({ ...E, decisao: d.escolha });
    const dec = emitir('decisao', { vaga: 'decisão', motivo: `deliberador: ${d.explicacao}` }); if (dec) dec.deliberacao = d;
    const s = cs.sequela({ reacao: reacao?.funcao || 'sem bloco', dilema: dilema?.funcao || 'sem bloco', decisao: 'decisão: ' + d.escolha });
    if (!s.ok) erros.push('cena e sequela: ' + s.motivo);
    objetivoChave = 'decisão: ' + d.escolha;
    interludios(1 + escolherPonderado(Array.from({ length: Math.max(1, opcoes.densidade ?? 2) }, () => 1), rnd, temperatura));
  }
  const texto = blocos.map((b) => b.texto).join('\n\n');
  const usados = blocos.flatMap((b) => b.movimentos);
  return {
    texto, blocos, palavras: contarPalavrasCorpo(texto), escalada, deliberacoes, cenaSequela: cs.sequencia(), recusasCenaSequela: cs.recusas(),
    fios: { abertos: mem.fios.map((x) => ({ tipo: x.tipo, de: x.de })), fechados: fiosFechados.map((x) => ({ tipo: x.tipo, de: x.de, por: x.por })), encerrados: fiosEncerrados.map((x) => ({ tipo: x.tipo, de: x.de, motivo: x.motivo })) },
    memoria: atualizarMemoriaEntreHistorias(memEntre, usados), erros, estadoFinal: E, semente, temperatura, modo: temperatura === 0 ? 'deterministico' : 'probabilistico', tom, fanfic: viajante,
  };
}
