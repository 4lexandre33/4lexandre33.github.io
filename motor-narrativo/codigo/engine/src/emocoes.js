/**
 * Leitor de emoções, motivos, gatilhos, oposição, obstáculos e necessidade em QUALQUER texto (Parte 23, faixa 161).
 *
 * Emoção em três sinais: NOMEADA ("sentiu raiva", "estava furioso"), MOSTRADA (gesto, corpo, voz: "cerrou os
 * punhos") e INFERIDA (o desfecho de uma intenção: falhou → decepção; conseguiu → alegria).
 * Para cada uma: quem sente (nome mais próximo ou o último sujeito), intensidade (muito, um pouco…), negação
 * ("não sentia medo"), fingimento ("fingiu não se importar") e causa ("por causa de…", "porque…", "com…").
 * Curva emocional por personagem e por trecho. Viradas de humor sem causa próxima viram aviso de coerência.
 * O léxico é próprio (famílias e raízes escritas para o motor); referências de método: Emocionário (Linguateca),
 * WordNetAffectBR, OCC e Scherer. É leitura heurística: acerta o que está marcado na superfície do texto.
 */

const R = (s) => new RegExp(`(^|[^\\p{L}])(${s})(?![\\p{L}])`, 'giu');
/** Famílias: valência e as raízes que as nomeiam (substantivos, adjetivos e verbos). */
export const FAMILIAS = {
  alegria: { v: 1, nomes: 'alegri\\p{L}*|feliz\\p{L}*|content\\p{L}*|júbilo|euforia|radiante|exultou|alegrou\\p{L}*' },
  alivio: { v: 1, nomes: 'alívio|aliviad\\p{L}*|desafogo' },
  esperanca: { v: 1, nomes: 'esperança\\p{L}*|esperançoso\\p{L}*|confiante' },
  orgulho: { v: 1, nomes: 'orgulh\\p{L}*' },
  gratidao: { v: 1, nomes: 'gratidão|grat[oa]s?|agradecid\\p{L}*' },
  afeto: { v: 1, nomes: 'carinho|ternura|afeição|amor|amava|adorava|saudade\\p{L}*' },
  admiracao: { v: 1, nomes: 'admiraç\\p{L}*|admirad\\p{L}*|admirava|encantad\\p{L}*|maravilhad\\p{L}*' },
  surpresa: { v: 0, nomes: 'surpres\\p{L}*|espant\\p{L}*|assombr\\p{L}*|pasm\\p{L}*' },
  tristeza: { v: -1, nomes: 'trist\\p{L}*|tristeza|melancolia|mágoa|magoad\\p{L}*|desalento|abatid\\p{L}*|pesar' },
  medo: { v: -1, nomes: 'medo\\p{L}*|temor|temia|receio|pavor|apavor\\p{L}*|assustad\\p{L}*|terror|aterroriz\\p{L}*|pânico' },
  raiva: { v: -1, nomes: 'raiva|ódio|odiava|fúria|furios\\p{L}*|irritad\\p{L}*|irritação|cólera|indignad\\p{L}*|revoltad\\p{L}*|zangad\\p{L}*' },
  vergonha: { v: -1, nomes: 'vergonha|envergonhad\\p{L}*|humilhad\\p{L}*|constrangid\\p{L}*' },
  culpa: { v: -1, nomes: 'culpa|culpad\\p{L}*|remorso|arrependid\\p{L}*' },
  decepcao: { v: -1, nomes: 'decepç\\p{L}*|decepcionad\\p{L}*|desilus\\p{L}*|desapontad\\p{L}*' },
  frustracao: { v: -1, nomes: 'frustra\\p{L}*' },
  inveja: { v: -1, nomes: 'inveja|invejos\\p{L}*|ciúme\\p{L}*|ciument\\p{L}*' },
  aversao: { v: -1, nomes: 'nojo|asco|repulsa|aversão|repugn\\p{L}*' },
  angustia: { v: -1, nomes: 'angústia|aflição|aflit\\p{L}*|ansiedade|ansios\\p{L}*|nervos\\p{L}*|inquiet\\p{L}*|desespero|desesperad\\p{L}*' },
};
/** Sinais mostrados (gesto, corpo, voz) → família. */
const MOSTRADAS = [
  ['cerrou os punhos|punhos cerrados|trincou os dentes|bateu o punho|soco na mesa|bufou|rosnou|gritou com', 'raiva'],
  ['chorou|chorava|lágrimas|soluç\\p{L}*|olhos marejad\\p{L}*|olhos úmidos', 'tristeza'],
  ['tremia de medo|tremeu inteir\\p{L}*|engoliu em seco|empalideceu|ficou pálid\\p{L}*|o coração disparou|frio no estômago|recuou um passo|prendeu a respiração', 'medo'],
  ['corou|ficou vermelh\\p{L}*|rosto queimou|baixou os olhos|escondeu o rosto', 'vergonha'],
  ['sorriu|sorria|riu|ria|gargalh\\p{L}*|soco no ar|pulou de alegria', 'alegria'],
  ['suspirou aliviad\\p{L}*|soltou o ar|os ombros desceram', 'alivio'],
  ['arregalou os olhos|ficou de boca aberta|piscou duas vezes', 'surpresa'],
  ['torceu o nariz|fez careta de nojo', 'aversao'],
];
const MOSTRADAS_RX = MOSTRADAS.map(([s, f]) => [R(s), f]);
const FAM_RX = Object.entries(FAMILIAS).map(([f, d]) => [f, R(d.nomes), d.v]);
const NEGA = /(^|[^\p{L}])(não|nem|sem|nunca|jamais|nenhum\p{L}*)(\s+\p{L}+){0,3}\s*$/iu;
const FINGE = /(fingiu|fingia|disfarç\p{L}*|escondeu o que|tentou não demonstrar|por fora|como se não|engoliu a)/iu;
const INTENSO = /(muito|imens\p{L}*|profund\p{L}*|enorme|terrível|violent\p{L}*|tomad[oa] de|cheio de|cheia de)/iu;
const FRACO = /(um pouco|levemente|uma ponta de|certa|meio|vago|vaga|discret\p{L}*)/iu;
const CAUSA = /(por causa d[eoa]s?|porque|pois|graças a|diante d[eoa]s?|ao ver|ao saber|ao ouvir|quando)\s+([^.;:!?]{3,80})/iu;

/** Marcas de motivo (16 desejos), gatilho, oposição ativa, obstáculo passivo e necessidade. */
const MOTIVOS = {
  poder: 'controlar|dominar|mandar em|governar|poder sobre|tomar o trono|subir ao poder',
  independencia: 'liberdade|ser livre|independênci\\p{L}*|sem dono|sair daquela casa|fugir de casa',
  curiosidade: 'descobrir|investigar|entender o que|saber a verdade|curios\\p{L}*',
  aceitacao: 'ser aceit\\p{L}*|aprovação|agradar',
  ordem: 'disciplina|seguir as regras|tudo em ordem',
  poupanca: 'dinheiro|ouro|riqueza|pagamento|recompensa|herança',
  honra: 'honra|palavra dada|dever|desonra|vergonha da família',
  idealismo: 'justiça|mudar o mundo|um mundo melhor|causa',
  contato: 'amig\\p{L}*|companhia|sozinh\\p{L}*',
  familia: 'proteger (a|o|os|as|sua|seu|meu|minha) (irmã|irmão|filh\\p{L}*|mãe|pai|família)|família',
  status: 'reconhec\\p{L}*|prestígio|fama|respeito de todos',
  vinganca: 'vingança|vingar|vingou|fazer pagar|pagar pelo que fez',
  romance: 'casar|casamento|beijo|amava|apaixon\\p{L}*',
  tranquilidade: 'paz|sossego|segurança|em segurança',
};
const MOTIVOS_RX = Object.entries(MOTIVOS).map(([k, s]) => [k, R(s)]);
const GATILHO_RX = [
  ['informação nova', R('a notícia|a carta|recebeu a notícia|descobriu que|soube que|ficou sabendo')],
  ['chegada', R('chegou de repente|apareceu sem avisar|bateu à porta|entrou sem pedir')],
  ['perda', R('morreu|morrera|foi morto|desapareceu|sumiu|perdeu tudo')],
  ['ameaça', R('ameaçou|ameaça|atac\\p{L}* de surpresa|emboscada')],
  ['prazo', R('até amanhã|antes do amanhecer|prazo|em três dias|faltavam (poucos|dois|três) dias')],
  ['acaso', R('de repente|por acaso|sem querer|foi então que')],
  ['convite', R('convidou|o convite|propôs|uma proposta')],
];
const OPOSICAO_RX = R('impediu|impedia|bloqueou|barrou|traiu|traição|mentiu para|sabotou|perseguiu|perseguia|atacou|ameaçou|proibiu|ordenou que não|armou uma cilada|denunciou');
const OBSTACULO_RX = [
  ['físico', R('trancad\\p{L}*|longe demais|a ponte caiu|a estrada|tempestade|chovia|muralha|o rio cheio|sem saída')],
  ['recursos', R('não havia tempo|faltava|sem dinheiro|não tinha como|cansad\\p{L}*|sem forças|exaust\\p{L}*')],
  ['regras', R('proibid\\p{L}*|a lei|a regra|a tradição|não era permitido|o costume')],
  ['interno', R('não tinha coragem|hesitou|duvidou de si|o medo o impedia|não conseguia se decidir')],
  ['informação', R('não sabia|ninguém sabia|segredo|escondiam|não fazia ideia')],
];
const NECESSIDADE_RX = R('precisava aprender|entendeu finalmente|percebeu que estava errad\\p{L}*|sempre acreditou que|nunca tinha confiado|aprendeu a|pela primeira vez aceitou|deixou de acreditar');

const separar = (t) => (t.replace(/\r/g, '').replace(/([^\n])\n(?!\n)/g, '$1 ').match(/[^.!?…\n]+[.!?…]*["»”]?|\n+/g) || []).map((s) => s.trim()).filter((s) => s && !/^\n+$/.test(s));

/**
 * @param {string} texto
 * @param {string[]} nomes nomes de personagens (a primeira forma de cada "A|B" é a canônica)
 */
export function analisarEmocoes(texto, nomes = []) {
  const canon = new Map();
  for (const n of nomes) { const fs = String(n).split('|').filter(Boolean); for (const f of fs) canon.set(f.toLowerCase(), fs[0]); }
  const NOME_RX = canon.size ? new RegExp(`(^|[^\\p{L}])(${[...canon.keys()].sort((a, b) => b.length - a.length).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}])`, 'giu') : null;
  // trechos: capítulos ("Capítulo …") ou blocos de 40 frases
  const frases = separar(texto);
  let trecho = 0, nesteTrecho = 0, ultimoSujeito = null;
  const sujeito = [];
  const ocorrencias = [], motivos = {}, gatilhos = [], oposicao = [], obstaculos = [], necessidade = [];
  frases.forEach((f, i) => {
    if (/^Cap[íi]tulo\b/i.test(f) || nesteTrecho >= 40) { trecho++; nesteTrecho = 0; }
    nesteTrecho++;
    const nomesF = NOME_RX ? [...f.matchAll(NOME_RX)].map((m) => canon.get(m[2].toLowerCase())) : [];
    if (nomesF.length) ultimoSujeito = nomesF[0];
    sujeito[i] = ultimoSujeito;
    const quemDe = (pos) => { if (!NOME_RX) return ultimoSujeito; let melhor = null, d = 1e9; for (const m of f.matchAll(NOME_RX)) { const dd = Math.abs(m.index - pos); if (dd < d) { d = dd; melhor = canon.get(m[2].toLowerCase()); } } return melhor || ultimoSujeito; };
    const achou = (familia, pos, sinal, trechoTxt) => {
      const antes = f.slice(Math.max(0, pos - 30), pos);
      const negada = NEGA.test(antes);
      const escondida = FINGE.test(f);
      const intensidade = INTENSO.test(f.slice(Math.max(0, pos - 25), pos + 25)) ? 3 : FRACO.test(f.slice(Math.max(0, pos - 25), pos + 25)) ? 1 : 2;
      const cm = f.match(CAUSA);
      const v = FAMILIAS[familia]?.v ?? 0;
      ocorrencias.push({ frase: i, trecho, quem: quemDe(pos), familia, sinal, negada, escondida, intensidade, valencia: negada ? 0 : v, causa: cm ? cm[2].trim() : null, texto: trechoTxt, contexto: f.length > 160 ? f.slice(0, 157) + '…' : f });
    };
    for (const [fam, rx] of FAM_RX) for (const m of f.matchAll(rx)) achou(fam, m.index, 'nomeada', m[2]);
    for (const [rx, fam] of MOSTRADAS_RX) for (const m of f.matchAll(rx)) achou(fam, m.index, 'mostrada', m[2]);
    for (const [k, rx] of MOTIVOS_RX) { rx.lastIndex = 0; if (rx.test(f)) { (motivos[k] ||= []).push(i); } }
    for (const [k, rx] of GATILHO_RX) { rx.lastIndex = 0; if (rx.test(f)) gatilhos.push({ frase: i, tipo: k, origem: k === 'acaso' ? 'acaso' : 'externo', contexto: f.slice(0, 140) }); }
    OPOSICAO_RX.lastIndex = 0; if (OPOSICAO_RX.test(f)) oposicao.push({ frase: i, quem: nomesF[0] || null, contexto: f.slice(0, 140) });
    for (const [k, rx] of OBSTACULO_RX) { rx.lastIndex = 0; if (rx.test(f)) obstaculos.push({ frase: i, classe: k, contexto: f.slice(0, 140) }); }
    NECESSIDADE_RX.lastIndex = 0; if (NECESSIDADE_RX.test(f)) necessidade.push({ frase: i, quem: nomesF[0] || ultimoSujeito, contexto: f.slice(0, 160) });
  });
  // inferidas: desfechos de intenções (quem tentou e falhou → decepção; conseguiu → alegria)
  const INF = [[R('não conseguiu|falhou|fracassou|em vão|perdeu a chance|deu tudo errado'), 'decepcao', -1], [R('conseguiu|finalmente|deu certo|venceu|alcançou')]];
  frases.forEach((f, i) => {
    for (const [rx, fam] of INF) { if (!fam) continue; rx.lastIndex = 0; if (rx.test(f) && !ocorrencias.some((o) => Math.abs(o.frase - i) <= 2)) ocorrencias.push({ frase: i, trecho: null, quem: sujeito[i] || null, familia: fam, sinal: 'inferida', negada: false, escondida: false, intensidade: 1, valencia: FAMILIAS[fam].v, causa: f.slice(0, 80), texto: '', contexto: f.slice(0, 140) }); }
    const rxOk = INF[1][0]; rxOk.lastIndex = 0; if (rxOk.test(f) && !/não conseguiu|não deu certo|entendeu finalmente|finalmente entend/i.test(f) && !ocorrencias.some((o) => Math.abs(o.frase - i) <= 2)) ocorrencias.push({ frase: i, trecho: null, quem: sujeito[i] || null, familia: 'alegria', sinal: 'inferida', negada: false, escondida: false, intensidade: 1, valencia: 1, causa: f.slice(0, 80), texto: '', contexto: f.slice(0, 140) });
  });
  ocorrencias.sort((a, b) => a.frase - b.frase);
  // por personagem: contagem por família, curva por trecho, viradas sem causa (coerência)
  const porPersonagem = {}; const avisos = [];
  const ult = {};
  for (const o of ocorrencias) {
    const q = o.quem || '(sem dono)'; const p = (porPersonagem[q] ||= { total: 0, familias: {}, nomeadas: 0, mostradas: 0, inferidas: 0, escondidas: 0, negadas: 0, curva: {} });
    p.total++; p.familias[o.familia] = (p.familias[o.familia] || 0) + 1; p[o.sinal === 'nomeada' ? 'nomeadas' : o.sinal === 'mostrada' ? 'mostradas' : 'inferidas']++;
    if (o.escondida) p.escondidas++; if (o.negada) p.negadas++;
    if (o.trecho != null) (p.curva[o.trecho] ||= []).push(o.valencia * o.intensidade);
    if (o.valencia && o.quem) {
      const u = ult[o.quem];
      if (u && u.valencia && Math.sign(u.valencia) !== Math.sign(o.valencia) && o.frase - u.frase <= 3 && !o.causa && !o.escondida && !u.escondida && !gatilhos.some((g) => g.frase > u.frase && g.frase <= o.frase))
        avisos.push({ frase: o.frase, quem: o.quem, de: u.familia, para: o.familia, texto: `${o.quem}: de ${u.familia} para ${o.familia} em ${o.frase - u.frase} frase(s), sem causa marcada` });
      ult[o.quem] = o;
    }
  }
  for (const p of Object.values(porPersonagem)) p.curva = Object.entries(p.curva).map(([t, vs]) => [+t, +(vs.reduce((a, b) => a + b, 0) / vs.length).toFixed(2)]).sort((a, b) => a[0] - b[0]);
  const fam = {}; for (const o of ocorrencias) fam[o.familia] = (fam[o.familia] || 0) + 1;
  return {
    total: ocorrencias.length, familias: fam,
    sinais: { nomeadas: ocorrencias.filter((o) => o.sinal === 'nomeada').length, mostradas: ocorrencias.filter((o) => o.sinal === 'mostrada').length, inferidas: ocorrencias.filter((o) => o.sinal === 'inferida').length },
    comCausa: ocorrencias.filter((o) => o.causa).length, negadas: ocorrencias.filter((o) => o.negada).length, escondidas: ocorrencias.filter((o) => o.escondida).length,
    porPersonagem, ocorrencias, avisos,
    motivos: Object.fromEntries(Object.entries(motivos).map(([k, v]) => [k, v.length])),
    gatilhos: { total: gatilhos.length, porTipo: gatilhos.reduce((a, g) => ((a[g.tipo] = (a[g.tipo] || 0) + 1), a), {}), exemplos: gatilhos.slice(0, 8) },
    oposicaoAtiva: { total: oposicao.length, exemplos: oposicao.slice(0, 8) },
    obstaculosPassivos: { total: obstaculos.length, porClasse: obstaculos.reduce((a, o) => ((a[o.classe] = (a[o.classe] || 0) + 1), a), {}), exemplos: obstaculos.slice(0, 8) },
    necessidade: necessidade.slice(0, 12),
    frases: frases.length,
  };
}
