/**
 * Motor narrativo — v4.46 · P13-A-02: o esqueleto do piloto, isolado do núcleo.
 *
 * O enredo e a obra do piloto falam a língua canônica do piloto ("Gojo", "clã Gojo", "Infinito"…); o adaptador de
 * vocabulário traduz esses termos para cada universo de enredo "piloto". Até a v4.45 esses termos estavam espalhados em
 * enredo.js e obra.js; agora moram só aqui (e no pacote universos/jujutsu), e o núcleo os lê por nome de papel.
 * Os outros nomes do elenco do piloto que ainda aparecem no enredo (condições do arco de cada antagonista) saem com a
 * P13-B, quando o enredo do piloto virar dados.
 */
/** Universo usado quando a obra não diz qual. */
export const UNIVERSO_PADRAO = 'jujutsu';
/** Nome canônico do protagonista e da família dele na língua do piloto (o vocabulário de cada universo traduz). */
export const PROTAGONISTA_PILOTO = 'Gojo';
export const FAMILIA_PILOTO = 'Gojo';
/** Termos que pertencem ao protagonista (um viajante leva os dele, não os do universo de chegada). */
export const TERMOS_DO_PROTAGONISTA = ['Satoru Gojo', 'Gojo', 'Satoru', 'Infinito', 'Azul', 'Vermelho', 'Seis Olhos'];
/** Termos com o nome da família que o viajante precisa trazer traduzidos (ou mantidos) ao trocar de nome. */
export const TERMOS_DA_FAMILIA = [`mansão do clã ${FAMILIA_PILOTO}`, `clã ${FAMILIA_PILOTO}`, `herdeiro dos ${FAMILIA_PILOTO}`, `dos ${FAMILIA_PILOTO}`, `os ${FAMILIA_PILOTO}`, `um ${FAMILIA_PILOTO}`];
/** Nomes próprios do piloto que começam frase (detecção de nome no início da frase). */
export const NOMES_PILOTO = ['Gojo', 'Yaga', 'Shoko', 'Megumi', 'Geto', 'Toji', 'Kiyoshi', 'Satoru', 'O Infinito', 'O Azul', 'Os Seis'];

/** Plano de capítulos do piloto (usado quando o universo não traz o seu). */
export const PLANO_PILOTO = [
  { titulo: 'O menino que acordou duas vezes', central: 'despertar', cenas: ['interior', 'conversa', 'percepcao', 'pausa', 'politica', 'interior', 'conversa', 'investigacao', 'interior'] },
  { titulo: 'Seis Olhos', central: 'percepcao', cenas: ['conversa', 'percepcao', 'treino', 'interior', 'pausa', 'investigacao', 'percepcao', 'conversa', 'interior'] },
  { titulo: 'A distância que não acaba', central: 'treino', cenas: ['viagem', 'treino', 'conversa', 'treino', 'pausa', 'treino', 'interior', 'conversa', 'treino'] },
  { titulo: 'A primeira maldição', central: 'luta', contra: 'inimigo', cenas: ['investigacao', 'viagem', 'investigacao', 'luta', 'cura', 'conversa', 'interior', 'pausa', 'interior'] },
  { titulo: 'O conselho dos anciãos', central: 'politica', cenas: ['politica', 'interior', 'conversa', 'politica', 'pausa', 'segredo', 'interior', 'conversa', 'politica'] },
  { titulo: 'Sombras novas', central: 'alianca', com: 'B2', cenas: ['viagem', 'conversa', 'investigacao', 'conversa', 'treino', 'pausa', 'conversa', 'interior', 'alianca'] },
  { titulo: 'O contrato', central: 'ameaca', contra: 'A2', cenas: ['politica', 'investigacao', 'ameaca', 'interior', 'treino', 'conversa', 'pausa', 'investigacao', 'ameaca'] },
  { titulo: 'O homem sem energia', central: 'luta', contra: 'A2', cenas: ['viagem', 'investigacao', 'luta', 'interior', 'luta', 'cura', 'interior', 'conversa', 'interior'] },
  { titulo: 'Depois da queda', central: 'cura', cenas: ['cura', 'interior', 'conversa', 'pausa', 'treino', 'conversa', 'interior', 'treino', 'conversa'] },
  { titulo: 'A proposta do monge', central: 'proposta', contra: 'A', cenas: ['viagem', 'conversa', 'proposta', 'interior', 'conversa', 'pausa', 'interior', 'decisao', 'portal'] },
];
