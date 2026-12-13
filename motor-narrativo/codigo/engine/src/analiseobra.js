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
import { minDe } from './matematica.js';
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

/** Medidas de sentido (M1–M6) a partir dos objetivos da obra gerada. */
/**
 * Medidas afetivas (Parte 23, faixa 163), pelas marcas que o gerador deixa nas frases:
 * Q1 reação emocional do protagonista até 6 frases depois de um núcleo; Q2 viradas de valência sem causa próxima;
 * Q3 emoção congruente com o desfecho (sim → positiva; não / não, e pior → negativa); Q4 objetivos ligados ao SER;
 * Q5 obstáculos por classe (ativo × passivo); Q6 pensamentos com gatilho e repetidos; K3 falas barradas.
 */
export function medidasAfetivas(obra) {
  if (!obra.afeto) return null;
  let nuc = 0, reag = 0, cong = 0, inc = 0, emo = 0, flips = 0, flipsSem = 0, inter = 0, gat = 0;
  const pens = new Map(); const modos = {}; const porEmo = {};
  for (const c of obra.capitulos) {
    const F = c.frases.filter((f) => f.tipo !== 'quebra'); let ult = null;
    F.forEach((f, i) => {
      if (f.tipo === 'emocao' && f.quem === 'G') {
        emo++; modos[f.modo] = (modos[f.modo] || 0) + 1; porEmo[f.emocao] = (porEmo[f.emocao] || 0) + 1;
        const v = Math.sign(f.valencia || 0);
        if (v && ult && v !== ult.v) { flips++; if (!F.slice(Math.max(0, i - 6), i).some((x) => ['nucleo', 'obstaculo'].includes(x.tipo) || x.gatilho)) flipsSem++; }
        if (v) ult = { v, i };
      }
      if (f.tipo === 'interior') { inter++; if (f.gatilho || f.objetivo) gat++; if (f.pensamento) pens.set(f.texto, (pens.get(f.texto) || 0) + 1); }
      if (f.tipo === 'nucleo' && f.central) {
        nuc++; const r = F.slice(i + 1, i + 7).find((x) => x.tipo === 'emocao' && x.quem === 'G');
        if (r) { reag++; if (f.resultado && f.resultado !== 'simMas') { const ok = ['sim'].includes(f.resultado) ? r.valencia > 0 : r.valencia < 0; ok ? cong++ : inc++; } }
      }
    });
  }
  const pct = (a, b) => +(100 * a / Math.max(1, b)).toFixed(1);
  const cad = obra.afeto.cadeias || [];
  return {
    Q1_reacaoAposNucleo: pct(reag, nuc), Q2_viradasSemCausa: pct(flipsSem, Math.max(1, emo)), Q3_congruencia: pct(cong, cong + inc),
    Q4_objetivosLigadosAoSer: pct(cad.filter((x) => x.cadeia.some((n) => n.startsWith('ser:'))).length, cad.length),
    Q5_obstaculos: obra.afeto.obstaculos, Q6_pensamentosComGatilho: pct(gat, inter),
    pensamentosRepetidos: [...pens.values()].filter((x) => x > 1).length, frasesDeEmocao: emo, modos, porEmocao: porEmo,
    K3_falasBarradas: obra.afeto.conhecimento?.falasBarradas ?? 0,
  };
}

export function medidasDeSentido(obra) {
  const fr = obra.capitulos.flatMap((c) => c.frases.filter((f) => f.tipo !== 'quebra'));
  const ob = obra.objetivos;
  if (!ob) return null;
  const naoCurtos = ob.lista.filter((g) => g.escala !== 'curto' || g.tipo === 'promessa');
  const fechados = naoCurtos.filter((g) => ['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'alterado', 'substituido'].includes(g.estado));
  const ultimoCap = obra.capitulos.length;
  const esquecidos = naoCurtos.filter((g) => !fechados.includes(g) && ultimoCap - (g.atualizadoEm || g.criadoEm) > 30 && !(g.tentativas || []).some((t) => ultimoCap - t.cap <= 30));
  // núcleos repetidos: o mesmo texto de núcleo em capítulos diferentes
  const nucleos = obra.capitulos.flatMap((c) => c.frases.filter((f) => f.tipo === 'nucleo').map((f) => f.texto));
  const repetidos = nucleos.length - new Set(nucleos).size;
  // conflito por cena: cenas com objetivo curto cujo desfecho não foi "sim" ou que tinham oponente
  const curtos = ob.lista.filter((g) => g.escala === 'curto' && g.tipo === 'objetivo');
  const comConflito = curtos.filter((g) => g.oponente || (g.tentativas || []).some((t) => t.resultado !== 'sim')).length;
  const texto = obra.capitulos.map((c) => c.texto).join('\n');
  const causais = (texto.match(/(?<![\p{L}])(porque|por isso|então|já que|por causa d[aeo]s?|só podia querer dizer|graças a)(?![\p{L}])/giu) || []).length;
  const resultados = {}; for (const g of curtos) for (const t of g.tentativas || []) resultados[t.resultado] = (resultados[t.resultado] || 0) + 1;
  return {
    M1_frasesComObjetivo: +((100 * fr.filter((f) => f.objetivo).length) / Math.max(1, fr.length)).toFixed(1),
    M2_objetivos: { total: naoCurtos.length, fechados: fechados.length, abertos: naoCurtos.length - fechados.length - esquecidos.length, esquecidos: esquecidos.length, porEstado: naoCurtos.reduce((a, g) => ((a[g.estado] = (a[g.estado] || 0) + 1), a), {}) },
    M3_nucleosRepetidos: { nucleos: nucleos.length, repetidos, pct: +((100 * repetidos) / Math.max(1, nucleos.length)).toFixed(1) },
    M4_cenasComConflito: +((100 * comConflito) / Math.max(1, curtos.length)).toFixed(1),
    M4_desfechos: resultados,
    M5_causaisPorMil: +((1000 * causais) / Math.max(1, obra.palavras)).toFixed(2),
    M6_necessidade: { inicio: ob.necessidade[0], meio: ob.necessidade[Math.floor(ob.necessidade.length / 2)], fim: ob.necessidade[ob.necessidade.length - 1] },
    promessas: { feitas: ob.lista.filter((g) => g.tipo === 'promessa').length, cumpridas: ob.lista.filter((g) => g.tipo === 'promessa' && g.estado === 'concluido').length, quebradas: ob.lista.filter((g) => g.tipo === 'promessa' && g.estado === 'frustrado').length },
    linhaDoTempo: ob.log.filter((t) => t.escala !== 'curto' && t.para !== 'andamento').map((t) => `cap. ${t.cap} · ${t.dono} · ${t.descricao}: ${t.de || '—'} → ${t.para}`),
  };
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
      notaMinima: minDe(caps.map((c) => c.nota), 0),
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
      sentido: medidasDeSentido(obra),
      afeto: medidasAfetivas(obra),
    },
  };
}
