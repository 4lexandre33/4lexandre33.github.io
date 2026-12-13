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

/** Perfil de cada personagem do piloto: desejos (0–10), padrões, gostos, nível SER, ferida, crença falsa, arco. */
export const PERFIS = {
  G: {
    desejos: { independencia: 9, curiosidade: 8, familia: 7, status: 6, exercicio: 6, contato: 5, poder: 4, honra: 5, idealismo: 6, tranquilidade: 2, ordem: 1, aceitacao: 3 },
    padroes: { liberdade: 9, lealdade: 8, justica: 7, tradicao: -5 }, gostos: { doces: 8, regras: -7, conselho: -8 },
    ser: { livre: 'ser livre', proteger: 'proteger quem ele gosta', forte: 'ser forte o bastante para não depender de ninguém' },
    ferida: 'na outra vida, ninguém o esperava em casa', mentira: 'é mais seguro não precisar de ninguém', necessidade: 'aprender a confiar em alguém de novo', arco: 'positivo',
  },
  M: { desejos: { ordem: 8, honra: 8, familia: 6, idealismo: 6, status: 3 }, padroes: { disciplina: 9, justica: 8, lealdade: 7 }, gostos: { bonecos: 7, preguica: -6 },
    ser: { formar: 'formar feiticeiros que sobrevivam' }, ferida: 'viu alunos morrerem cedo demais', mentira: 'só a dureza mantém um aluno vivo', necessidade: 'confiar no que ensinou', arco: 'plano' },
  B: { desejos: { tranquilidade: 6, curiosidade: 7, contato: 5, ordem: 4 }, padroes: { franqueza: 8, cuidado: 8 }, gostos: { cigarro: 6, drama: -6 },
    ser: { curar: 'curar quem chega ferido' }, ferida: 'aprendeu cedo que não dá para salvar todo mundo', mentira: 'se não se apegar, não dói', necessidade: 'deixar alguém chegar perto', arco: 'plano' },
  B2: { desejos: { familia: 10, honra: 7, independencia: 6, tranquilidade: 4 }, padroes: { lealdade: 9, justica: 8 }, gostos: { cachorros: 7, barulho: -5 },
    ser: { irma: 'proteger a irmã' }, ferida: 'o pai foi embora e o deixou com tudo', mentira: 'tem que dar conta de tudo sozinho', necessidade: 'aceitar ajuda', arco: 'positivo' },
  A: { desejos: { idealismo: 10, poder: 7, contato: 6, ordem: 5 }, padroes: { lealdade: 6, protecaoDosFortes: 9, justica: 4 }, gostos: { gente_comum: -8, maldicoes: 3 },
    ser: { mundo: 'mudar o mundo dos feiticeiros' }, ferida: 'carregou sozinho o peso de proteger quem o desprezava', mentira: 'os fracos não merecem proteção', necessidade: 'ver valor em quem não tem poder', arco: 'negativo' },
  A2: { desejos: { poupanca: 9, independencia: 8, exercicio: 7, status: 2 }, padroes: { contrato: 9, piedade: -3 }, gostos: { apostas: 8, cla: -9 },
    ser: { provar: 'provar que vale alguma coisa sem energia amaldiçoada' }, ferida: 'nasceu sem energia num clã que só mede isso', mentira: 'sem poder, ele não vale nada', necessidade: 'deixar de se medir pelo clã', arco: 'negativo' },
  X: { desejos: { poder: 9, ordem: 9, status: 8, honra: 5, tranquilidade: 4 }, padroes: { tradicao: 10, obediencia: 9, verdade: -4 }, gostos: { herdeiro_obediente: 8, mudanca: -9 },
    ser: { cla: 'manter o clã acima de qualquer pessoa' }, ferida: 'viu o clã quase acabar por causa de um herdeiro rebelde', mentira: 'o clã vale mais que as pessoas', necessidade: 'aceitar que as coisas mudam', arco: 'negativo' },
};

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

export function criarMotivos(P, rnd, esc, buscar = () => null) {
  const crenca = {}; // força da crença falsa (0–10) por personagem
  const extras = {}; // perfis gerados durante a obra (saga)
  for (const id of Object.keys(PERFIS)) crenca[id] = 8;
  const perfil = (id) => PERFIS[id] || extras[id] || null;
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
  const resumo = () => ({ perfis: Object.fromEntries(Object.entries(PERFIS).map(([k, p]) => [k, { desejos: p.desejos, ser: Object.values(p.ser), padroes: p.padroes, ferida: p.ferida, mentira: p.mentira, necessidade: p.necessidade, arco: p.arco, crencaFinal: crenca[k] }])) });
  return exporEstado({ registrarPerfil, perfil, cadeia, serDe, pesoDe, dilema, crencaMuda, crenca: (id) => crenca[id], escolhaPelaCrenca, revelacao, lerFerida, resumo }, { crenca, extras }, {});
}
