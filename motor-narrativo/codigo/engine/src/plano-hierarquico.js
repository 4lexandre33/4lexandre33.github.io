/**
 * Motor narrativo — MN-F02: plano hierárquico obra → volume → arco → capítulo → cena, com horizonte móvel.
 * A obra serve às condições do final autoral; cada volume e cada arco recebe um objetivo que serve a uma condição; cada
 * capítulo e cada cena detalhados recebem um objetivo que aponta para o do arco (cadeia rastreável até o final). Só o
 * horizonte próximo é detalhado em cenas, cada uma com a mudança dramática que deve produzir; o horizonte distante tem
 * caminhos alternativos (pelo menos dois por arco) e nenhuma cena fixa. Avançar o horizonte detalha os próximos
 * capítulos e mantém a incerteza do resto. Determinístico; nada fica guardado no módulo.
 */
const MUDANCAS = Object.freeze(['descoberta', 'resistência', 'escolha', 'consequência', 'reação', 'nova pergunta']);
const CAMINHOS = Object.freeze(['confronto direto', 'aliança improvável', 'investigação', 'fuga e retorno', 'sacrifício', 'negociação']);
export function criarPlanoHierarquico({ capitulos, porVolume = 100, porArco = 20, condicoesFinais = [], horizonte = 5, cenasPorCapitulo = 6 }) {
  if (!(capitulos >= 1)) throw new Error('plano: informe o número de capítulos');
  const final = condicoesFinais.length ? condicoesFinais : [{ id: 'final', descricao: 'o final desejado' }];
  const volumes = []; const arcos = [];
  for (let v = 0, cap = 1; cap <= capitulos; v++) { const ate = Math.min(capitulos, cap + porVolume - 1); const cond = final[v % final.length];
    const vol = { id: `vol${v + 1}`, de: cap, ate, objetivo: { id: `vol${v + 1}:obj`, serve: cond.id, descricao: `avançar ${cond.descricao}` }, arcos: [] };
    for (let a = cap, k = 0; a <= ate; a += porArco, k++) { const arco = { id: `${vol.id}.arco${k + 1}`, volume: vol.id, de: a, ate: Math.min(ate, a + porArco - 1), objetivo: { id: `${vol.id}.arco${k + 1}:obj`, serve: vol.objetivo.id }, alternativas: [CAMINHOS[(v + k) % CAMINHOS.length], CAMINHOS[(v + k + 2) % CAMINHOS.length]], detalhe: null }; vol.arcos.push(arco.id); arcos.push(arco); }
    volumes.push(vol); cap = ate + 1; }
  let inicio = 1; const capitulosDetalhados = new Map();
  const arcoDe = (c) => arcos.find((a) => c >= a.de && c <= a.ate);
  function detalhar(c) { const arco = arcoDe(c); if (!arco.detalhe) arco.detalhe = { caminho: arco.alternativas[0], escolhidoNoCapitulo: c };
    const cap = { numero: c, arco: arco.id, objetivo: { id: `cap${c}:obj`, serve: arco.objetivo.id }, cenas: Array.from({ length: cenasPorCapitulo }, (_, i) => ({ id: `cap${c}.cena${i + 1}`, mudanca: MUDANCAS[i % MUDANCAS.length], objetivo: { id: `cap${c}.cena${i + 1}:obj`, serve: `cap${c}:obj` } })) };
    capitulosDetalhados.set(c, cap); return cap; }
  const detalharHorizonte = () => { for (let c = inicio; c < inicio + horizonte && c <= capitulos; c++) if (!capitulosDetalhados.has(c)) detalhar(c); };
  detalharHorizonte();
  const objetivos = () => { const m = new Map(); for (const vol of volumes) m.set(vol.objetivo.id, vol.objetivo); for (const a of arcos) m.set(a.objetivo.id, a.objetivo); for (const c of capitulosDetalhados.values()) { m.set(c.objetivo.id, c.objetivo); for (const s of c.cenas) m.set(s.objetivo.id, s.objetivo); } return m; };
  return {
    volumes, arcos, capitulo: (c) => capitulosDetalhados.get(c) || null,
    /** cadeia de objetivos de uma cena até a condição final da obra */
    cadeia(cenaId) { const O = objetivos(); const out = []; let o = O.get(cenaId + ':obj'); while (o) { out.push(o.id); o = O.get(o.serve); if (!o) { out.push(out.length ? [...O.values()].find((x) => x.id === out.at(-1))?.serve : null); break; } } return out.filter(Boolean); },
    /** avançar o horizonte: detalha os próximos capítulos; o que fica além continua com alternativas, sem cenas */
    avancar(ate) { inicio = Math.max(inicio, ate); detalharHorizonte(); },
    horizonte: () => ({ de: inicio, ate: Math.min(capitulos, inicio + horizonte - 1) }),
    distantes: () => arcos.filter((a) => a.de > inicio + horizonte - 1),
  };
}
