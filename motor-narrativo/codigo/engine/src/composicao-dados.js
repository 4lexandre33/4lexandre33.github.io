/** v5.30 · P13-B-01: a composição com as camadas embutidas (geradas de generos/, premissas/, sistemas/, estilos/). */
import { CAMADAS } from './dados/camadas-composicao.js';
import { comporUniverso } from './composicao.js';
import { PACOTES } from './dados/pacotes.js';
export { CAMADAS };
/** comporObra({ universo, genero, premissa, sistema, estilo }) → { pacote, opcoes, origem, erros } com os dados embutidos. */
export function comporObra({ universo = 'jujutsu', ...resto } = {}) {
  const pacote = PACOTES[universo]; if (!pacote) return { pacote: null, opcoes: null, origem: {}, erros: [`universo desconhecido: ${universo} (disponíveis: ${Object.keys(PACOTES).join(', ')})`] };
  return comporUniverso({ pacote, ...resto }, CAMADAS);
}
