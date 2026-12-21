/**
 * Motivos — do abstrato ao concreto (Parte 23, faixas 153–155).
 *
 * Hierarquia de objetivos (Powers; Carver & Scheier): SER (identidade) → PROJETO (princípio de vida) →
 * PROGRAMA (arco) → SEQUÊNCIA (cena) → AÇÃO (frase). Cada nível responde "por quê" para cima e "como" para baixo.
 * Catálogo de motivos: os 16 desejos básicos (Reiss), agrupados em camadas no estilo de Maslow; padrões morais e
 * gostos (OCC). Necessidade: ferida → crença falsa → necessidade, com força 0–10 (Truby, Weiland).
 * Textos e perfis escritos para o motor.
 */

/** Os 16 desejos básicos, com a camada (Maslow) e passos concretos típicos (motivo → objetivos). */
import { exporEstado, escalarRng } from './serializacao.js';
export const DESEJOS = {
  poder: { nome: 'poder', camada: 'estima', passos: ['ganhar influência', 'tomar decisões pelos outros', 'controlar quem atrapalha'] },
  independencia: { nome: 'independência', camada: 'realizacao', passos: ['decidir sozinho', 'quebrar uma regra imposta', 'sair de baixo de quem manda'] },
  curiosidade: { nome: 'curiosidade', camada: 'realizacao', passos: ['investigar o que não entende', 'perguntar a quem sabe', 'testar uma ideia'] },
  aceitacao: { nome: 'aceitação', camada: 'pertencimento', passos: ['ser aprovado', 'evitar a crítica', 'agradar quem importa'] },
  ordem: { nome: 'ordem', camada: 'seguranca', passos: ['seguir a regra', 'manter as coisas no lugar', 'planejar antes de agir'] },
  poupanca: { nome: 'poupar e juntar', camada: 'seguranca', passos: ['juntar recursos', 'cobrar o que é devido', 'não desperdiçar'] },
  honra: { nome: 'honra', camada: 'estima', passos: ['cumprir a palavra', 'defender o nome', 'pagar uma dívida'] },
  idealismo: { nome: 'idealismo', camada: 'realizacao', passos: ['mudar o que é injusto', 'convencer os outros', 'sacrificar-se por uma causa'] },
  contato: { nome: 'contato social', camada: 'pertencimento', passos: ['fazer amigos', 'passar tempo junto', 'não ficar sozinho'] },
  familia: { nome: 'família', camada: 'pertencimento', passos: ['proteger os seus', 'cuidar de quem depende dele', 'reunir quem se separou'] },
  status: { nome: 'status', camada: 'estima', passos: ['ser reconhecido', 'subir de posição', 'mostrar o que vale'] },
  vinganca: { nome: 'vingança', camada: 'estima', passos: ['descobrir quem fez', 'encontrar', 'confrontar', 'fazer pagar'] },
  romance: { nome: 'romance', camada: 'pertencimento', passos: ['aproximar-se', 'declarar-se', 'ficar junto'] },
  comer: { nome: 'comer', camada: 'sobrevivencia', passos: ['conseguir comida', 'dividir a mesa'] },
  exercicio: { nome: 'exercício físico', camada: 'sobrevivencia', passos: ['treinar o corpo', 'superar o próprio limite'] },
  tranquilidade: { nome: 'tranquilidade', camada: 'seguranca', passos: ['evitar o perigo', 'fugir do conflito', 'achar um lugar seguro'] },
};
export const CAMADAS = ['sobrevivencia', 'seguranca', 'pertencimento', 'estima', 'realizacao'];

/**
 * v5.0 · P18-B-02 (seção 145): os perfis motivacionais (desejos, padrões, gostos, SER, ferida, crença falsa, necessidade,
 * arco) vêm do universo — `perfis.json` do pacote ou o campo `perfil` do personagem — e, quando o universo não traz,
 * são GERADOS a partir do que a ficha já diz: traços (adjetivos), metas e papel. O módulo não tem perfis fixos; os do
 * piloto moram em universos/jujutsu/perfis.json.
 */
/** Adjetivo da ficha → desejos e padrões que ele sugere. */
const DO_TRACO = {
  debochado: { d: { independencia: 3, curiosidade: 1 }, p: { liberdade: 6, tradicao: -3 } }, curioso: { d: { curiosidade: 4 } }, curiosa: { d: { curiosidade: 4 } },
  protetor: { d: { familia: 3 }, p: { lealdade: 6, cuidado: 5 } }, protetora: { d: { familia: 3 }, p: { lealdade: 6, cuidado: 5 } },
  severo: { d: { ordem: 3, honra: 2 }, p: { disciplina: 8 } }, severa: { d: { ordem: 3, honra: 2 }, p: { disciplina: 8 } }, justo: { d: { honra: 3 }, p: { justica: 8 } }, justa: { d: { honra: 3 }, p: { justica: 8 } },
  calmo: { d: { tranquilidade: 3 } }, calma: { d: { tranquilidade: 3 } }, ironico: { d: { curiosidade: 1 }, p: { franqueza: 6 } }, ironica: { d: { curiosidade: 1 }, p: { franqueza: 6 } },
  serio: { d: { honra: 2, ordem: 1 } }, seria: { d: { honra: 2, ordem: 1 } }, leal: { d: { familia: 3 }, p: { lealdade: 8 } },
  manipulador: { d: { poder: 3, contato: 2 }, p: { verdade: -4 } }, manipuladora: { d: { poder: 3, contato: 2 }, p: { verdade: -4 } },
  frio: { d: { independencia: 2, poupanca: 2 }, p: { piedade: -3 } }, fria: { d: { independencia: 2, poupanca: 2 }, p: { piedade: -3 } },
  arrogante: { d: { status: 3, poder: 2 } }, orgulhoso: { d: { honra: 3, status: 2 } }, orgulhosa: { d: { honra: 3, status: 2 } }, ambicioso: { d: { poder: 3, status: 3 } }, ambiciosa: { d: { poder: 3, status: 3 } },
  tradicional: { d: { ordem: 3 }, p: { tradicao: 8, obediencia: 6 } }, autoritario: { d: { poder: 3, ordem: 3 }, p: { obediencia: 7 } }, autoritaria: { d: { poder: 3, ordem: 3 }, p: { obediencia: 7 } },
  gentil: { d: { contato: 3 }, p: { cuidado: 7 } }, bondoso: { d: { contato: 2 }, p: { cuidado: 7 } }, bondosa: { d: { contato: 2 }, p: { cuidado: 7 } },
  impulsivo: { d: { exercicio: 2 } }, impulsiva: { d: { exercicio: 2 } }, corajoso: { d: { honra: 2, exercicio: 2 } }, corajosa: { d: { honra: 2, exercicio: 2 } },
  mercenario: { d: { poupanca: 4, independencia: 2 }, p: { contrato: 7 } }, mercenaria: { d: { poupanca: 4, independencia: 2 }, p: { contrato: 7 } },
  pragmatico: { d: { poupanca: 2, independencia: 1 }, p: { contrato: 6 } }, pragmatica: { d: { poupanca: 2, independencia: 1 }, p: { contrato: 6 } },
  desconfiado: { d: { independencia: 2, ordem: 1 }, p: { franqueza: -2 } }, desconfiada: { d: { independencia: 2, ordem: 1 }, p: { franqueza: -2 } },
  honesto: { p: { verdade: 8 } }, honesta: { p: { verdade: 8 } }, idealista: { d: { idealismo: 4 }, p: { justica: 6 } }, solitario: { d: { independencia: 3 } }, solitaria: { d: { independencia: 3 } },
};
/** Meta → desejos, a chave do SER (as mesmas que o resto do motor conhece) e o texto do SER. */
const DA_META = [
  [/proteg|irm[ãa]|salvar|defender/, { familia: 4, contato: 1 }, 'proteger'],
  [/form|ensin|treinar (os|as|alunos|aprendizes)/, { ordem: 3, idealismo: 3, familia: 2 }, 'formar'],
  [/cur|tratar|feridos/, { contato: 2, curiosidade: 2 }, 'curar'],
  [/mudar o mundo|mudar a|revolu|novo mundo/, { idealismo: 5, poder: 2 }, 'mundo'],
  [/cl[aã]\b|clã|família acima|linhagem|casa\b/, { ordem: 4, poder: 3 }, 'cla'],
  [/provar|mostrar que vale|valer alguma/, { honra: 3, status: 3 }, 'provar'],
  [/dinheiro|contrato|pagamento|recompensa|lucro/, { poupanca: 4 }, 'provar'],
  [/forte|poder|vencer/, { exercicio: 3, poder: 2 }, 'forte'],
  [/esconder|fundar|livre|liberdade|fugir/, { independencia: 4 }, 'livre'],
  [/atrair|recrutar|convencer|lado/, { contato: 3, poder: 2 }, 'recrutar'],
  [/controlar|mandar|governar|herdeiro/, { poder: 3, ordem: 3, status: 2 }, 'cla'],
  [/apagar|rastros|segredo|esconder o que/, { poder: 2, tranquilidade: 1 }, 'cla'],
  [/entender|descobrir|saber|investigar/, { curiosidade: 4 }, 'entender'],
];
/** O SER por trás de cada chave: a identidade que a meta serve (a meta é o projeto; o SER é quem ele quer ser ao cumpri-la). */
const SER_TEXTO = { proteger: 'proteger quem ama', formar: 'deixar quem ensinou pronto para viver sem ele', curar: 'não deixar ninguém morrer por falta de cuidado', mundo: 'ver o mundo mudar do jeito que acredita', cla: 'manter a própria casa acima de qualquer pessoa', provar: 'provar que vale alguma coisa', forte: 'ser forte o bastante para não depender de ninguém', livre: 'ser livre', recrutar: 'ter gente do seu lado', entender: 'entender como as coisas são de verdade' };
/** Ferida, crença falsa, necessidade e arco por papel (texto próprio, sem gênero); a escolha é pelo nome, sem sorteio. */
const DO_PAPEL = {
  protagonista: { arco: 'positivo', opcoes: [['perdeu cedo quem cuidava dele', 'é mais seguro não precisar de ninguém', 'aprender a confiar em alguém de novo'], ['cresceu ouvindo que não daria em nada', 'só vale o que se conquista sozinho', 'aceitar que precisa dos outros']] },
  mentor: { arco: 'plano', opcoes: [['viu aprendizes caírem cedo demais', 'só a dureza mantém alguém vivo', 'confiar no que ensinou'], ['falhou com quem mais dependia dele', 'não pode errar de novo', 'perdoar o próprio erro']] },
  aliado: { arco: 'positivo', opcoes: [['aprendeu cedo que não dá para salvar todo mundo', 'se não se apegar, não dói', 'deixar alguém chegar perto'], ['ficou sozinho com um peso grande demais', 'tem que dar conta de tudo sem ajuda', 'aceitar ajuda']] },
  antagonista: { arco: 'negativo', opcoes: [['carregou sozinho o peso de proteger quem o desprezava', 'os fracos não merecem proteção', 'ver valor em quem não tem poder'], ['nunca teve o lugar que achava merecer', 'só o poder garante respeito', 'deixar de se medir pelo que tem']] },
  autoridade: { arco: 'negativo', opcoes: [['viu a ordem quase desabar por causa de um rebelde', 'a ordem vale mais que as pessoas', 'aceitar que as coisas mudam']] },
};
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const hashNome = (s) => { let h = 7; for (const ch of String(s || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };

/** Perfil motivacional gerado da ficha (traços, metas, papel). Determinístico: o mesmo personagem dá o mesmo perfil. */
export function gerarPerfil(p = {}) {
  const desejos = {}; const padroes = {}; const ser = {}; const serDaMeta = {};
  const soma = (o, k, v) => { o[k] = Math.max(-10, Math.min(10, (o[k] ?? (o === desejos ? 3 : 0)) + v)); };
  for (const t of p.tracos || []) { const x = DO_TRACO[semAcento(t)]; if (!x) continue; for (const [k, v] of Object.entries(x.d || {})) soma(desejos, k, v); for (const [k, v] of Object.entries(x.p || {})) padroes[k] = Math.max(padroes[k] ?? -10, v); }
  for (const m of p.metas || []) {
    const t = semAcento(m); const r = DA_META.find(([re]) => re.test(t));
    if (r) { for (const [k, v] of Object.entries(r[1])) soma(desejos, k, v); if (!ser[r[2]]) ser[r[2]] = SER_TEXTO[r[2]] || 'viver para ' + m; serDaMeta[m] = r[2]; }
    else { const k = t.split(/\s+/).slice(0, 2).join('_').replace(/[^a-z_]/g, ''); if (k && !ser[k]) ser[k] = 'viver para ' + m; if (k) serDaMeta[m] = k; }
  }
  if (p.papel === 'mentor') padroes.disciplina = Math.max(padroes.disciplina ?? 0, 6);
  if (!Object.keys(desejos).length) desejos.contato = 5;
  const mandar = (p.metas || []).some((m) => /controlar|mandar|governar/.test(semAcento(m)));
  const papel = DO_PAPEL[p.papel] || (/antag/.test(p.papel || '') ? DO_PAPEL.antagonista : mandar ? DO_PAPEL.autoridade : DO_PAPEL.aliado);
  const [ferida, mentira, necessidade] = papel.opcoes[hashNome(p.nome || p.id) % papel.opcoes.length];
  if (!Object.keys(ser).length) ser.viver = 'viver do jeito que acha certo';
  return { desejos, padroes, gostos: {}, ser, serDaMeta, ferida, mentira, necessidade, arco: papel.arco, gerado: true };
}

/**
 * Perfis do elenco: o de `perfis.json` do pacote, ou o campo `perfil` do personagem, ou um gerado da ficha.
 * `pacote` é o pacote de origem do universo (U.origem). Devolve { id: perfil }.
 */
export function perfisDoElenco(P, pacote = null) {
  const out = {}; const doPacote = pacote?.perfis || {}; const fichas = Object.fromEntries((pacote?.personagens || []).map((x) => [x.id, x]));
  // o universo que declara perfis.json escolheu quem tem perfil (os outros ficam sem, como figurantes); o que não declara ganha
  // perfil gerado para todo o elenco
  const declarou = !!pacote?.perfis;
  for (const [id, p] of Object.entries(P || {})) { const f = doPacote[id] || fichas[id]?.perfil || p.perfil || (declarou ? null : gerarPerfil({ ...fichas[id], ...p, papel: p.papel || fichas[id]?.papel })); if (f) out[id] = f; }
  return out;
}

/** Liga cada objetivo do enredo (pela chave) ao nível SER e aos desejos que ele serve (porquê). */
const SERVE = {
  dom: ['forte', ['exercicio', 'independencia', 'status']],
  toji: ['livre', ['tranquilidade', 'independencia']],
  mandante: ['livre', ['curiosidade', 'independencia']],
  expor: ['livre', ['independencia', 'honra']],
  liberdade: ['livre', ['independencia']],
  aliado: ['proteger', ['contato', 'familia']],
  mentor: ['proteger', ['familia', 'idealismo']],
  preparo: ['proteger', ['familia']],
  confiar: ['proteger', ['contato', 'familia']],
  maldicoes: ['proteger', ['familia', 'honra']],
  conterGeto: ['proteger', ['idealismo', 'familia']],
  getoOposto: ['proteger', ['idealismo']],
  fenda: ['livre', ['curiosidade']],
  atravessar: ['livre', ['curiosidade', 'independencia']],
  imperio: ['livre', ['idealismo', 'independencia', 'familia']],
  imperio2: ['livre', ['idealismo']],
  contrato: ['provar', ['poupanca']],
  controlarHerdeiro: ['cla', ['poder', 'ordem']],
  recrutar: ['mundo', ['idealismo', 'contato']],
  provar: ['mundo', ['idealismo', 'poder']],
};
const serveDe = (chave) => { if (!chave) return null; for (const [k, v] of Object.entries(SERVE)) if (chave === k || chave.startsWith(k)) return v; return null; };

/** Desejo → qual "ser" do protagonista ele serve (para objetivos que vêm do catálogo). */
const SER_DO_DESEJO_G = { familia: 'proteger', contato: 'proteger', romance: 'proteger', aceitacao: 'proteger', ordem: 'proteger', comer: 'proteger', tranquilidade: 'proteger', independencia: 'livre', curiosidade: 'livre', vinganca: 'livre', idealismo: 'livre', poupanca: 'livre', poder: 'forte', status: 'forte', exercicio: 'forte', honra: 'forte' };

export function criarMotivos(P, rnd, esc, buscar = () => null, perfis = perfisDoElenco(P)) {
  const crenca = {}; // força da crença falsa (0–10) por personagem
  const extras = {}; // perfis gerados durante a obra (saga)
  for (const id of Object.keys(perfis)) crenca[id] = 8;
  const perfil = (id) => perfis[id] || extras[id] || null;
  const registrarPerfil = (id, p) => { extras[id] = p; crenca[id] = 8; };
  const importancia = (id, desejos) => { const p = perfil(id); if (!p || !desejos?.length) return 0.5; return Math.max(...desejos.map((d) => (p.desejos[d] || 3) / 10)); };

  /** Cadeia do objetivo até o SER: [ser, projeto?, arco?, cena]. Usa o campo pai dos objetivos do enredo. */
  function cadeia(g) {
    const niveis = []; let x = g, guard = 0;
    while (x && guard++ < 6) { niveis.push({ nivel: x.escala === 'curto' ? 'cena' : x.escala === 'medio' ? 'arco' : 'projeto', descricao: x.descricao, chave: x.chave, desejo: x.desejo }); x = typeof x.pai === 'string' ? buscar(x.pai) : x.pai; }
    const topo = niveis[niveis.length - 1]; const comDesejo = niveis.find((n) => n.desejo);
    const sv = serveDe(topo?.chave) || serveDe(g?.chave) || (comDesejo ? [(g?.dono || 'G') === 'G' ? SER_DO_DESEJO_G[comDesejo.desejo] || 'livre' : 'principal', [comDesejo.desejo]] : null);
    const dono = g?.dono || 'G'; const p = perfil(dono);
    if (sv && p?.ser?.[sv[0]]) niveis.push({ nivel: 'ser', descricao: p.ser[sv[0]], chave: 'ser:' + sv[0], desejos: sv[1] });
    return niveis;
  }
  const serDe = (g) => { const c = cadeia(g); const s = c.find((n) => n.nivel === 'ser'); return s || null; };
  /** Importância (0–1) de um objetivo para o dono: pelo desejo mais forte que ele serve e pela altura na hierarquia. */
  function pesoDe(g) {
    const s = serDe(g); const base = s ? importancia(g.dono || 'G', s.desejos) : 0.5;
    const altura = { curto: 0.6, medio: 0.8, longo: 1 }[g.escala] || 0.6;
    return +(base * 0.6 + altura * 0.4).toFixed(2);
  }
  /** Dilema entre ramos (H7): dois objetivos abertos que servem a SER diferentes. */
  function dilema(abertos) {
    const porSer = new Map();
    for (const g of abertos) { const s = serDe(g); if (s && !porSer.has(s.chave)) porSer.set(s.chave, { s, g }); }
    const L = [...porSer.values()]; if (L.length < 2) return null;
    const [a, b] = [L[0], L[1 + Math.floor(rnd() * (L.length - 1))]];
    const pa = pesoDe(a.g), pb = pesoDe(b.g); const venc = pa >= pb ? a : b;
    return { texto: esc([
      `A vontade de ${a.s.descricao} puxava para um lado; a de ${b.s.descricao}, para o outro.`,
      `Não dava para ${a.g.descricao} e ${b.g.descricao} ao mesmo tempo, e ele sabia disso.`,
    ], 'dilema'), escolha: venc.g, perde: venc === a ? b.g : a.g };
  }
  /** A crença falsa é desafiada (−) ou reforçada (+) por um evento; devolve a força nova. */
  function crencaMuda(id, d) { if (crenca[id] == null) return null; crenca[id] = Math.max(0, Math.min(10, crenca[id] + d)); return crenca[id]; }
  /** Frase que mostra a crença falsa numa escolha (quanto mais forte, mais ele recusa ajuda). */
  function escolhaPelaCrenca(id, S) {
    const p = perfil(id); if (!p) return null; const f = crenca[id];
    if (f >= 6) return esc([`${S} recusou a ajuda antes mesmo de pensar: ${p.mentira}, e ele vivia por isso.`, `Era mais fácil fazer sozinho. Sempre tinha sido — ${p.mentira}.`, `${S} quase pediu ajuda; a velha certeza de que ${p.mentira} falou mais alto.`], 'crencaF');
    if (f >= 3) return esc([`${S} hesitou antes de aceitar a ajuda; a velha certeza de que ${p.mentira} já não soava tão firme.`, `Pela primeira vez, ${S} considerou que talvez estivesse errado sobre isso de que ${p.mentira}.`], 'crencaM');
    return esc([`${S} aceitou a ajuda sem pensar duas vezes, e só depois percebeu o quanto isso era novo.`, `Já não lembrava direito por que tinha achado, um dia, que ${p.mentira}.`], 'crencaB');
  }
  /** Autorrevelação (N4) quando a necessidade se cumpre. */
  function revelacao(id, S) {
    const p = perfil(id); if (!p) return null;
    return `${S} entendeu, de repente e sem drama, que estava errado havia muito tempo: não era verdade que ${p.mentira}. ${p.ferida.charAt(0).toUpperCase() + p.ferida.slice(1)}, mas aquilo tinha ficado na outra vida.`;
  }
  /** Ler o outro pela ferida dele (teoria da mente com base no perfil). */
  function lerFerida(o, S, nomeO) { const p = perfil(o); if (!p) return null; return esc([`${S} desconfiou que ${nomeO} acreditava, lá no fundo, que ${p.mentira}.`, `Havia alguma coisa em ${nomeO} que ${S} começava a entender: ${p.ferida}.`], 'lerF'); }
  const resumo = () => ({ perfis: Object.fromEntries(Object.entries(perfis).map(([k, p]) => [k, { desejos: p.desejos, ser: Object.values(p.ser), padroes: p.padroes, ferida: p.ferida, mentira: p.mentira, necessidade: p.necessidade, arco: p.arco, crencaFinal: crenca[k] }])) });
  return exporEstado({ registrarPerfil, perfil, cadeia, serDe, pesoDe, dilema, crencaMuda, crenca: (id) => crenca[id], escolhaPelaCrenca, revelacao, lerFerida, resumo }, { crenca, extras }, {});
}
