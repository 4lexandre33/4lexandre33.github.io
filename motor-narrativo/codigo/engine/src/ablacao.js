/**
 * Motor narrativo — v5.47 · P17-A-01: ablação de cada subsistema.
 * Cada subsistema tem a flag que o desliga (opcoes.experimento) e a medida que ele deveria mudar, com o sentido
 * esperado:
 * - zera: a medida vai a zero sem ele;
 * - cai: fica menor;
 * - muda: fica diferente.
 * `ablar({ opcoes, subsistemas })` gera a obra de base e uma obra por subsistema desligado, com as mesmas opções. Para
 * cada um, diz o valor com e sem, se o efeito esperado aconteceu e se o texto mudou.
 */
const soma = (o) => Object.values(o || {}).reduce((a, b) => a + b, 0);
export const SUBSISTEMAS = Object.freeze([
  { flag: 'semRevisao', nome: 'revisão de capítulo', medida: 'edições da revisão', mede: (o) => soma(o.critica?.revisao?.edicoes), espera: 'zera' },
  { flag: 'semNucleo', nome: 'núcleo de eventos', medida: 'eventos no núcleo', mede: (o) => o.nucleo?.eventos ?? 0, espera: 'cai' },
  { flag: 'semRelogio', nome: 'relógio do mundo', medida: 'dias passados', mede: (o) => o.continuidade?.relogio?.dia ?? 0, espera: 'cai' },
  { flag: 'semRede', nome: 'rede de perguntas', medida: 'tamanho da rede exportada', mede: (o) => JSON.stringify(o.rede || {}).length, espera: 'cai' },
  { flag: 'semMetas', nome: 'metas', medida: 'tamanho das metas exportadas', mede: (o) => JSON.stringify(o.metas || {}).length, espera: 'cai' },
  { flag: 'semLinguagem', nome: 'camada linguística', medida: 'palavras da obra', mede: (o) => o.palavras, espera: 'muda' },
  { flag: 'semNarrativa', nome: 'inteligência narrativa', medida: 'eventos no núcleo', mede: (o) => o.nucleo?.eventos ?? 0, espera: 'muda' },
  { flag: 'semAgentes', nome: 'agentes fora de cena', medida: 'tamanho das metas exportadas', mede: (o) => JSON.stringify(o.metas || {}).length, espera: 'muda' },
  { flag: 'semCritica', nome: 'críticos', medida: 'edições da revisão', mede: (o) => soma(o.critica?.revisao?.edicoes), espera: 'zera' },
]);
export const SUBSISTEMAS_JANELA = Object.freeze([
  { flag: 'semSaturacao', nome: 'memória de saturação', medida: 'frases recusadas por saturação', mede: (o) => o.continuidade?.saturacao?.recusadas ?? 0, espera: 'zera' },
  { flag: 'semMentiras', nome: 'mentiras', medida: 'mentiras contadas', mede: (o) => (o.continuidade?.mentiras || []).length, espera: 'zera' },
  { flag: 'semDiversidade', nome: 'diversidade semântica', medida: 'frases barradas por repetição de sentido', mede: (o) => o.linguagem?.diversidade?.barradas ?? 0, espera: 'zera' },
]);
export function ablar({ escreverObra, opcoes, subsistemas = SUBSISTEMAS }) {
  const base = escreverObra(opcoes); const textoBase = base.capitulos.map((c) => c.texto).join('\n');
  return subsistemas.map((s) => {
    const o = escreverObra({ ...opcoes, experimento: { ...(opcoes.experimento || {}), [s.flag]: true } }); const com = s.mede(base), sem = s.mede(o);
    const ok = s.espera === 'zera' ? com > 0 && sem === 0 : s.espera === 'cai' ? sem < com : sem !== com;
    return { flag: s.flag, nome: s.nome, medida: s.medida, com, sem, espera: s.espera, ok, textoMudou: o.capitulos.map((c) => c.texto).join('\n') !== textoBase };
  });
}
