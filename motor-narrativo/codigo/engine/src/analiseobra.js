/**
 * Motor narrativo — v1.7 · Análise da obra (forma + narratologia).
 *
 * Para cada capítulo:
 *  - qualidade da prosa contra a faixa humana (qualidade.js);
 *  - Barthes: núcleos (acontecimentos que mudam o mundo) × catálises (o resto);
 *  - Labov: orientação, avaliação, núcleo (ação complicadora/resolução), coda;
 *  - Genette: duração (cena, sumário, pausa descritiva) e ordem (analepses: lembranças da outra vida);
 *  - Zwaan (indexação de eventos): mudanças de tempo e lugar marcadas no texto;
 *  - Propp: funções do conto presentes no capítulo.
 * Para a obra: repetição entre capítulos, variedade de capítulos, curva de tensão e sequência de funções.
 */
import { avaliarQualidade, palavras as tokens } from './qualidade.js';

const TENSAO = { luta: 5, ameaca: 4, proposta: 3, segredo: 3, politica: 3, investigacao: 3, portal: 4, decisao: 3, treino: 2, percepcao: 2, viagem: 2, conversa: 1, cura: 1, pausa: 0, interior: 1, alianca: 2 };

export function analisarCapitulo(cap) {
  const q = avaliarQualidade(cap.texto);
  const fr = cap.frases.filter((f) => f.tipo !== 'quebra');
  const conta = (t) => fr.filter((f) => f.tipo === t).length;
  const cenas = cap.frases.filter((f) => f.tipo === 'quebra').length + 1;
  const n = fr.length || 1;
  const analepses = fr.filter((f) => /outra vida|Antes, a vida|Quando era adulto|costumava/.test(f.texto)).length;
  const marcasTempo = fr.filter((f) => f.tipo === 'transicao' || f.tipo === 'sumario').length;
  const nucleos = conta('nucleo') + fr.filter((f) => f.central && f.tipo !== 'nucleo').length;
  return {
    numero: cap.numero,
    titulo: cap.titulo,
    palavras: cap.palavras,
    nota: q.nota,
    medidasFora: q.itens.filter((i) => i.nota < 100).map((i) => `${i.nome} ${i.valor} (faixa ${i.faixa.join('–')})`),
    erros: q.erros,
    barthes: { nucleos, catalises: n - nucleos, nucleosPorMil: +((1000 * nucleos) / Math.max(1, cap.palavras)).toFixed(2) },
    labov: { orientacao: conta('transicao'), avaliacao: conta('avaliacao'), nucleo: conta('nucleo'), coda: conta('coda') },
    genette: { cena: +((100 * (conta('acao') + conta('fala') + conta('nucleo'))) / n).toFixed(1), pausa: +((100 * conta('descricao')) / n).toFixed(1), sumario: conta('sumario'), interior: +((100 * conta('interior')) / n).toFixed(1), analepses },
    zwaan: { cenas, mudancasMarcadas: marcasTempo, cobertura: +Math.min(100, (100 * marcasTempo) / Math.max(1, cenas)).toFixed(0) },
    fala: +((100 * conta('fala')) / n).toFixed(1),
    propp: cap.propp || [],
    tensao: Math.max(0, ...(cap.plano || []).map((t) => TENSAO[t] ?? 1)),
  };
}

/** Repetição entre capítulos: % dos trechos de 4 palavras de um capítulo que já apareceram nos anteriores. */
function repeticaoEntreCapitulos(caps) {
  const vistos = new Set();
  return caps.map((c) => {
    const w = tokens(c.texto);
    let rep = 0, tot = 0;
    const meus = new Set();
    for (let i = 0; i + 4 <= w.length; i++) { const k = w[i] + ' ' + w[i + 1] + ' ' + w[i + 2] + ' ' + w[i + 3]; meus.add(k); }
    for (const k of meus) { tot++; if (vistos.has(k)) rep++; }
    for (const k of meus) vistos.add(k);
    return +((100 * rep) / Math.max(1, tot)).toFixed(1);
  });
}

export function analisarObra(obra) {
  const caps = obra.capitulos.map(analisarCapitulo);
  const entre = repeticaoEntreCapitulos(obra.capitulos);
  caps.forEach((c, i) => { c.repeticaoComAnteriores = entre[i]; });
  const media = (f) => +(caps.reduce((a, c) => a + f(c), 0) / Math.max(1, caps.length)).toFixed(2);
  const prop = {};
  for (const c of caps) for (const f of c.propp) prop[f] = (prop[f] || 0) + 1;
  const titulos = new Set(obra.capitulos.map((c) => c.titulo.replace(/^Capítulo \d+ — /, '')));
  const tensao = caps.map((c) => c.tensao);
  // monotonia: trechos de 5 capítulos seguidos com a mesma tensão
  let monotonia = 0;
  for (let i = 4; i < tensao.length; i++) if (new Set(tensao.slice(i - 4, i + 1)).size === 1) monotonia++;
  return {
    capitulos: caps,
    resumo: {
      capitulos: caps.length,
      palavras: obra.palavras,
      notaMedia: media((c) => c.nota),
      notaMinima: Math.min(...caps.map((c) => c.nota)),
      capitulosAbaixoDe80: caps.filter((c) => c.nota < 80).length,
      nucleosPorCapitulo: media((c) => c.barthes.nucleos),
      sumariosPorCapitulo: media((c) => c.genette.sumario),
      analepsesPorCapitulo: media((c) => c.genette.analepses),
      falaPercentual: media((c) => c.fala),
      coberturaZwaan: media((c) => c.zwaan.cobertura),
      repeticaoEntreCapitulos: { primeiro10: +(entre.slice(1, 10).reduce((a, b) => a + b, 0) / Math.max(1, Math.min(9, entre.length - 1))).toFixed(1), ultimos10: +(entre.slice(-10).reduce((a, b) => a + b, 0) / Math.min(10, entre.length)).toFixed(1) },
      titulosDistintos: titulos.size,
      funcoesPropp: prop,
      tensao,
      trechosMonotonos: monotonia,
    },
  };
}
