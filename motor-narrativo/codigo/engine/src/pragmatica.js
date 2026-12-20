/**
 * Plausibilidade pragmática das ações (seção 76 · P08-C-03).
 *
 * Uma ação pode ser gramatical e fisicamente possível e ainda assim estranha no contexto. Não basta sujeito, verbo e objeto
 * combinarem. Este verificador recusa, antes de a frase entrar, os casos que a seção 76 descreve:
 *  - contexto espacial (alcance): verbo de contato (tatear, tocar, alisar, segurar…) com o que a mão não alcança (telhados,
 *    céu, nuvens, horizonte, copa das árvores…): "Gojo, tateando os telhados.";
 *  - finalidade e causalidade da interrupção: "ia fazer X, mas Y; ficou só na intenção" exige que Y possa interromper
 *    (um chamado, um som, alguém chegando, uma dor, um motivo interno). Um detalhe do ambiente que não impede nada não serve:
 *    "ia soprar a poeira do incenso apagado, mas os telhados tortos pingaram; ficou só na intenção.";
 *  - motivação e conhecimento cotidiano do hábito: marca de prática voluntária ("sem que ninguém mandasse", "como um ritual",
 *    "até cansar", "sempre que podia") exige uma ação que se pratica de propósito, não um contato trivial ("pisava no tapete
 *    de palha sem que ninguém mandasse").
 * As listas são escritas para o motor e cobrem as famílias de verbo e de objeto que os produtores de enchimento usam.
 */

const CONTATO = /\b(tate|toc|alis|segur|apert|pux|empurr|cutuc|esfreg|acarici|apalp|pegou|pegava|pegar|pegando|agarr|desliz(ou|ava|ar|ando) os dedos|encost(ou|ava|ar|ando) a mão|pôs a mão|punha a mão)\w*/i;
const FORA_DO_ALCANCE = /\b(telhados?|céu|nuvens?|horizonte|estrelas?|lua|sol|copas?|cumeeiras?|beirais?|torres?|montanhas?|morros?|colinas?|mar|ondas|vale|telhado alto|teto alto|forro|campanário|mastro)\b/i;

// o que pode interromper uma intenção: um som súbito, alguém, algo que impede, ou um motivo interno. O ambiente contínuo (pingar,
// brilhar, farfalhar, cheirar, oscilar) não interrompe ninguém
const INTERRUPCAO = /\b(estalou|estalaram|rangeu|rangeram|caiu|caíram|quebrou|trincou|ecoou|explodiu|desabou|despencou|chamou|chamaram|gritou|gritaram|bateu|bateram|entrou|entraram|chegou|chegaram|apareceu|surgiu|ouviu|ouviram|tocou|soou|sino|voz|vozes|passos|barulho|estrondo|estalo|latido|porta|alguém|ninguém deixou|doeu|dor|pontada|tropeçou|escorregou|lembrou|percebeu|viu|notou|reparou|interromp|impediu|atrapalh|cortou|parou|desistiu|vontade|coragem|momento|ideia|medo|vergonha|cansaço|sono|fome|mudou)\b/i;
const RX_INTERROMPIDA = /\b(ia|iam) (\p{L}+)\b([^;]*?),? mas ([^;]+);\s*(desistiu|mudou de ideia|esqueceu o que fazia|deixou para depois|achou melhor não|ficou só na intenção|riu da própria ideia)/iu;

// marcas de prática voluntária (só fazem sentido com ação feita de propósito)
const VOLUNTARIO = /\b(sem que ninguém mandasse|como um ritual|até cansar|sempre que podia|por conta própria|de propósito)\b/i;
const TRIVIAL = /\b(pis(ava|ou|ar|ando)|olh(ava|ou) para|encost(ava|ou)|toc(ava|ou)|esbarr(ava|ou)|pass(ava|ou) (perto|pelo|pela|por)|respir(ava|ou)|pisc(ava|ou)|sent(ava|ou)-se no chão|ficava parado|cheir(ava|ou) o ar)\b/i;

/** Confere a frase. Devolve { ok, caso, motivo }. Falas e pensamentos citados ficam de fora (o personagem pode dizer o estranho). */
export function verificarPragmatica(texto, meta = {}) {
  if (!texto || meta.tipo === 'fala' || /^[—«"]/.test(texto)) return { ok: true };
  // alcance: contato com o que está fora do alcance, na mesma oração (sem "olhando", "vendo", que não tocam)
  for (const oracao of texto.split(/[;.!?]|, e |, mas /)) {
    const m = CONTATO.exec(oracao); if (!m) continue; const resto = oracao.slice(m.index + m[0].length, m.index + m[0].length + 40).split(/ e | enquanto | depois /)[0]; // só o complemento do verbo de contato
    if (FORA_DO_ALCANCE.test(resto) && !/\b(com os olhos|com o olhar|de longe)\b/i.test(oracao)) return { ok: false, caso: 'alcance', motivo: `pragmática: "${m[0]}" com o que a mão não alcança` };
  }
  // interrupção sem causa: o que vem depois do "mas" tem de poder interromper
  const it = RX_INTERROMPIDA.exec(texto);
  if (it && !INTERRUPCAO.test(it[4])) return { ok: false, caso: 'interrupcao', motivo: `pragmática: "${it[4].trim()}" não interrompe "${it[2]}${it[3]}"` };
  // hábito voluntário com ação trivial
  if (VOLUNTARIO.test(texto) && TRIVIAL.test(texto)) {
    // só vale se a ação trivial é a que recebe a marca (na mesma oração, antes da marca)
    for (const parte of texto.split(/, e |;/)) if (VOLUNTARIO.test(parte) && TRIVIAL.test(parte.slice(0, parte.search(VOLUNTARIO)))) return { ok: false, caso: 'habito', motivo: `pragmática: "${parte.match(TRIVIAL)[0]}" não é prática que se faça "${parte.match(VOLUNTARIO)[0]}"` };
  }
  return { ok: true };
}

/** O acontecimento pode interromper uma intenção? (usado na geração: a forma "ia fazer X, mas Y" só nasce com um Y que interrompe) */
export const interrompe = (t) => INTERRUPCAO.test(t || '');
