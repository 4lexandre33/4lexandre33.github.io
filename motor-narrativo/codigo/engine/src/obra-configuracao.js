/**
 * Motor narrativo — MN-A06: configuração da obra (extraída de obra.js). Confere as opções antes de qualquer capítulo.
 * As opções que mudam a obra entram no manifesto do checkpoint (obra-persistencia.js); a unificação entre site, CLI e
 * Worker é MN-L02.
 */
export const CAMADA = 'configuracao';
export function validarConfiguracao(opcoes) {
  // MN-B01: paginar a RAM sem destino descartaria texto em silêncio. Exige destino (arquivar ou armazenamento) ou efemero:true
  // (o chamador guarda o texto de cada capítulo que recebe), e recusa antes do capítulo 1.
  if (opcoes.limites?.capitulosEmMemoria > 0 && !opcoes.arquivar && !opcoes.armazenamento && opcoes.efemero !== true) throw new Error(`limites.capitulosEmMemoria=${opcoes.limites.capitulosEmMemoria} tiraria da memória o texto dos capítulos antigos sem lugar para guardá-lo: passe arquivar (função), armazenamento, ou efemero: true se você mesmo guarda o texto de cada capítulo recebido`);
}
