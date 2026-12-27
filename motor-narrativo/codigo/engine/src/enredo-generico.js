/**
 * Motor narrativo — v4.45 · BUG-024: enredo genérico, sem o esqueleto do piloto.
 *
 * Um pacote com `"enredo": "generico"` não precisa dos sete papéis do piloto, dos ambientes dele, das técnicas do
 * protagonista nem do vocabulário de tradução. O enredo é montado com o que o pacote tem:
 *  - elenco livre: quantos protagonistas houver (o foco gira entre eles), antagonistas se houver, qualquer outro papel;
 *  - um arco por obra: começo (estabelecer, apresentar, desenvolver), meio (investigar, complicar, descobrir, revelar,
 *    confrontar, descansar, recuperar…) e fim (confrontar, resolver, transformar) — as funções de cena da seção 60;
 *  - cada cena é um contrato (cenas.js) com participantes, focalizador, lugar do pacote, questões abertas tiradas das
 *    entidades e das metas, informações permitidas (as pistas das entidades, cada uma revelada uma vez a cada um);
 *  - cada beat é um evento do núcleo ou um movimento de discurso, e uma frase; a descrição do lugar sai das frases
 *    sensoriais do próprio pacote (som, cheiro, luz, tato).
 *
 * É um enredo mínimo: a prosa é a dos moldes de cena, bem mais simples que a do piloto. O que ele garante é que um
 * universo sem nada do piloto gera uma obra coerente com o núcleo (cada frase com o seu evento ou movimento). Sem
 * checkpoint nem retomada nesta versão (a obra inteira é barata de refazer).
 */
import { criarNucleo } from './nucleo.js';
import { criarContrato, realizarCena, FUNCOES_CENA } from './cenas.js';
import { contrair } from './prosa.js';
import { criarCheckpointer, exporEstado, escalarRng } from './serializacao.js';
import { hashTexto } from './memoria.js';

/** Gerador pseudoaleatório determinístico (mulberry32 sobre um hash da semente). */
function rng(semente) {
  let h = 1779033703 ^ String(semente).length;
  for (const ch of String(semente)) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  const f = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  Object.defineProperty(f, 'estadoRng', { get: () => a, set: (x) => { a = x; } }); return f; // MN-D08: estado do sorteador vai no checkpoint
}

const FASES = {
  inicio: ['estabelecer', 'apresentar', 'desenvolver'],
  meio: ['investigar', 'complicar', 'descobrir', 'revelar', 'confrontar', 'descansar', 'recuperar', 'preparar', 'reorientar', 'contextualizar', 'desenvolver'],
  fim: ['confrontar', 'resolver', 'transformar', 'descansar'],
};
const COM_ADVERSARIO = new Set(['complicar', 'confrontar', 'resolver']);
/* MN-H08: orçamento de palavras por função da cena (peso relativo à média) — confronto e revelação pedem mais espaço,
   descanso e contexto pedem menos. A cena que fica abaixo do seu orçamento cresce por desenvolvimento: decisão,
   reação de quem está junto e consequência, cada passo com o seu evento no núcleo e a causa do passo anterior.
   Nunca cresce por adereço (descrição, objeto, percepção a mais). */
export const PESO_FUNCAO = Object.freeze({ estabelecer: 0.9, apresentar: 0.9, desenvolver: 1, investigar: 1, complicar: 1.2, descobrir: 1.15, revelar: 1.3, confrontar: 1.4, descansar: 0.6, recuperar: 0.7, preparar: 0.85, reorientar: 0.85, contextualizar: 0.7, resolver: 1.35, transformar: 1.2 });
/* frases de desenvolvimento compostas de uma abertura e um núcleo: muitas combinações por personagem, para crescer sem
   repetir (só entra frase ainda não usada na obra) */
const ABR = ['', 'Naquela hora, ', 'Sem pensar duas vezes, ', 'Depois de um longo silêncio, ', 'Ainda com a voz presa, ', 'Quase sem querer, ', 'De repente, ', 'Por fim, '];
const comp = (nucleos) => (...a) => ABR.flatMap((ab) => nucleos.map((f) => { const t = f(...a); return ab + t; })) /* os núcleos já começam com nome próprio (maiúscula) ou com minúscula comum */.map((t) => t.replace(/^([a-zà-ú])/u, (m) => m.toUpperCase()));
const DEV = {
  decidir: comp([(F, m) => `${F} decidiu não esperar mais: ${m}.`, (F, m) => `${F} escolheu, de vez: ${m}.`, (F, m) => `${F} pesou o que perdia e o que ganhava, e escolheu ${m}.`, (F, m) => `${F} resolveu, sem dizer nada a ninguém: ${m}.`,
    (F, m) => `${F} entendeu que, se não fosse agora, não seria nunca: ${m}.`, (F, m) => `${F} tomou partido — ${m}.`, (F, m) => `${F} riscou as outras saídas e ficou com uma só: ${m}.`, (F, m) => `${F} assumiu o risco: ${m}.`]),
  reagirContra: comp([(F, O) => `${O} disse a ${F} que haveria troco.`, (F, O) => `${O} respondeu com um silêncio que pesou mais do que uma ameaça.`, (F, O) => `${O} avisou a ${F} que aquilo teria preço.`, (F, O) => `${O} riu, mas o riso não chegou aos olhos.`,
    (F, O) => `${O} deu as costas a ${F} e saiu batendo a porta.`, (F, O) => `${O} guardou aquilo para cobrar depois, e ${F} percebeu.`, (F, O) => `${O} zombou de ${F} na frente de todos.`, (F, O) => `${O} fechou o rosto e não disse mais nenhuma palavra a ${F}.`]),
  reagirFavor: comp([(F, O) => `${O} prometeu a ${F} ajudar no que pudesse.`, (F, O) => `${O} concordou, ainda que com medo do que viria.`, (F, O) => `${O} quis saber de ${F} o que viria depois, e ficou para ouvir.`, (F, O) => `${O} segurou o braço de ${F}, sem disfarçar a preocupação.`,
    (F, O) => `${O} ofereceu a ${F} o pouco que tinha guardado.`, (F, O) => `${O} disse que iria junto, e ${F} não teve coragem de recusar.`, (F, O) => `${O} discordou em voz alta, mas ficou ao lado de ${F}.`, (F, O) => `${O} ajudou ${F} a pensar no próximo passo.`]),
  consequencia: comp([(F) => `${F} teve de refazer os planos do dia seguinte.`, (F) => `a escolha deixou ${F} sem caminho de volta.`, (F) => `o preço veio logo: ${F} perdeu a chance de recuar.`, (F) => `ninguém mais olhou para ${F} do mesmo jeito.`,
    (F) => `a notícia da escolha de ${F} correu pela vizinhança.`, (F) => `o que ${F} tinha guardado foi gasto ali mesmo.`, (F) => `uma porta se abriu para ${F}, e outra, mais antiga, se fechou.`, (F) => `${F} ganhou um aliado e, sem saber, um inimigo.`]),
};
const contarPalavras = (t) => (t.match(/\S+/g) || []).length;
const SENTIDOS = ['som', 'cheiro', 'luz', 'tato'];
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function* gerarObraGenerica(opcoes, U) {
  const nCap = Math.max(1, opcoes.capitulos ?? 3); const alvo = opcoes.palavras ?? 1200;
  const rnd = rng(`${opcoes.semente ?? 'generico'}|${U.id}`); const um = (l) => l[Math.floor(rnd() * l.length)];
  const elenco = U.elenco; const pers = Object.fromEntries(elenco.map((p) => [p.id, { nome: p.nome, genero: p.genero }]));
  const N = criarNucleo({ universo: U.nome, personagens: pers, epistemicaEstrita: !!opcoes.epistemicaEstrita }); /* MN-E01 */
  N.definirInstante({ cap: 0, cena: 0 }); for (const l of U.lugares) N.emitir('definir_lugar', { lugar: l.nome });
  const MARCOS = opcoes.pacote?.manifesto?.canone?.marcos || []; const MARCOS_FEITOS = []; /* CA-G05 */
  const prot = elenco.filter((p) => p.papel === 'protagonista'); const adv = elenco.filter((p) => p.papel === 'antagonista');
  const outros = (id) => elenco.filter((p) => p.id !== id);
  // informações do mundo que podem ser reveladas (das entidades do pacote) e questões que elas respondem
  const fatos = (U.entidades || []).map((e) => ({ info: `${e.nome} tinha vindo de ${e.origem || 'um lugar que ninguém dizia'}`, questao: `de onde tinha vindo ${e.nome}` }));
  const rendimento = { cenas: 0, palavras: 0 }; const vistas = new Set(); /* MN-H09: palavras por cena medidas nesta obra */ const recentes = []; const usado = new Set(); const ditas = new Map(); const lembrou = new Set();
  // escolhe a forma de dizer o beat ainda não usada na obra (ou a menos usada): a repetição é o defeito mais visível
  const escolher = (formas) => { let m = null, mv = Infinity; for (const f of formas) { const t = contrair(f); const v = ditas.get(t) || 0; if (v < mv) { m = t; mv = v; } if (!v) break; } ditas.set(m, (ditas.get(m) || 0) + 1); return m; }; const capitulos = []; let total = 0;
  const descrever = (l) => { const s = SENTIDOS.filter((k) => Array.isArray(l[k]) && l[k].length); if (!s.length) return null; const a = um(s); let b = um(s); if (b === a && s.length > 1) b = s.find((x) => x !== a); const x = um(l[a]), y = um(l[b]); return contrair(x === y ? `Em ${l.nome}, ${x}.` : um([`Em ${l.nome}, ${x}; e ${y}.`, `${cap1(x)} — era assim em ${l.nome}. E ${y}.`, `Havia ${x} em ${l.nome}, e ${y}.`])); };
  const perceber = (l, nome) => { const k = SENTIDOS.filter((s) => Array.isArray(l[s]) && l[s].length); return k.length ? contrair(`${nome} reparou ${um(['em', 'logo em', 'primeiro em'])} ${um(l[um(k)])}.`) : null; };
  // MN-D08: mesma execução durável do piloto (checkpoint com manifesto, retomada, parada a pedido, eventos por capítulo),
  // com o planejador genérico. O estado é o núcleo, o sorteador, as memórias de repetição e o total de palavras.
  const G = exporEstado({}, { recentes, usado, ditas, lembrou, capitulos, ...(opcoes.piso ? { rendimento, vistas } : {}) }, { rnd: escalarRng(rnd), total: [() => total, (x) => { total = x; }] });
  const CKA = Math.max(0, Math.floor(Number(opcoes.checkpointACada) || 0)); const CTRL = opcoes.controle || null; const HASHES = [];
  const manifesto = () => ({ obraId: opcoes.obraId ?? null, ramo: opcoes.ramo ?? 'principal', semente: opcoes.semente ?? null, palavras: opcoes.palavras ?? null, universo: U.id ?? null, versaoPacote: U.versao ?? U.manifesto?.versao ?? null, pacote: opcoes.pacote ? hashTexto(JSON.stringify(opcoes.pacote)) : null, viajante: null, motor: opcoes._versaoCheckpoint ?? null, enredo: 'generico' });
  const CKP = (CKA || opcoes.retomar || CTRL) ? criarCheckpointer({ sistemas: { NUC: N, G }, versao: opcoes._versaoCheckpoint ?? '' }) : null;
  const checkpoint = (c) => CKP.exportar({ capitulo: c, capitulosPlanejados: nCap, semente: opcoes.semente ?? null, hashes: [...HASHES], manifesto: manifesto() });
  let C0 = 0; let ramificadoDe = null;
  if (opcoes.retomar) { const v = CKP.verificar(opcoes.retomar); if (!v.ok) { const e = new Error(v.erro); e.motivo = v.motivo; throw e; }
    const m0 = opcoes.retomar.meta; if (m0.capitulosPlanejados !== nCap) { const e = new Error(`checkpoint de uma obra com ${m0.capitulosPlanejados} capítulos; pedida com ${nCap}`); e.motivo = 'obra'; throw e; }
    const ma = m0.manifesto; if (ma) { const mb = manifesto(); const NOMES = { semente: 'semente', palavras: 'alvo de palavras', universo: 'universo', versaoPacote: 'versão do pacote', pacote: 'pacote', obraId: 'obra', enredo: 'enredo' };
      const dif = Object.keys(NOMES).filter((k) => JSON.stringify(ma[k] ?? null) !== JSON.stringify(mb[k] ?? null));
      if (dif.length && mb.ramo === ma.ramo) { const e = new Error(`retomada recusada: ${dif.map((k) => `${NOMES[k]} ${JSON.stringify(ma[k] ?? null)} no checkpoint, ${JSON.stringify(mb[k] ?? null)} pedido`).join('; ')}. Para continuar com outra configuração, declare um ramo novo (opcoes.ramo).`); e.motivo = 'manifesto'; e.campos = dif; throw e; }
      if (dif.length) ramificadoDe = { ramo: ma.ramo, capitulo: m0.capitulo, campos: dif }; }
    const meta = CKP.restaurar(opcoes.retomar); C0 = meta.capitulo; HASHES.push(...(meta.hashes || [])); }
  let idxEv = opcoes.indiceEventosInicial ?? (C0 ? N.totalEventos() : 0);
  for (let c = C0 + 1; c <= nCap; c++) {
    const fase = nCap === 1 ? 'inicio' : c === 1 ? 'inicio' : c === nCap ? 'fim' : 'meio';
    /* MN-H09: com piso, o número de cenas sai do rendimento medido das cenas anteriores (palavras por cena), até 160 */
    const LIM_CENAS = opcoes.piso ? 160 : 40; const porCena = rendimento.cenas ? rendimento.palavras / rendimento.cenas : 40;
    let semMaterial = false; let nCenas = opcoes.piso ? Math.max(3, Math.min(LIM_CENAS, Math.ceil((Math.max(opcoes.piso, alvo) * 1.12) / porCena))) : Math.max(3, Math.min(40, Math.round(alvo / 45))); const cenas = []; const frases = []; const plano = []; const nCenasBase = Math.max(3, Math.min(40, Math.round(alvo / 45))); /* o que o capítulo teria sem piso: além disso, cada cena precisa trazer material novo */
    /* CA-G05: com opcoes.marcosCanonicos, o marco canônico sugerido para este capítulo vira uma cena de resolução com o objetivo do
       marco e os participantes que estão no elenco; o evento fica ligado ao marco (gatilhos do cânone) em marcosRealizados */
    if (opcoes.marcosCanonicos) for (const m of MARCOS.filter((x) => x.capituloSugerido === c)) {
      const part = (m.participantes || []).map((id) => elenco.find((p) => p.id === id)).filter(Boolean); const foco = part[0] || prot[0] || elenco[0]; const outro = part.find((p) => p.id !== foco.id) || null;
      const contrato = criarContrato({ funcao: 'resolver', id: `cap${c}-marco-${m.id}`, arco: U.nome, subarco: `capítulo ${c}`, objetivoNarrativo: `marco canônico: ${m.descricao}`, participantes: outro ? [foco.id, outro.id] : [foco.id], focalizador: foco.id,
        estadoInicial: { lugar: U.lugares[0].nome, descricao: descrever(U.lugares[0]), percepcao: perceber(U.lugares[0], foco.nome), objetivo: m.descricao, lembranca: null },
        conflitos: [], questoesAtivas: [m.descricao], informacoesPermitidas: [], transformacoesPretendidas: [...FUNCOES_CENA.resolver.transforma], consequenciasPossiveis: [], condicoesEncerramento: ['beats realizados'] });
      N.definirInstante({ cap: c, cena: 0 }); const r = realizarCena(contrato, N, { escolher }); if (!r.ok) continue;
      const evObj = (x) => (typeof x === 'string' ? N.eventos.find((e) => e.id === x) : x); const evRes = r.eventos.map(evObj).find((e) => e?.tipo === 'resolver_cena') || evObj(r.eventos.at(-1)); MARCOS_FEITOS.push({ marco: m.id, capitulo: c, evento: evRes?.id ?? null, gatilhos: m.gatilhos || [], participantes: part.map((p) => p.id) });
      for (const b of r.beats) frases.push({ texto: b.texto, tipo: b.modo === 'evento' ? 'acao' : b.movimento, quem: foco.id, idxCena: -1, ev: b.evento ? [b.evento] : null, evOrigem: b.evento ? 'marco' : null, movimento: b.movimento ?? null, funcao: 'resolver' });
      cenas.push({ funcao: 'resolver', lugar: U.lugares[0].nome, foco: foco.nome, beats: r.beats.length, encerrada: r.encerrada, marco: m.id }); plano.push('resolver');
    }
    for (let k = 0; k < nCenas; k++) {
      /* MN-H09: com piso, se o rendimento das cenas já feitas não chega ao piso, o capítulo ganha cenas antes do fecho */
      /* só estende enquanto as cenas trazem material novo: se as duas últimas cenas repetiram mais de 60% das frases, o mundo
         não tem o que dizer de novo e o piso falha com diagnóstico, em vez de encher com repetição (pedir mais enredo) */
      if (opcoes.piso && k >= 3 && !semMaterial) { const feitas = frases.reduce((t, f) => t + contarPalavras(f.texto), 0); const ult = frases.filter((f) => f.idxCena === k - 1 || f.idxCena === k - 2);
        if (ult.length && ult.filter((f) => f.repetida).length / ult.length > 0.6 && k > nCenasBase) { semMaterial = true; nCenas = Math.min(nCenas, k + (fase === 'fim' ? 3 : 0)); } /* para de encher: o capítulo fecha (com o desfecho, se for o último) */
        while (!semMaterial && nCenas < LIM_CENAS && (feitas / k) * nCenas < opcoes.piso * 1.04) nCenas++; }
      const lista = fase === 'inicio' && k < FASES.inicio.length ? [FASES.inicio[k]] : fase === 'fim' && k >= nCenas - 3 ? [FASES.fim[k - (nCenas - 3)]] : FASES[fase === 'fim' ? 'meio' : fase].filter((f) => !recentes.includes(f));
      const funcao = um(lista.length ? lista : FASES.meio); recentes.push(funcao); if (recentes.length > 3) recentes.shift();
      const foco = prot.length ? prot[(c + k) % prot.length] : elenco[0];
      const amigos = outros(foco.id).filter((p) => !adv.includes(p)); const cand = COM_ADVERSARIO.has(funcao) && adv.length ? adv : amigos.length ? amigos : outros(foco.id); const outro = cand.length ? um(cand) : null;
      const lugar = um(U.lugares);
      const novo = fatos.filter((f) => !usado.has(foco.id + '|' + f.info));
      const f0 = ['revelar', 'descobrir', 'investigar'].includes(funcao) ? novo[0] : null; if (f0) usado.add(foco.id + '|' + f0.info);
      const pendente = fatos.find((f) => !usado.has(foco.id + '|' + f.info));
      const meta = um(foco.metas || ['seguir em frente']);
      const contrato = criarContrato({
        funcao, id: `cap${c}-cena${k}`, arco: U.nome, subarco: `capítulo ${c}`, objetivoNarrativo: `${funcao}: ${FUNCOES_CENA[funcao].descricao}`,
        participantes: outro ? [foco.id, outro.id] : [foco.id], focalizador: foco.id,
        estadoInicial: { lugar: lugar.nome, descricao: descrever(lugar), percepcao: perceber(lugar, foco.nome), objetivo: meta, lembranca: lembrou.has(foco.id + meta + c) ? null : (lembrou.add(foco.id + meta + c), `${foco.nome} pensou no que ainda faltava: ${meta}.`) },
        conflitos: outro && adv.includes(outro) ? [`uma disputa aberta com ${outro.nome}`] : [], questoesAtivas: f0 ? [f0.questao] : pendente ? [pendente.questao] : [],
        informacoesPermitidas: f0 ? [f0.info] : [], transformacoesPretendidas: [...FUNCOES_CENA[funcao].transforma], consequenciasPossiveis: [], condicoesEncerramento: ['beats realizados'],
      });
      // sem informação a revelar, a cena de revelação vira descoberta interior (contrato válido)
      if (FUNCOES_CENA[funcao].exigeInformacao && !contrato.informacoesPermitidas.length) contrato.funcao = 'reorientar';
      if (FUNCOES_CENA[contrato.funcao].exigeOutro && !outro) contrato.funcao = 'descansar';
      N.definirInstante({ cap: c, cena: k });
      const r = realizarCena(contrato, N, { escolher }); if (!r.ok) continue;
      /* MN-H08: crescer até o orçamento da função por decisão, reação e consequência (no máximo um de cada) */
      const devs = []; if (!opcoes.semDesenvolvimento) { const orc = (alvo / nCenas) * (PESO_FUNCAO[contrato.funcao] ?? 1); let palavras = r.beats.reduce((t, b) => t + contarPalavras(b.texto), 0); let causa = r.eventos.at(-1) ?? null;
        const passo = (tipo, papeis, forma0, extraCausas = []) => { const forma = forma0.filter((t) => !ditas.get(contrair(t))); if (!forma.length) return false; /* só frase ainda não usada na obra: crescer nunca aumenta a repetição */ let ev = null; try { ev = N.emitir(tipo, papeis, { causas: [causa, ...extraCausas].filter(Boolean), testemunhas: contrato.participantes.map((p) => N.pers(p)), intencao: 'desenvolvimento: ' + contrato.funcao, fonte: 'cena ' + contrato.id }); } catch { ev = null; }
          if (!ev) return false; const texto = escolher(forma); devs.push({ texto, ev, movimento: tipo === 'escolher' ? 'decidir' : tipo === 'mudar_relacao' ? 'reagir' : 'consequencia' }); palavras += contarPalavras(texto); causa = ev; return true; };
        if (causa && palavras < orc * 0.85 && !['descansar', 'contextualizar'].includes(contrato.funcao)) passo('escolher', { agente: N.pers(foco.id), escolhida: meta, descartada: 'esperar' }, DEV.decidir(foco.nome, meta));
        if (palavras < orc * 0.85 && devs.length && outro) { const contra = adv.includes(outro); passo('mudar_relacao', { agente: N.pers(outro.id), paciente: N.pers(foco.id), delta: contra ? -1 : 1 }, (contra ? DEV.reagirContra : DEV.reagirFavor)(foco.nome, outro.nome)); }
        if (palavras < orc * 0.85 && devs.length) passo('consequencia', { agente: N.pers(foco.id), papel: 'consequencia', resultado: 'sim' }, DEV.consequencia(foco.nome), devs.length > 1 ? [devs[0].ev] : []); }
      cenas.push({ funcao: contrato.funcao, lugar: lugar.nome, foco: foco.nome, beats: r.beats.length, encerrada: r.encerrada }); plano.push(contrato.funcao);
      /* MN-Q06: cena acrescentada só para alcançar o piso (além do que o capítulo teria sem piso) entra só com o que tem
         função causal (evento) ou afetiva (lembrança, interioridade); descrição, percepção e exposição ficam de fora */
      const expansao = !!opcoes.piso && k >= nCenasBase; const AFETIVOS = new Set(['lembrar', 'interiorizar']);
      for (const b of r.beats) { const fx = b.modo === 'evento' ? 'causal' : AFETIVOS.has(b.movimento) ? 'afetiva' : null; if (expansao && !fx) continue;
        frases.push({ texto: b.texto, tipo: b.modo === 'evento' ? 'acao' : b.movimento, quem: foco.id, idxCena: k, ev: b.evento ? [b.evento] : null, evOrigem: b.evento ? 'plano' : null, movimento: b.movimento ?? null, funcao: contrato.funcao, ...(expansao ? { expansao: true, funcaoExpansao: fx } : {}) }); }
      if (opcoes.piso) for (const f of frases.filter((x) => x.idxCena === k && x.repetida === undefined)) { f.repetida = vistas.has(f.texto); vistas.add(f.texto); }
      for (const d of devs) frases.push({ texto: d.texto, tipo: 'acao', quem: foco.id, idxCena: k, ev: [d.ev], evOrigem: 'desenvolvimento', movimento: d.movimento, funcao: contrato.funcao, desenvolvimento: true, funcaoExpansao: d.movimento === 'reagir' ? 'afetiva' : 'causal', ...(expansao ? { expansao: true } : {}) });
    }
    const corpo = []; let cenaAnt = -1, par = [];
    for (const f of frases) { if (f.idxCena !== cenaAnt && par.length) { corpo.push(par.join(' ')); par = []; } cenaAnt = f.idxCena; par.push(f.texto); }
    if (par.length) corpo.push(par.join(' '));
    const titulo = `Capítulo ${c} — ${cap1(fase === 'inicio' ? 'o começo' : fase === 'fim' ? 'o desfecho' : um(['o caminho', 'as perguntas', 'o que ficou', 'a travessia', 'o peso das coisas']))}`;
    const texto = `${titulo}\n\n${corpo.join('\n\n')}`; const palavras = (texto.match(/\S+/g) || []).length; total += palavras;
    rendimento.cenas += cenas.length; rendimento.palavras += palavras; const capitulo = { numero: c, titulo, plano, cenas, frases, palavras, texto, generico: true, ...(opcoes.piso && nCenas >= LIM_CENAS ? { limiteDeCenas: LIM_CENAS } : {}), ...(semMaterial ? { semMaterial: true } : {}) };
    HASHES.push(hashTexto(texto));
    if (opcoes.aoEventosDoCapitulo) { const evs = N.eventosDesde(idxEv); idxEv = N.totalEventos(); opcoes.aoEventosDoCapitulo(c, evs); }
    capitulos.push(capitulo); yield capitulo;
    if (CKA && c % CKA === 0 && c < nCap) opcoes.aoCheckpoint?.(checkpoint(c));
    if (CTRL?.checkpoint) { CTRL.checkpoint = false; opcoes.aoCheckpoint?.(checkpoint(c)); }
    if (CTRL?.parar) { CTRL.persistido = Promise.resolve(); return; }
  }
  return { universo: { id: U.id, nome: U.nome, enredo: 'generico' }, generico: true, ...(opcoes.marcosCanonicos ? { marcosRealizados: MARCOS_FEITOS } : {}), capitulos, palavras: total, nucleoAPI: N, observabilidade: { hashes: HASHES, ...(C0 ? { retomadaEm: C0 } : {}), ...(ramificadoDe ? { ramificadoDe } : {}) }, persistir: async () => {}, elenco: elenco.map((p) => ({ id: p.id, nome: p.nome, papel: p.papel })) };
}
