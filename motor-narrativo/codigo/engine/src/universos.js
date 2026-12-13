/**
 * Motor narrativo — v1.6 · Bancos por universo (dados).
 *
 * Cada universo traz o que a obra precisa para escrever sem IA: lugares (com traços e sentidos), elenco com voz,
 * técnicas com custo, termos e moldes de cena. Tudo escrito com palavras próprias (nada copiado da obra original):
 * nomes e termos de poder são referências, as frases são originais.
 *
 * O primeiro universo é o do piloto: o mundo jujutsu, onde a alma de alguém de outra vida acorda no corpo de
 * Satoru Gojo aos 5 anos. Desde a v4.0 o conteúdo de cada universo mora num pacote (universos/<id>/), validado por
 * validarPacote; aqui ficam só o índice dos pacotes embutidos e a validação mínima antiga.
 */
import { PACOTES } from './dados/pacotes.js';
import { carregarPacote } from './pacotes.js';
// v4.0: os universos vêm dos pacotes (universos/<id>/*.json, empacotados em dados/pacotes.js)
// o piloto vem primeiro (quem pega o primeiro universo da lista recebe o piloto, como antes)
export const UNIVERSOS = Object.fromEntries(Object.entries(PACOTES).sort(([a], [b]) => (a === 'jujutsu' ? -1 : b === 'jujutsu' ? 1 : a.localeCompare(b))).map(([id, p]) => [id, carregarPacote(p)]));

/** Confere se um universo tem o mínimo para a obra (para quando a IA externa ou você preencher outros). */
export function validarUniverso(u) {
  const erros = [];
  if (!u || typeof u !== 'object') return ['universo vazio'];
  if (!u.nome) erros.push('falta nome');
  if (!Array.isArray(u.lugares) || u.lugares.length < 3) erros.push('pelo menos 3 lugares');
  for (const l of u.lugares || []) for (const k of ['som', 'cheiro', 'luz', 'tato']) if (!l[k]?.length) erros.push(`lugar "${l.nome}" sem ${k}`);
  if (!u.elenco?.some((p) => p.papel === 'protagonista')) erros.push('falta protagonista');
  for (const p of u.elenco || []) if (!p.nome || !p.genero) erros.push(`personagem sem nome ou gênero`);
  return erros;
}
