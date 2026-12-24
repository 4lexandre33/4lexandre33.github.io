/**
 * Motor narrativo — v5.44 · P18-J-02: exportação anotada para pós-edição com IA.
 *
 * Cada frase do texto vem com uma anotação alinhada (mesmo índice). A anotação traz:
 * - acontecimento: os eventos do núcleo que a frase narra, com tipo e agente;
 * - intenção: a intenção declarada no evento, o ato de fala, ou a intenção do agente no momento;
 * - cadeia de motivos: o "porquê" até a raiz, da ação do agente naquele capítulo ou, sem ação registrada (o
 *   protagonista decide de outro jeito), da intenção corrente dele;
 * - função do narrador: a função que a frase cumpre;
 * - quem sabe: o agente e as testemunhas dos eventos.
 * `exportarAnotado(capitulos)` monta o pacote documentado (formato motor-narrativo/anotado@1). Ele também sai em JSONL,
 * uma linha por frase, que é como uma IA de pós-edição o lê. A geração só anota com `gerarObra({ anotar: true })`, e o
 * texto não muda.
 */
export const FORMATO_ANOTADO = Object.freeze({
  formato: 'motor-narrativo/anotado@1',
  campos: {
    i: 'índice da frase no capítulo', texto: 'a frase como saiu', tipo: 'acao | fala | interior | descricao | …', quem: 'id do personagem focal da frase',
    acontecimento: '[{ id, tipo, agente }] eventos do núcleo narrados pela frase (vazio = frase sem evento: descrição, interior)',
    intencao: 'o que a frase ou o agente pretende (evento, ato de fala, ou intenção corrente do agente)',
    cadeiaDeMotivos: 'ação ← objetivo ← … ← raiz (valor, identidade, necessidade básica, instinto, pressão externa), ou null',
    funcaoDoNarrador: 'função da frase (representar, enunciar, interiorizar, …)', quemSabe: 'nomes de quem sabe do acontecimento (agente e testemunhas)',
  },
  regra: 'editar o texto sem contradizer acontecimento, intenção, cadeia de motivos ou quem sabe; a anotação é a fonte da verdade',
});
const ROTULOS = new Set(['interior', 'acao', 'descricao', 'fala', 'emocao', 'cena', 'plano']);
export function anotarFrases(frases = [], { eventoPorId = () => null, nomeDe = (x) => x, acoes = [], intencaoDe = () => null, cadeiaDe = () => null } = {}) {
  return frases.map((f, i) => {
    const evs = (f.ev || []).map((id) => eventoPorId(id)).filter(Boolean);
    const acontecimento = evs.map((e) => ({ id: e.id, tipo: e.tipo, agente: e.agente ? nomeDe(e.agente) : null }));
    const acaoDoAgente = f.quem ? acoes.filter((a) => a.agente === f.quem).at(-1) : null;
    const intencao = (f.ato ? `ato de fala: ${f.ato}` : null) || evs.map((e) => e.intencao).find((x) => x && !ROTULOS.has(x)) || (f.quem ? intencaoDe(f.quem) : null);
    const sabem = new Set(); for (const e of evs) { if (e.agente) sabem.add(nomeDe(e.agente)); for (const t of e.testemunhas || []) sabem.add(nomeDe(t)); }
    return { i, texto: f.texto, tipo: f.tipo, quem: f.quem || null, acontecimento, intencao, cadeiaDeMotivos: acaoDoAgente?.porque || (f.quem && f.tipo !== 'descricao' ? cadeiaDe(f.quem, acontecimento[0]?.tipo?.replace(/_/g, ' ') || f.ato || 'agir') : null), funcaoDoNarrador: f.funcao || null, quemSabe: [...sabem].filter(Boolean) };
  });
}
export function exportarAnotado(capitulos = [], meta = {}) {
  const caps = capitulos.map((c) => { if (!c.anotacoes) throw new Error(`capítulo ${c.numero} sem anotações: gere com { anotar: true }`); if (c.anotacoes.length !== (c.frases || []).length) throw new Error(`capítulo ${c.numero}: anotações desalinhadas`); return { numero: c.numero, titulo: c.titulo, frases: c.anotacoes }; });
  const pacote = { ...FORMATO_ANOTADO, ...meta, capitulos: caps };
  const jsonl = caps.flatMap((c) => c.frases.map((f) => JSON.stringify({ cap: c.numero, ...f }))).join('\n') + '\n';
  return { pacote, jsonl };
}
