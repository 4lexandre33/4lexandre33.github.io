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
import { resolverLexico } from './lexico-contextual.js';
import { gerarFichaAutomatica, valoresCoerentes, conferirValores, temAnacronismoVA } from './autopreenchimento.js';
import { moldesDe, ORDENS, ORDEM_DA_FAMILIA } from './escalas.js';
import { VAGAS, INTERLUDIOS, pesoTransicao, fiosQuePaga, afinidade, correlacao } from './relacoes.js';
import { escolherPonderado, lerMemoriaEntreHistorias, atualizarMemoriaEntreHistorias, pesoDoMovimento, criarMemoriaHistoria } from './memoria.js';
import { criarEstadoBlocos, condicoesValem, aplicarEfeitos, avaliarCondicao } from '../blocos/estado.js';
import { pessoaCtx, nomeCtx } from '../blocos/variaveis.js';
import { planejarEscalada, criarCenaESequela } from '../dramaturgia.js';
import { decidir } from '../blocos/motor.js';
import { contarPalavrasCorpo } from '../contagem.js';
import { artigo, contrairPrep } from '../morfologia.js';
import { valoresDoUniverso, conferirBloco, invalidarMarcos, lugarDoItinerario } from './universo.js';
import { fatoVinculado } from '../blocos/estado.js';
import { registrarEntidades, entidadePresente, condicaoEntidade, aplicarEfeitosEntidade, ctxEntidade, LETRAS_ENTIDADE } from './entidades-narrativas.js';
import { APRESENTACAO_DO_TIPO, CATALOGO_ENTIDADES } from './catalogo-entidades.js';
const FUNCOES_DE_ENTIDADE = CATALOGO_ENTIDADES.map((f) => f.id);
import { FUNCOES_INFORMATIVAS } from './universo.js';

const rndDe = (semente) => { let h = 0x811c9dc5; for (const ch of String(semente)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } let a = h || 1; return () => { a = (Math.imul(a ^ (a >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; a ^= a >>> 12; return (a >>> 0) / 4294967296; }; };
const lim = (n, a, b) => Math.max(a, Math.min(b, n));
const sn = (n) => `${artigo(true, n.genero, false)} ${n.nome}`;
const NOME_EMOCAO = { medo: 'medo', raiva: 'raiva', alivio: 'alívio', culpa: 'culpa', esperanca: 'esperança', tristeza: 'tristeza', determinacao: 'determinação', vergonha: 'vergonha', desconfianca: 'desconfiança', alegria: 'alegria', ternura: 'ternura', curiosidade: 'curiosidade' };
const proximoLugarCircular = (E) => (E.lugares.length > 1 ? (E.lugar + 1) % E.lugares.length : E.lugar);
const MOVER = new Set(['transicao', 'viagem', 'travessia']);
const VALORES_DE_MENCAO = ['objetivo', 'ameaca', 'noticia', 'marco', 'aposta', 'segredo', 'decisao'];
const mencoesDe = (ctx) => VALORES_DE_MENCAO.map((k) => ctx.valores?.[k]).filter((x) => typeof x === 'string' && x.length > 3);

function valoresDe(E, tom, fanfic, pode = () => true) {
  const X = E.objeto; const prot = E.pessoas[E.protagonista]; const dono = X.com ? E.pessoas[X.com] : null; const L = E.lugares[E.lugar];
  const objetivo = X.com === E.protagonista ? `proteger ${sn(X)}` : dono && dono.vivo ? `tomar ${sn(X)} de volta das mãos de ${dono.nome}` : `encontrar ${sn(X)} antes que seja tarde`;
  const aposta = { aventura: `o futuro ${contrairPrep('de', sn(L))}`, drama: `tudo o que ainda prende ${prot.nome} às pessoas que ama`, terror: `a vida de quem ainda resta ${contrairPrep('em', sn(L))}`, romance: 'a única chance de não perder quem importa', misterio: 'a verdade sobre o que aconteceu', comedia: 'o pouco de dignidade que ainda restava' }[tom];
  const motivo = { aventura: 'porque ninguém mais teria coragem de ir', drama: 'porque uma promessa antiga pesa mais do que o medo', terror: 'porque fugir já não adianta', romance: 'porque não suporta a ideia de perder quem ama', misterio: 'porque não consegue deixar uma pergunta sem resposta', comedia: 'porque, sinceramente, ninguém mais se ofereceu' }[tom];
  const perigo = { aventura: 'uma armadilha que ninguém tinha previsto', drama: 'uma verdade que ninguém queria dizer em voz alta', terror: 'alguma coisa que não devia existir', romance: 'o medo de dizer em voz alta o que sentia', misterio: 'alguém que sabia mais do que devia', comedia: 'uma sequência de azares quase cômica' }[tom];
  const aliado = E.ordem.map((id) => E.pessoas[id]).find((p) => p.vivo && (p.papel === 'aliado' || p.papel === 'mentor') && pode(p.id));
  const ant = E.antagonista && pode(E.antagonista) && E.pessoas[E.antagonista];
  const decisao = { insistir: 'tentar de novo pelo mesmo caminho, só que com mais cuidado', ajuda: aliado ? `pedir ajuda a ${aliado.nome}` : 'pedir ajuda a quem ainda confia', negociar: ant ? `propor um acordo a ${ant.nome}` : 'buscar um acordo em vez de briga', recuar: 'recuar e esperar a hora certa', arriscar: 'arriscar tudo num único golpe' }[E.decisao] || 'seguir em frente, um passo de cada vez';
  const ff = typeof fanfic === 'object' && fanfic ? fanfic : {};
  return {
    objetivo, aposta, motivo, perigo, decisao, emocao: NOME_EMOCAO[prot.emocao] || 'inquietação',
    segredo: ant ? `alguém muito próximo vinha contando a ${ant.nome} cada passo de ${prot.nome}` : 'nada era o que parecia desde o começo',
    origem: ff.origem ? String(ff.origem) : 'o mundo de antes', universo: ff.universo ? String(ff.universo) : 'aquele mundo',
  };
}

/** Escreve uma história procedural com blocos compostos. `ficha` é a do "Escrever a história" do site. */
export function escreverProcedural(ficha00 = {}, opcoes = {}) {
  /* UC-D01: com universo, o elenco e os lugares vêm do cânone (procedural/universo.js); sem ele, só da ficha */
  const U = opcoes.universo || null;
  /* VA-E01: sem universo, o que falta na ficha a aplicação preenche (opcoes.auto: false desliga); ficha completa sem ambientação volta igual */
  const auto = !U && opcoes.auto !== false ? gerarFichaAutomatica(ficha00 || {}, { ambientacao: opcoes.ambientacao, entidades: opcoes.entidades, pedido: opcoes.auto === true }) : { ficha: ficha00, gerado: null };
  const ficha0 = auto.ficha || {}; const gerado = auto.gerado; const comLexico = !!gerado && opcoes.lexico !== false; /* lexico: false só para o A/B */ const anacronismos = []; const problemasValores = [];
  const ficha = U ? { ...ficha0, personagens: U.elenco.map((p) => ({ nome: p.nome, genero: p.genero, papel: p.papel })), lugares: U.itinerario.map((id) => U.lugares[id].nome), objeto: ficha0.objeto || 'mapa' } : ficha0;
  let E;
  try { E = criarEstadoBlocos(ficha); } catch (e) { return { erro: e.message, texto: '', blocos: [] }; }
  const ultimo = E.lugares.length - 1;
  const proximoLugar = U ? (S) => Math.min(ultimo, S.lugar + 1) : proximoLugarCircular; /* UC-D02: a rota não volta ao começo */
  const infoDe = new Map(); if (U) for (const id of E.ordem) infoDe.set(id, U.elenco.find((p) => p.nome === E.pessoas[id].nome));
  let invalidos = []; let marcoAtual = null; const recusasUniverso = [];
  /* EN-E02: entidades (objetos, veículos, criaturas, espécies, grupos, organizações, entidades, técnicas, eventos, títulos, recursos) */
  const listaEnt = [...(opcoes.entidades || ficha0.entidades || []), ...(U?.entidades || [])];
  const reg = registrarEntidades(listaEnt, { pessoas: E.ordem.map((id) => E.pessoas[id].nome), lugares: U ? [] : E.lugares.map((l) => l.nome) });
  if (reg.erros.length) return { erro: 'entidades: ' + reg.erros.join('; '), texto: '', blocos: [] };
  let ENT = Object.freeze(Object.fromEntries(reg.entidades.map((e) => [e.id, e]))); const comEntidades = reg.entidades.length > 0;
  let apresentando = false; const semBloco = []; const usosEntidade = {}; const nomeDe = (id) => E.pessoas[id]?.nome || null;
  const INFORMATIVA = new Set(FUNCOES_INFORMATIVAS);
  const tom = tomDe(ficha.tom || opcoes.tom); const fanfic = U ? (opcoes.fanfic && typeof opcoes.fanfic === 'object' ? opcoes.fanfic : true) : (opcoes.fanfic ?? ficha.fanfic ?? false); const viajante = !!fanfic;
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
  /* UC-D03: presença — quem viaja com o protagonista, quem virou aliado, ou quem está no lugar atual (ou na região que o contém) */
  const lugarId = () => (U ? lugarDoItinerario(U, E.lugar) : null);
  const cadeiaLugar = (id) => { const out = [id]; let c = U.lugares[id]?.dentro; while (c && U.lugares[c] && !out.includes(c)) { out.push(c); c = U.lugares[c].dentro; } return out; };
  const presente = (id) => {
    if (!U || id === E.protagonista) return true; const info = infoDe.get(id); if (!info) return true;
    if (info.companheiro || E.fatos.includes(fatoVinculado('aliados(A,O)', { A: E.protagonista, O: id }))) return true;
    return !!info.lugar && cadeiaLugar(lugarId()).includes(info.lugar);
  };
  const presentesNomes = () => E.ordem.filter((id) => E.pessoas[id].vivo && presente(id)).map((id) => E.pessoas[id].nome);
  const ctxPresenca = () => { const aqui = E.lugares[E.lugar]?.nome; const cad = U ? cadeiaLugar(lugarId()).map((id) => U.lugares[id]?.nome).filter(Boolean) : [aqui]; return { lugar: aqui, cadeia: cad, presentes: presentesNomes(), foco: E.pessoas[E.protagonista].nome }; };
  const entPresente = (id) => entidadePresente(ENT[id], ctxPresenca());
  /* condição de entidade com só parte das letras vinculadas: as que citam letras ainda livres ficam para depois */
  const letrasDe = (c) => { const v = Object.values(c)[0]; return (Array.isArray(v) ? v : [v]).filter((x) => typeof x === 'string' && /^[A-Z]$/.test(x)); };
  const condEntParcial = (cs, v) => (cs || []).every((c) => !letrasDe(c).every((l) => v[l]) || condicaoEntidade(c, ENT, v, nomeDe));
  function vincular(f, forcar = {}) {
    if (f.entidades && !comEntidades) return null; /* EN: sem entidades na história, as funções de entidade não entram */
    const v = { A: E.protagonista }; const usados = new Set([E.protagonista]);
    for (const papel of f.papeis.split('')) {
      if (LETRAS_ENTIDADE[papel]) continue; /* entidades depois das pessoas */
      if (papel === 'P') { v.P = forcar.P || E.protagonista; if (!presente(v.P)) return null; continue; }
      let l = vivos().filter((id) => !usados.has(id) && apresentado(id) && presente(id));
      if (papel === 'B') l = l.filter((id) => E.pessoas[id].papel === 'antagonista');
      if (papel === 'C') l = l.filter((id) => ['aliado', 'mentor'].includes(E.pessoas[id].papel) && (f.id === 'reencontro' || !E.fatos.includes(`longe(${id})`)));
      if (papel === 'O') l = l.filter((id) => !E.fatos.includes(`longe(${id})`));
      if (forcar[papel]) l = l.filter((id) => id === forcar[papel]);
      if (!l.length) return null;
      const id = papel === 'O' && !forcar.O && l.length > 1 ? l[escolherPonderado(l.map((x) => 1 / (1 + (mem.historico.filter((h) => h.O === x).length))), rnd, temperatura)] : l[0];
      v[papel] = id; usados.add(id);
    }
    for (const papel of f.papeis.split('').filter((x) => LETRAS_ENTIDADE[x])) {
      const tipo = LETRAS_ENTIDADE[papel];
      let l = Object.values(ENT).filter((e) => e.tipo === tipo && entPresente(e.id) && (e.conhecida || f.apresenta === papel)).map((e) => e.id);
      if (forcar[papel]) l = l.filter((id) => id === forcar[papel]);
      l = l.filter((id) => condEntParcial(f.condEnt, { ...v, [papel]: id }));
      if (!l.length) return null;
      v[papel] = l.length > 1 ? l[escolherPonderado(l.map((id) => 1 / (1 + (usosEntidade[id] || 0))), rnd, temperatura)] : l[0];
    }
    return condicoesValem(f.condicoes, E, v) && condEntParcial(f.condEnt, v) ? v : null;
  }
  /* VA-A02: de onde veio cada variável do bloco — ficha, cânone, gerado (pela aplicação) ou estado (derivado da história) */
  const fonteDe = (campo) => (U ? 'cânone' : gerado?.procedencia?.[campo] === 'aplicação' ? 'gerado' : 'ficha');
  const CHAVES_UNIVERSO = new Set(['mundo', 'regiao', 'poder', 'org', 'marco', 'noticia', 'era', 'ameaca']);
  function procedenciaDe(v, ctx) {
    const out = {};
    for (const [p, id] of Object.entries(v)) out[p] = LETRAS_ENTIDADE[p] ? ({ ficha: 'ficha', gerado: 'gerado' }[ENT[id]?.origem] || 'cânone') : fonteDe('personagens');
    out.L = fonteDe('lugares'); out.L2 = fonteDe('lugares'); if (!v.X) out.X = fonteDe('objeto');
    for (const k of Object.keys(ctx.valores || {})) out['valor:' + k] = CHAVES_UNIVERSO.has(k) && U ? 'cânone' : ['origem', 'universo'].includes(k) ? (fanfic && typeof fanfic === 'object' ? 'ficha' : 'padrão') : 'estado';
    return out;
  }
  function ctxDe(v) {
    const papeis = {}; for (const [p, id] of Object.entries(v)) if (!LETRAS_ENTIDADE[p]) papeis[p] = pessoaCtx(E.pessoas[id]);
    papeis.L = nomeCtx(E.lugares[E.lugar]); papeis.L2 = nomeCtx(E.lugares[proximoLugar(E)]); papeis.X = nomeCtx(E.objeto, 'objeto');
    for (const [p, id] of Object.entries(v)) if (LETRAS_ENTIDADE[p]) papeis[p] = ctxEntidade(ENT[id]); /* EN-C03 */
    const valores = valoresDe(E, tom, fanfic, presente);
    if (gerado) { /* VA-C02: variantes coerentes com o estado, pela semente */
      const nm = (id) => (id && E.pessoas[id]?.vivo && presente(id) ? E.pessoas[id].nome : null); const papelDe = (r) => E.ordem.find((id) => E.pessoas[id].papel === r);
      const Lx = E.lugares[E.lugar]; const pl = gerado.papeisDosLugares?.[E.lugar] || null;
      const ents = Object.values(ENT); const umDe = (fn) => ents.find((e) => fn(e) && entPresente(e.id)); const comArt = (e) => (e ? `${artigo(true, e.genero, e.plural)} ${e.nome}` : null);
      const xc = ents.find((e) => e.tipo === 'objeto' && e.nome === E.objeto.nome); const sitX = xc?.situacao === 'perdido' ? 'perdido' : xc?.situacao === 'quebrado' ? 'quebrado' : E.objeto.com ? 'comAlguem' : null;
      const pacto = ents.find((e) => e.tipo === 'entidade' && e.pacto);
      Object.assign(valores, valoresCoerentes({ tom, A: E.pessoas[E.protagonista].nome, B: nm(E.antagonista), C: nm(papelDe('aliado')), O: nm(papelDe('mentor')), Ln: contrairPrep('em', sn(Lx)), Ld: contrairPrep('de', sn(Lx)), papelLugar: pl,
        X: sn(E.objeto), objeto: sitX, K: comArt(umDe((e) => e.tipo === 'criatura' && ['hostil', 'selvagem'].includes(e.situacao))), R: comArt(ents.find((e) => e.tipo === 'organizacao' && e.situacao === 'ativa')),
        N: comArt(umDe((e) => e.tipo === 'entidade' && e.situacao === 'manifesta')), pacto: pacto && pacto.situacao !== 'selada' ? comArt(pacto) : null }, semente));
    }
    if (U) { /* UC-C05 e UC-C07 */
      const ant = E.antagonista ? E.pessoas[E.antagonista] : null; const vu = valoresDoUniverso(U, { lugarIdx: E.lugar, invalidos, antagonistaNome: ant?.nome, variante: blocos.length });
      Object.assign(valores, vu); marcoAtual = vu.marcoId; delete valores.marcoId;
      if (ant) valores.objetivo = [`chegar até ${U.lugares[U.destino].nome} e enfrentar ${ant.nome}`, `derrubar ${ant.nome} antes que fosse tarde`, `pôr fim ao que ${ant.nome} fazia em ${U.lugares[U.destino].nome}`][blocos.length % 3];
    }
    const problemasValores = gerado ? (() => { const ents = Object.values(ENT); return conferirValores(valores, { epoca: gerado.epoca, mortos: E.ordem.filter((x) => !E.pessoas[x].vivo).map((x) => E.pessoas[x].nome), domadas: ents.filter((e) => e.situacao === 'domada').map((e) => e.nome), seladas: ents.filter((e) => e.situacao === 'selada').map((e) => e.nome), perdidos: ents.filter((e) => e.situacao === 'perdido').map((e) => e.nome) }); })() : null; /* VA-C02: no estado de antes do bloco */
    return comLexico ? { papeis, valores, problemasValores, lexico: { ambientacao: gerado.ambientacao, tom, chave: semente + '#' + blocos.length } } : gerado ? { papeis, valores, problemasValores } : { papeis, valores };
  }
  function emitir(id, { forcar = {}, vaga = 'interlúdio', motivo = '', tolerante = false } = {}) {
    const f = POR_ID[id]; if (!f) { erros.push(`função desconhecida: ${id}`); return null; }
    if (f.vezes != null && (mem.usosFuncao[id] || 0) >= f.vezes) return null;
    if (f.fanfic && !viajante) return null;
    if (U && MOVER.has(id) && E.lugar >= ultimo) return null; /* UC-D02: no fim da rota não há para onde ir */
    const fioForca = {}; for (const fi of fiosQuePaga(id, mem.fios)) for (const [p, x] of Object.entries(fi.vinc)) if (p !== 'A' && f.papeis.includes(p) && !forcar[p]) fioForca[p] = x;
    const v = vincular(f, { ...fioForca, ...forcar }) || (Object.keys(fioForca).length ? vincular(f, forcar) : null);
    if (!v) return null;
    if (f.exigeFio && !fiosQuePaga(id, mem.fios).length) return null;
    const ctx = ctxDe(v); const invalidosAntes = [...invalidos]; const emo = f.emocao === 'neutra' && E.pessoas[E.protagonista].emocao ? E.pessoas[E.protagonista].emocao : f.emocao;
    const R = reservasDe(id, { tom, emocao: emo, extra: opcoes.movimentos || null, universo: !!U, lexico: comLexico });
    const ambienteOk = !anterior || ['transicao', 'estabelecimento', 'passagemDeTempo', 'viagem', 'travessia', 'chegada', 'reencarnacao', 'elipse'].includes(anterior.funcao) || vaga === 'ação' || f.familia === 2 || f.familia === 3 || id === 'climax' || blocos.length - ultimoAmbiente >= 7;
    const fechoOk = ['desfecho', 'decisão', 'arco', 'fio'].includes(vaga);
    let moldes = moldesDe(f.familia, { ambiente: ambienteOk, fecho: fechoOk });
    const melhor = (camada) => Math.max(...R[camada].map((m) => pesoDoMovimento(m.id, mem.usosMovimento, memEntre)));
    let pesoMolde = moldes.map((m) => m.filter((c) => c !== 'nucleo').reduce((a, c) => a * melhor(c), 1) * (m.length === 5 ? 1 : 0.3) * (m.includes('ambiente') ? 1.5 : 1) * (m.includes('fecho') ? 1.3 : 1));
    let bloco = null; const tentados = new Set(); const recusas = []; let kFinal = 0;
    for (let k = 0; k < 60 && !bloco; k++) {
      kFinal = k;
      if (k === 40) { moldes = moldesDe(f.familia); pesoMolde = moldes.map((m) => (m.length === 5 ? 3 : 1)); } /* nada coube: libera ambiente e fecho */
      if (k === 52) { moldes = [ORDENS[ORDEM_DA_FAMILIA[f.familia] || 'padrao']]; pesoMolde = [1]; } /* ainda curto: todas as camadas */
      const T = k ? Math.max(temperatura, 1) : temperatura;
      const esc = { molde: moldes[escolherPonderado(pesoMolde.map((p, i) => (k > 6 && moldes[i].length === 5 ? p * 3 : p)), rnd, T)] };
      for (const camada of esc.molde) {
        const lista = R[camada];
        const novo = (m) => !mem.usosMovimento[m.id] && !tentados.has(m.id); const temNovo = k < 20 && lista.some(novo);
        const pesos = lista.map((m) => (m.universo ? 4 : 1) * (temNovo && !novo(m) ? 0 : 1) * (tentados.has(m.id) ? 0.05 : 1) * pesoDoMovimento(m.id, mem.usosMovimento, memEntre) * Math.pow(0.05, Math.min(6, quadrigramas(resolverLexico(m.texto, ctx)).filter((q) => ngramas.has(q)).length))); /* VA-B06: as palavras léxicas como vão sair */
        esc[camada] = lista[escolherPonderado(pesos, rnd, T)];
        if (mem.usosMovimento[esc[camada].id]) (esc.repetidos = esc.repetidos || []).push({ id: esc[camada].id, forcado: !temNovo });
      }
      let b; try { b = montarBloco(id, esc, ctx); } catch (e) { erros.push(`${id}: ${e.message}`); return null; }
      if (b.cabe && comEntidades) { /* EN-E03: entidade citada tem de estar vinculada ou presente (menção por valor não conta) */
        const motivos = conferirEntidades(id, f, b.texto, v, [...mencoesDe(ctx), ...nomesVinculados(v)]);
        if (motivos.length) { recusas.push(...motivos); b.movimentos.forEach((m) => tentados.add(m)); continue; }
      }
      if (b.cabe && gerado && temAnacronismoVA(b.texto, gerado.epoca)) { recusas.push(`fora da época (${gerado.epoca})`); anacronismos.push({ funcao: id, movimentos: b.movimentos }); b.movimentos.forEach((m) => tentados.add(m)); continue; } /* VA-C04 */
      if (b.cabe && U) { /* UC-D05: verificador de coerência */
        const motivos = conferirBloco(U, { funcao: id, texto: b.texto, lugarIdx: E.lugar, presentes: presentesNomes(), invalidos, protagonistaTemPoder: !!U.poder, mencoes: [...mencoesDe(ctx), ...nomesVinculados(v)] });
        if (motivos.length) { recusas.push(...motivos); b.movimentos.forEach((m) => tentados.add(m)); continue; }
      }
      if (b.cabe) bloco = { ...b, repetidos: esc.repetidos || [] }; else b.movimentos.forEach((m) => tentados.add(m));
    }
    if (!bloco) { if (recusas.length) { recusasUniverso.push({ funcao: id, motivos: recusas }); return null; } if (tolerante) { semBloco.push(id); return null; } erros.push(`${id}: nenhuma combinação coube na faixa`); return null; }
    if (recusas.length) recusasUniverso.push({ funcao: id, motivos: recusas });
    const lugarAntes = lugarId(); const presentesAntes = U ? presentesNomes() : null; const marcoDoBloco = marcoAtual;
    if (U && ['pontoDeDivergencia', 'eventoAlterado', 'conserto'].includes(id) && marcoDoBloco) invalidos = invalidarMarcos(U, marcoDoBloco, invalidos); /* UC-C04 */
    const condicoes = f.condicoes.map((c) => ({ condicao: JSON.stringify(c), valor: avaliarCondicao(c, E, v) }));
    const entAntes = Object.fromEntries(Object.entries(v).filter(([p]) => LETRAS_ENTIDADE[p]).map(([p, eid]) => [p, { id: eid, nome: ENT[eid].nome, tipo: ENT[eid].tipo, situacao: ENT[eid].situacao, dono: ENT[eid].dono, conhecida: ENT[eid].conhecida, presente: entPresente(eid) }]));
    const lugarNomeAntes = E.lugares[E.lugar]?.nome; const entPresentesAntes = comEntidades ? Object.values(ENT).filter((e) => entPresente(e.id)).map((e) => e.nome) : null;
    const ef = [...f.efeitos]; if (f.emocao !== 'neutra') ef.push({ emocao: ['A', f.emocao] });
    const vPessoas = Object.fromEntries(Object.entries(v).filter(([p]) => !LETRAS_ENTIDADE[p]));
    const { estado, mudancas } = aplicarEfeitos(E, ef, vPessoas, { lugarDe: proximoLugar });
    let mudEnt = []; if (f.efEnt?.length) { const r2 = aplicarEfeitosEntidade(ENT, f.efEnt, v, nomeDe, { lugar: lugarNomeAntes }); ENT = r2.entidades; mudEnt = r2.mudancas; }
    for (const p of Object.keys(entAntes)) usosEntidade[v[p]] = (usosEntidade[v[p]] || 0) + 1;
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
      papeis: Object.fromEntries(Object.entries(v).filter(([p]) => !LETRAS_ENTIDADE[p]).map(([p, x]) => [p, E.pessoas[x].nome])), vinc: v,
      ...(comEntidades ? { entidades: entAntes, efeitosEntidades: mudEnt, recusasEntidade: recusas.filter((x) => x.startsWith('entidade fora de cena')), entidadesPresentes: entPresentesAntes, mencoes: [...mencoesDe(ctx), ...nomesVinculados(v)].filter((m) => bloco.texto.includes(m)) } : {}), molde: bloco.molde, movimentos: bloco.movimentos, palavras: bloco.palavras, texto: bloco.texto,
      tentativasDeMontagem: kFinal + 1, condicoes, repetidos: bloco.repetidos, efeitos: mudancas, fioAberto: abriu ? abriu.tipo : null, fiosFechados: fechou.map((x) => x.tipo), tentativa: E.tentativa, fase: E.fase, de: anterior?.funcao || null,
      ...(U ? { universo: { lugar: lugarAntes, zona: U.zonaDe[lugarAntes], presentes: presentesAntes, marco: marcoDoBloco, invalidos: invalidosAntes, mencoes: [...mencoesDe(ctx), ...nomesVinculados(v)].filter((m) => bloco.texto.includes(m) || bloco.texto.includes(m[0].toLocaleUpperCase('pt-BR') + m.slice(1))), recusas } } : {}),
    };
    if (gerado && ctx.problemasValores?.length) ent.problemasValores = ctx.problemasValores; /* VA-C05 */
    ent.procedencia = procedenciaDe(v, ctx); /* VA-A02 */
    blocos.push(ent); anterior = ent;
    if (comEntidades && MOVER.has(id) && lugarNomeAntes !== E.lugares[E.lugar]?.nome && !apresentando) { apresentando = true; apresentarEntidades(2); apresentando = false; }
    return ent;
  }
  /* nome de entidade vinculada é menção dela, não de quem aparece dentro do nome ("Piratas do Barba Branca", "Mera Mera no Mi") */
  const nomesVinculados = (v) => Object.entries(v).filter(([p]) => LETRAS_ENTIDADE[p]).map(([, id]) => ENT[id]?.nome).filter(Boolean);
  /* só nomes próprios (com maiúscula): "relógio" ou "elfos" numa frase genérica não são a entidade */
  function conferirEntidades(fid, f, texto0, v, mencoes) {
    if (INFORMATIVA.has(fid) || f.informativa) return [];
    let texto = String(texto0); for (const m of [...mencoes].sort((a, b) => b.length - a.length)) texto = texto.split(m).join(' · ');
    const vinc = new Set(Object.values(v)); const out = [];
    for (const e of Object.values(ENT)) if (!vinc.has(e.id) && e.nome.length >= 3 && /^\p{Lu}/u.test(e.nome) && new RegExp(`(^|[^\\p{L}])${e.nome.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^\\p{L}])`, 'iu').test(texto) && !entPresente(e.id)) out.push(`entidade fora de cena: ${e.nome}`);
    return out;
  }
  /* EN-E02: as entidades que estão na cena e ainda não entraram na história são apresentadas, cada uma pela função do seu tipo */
  function apresentarEntidades(max) {
    if (!comEntidades) return;
    const naoVistas = Object.values(ENT).filter((e) => !e.conhecida && !e.distante && entPresente(e.id)); const ordem = [...naoVistas.filter((e) => e.origem === 'ficha'), ...naoVistas.filter((e) => e.origem !== 'ficha')];
    for (const e of ordem.slice(0, max)) {
      const fid = e.tipo === 'tecnica' ? (e.dono === E.pessoas[E.protagonista].nome ? 'demonstracaoDeTecnica' : e.dono ? null : 'aprenderTecnica') : APRESENTACAO_DO_TIPO[e.tipo];
      const l = fid && POR_ID[fid].apresenta; if (l && ENT[e.id] && !ENT[e.id].conhecida) arco(fid, { forcar: { [l]: e.id }, motivo: `entidade: apresenta ${e.nome} (${e.tipo})` });
    }
  }
  const progresso = () => Math.min(1, (E.tentativa || 0) / n);
  function escolherDe(lista, vaga, extra = () => 1) {
    const cands = lista.filter((id) => { const f = POR_ID[id]; return f && !(f.vezes != null && (mem.usosFuncao[id] || 0) >= f.vezes) && !(f.fanfic && !viajante) && vincular(f) && (!f.exigeFio || fiosQuePaga(id, mem.fios).length); });
    if (!cands.length) return null;
    const pesos = cands.map((id) => pesoTransicao(anterior?.funcao || 'abertura', id, { tom, abertos: mem.fios, progresso: progresso(), usos: mem.usosFuncao, fanfic: viajante }) * extra(id) * (POR_ID[id].entidades ? (opcoes.pesoEntidades ?? 3) / 2 : 1) * (id === anterior?.funcao ? 0.05 : 1) || 0.01);
    const id = cands[escolherPonderado(pesos, rnd, temperatura)];
    const pq = fiosQuePaga(id, mem.fios).map((x) => x.tipo);
    return emitir(id, { vaga, motivo: `${vaga}: ${cands.length} candidatas${pq.length ? '; paga o fio ' + pq.join(', ') : ''}` });
  }
  function interludios(k) {
    for (let i = 0; i < k; i++) {
      const prev = anterior?.funcao || 'abertura';
      const cands = INTERLUDIOS.map((id) => [id, pesoTransicao(prev, id, { tom, abertos: mem.fios, progresso: progresso(), usos: mem.usosFuncao, fanfic: viajante, ultimaFamilia: anterior?.familia }) * (POR_ID[id].entidades ? (opcoes.pesoEntidades ?? 3) : 1)]).filter(([id, p]) => p > 0 && vincular(POR_ID[id]));
      const okAbre = (id) => { const t = POR_ID[id].abre; if (!t || !FIOS[t]?.obrigatorio) return true; return FIOS[t].pagam.some((pg) => POR_ID[pg] && (!POR_ID[pg].vezes || !(mem.usosFuncao[pg] >= POR_ID[pg].vezes))); };
      const lista = cands.filter(([id]) => okAbre(id) && !(progresso() >= 0.8 && FIOS[POR_ID[id].abre]?.obrigatorio));
      if (!lista.length) return;
      const j = escolherPonderado(lista.map((x) => x[1]), rnd, temperatura); const [id] = lista[j];
      const pq = fiosQuePaga(id, mem.fios).map((x) => x.tipo);
      emitir(id, { vaga: 'interlúdio', motivo: `grafo: depois de ${prev} (afinidade ${afinidade(POR_ID[prev]?.familia ?? 1, POR_ID[id].familia)}, correlação ${correlacao(prev, id)})${pq.length ? '; paga o fio ' + pq.join(', ') : ''}` });
    }
  }
  /* EN-E02: um interlúdio só entre as funções de entidade que cabem agora (estado, presença e fios) */
  function interludioDeEntidade() {
    const prev = anterior?.funcao || 'abertura';
    const lista = FUNCOES_DE_ENTIDADE.map((id) => [id, pesoTransicao(prev, id, { tom, abertos: mem.fios, progresso: progresso(), usos: mem.usosFuncao, fanfic: viajante, ultimaFamilia: anterior?.familia })]).filter(([id, p]) => p > 0 && vincular(POR_ID[id]));
    if (!lista.length) return null;
    const [id] = lista[escolherPonderado(lista.map((x) => x[1] + 0.05), rnd, temperatura)];
    const pq = fiosQuePaga(id, mem.fios).map((x) => x.tipo);
    return emitir(id, { vaga: 'interlúdio', tolerante: true, motivo: `entidade: depois de ${prev}, ${lista.length} candidatas${pq.length ? '; paga o fio ' + pq.join(', ') : ''}` }); /* interlúdio opcional: sem bloco que caiba, a história segue */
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
  /* UC-D02: um passo da rota; na chegada, quem está no lugar é apresentado (o antagonista, quando é o lugar dele) */
  function avancar(motivo) {
    const antes = E.lugar; const ok = emitir('transicao', { vaga: 'arco', motivo }) || emitir('viagem', { vaga: 'arco', motivo }) || emitir('travessia', { vaga: 'arco', motivo });
    if (!ok || E.lugar === antes) return false;
    const novos = E.ordem.filter((id) => id !== E.protagonista && E.pessoas[id].vivo && !mem.apresentados.includes(id) && presente(id));
    for (const id of novos.slice(0, 2)) { arco('apresentacao', { forcar: { P: id }, motivo: `universo: ${E.pessoas[id].nome} está em ${E.lugares[E.lugar].nome}` }); if (id === E.antagonista && sorte(0.6)) arco('apresentacaoDoAntagonista'); }
    if (!novos.length && viajante && sorte(0.3)) arco('lugar');
    return true;
  }
  /* abertura */
  if (sorte(0.25)) arco('prologo');
  arco('abertura');
  if (viajante) arco(U ? (U.modo === 'reencarnacao' ? 'reencarnacao' : U.modo === 'transmigracao' ? 'reencarnacao' : 'chegada') : sorte(0.5) ? 'chegada' : 'reencarnacao');
  if (sorte(0.35)) arco('rotina');
  arco('apresentacao', { forcar: { P: E.protagonista } });
  for (const id of [E.antagonista, ...E.ordem.filter((x) => x !== E.protagonista && x !== E.antagonista)].filter((x) => x && presente(x)).slice(0, 3)) arco('apresentacao', { forcar: { P: id } });
  if (E.antagonista && presente(E.antagonista) && sorte(0.5)) arco('apresentacaoDoAntagonista');
  else if (U && E.antagonista && !presente(E.antagonista)) arco(sorte(0.5) ? 'boato' : 'noticia', { motivo: 'universo: o antagonista está longe e chega por notícia' });
  if (viajante) arco('reconhecimentoDoCanone');
  apresentarEntidades(opcoes.maxApresentacoes ?? 6);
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
    if (U) { /* UC-D02: a rota avança pelas tentativas e o clímax só começa no lugar do antagonista */
      const faltam = ultimo - E.lugar; const restam = Math.max(1, escalada.length - 1 - i);
      if (t.fase === 'climax') { pagarFios(); arco('segundaVirada'); for (let g = 0; g < E.lugares.length && E.lugar < ultimo; g++) if (!avancar('universo: a rota até o antagonista')) break; }
      else if (i > 0 && faltam > 0 && (faltam >= restam || sorte(0.6))) avancar(`universo: rota (${faltam} trecho(s) até ${E.lugares[ultimo].nome})`);
      else if (i > 0 && t.fase !== 'crise' && sorte(0.5)) arco('estabelecimento');
    } else if (t.fase === 'climax') { pagarFios(); arco('segundaVirada'); if (E.lugares.length > 1 && sorte(0.5)) arco('transicao'); }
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
    if (comEntidades) for (let k = 0; k < (opcoes.blocosDeEntidade ?? 1); k++) interludioDeEntidade(); /* EN-E02: as entidades avançam a cada sequência */
  }
  const texto = blocos.map((b) => b.texto).join('\n\n');
  const usados = blocos.flatMap((b) => b.movimentos);
  return {
    texto, blocos, palavras: contarPalavrasCorpo(texto), escalada, deliberacoes, cenaSequela: cs.sequencia(), recusasCenaSequela: cs.recusas(),
    fios: { abertos: mem.fios.map((x) => ({ tipo: x.tipo, de: x.de })), fechados: fiosFechados.map((x) => ({ tipo: x.tipo, de: x.de, por: x.por })), encerrados: fiosEncerrados.map((x) => ({ tipo: x.tipo, de: x.de, motivo: x.motivo })) },
    memoria: atualizarMemoriaEntreHistorias(memEntre, usados), erros, estadoFinal: E, semente, temperatura, modo: temperatura === 0 ? 'deterministico' : 'probabilistico', tom, fanfic: viajante,
    entidades: comEntidades ? Object.values(ENT) : null, semBloco,
    ...(gerado ? { gerado: { ...gerado, ficha: { personagens: ficha0.personagens, lugares: ficha0.lugares, objeto: ficha0.objeto, tom: ficha0.tom, entidades: ficha0.entidades || [] }, anacronismosRecusados: anacronismos.length, problemasValores: [...new Set(blocos.flatMap((b) => b.problemasValores || []))] } } : {}),
    universo: U ? { franquia: U.franquia, mundo: U.mundo, entrada: U.entrada, modo: U.modo, era: U.era, itinerario: U.itinerario.map((id) => U.lugares[id].nome), destino: U.lugares[U.destino].nome, chegouAoDestino: E.lugar === ultimo, antagonista: E.antagonista ? E.pessoas[E.antagonista].nome : null, invalidados: invalidos, recusas: recusasUniverso } : null,
  };
}
