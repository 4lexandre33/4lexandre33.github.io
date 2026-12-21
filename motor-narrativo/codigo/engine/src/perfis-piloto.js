/** Compatibilidade: os perfis do elenco do piloto, lidos dos dados do universo (universos/jujutsu/perfis.json). */
import { PACOTES } from './dados/pacotes.js';

export const PERFIS = PACOTES.jujutsu?.perfis || {};
