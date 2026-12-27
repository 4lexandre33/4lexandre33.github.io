/**
 * Motor narrativo — CA-C04 e CA-C06: compilar a base canônica de uma franquia num pacote jogável.
 *
 * `compilarPacote(F, { apos, cont, elenco, protagonista, modo, viajante })` corta a franquia num ponto da linha do tempo
 * (depois do evento `apos`, numa continuidade) e monta um pacote de enredo "generico" que o gerador aceita: elenco vivo
 * naquele ponto, lugares com sentidos, regras do universo, objetos e os próximos marcos canônicos. O pacote leva no
 * manifesto de onde veio (franquia, continuidade, ponto de corte, modo de entrada), para a obra poder conferir fidelidade.
 *
 * Modos de entrada (CA-C06): transmigração (a alma do viajante ocupa o corpo de um personagem que existe), reencarnação
 * (nasce de novo, criança, com memórias), inserção (entra como personagem novo), troca de corpo (dois trocam de lugar),
 * invocação (chamado de fora por alguém do mundo) e regressão (volta no tempo para antes de um ponto, lembrando do depois).
 * Texto de sentidos e metas padrão escrito para o motor. Módulo sem estado.
 */
import { estadoNoPonto, eventosDaContinuidade, listaDe } from './canone-base.js';
import { criarCatalogoGatilhos } from './gatilhos.js';
import { MODOS_ENTRADA } from './canone-base.js';

/* sentidos genéricos por tipo de lugar (palavra do nome → ambiente), para lugares sem sentidos na base */
const SENTIDOS = {
  escola: { amb: ['escola'], som: ['passos ecoando no corredor', 'o sinal distante'], cheiro: ['giz e madeira encerada'], luz: ['a luz branca das janelas altas'], tato: ['a carteira fria sob as mãos'] },
  cidade: { amb: ['cidade'], som: ['buzinas e passos apressados', 'o trem passando ao longe'], cheiro: ['asfalto quente e comida de rua'], luz: ['o brilho dos letreiros'], tato: ['o empurrão da multidão'] },
  casa: { amb: ['casa'], som: ['o rangido do assoalho', 'uma porta batendo lá dentro'], cheiro: ['chá e madeira velha'], luz: ['a luz baixa de uma lâmpada'], tato: ['o tatame sob os pés'] },
  natureza: { amb: ['floresta'], som: ['o vento nas folhas', 'um pássaro que se cala'], cheiro: ['terra molhada'], luz: ['o sol quebrado entre os galhos'], tato: ['o chão irregular de raízes'] },
  mar: { amb: ['porto'], som: ['as ondas contra o casco', 'gaivotas'], cheiro: ['sal e alcatrão'], luz: ['o reflexo do sol na água'], tato: ['o vento úmido no rosto'] },
  ruina: { amb: ['ruína'], som: ['pedras soltas caindo', 'o silêncio pesado'], cheiro: ['poeira e mofo'], luz: ['frestas de luz no escuro'], tato: ['a parede fria e áspera'] },
  templo: { amb: ['templo'], som: ['um sino ao longe', 'o eco dos próprios passos'], cheiro: ['incenso queimado'], luz: ['velas tremendo'], tato: ['a pedra lisa do piso'] },
  fortaleza: { amb: ['fortaleza'], som: ['metal contra metal', 'ordens gritadas'], cheiro: ['ferro e fumaça'], luz: ['tochas nas muralhas'], tato: ['o frio da pedra grossa'] },
  campo: { amb: ['campo'], som: ['o vento no capim', 'insetos'], cheiro: ['grama cortada'], luz: ['o céu aberto'], tato: ['o sol na nuca'] },
  outro: { amb: ['lugar estranho'], som: ['um zumbido que não vem de lugar nenhum'], cheiro: ['algo que ele não conseguia nomear'], luz: ['uma luz sem fonte'], tato: ['o ar denso demais'] },
};
const TIPO_LUGAR = [[/escola|academia|colégio|colegio|universidade/i, 'escola'], [/templo|santu|igreja|tumba|câmara/i, 'templo'], [/mansão|mansao|residência|residencia|casa|vila\b/i, 'casa'], [/fortaleza|castelo|base|prisão|prisao|quartel/i, 'fortaleza'],
  [/floresta|monte|montanha|ilha|selva|bosque/i, 'natureza'], [/mar|porto|baía|baia|oceano|rio/i, 'mar'], [/ruína|ruina|cratera|escombro/i, 'ruina'], [/campo|planície|planicie|vale|deserto/i, 'campo'], [/domínio|dominio|reino|mundo|plano|dimensão|dimensao/i, 'outro'], [/.*/, 'cidade']];
const VOZES = [[/debochad|brincalh|arrogante|o mais forte|zombeteir/i, 'debochado'], [/frio|cruel|calculista|soberano|impiedos/i, 'frio'], [/severo|rígido|rigido|disciplin|sério|serio/i, 'severo'], [/formal|educad|nobre|cortês|cortes/i, 'formal'], [/contido|seco|reservad|quieto/i, 'seco'], [/.*/, 'calmo']];
const TIPO_TEC = [[/olho|percep|sentir|visão|visao|detec/i, 'percepcao'], [/revers|cura|regener/i, 'cura'], [/teletransp|voo|voar|velocid|movimento|projeção|projecao/i, 'movimento'], [/defesa|barreira|escudo|infinito|ilimitado|domínio simples|dominio simples/i, 'defesa'], [/.*/, 'ataque']];
const pick = (tab, txt) => tab.find(([rx]) => rx.test(txt))[1];
const PAPEL = (p) => (/protagonista/i.test(p) ? 'protagonista' : /vil|antagon|traidor|rival(?! que)/i.test(p) ? 'antagonista' : /mentor|professor|diretor|mestre/i.test(p) ? 'mentor' : 'aliado');
const METAS_PAPEL = { protagonista: ['ficar forte o bastante para proteger os seus', 'entender o próprio poder'], antagonista: ['impor a própria vontade ao mundo', 'eliminar quem atrapalha'], mentor: ['preparar a próxima geração', 'proteger os alunos'], aliado: ['ajudar os amigos', 'provar o próprio valor'] };

/**
 * Pacote de enredo genérico a partir da franquia. Opções: apos (evento de corte, obrigatório), cont, elenco (ids),
 * protagonista (id), maxElenco, modo (MODOS_ENTRADA), viajante ({ nome, genero, tracos, metas, vem? }) e corpo (id do
 * personagem cujo corpo é ocupado, para transmigração e troca de corpo).
 */
export function compilarPacote(F, { apos, cont = null, elenco = null, protagonista = null, maxElenco = 8, modo = null, viajante = null, corpo = null, marcos = 6 } = {}) {
  if (!apos) throw new Error('compilarPacote: falta o ponto de corte (apos)');
  if (modo && !MODOS_ENTRADA.includes(modo)) throw new Error(`modo de entrada desconhecido: ${modo} (${MODOS_ENTRADA.join(', ')})`);
  const est = estadoNoPonto(F, { apos, cont }); const evs = eventosDaContinuidade(F, cont); const porP = new Map(listaDe(F, 'personagens').map((p) => [p.id, p]));
  const corteIdx = evs.findIndex((e) => e.id === apos); const janela = evs.slice(Math.max(0, corteIdx - 15), corteIdx + 1); const futuro = evs.slice(corteIdx + 1);
  const vivos = Object.entries(est.personagens).filter(([, s]) => s.existe && s.vivo).map(([id]) => id);
  const peso = (id) => janela.filter((e) => (e.participantes || []).includes(id)).length * 2 + futuro.slice(0, 10).filter((e) => (e.participantes || []).includes(id)).length + (/protagonista/i.test(porP.get(id)?.papel || '') ? 5 : 0);
  if (corpo && !vivos.includes(corpo)) throw new Error(`o corpo escolhido (${corpo}) não está vivo no ponto de corte`);
  let ids = elenco ? elenco.filter((i) => vivos.includes(i)) : vivos.slice().sort((a, b) => peso(b) - peso(a) || a.localeCompare(b)).slice(0, maxElenco);
  if (corpo && !ids.includes(corpo)) ids = [corpo, ...ids].slice(0, maxElenco);
  if (elenco) { const mortos = elenco.filter((i) => !vivos.includes(i)); if (mortos.length) throw new Error(`não estão vivos no ponto de corte: ${mortos.join(', ')}`); }
  const semGenero = ids.filter((i) => !['m', 'f'].includes(porP.get(i)?.genero)); if (semGenero.length) throw new Error(`personagens sem gênero na base: ${semGenero.join(', ')}`);
  const prot = protagonista || corpo || ids.find((i) => /protagonista/i.test(porP.get(i)?.papel || '')) || ids[0];
  const C = criarCatalogoGatilhos({ extras: listaDe(F, 'gatilhos') });
  const metasDe = (id) => { const p = porP.get(id); if (p.objetivos?.length) return p.objetivos.slice(0, 3); const prox = futuro.filter((e) => (e.participantes || []).includes(id)).flatMap((e) => e.gatilhos || []).filter((g) => { try { C.obter(g); return true; } catch { return false; } });
    const objs = prox.flatMap((g) => C.herdar(g).objetivos).filter((o) => !o.includes('{alvo}')); return objs.length ? [...new Set(objs)].slice(0, 2) : METAS_PAPEL[PAPEL(id === prot ? 'protagonista' : p.papel || '')]; };
  const personagens = ids.map((id) => { const p = porP.get(id); const papel = id === prot ? 'protagonista' : PAPEL(p.papel || ''); const tr = p.tracos?.length ? p.tracos : [papel === 'antagonista' ? 'implacável' : papel === 'mentor' ? 'experiente' : 'determinado'];
    return { id, nome: p.nome.replace(/\s*\(.*\)$/, ''), genero: p.genero, papel, tracos: tr, metas: metasDe(id), voz: pick(VOZES, tr.join(' ') + ' ' + (p.papel || '')), canone: { id, afiliacoes: est.personagens[id].afiliacoes, poderes: est.personagens[id].poderes } }; });
  /* modo de entrada: muda quem é o protagonista e o que ele carrega */
  let entrada = null;
  if (modo) {
    const v = { vem: viajante?.vem, nome: viajante?.nome || 'o viajante', genero: viajante?.genero || 'm', tracos: viajante?.tracos || ['deslocado', 'observador'], metas: viajante?.metas || ['entender onde está', 'usar o que sabe da história sem ser descoberto'] };
    const sabe = futuro.slice(0, 20).map((e) => e.id);
    if (['transmigracao', 'troca-de-corpo'].includes(modo)) {
      if (!corpo) throw new Error(`o modo ${modo} precisa de um corpo (id de personagem vivo no ponto de corte)`);
      const alvo = personagens.find((x) => x.id === corpo); alvo.papel = 'protagonista'; alvo.tracos = [...new Set([...v.tracos, ...alvo.tracos])].slice(0, 4); alvo.metas = [...v.metas, ...alvo.metas].slice(0, 3);
      for (const x of personagens) if (x.id !== corpo && x.papel === 'protagonista') x.papel = 'aliado';
      entrada = { modo, corpo, alma: v.nome, sabeDoFuturo: sabe, ...(modo === 'troca-de-corpo' ? { almaDoCorpoVaiPara: v.vem || 'o mundo de origem do viajante' } : {}) };
    } else {
      const novo = { id: 'viajante', nome: v.nome, genero: v.genero, papel: 'protagonista', tracos: v.tracos, metas: modo === 'regressao' ? ['impedir o que ele já viu acontecer', ...v.metas.slice(0, 1)] : v.metas, voz: pick(VOZES, v.tracos.join(' ')) };
      if (modo === 'reencarnacao') novo.idade = 0; for (const x of personagens) if (x.papel === 'protagonista') x.papel = 'aliado'; personagens.unshift(novo);
      entrada = { modo, alma: v.nome, sabeDoFuturo: modo === 'insercao' && viajante?.semConhecimento ? [] : sabe, ...(modo === 'reencarnacao' ? { nasceCrianca: true } : {}), ...(modo === 'invocacao' ? { invocadoPor: viajante?.invocadoPor || prot } : {}), ...(modo === 'regressao' ? { lembraAte: futuro.at(-1)?.id ?? apos } : {}) };
    }
  }
  /* lugares: os do arco e do entorno, com sentidos da base ou do banco genérico */
  const usados = [...new Set([...janela, ...futuro.slice(0, 10)].map((e) => e.lugar).filter(Boolean))]; const todos = listaDe(F, 'lugares');
  const contem = new Set(todos.map((l) => l.dentro).filter(Boolean)); const folha = (l) => l && !contem.has(l.id); /* lugar que contém outros (país, cidade grande) não serve de cenário */
  let escolhidos = [...usados.map((i) => todos.find((l) => l.id === i)).filter(folha), ...todos.filter((l) => !usados.includes(l.id) && folha(l))].slice(0, 8);
  if (escolhidos.length < 3) escolhidos = [...escolhidos, ...todos.filter((l) => !escolhidos.includes(l))].slice(0, Math.max(3, escolhidos.length));
  const lugares = escolhidos.map((l) => { const s = l.sentidos || SENTIDOS[pick(TIPO_LUGAR, l.nome)]; return { nome: l.nome, amb: s.amb || SENTIDOS[pick(TIPO_LUGAR, l.nome)].amb, som: s.som, cheiro: s.cheiro, luz: s.luz, tato: s.tato }; });
  const sis = listaDe(F, 'sistemas'); const tags = F.franquia.tags || [];
  const regras = { energia: { tipo: sis[0]?.recurso || 'nenhuma', tags: sis.flatMap((x) => x.regras || []).slice(0, 4) }, magia: { tipo: sis.map((x) => x.nome).join(', ') || 'nenhuma', tags: tags.filter((t) => /magia|energia/.test(t)) },
    fisica: { tipo: 'terrestre', tags: [] }, biologia: { tipo: listaDe(F, 'especies').map((x) => x.nome).slice(0, 4).join(', ') || 'humana', tags: [] }, tecnologia: { tipo: tags.find((t) => /tecnologia/.test(t)) || 'pré-industrial', tags: [] },
    cosmologia: { tipo: (F.cosmologia?.planos || []).map((x) => x.nome).join(', ') || 'um mundo', tags: [] }, dimensoes: { tipo: 'três dimensões', tags: [] }, cronologia: { tipo: 'linear', tags: [] } };
  const entidades = listaDe(F, 'itens').slice(0, 6).map((it) => ({ id: it.id, nome: it.nome, tipo: 'objeto', origem: F.franquia.nome, funcao: 'pista' }));
  const tecnicas = Object.fromEntries(personagens.filter((x) => x.canone?.poderes?.length).map((x) => [x.id, x.canone.poderes.slice(0, 4).map((n) => ({ nome: n, tipo: pick(TIPO_TEC, n), custo: 8, efeito: `${x.nome} usava ${n}`, sistema: sis[0]?.nome || 'poder' }))]));
  const proximosMarcos = futuro.slice(0, marcos).map((e, i) => ({ id: e.id, descricao: e.titulo, ordemNoCanone: e.ordem, capituloSugerido: i + 2, participantes: (e.participantes || []).filter((p) => ids.includes(p)), gatilhos: e.gatilhos || [] }));
  const manifesto = { id: `${F.franquia.id}-${apos}`.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 40).replace(/-+$/, ''), nome: `${F.franquia.nome} — depois de "${evs[corteIdx].titulo}"`, versao: '1.0.0', formato: 1, enredo: 'generico',
    energia: sis[0]?.recurso || 'nenhuma', canone: { franquia: F.franquia.id, continuidade: cont || null, apos, era: est.era, arco: est.arco, entrada, marcos: proximosMarcos } };
  return { manifesto, personagens, lugares, regras, entidades, ...(Object.keys(tecnicas).length ? { poderes: { tecnicas } } : {}) };
}
