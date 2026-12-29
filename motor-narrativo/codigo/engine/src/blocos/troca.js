/**
 * Motor de blocos — BL-D03: formato de troca para o Claude criar blocos novos.
 *
 * `instrucoesParaClaude()` monta, a partir dos dados do esquema (funções, variáveis, condições, efeitos, faixa), o texto
 * que se manda ao Claude para pedir blocos novos. `importarBlocos()` lê a resposta (JSON), confere cada bloco contra o
 * contrato e contra a faixa de palavras com os elencos de medida, e devolve os aceitos e os recusados com o motivo.
 * Bloco recusado nunca entra na biblioteca. Módulo sem estado.
 */
import { FUNCOES_BLOCO, FAIXA_PADRAO, CONDICOES, EFEITOS, VALORES, EMOCOES, DECISOES, PAPEIS_FICHA, validarBloco } from './esquema.js';
import { CAMPOS_PESSOA, CAMPOS_NOME } from './variaveis.js';
import { medirBloco } from './motor.js';
import { BIBLIOTECA_BLOCOS } from './biblioteca.js';

export const FORMATO_TROCA_BLOCOS = 'motor-blocos/1';

/** Texto com as regras para o Claude escrever blocos novos. `funcoes` limita o pedido a algumas funções. */
export function instrucoesParaClaude({ funcoes = null, quantos = 3, faixa = FAIXA_PADRAO } = {}) {
  const fs = (funcoes || Object.keys(FUNCOES_BLOCO)).filter((f) => f in FUNCOES_BLOCO);
  const L = [];
  L.push(`Escreva ${quantos} blocos novos para cada uma destas funções do motor de blocos: ${fs.map((f) => `${f} (${FUNCOES_BLOCO[f].nome})`).join(', ')}.`);
  L.push('', 'O que é um bloco: um parágrafo de prosa em português do Brasil, no passado e em terceira pessoa, com uma função na história. O texto é um molde: as variáveis entre chaves mudam com a situação.');
  L.push(`Tamanho: cada bloco precisa ter entre ${faixa.min} e ${faixa.max} palavras depois de preenchido, com nomes curtos ou longos. Mire em 95 a 120 palavras escritas.`);
  L.push('Escreva com palavras próprias: nada copiado de livros, letras de música ou outros textos. Nada de conteúdo sexual nem violência gráfica.');
  L.push('', 'Papéis: A, B e C são personagens (A costuma ser o protagonista, com "foco": true); L é o lugar atual, L2 o próximo lugar, X o objeto da história.');
  L.push(`Variáveis de personagem: {A} (nome), ${CAMPOS_PESSOA.map((c) => `{A.${c}}`).join(', ')}; {A:masculino|feminino} para concordar com o gênero; {A&B:os dois|as duas} para o plural de dois personagens.`);
  L.push(`Variáveis de lugar e objeto: {L} (nome sem artigo), ${CAMPOS_NOME.map((c) => `{L.${c}}`).join(', ')}; o mesmo para X e L2; {L:o|a} concorda com o gênero do lugar.`);
  L.push(`Valores da situação: ${VALORES.map((v) => `{${v}}`).join(', ')}. {^x} põe maiúscula. O pronome objeto {A.o} só antes do verbo ("já {A.o} conhecia"), nunca depois.`);
  L.push('', 'Restrições de papel: "foco": true (o protagonista), "papelFicha": [' + PAPEIS_FICHA.map((p) => `"${p}"`).join(', ') + '], "morto": true, "naoE": "A".');
  L.push('Condições (cada uma um objeto com uma chave): ' + Object.entries(CONDICOES).map(([k, v]) => `${k} (${v})`).join('; ') + '.');
  L.push('Efeitos (a consequência do bloco): ' + Object.entries(EFEITOS).map(([k, v]) => `${k} (${v})`).join('; ') + '.');
  L.push(`Emoções: ${EMOCOES.join(', ')}. Decisões: ${DECISOES.join(', ')}.`);
  L.push('Ramificações: [{ "funcao": "...", "quando": [condições], "peso": 0 a 1 }]. Conexões: lista de funções que podem vir depois (sem ela, valem as da função). Vínculos: { "B": "anterior.B" } para manter o mesmo personagem do bloco anterior.');
  L.push('', `Responda só com JSON neste formato: { "formato": "${FORMATO_TROCA_BLOCOS}", "blocos": [ { "id": "funcao-nome-curto", "funcao": "${fs[0]}", "papeis": { "A": { "foco": true } }, "condicoes": [], "efeitos": [], "texto": "..." } ] }`);
  return L.join('\n');
}

/** Lê os blocos que o Claude mandou: confere contrato, ids e faixa de palavras. */
export function importarBlocos(entrada, { biblioteca = BIBLIOTECA_BLOCOS } = {}) {
  let dados = entrada;
  if (typeof entrada === 'string') {
    const t = entrada.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    try { dados = JSON.parse(t); } catch (e) { return { aceitos: [], recusados: [{ id: null, motivos: ['JSON inválido: ' + e.message] }], biblioteca: [...biblioteca] }; }
  }
  const lista = Array.isArray(dados) ? dados : dados?.blocos;
  if (!Array.isArray(lista)) return { aceitos: [], recusados: [{ id: null, motivos: ['a resposta precisa ter a lista "blocos"'] }], biblioteca: [...biblioteca] };
  if (!Array.isArray(dados) && dados.formato && dados.formato !== FORMATO_TROCA_BLOCOS) return { aceitos: [], recusados: [{ id: null, motivos: [`formato desconhecido: ${dados.formato}`] }], biblioteca: [...biblioteca] };
  const ids = new Set(biblioteca.map((b) => b.id)); const aceitos = []; const recusados = [];
  for (const b0 of lista) {
    const b = b0 && typeof b0 === 'object' ? JSON.parse(JSON.stringify(b0)) : b0;
    const motivos = [...validarBloco(b).erros];
    if (b?.id && ids.has(b.id)) motivos.push(`${b.id}: já existe um bloco com esse id`);
    if (!motivos.length) {
      const m = medirBloco(b);
      if (m.erros.length) motivos.push(...m.erros.map((e) => `${b.id}: ${e}`));
      else if (!m.medidas.length) motivos.push(`${b.id}: nenhum elenco de medida preenche os papéis do bloco`);
      else if (!m.cabe) motivos.push(`${b.id}: fora da faixa de ${m.faixa.min} a ${m.faixa.max} palavras (mediu de ${m.min} a ${m.max})`);
    }
    if (motivos.length) recusados.push({ id: b?.id ?? null, motivos });
    else { aceitos.push(Object.freeze(b)); ids.add(b.id); }
  }
  return { aceitos, recusados, biblioteca: [...biblioteca, ...aceitos] };
}
