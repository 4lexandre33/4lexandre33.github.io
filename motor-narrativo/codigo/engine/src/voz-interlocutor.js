/**
 * Motor narrativo — MN-H06: voz, registro, subtexto, ironia e perspectiva adaptados ao interlocutor, sem trocar os
 * fatos nem expor segredo. A fala parte de um conteúdo (frase-base e os fatos que ela afirma) e devolve a expressão
 * conforme a relação com quem ouve: formal (tratamento e cortesia), íntima (vocativo e tom próximo), hostil (curta,
 * seca), irônica (inversão marcada, que o leitor percebe, com o fato literal registrado à parte). Os fatos afirmados
 * saem sempre iguais aos de entrada; fato que quem ouve não pode saber (segredo do falante não partilhado com ele) vira
 * evasiva e é retirado dos fatos afirmados — nunca dito em outras palavras.
 */
const minus = (s) => s.charAt(0).toLowerCase() + s.slice(1); const sem = (s) => s.replace(/[.!?]+$/, '');
export function adaptarFala({ base, fatos = [], falante, ouvinte, relacao = 'neutra', segredos = {}, ironia = false, nomeOuvinte = null, generoOuvinte = 'm' }) {
  const proibidos = (segredos[falante] || []).filter((s) => !(s.partilhadoCom || []).includes(ouvinte)).map((s) => s.fato);
  const expoe = fatos.filter((f) => proibidos.includes(f));
  if (expoe.length) return { texto: relacao === 'hostil' ? 'Não é da sua conta.' : relacao === 'formal' ? 'Prefiro não falar sobre isso, se me permite.' : 'Melhor deixar isso pra lá.', fatosAfirmados: fatos.filter((f) => !proibidos.includes(f)), evasiva: true, retidos: expoe, registro: relacao };
  let texto;
  switch (relacao) {
    case 'formal': texto = `${nomeOuvinte ? `${generoOuvinte === 'f' ? 'Dona' : 'Seu'} ${nomeOuvinte}, ` : 'Com licença, '}${minus(sem(base))}.`; break;
    case 'intima': texto = `${nomeOuvinte ? `${nomeOuvinte}, ` : ''}olha só: ${minus(sem(base))}.`; break;
    case 'hostil': texto = `${sem(base).split(/,| e /)[0]}. E pronto.`; break;
    default: texto = `${sem(base)}.`;
  }
  if (ironia) texto = `Ah, claro, que surpresa: ${minus(sem(texto))}.`;
  return { texto: texto[0].toUpperCase() + texto.slice(1), fatosAfirmados: [...fatos], evasiva: false, registro: relacao, ...(ironia ? { subtexto: 'ironia: o falante desaprova o que relata', literal: base } : {}) };
}
