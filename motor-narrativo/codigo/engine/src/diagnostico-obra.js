/**
 * Motor narrativo — MN-L06: diagnóstico de uma obra em geração, o mesmo para o painel do site e para a CLI. Recebe o que
 * cada ambiente consegue medir (espaço livre, manifesto do último lote confirmado, tempos dos lotes, fases da
 * observabilidade, checkpoint) e devolve cinco respostas: quanto disco resta (e quantos capítulos ainda cabem), qual foi o
 * último commit, quanto custa um lote e quanto falta, onde está o gargalo e se dá para retomar com segurança agora.
 * Nada aqui toca disco ou rede: quem chama coleta, esta função só calcula e explica. Sem dado, a resposta diz que não
 * sabe — nunca inventa um número.
 */
const MB = 1024 * 1024;
const fmtMB = (b) => (b == null ? '?' : b >= 1024 * MB ? (b / 1024 / MB).toFixed(1) + ' GB' : (b / MB).toFixed(1) + ' MB');
const fmtTempo = (ms) => { if (ms == null || !isFinite(ms)) return '?'; const s = ms / 1000; if (s < 90) return s.toFixed(s < 10 ? 1 : 0) + ' s'; const m = s / 60; if (m < 90) return m.toFixed(0) + ' min'; return (m / 60).toFixed(1) + ' h'; };
const mediana = (xs) => { const s = xs.filter((x) => isFinite(x)).sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : null; };

/**
 * @param d {
 *   totalCapitulos, tamanhoLote?,
 *   espacoLivreBytes?, margemBytes? (abaixo disto o runner deve pausar; padrão 256 MB),
 *   manifesto? ({ revisao, capitulosAte, checkpoint, quando? }), checkpointPresente?, orfaos? (arquivos órfãos),
 *   lotes? ([{ revisao, de, ate, msGerar, msGravar, bytes?, etapas?: { nome: ms } }]),
 *   fases? ({ fase: ms } da observabilidade), bytesPorCapitulo? }
 */
export function diagnosticarObra(d = {}) {
  const total = d.totalCapitulos ?? null; const m = d.manifesto || null; const feitos = m?.capitulosAte ?? 0; const faltam = total != null ? Math.max(0, total - feitos) : null;
  const lotes = (d.lotes || []).filter((l) => l && l.ate >= l.de);
  /* custo por capítulo: dos lotes medidos (gerar + gravar), mediana para não deixar um lote atípico mandar */
  const msCap = mediana(lotes.map((l) => ((l.msGerar || 0) + (l.msGravar || 0)) / (l.ate - l.de + 1)));
  const bytesCap = d.bytesPorCapitulo ?? mediana(lotes.filter((l) => l.bytes > 0).map((l) => l.bytes / (l.ate - l.de + 1)));
  const tamanho = d.tamanhoLote ?? (lotes.length ? lotes.at(-1).ate - lotes.at(-1).de + 1 : null);
  const margem = d.margemBytes ?? 256 * MB;
  // 1. disco
  const livre = d.espacoLivreBytes ?? null; const util = livre != null ? Math.max(0, livre - margem) : null;
  const cabem = util != null && bytesCap > 0 ? Math.floor(util / bytesCap) : null;
  const disco = { livreBytes: livre, margemBytes: margem, capitulosQueCabem: cabem, bytesPorCapitulo: bytesCap ?? null,
    estado: livre == null ? 'desconhecido' : livre < margem ? 'pausar' : cabem != null && faltam != null && cabem < faltam ? 'insuficiente' : 'ok' };
  // 2. último commit
  const ultimoCommit = m ? { revisao: m.revisao ?? null, capitulo: feitos, quando: m.quando ?? null, comCheckpoint: !!m.checkpoint } : null;
  // 3. estimativa por lote
  const estimativa = { msPorCapitulo: msCap, msPorLote: msCap != null && tamanho ? msCap * tamanho : null, capitulosRestantes: faltam,
    lotesRestantes: faltam != null && tamanho ? Math.ceil(faltam / tamanho) : null, msRestantes: msCap != null && faltam != null ? msCap * faltam : null, base: lotes.length ? `${lotes.length} lote(s) medido(s)` : 'nenhum lote medido' };
  // 4. gargalo: etapas dos lotes (somadas) e fases da observabilidade, a maior fatia de cada fonte
  const somaEtapas = {}; for (const l of lotes) { somaEtapas.gerar = (somaEtapas.gerar || 0) + (l.msGerar || 0); somaEtapas.gravar = (somaEtapas.gravar || 0) + (l.msGravar || 0); for (const [k, v] of Object.entries(l.etapas || {})) somaEtapas['gravar:' + k] = (somaEtapas['gravar:' + k] || 0) + v; }
  const maior = (o) => { const es = Object.entries(o || {}).filter(([, v]) => v > 0); const t = es.reduce((s, [, v]) => s + v, 0); if (!t) return null; const [k, v] = es.sort((a, b) => b[1] - a[1])[0]; return { etapa: k, fracao: +(v / t).toFixed(3) }; };
  const nivel1 = maior(Object.fromEntries(Object.entries(somaEtapas).filter(([k]) => !k.includes(':'))));
  const gravacao = maior(Object.fromEntries(Object.entries(somaEtapas).filter(([k]) => k.startsWith('gravar:')).map(([k, v]) => [k.slice(7), v])));
  const geracao = maior(d.fases);
  const gargalo = nivel1 || geracao ? { principal: nivel1?.etapa === 'gravar' && gravacao ? { ...gravacao, etapa: 'gravar: ' + gravacao.etapa } : nivel1?.etapa === 'gerar' && geracao ? { ...geracao, etapa: 'gerar: ' + geracao.etapa } : nivel1 || geracao, lote: nivel1, gravacao, geracao } : null;
  // 5. retomada segura: precisa de manifesto confirmado e, se a obra não acabou, do checkpoint que ele aponta
  let retomada;
  if (!m) retomada = { segura: true, de: 1, motivo: 'nada gravado ainda: começa do capítulo 1' };
  else if (faltam === 0) retomada = { segura: false, de: null, motivo: 'obra concluída: não há o que retomar' };
  else if (m.checkpoint && d.checkpointPresente === false) retomada = { segura: false, de: null, motivo: `o manifesto aponta um checkpoint do capítulo ${feitos} que não foi encontrado` };
  else if (!m.checkpoint && feitos > 0) retomada = { segura: false, de: null, motivo: `o manifesto vai até o capítulo ${feitos} sem checkpoint para continuar` };
  else retomada = { segura: true, de: feitos + 1, motivo: `do último commit (revisão ${m.revisao ?? '?'}, capítulo ${feitos})${(d.orfaos || []).length ? `; ${d.orfaos.length} arquivo(s) órfão(s) de um lote interrompido ficam de fora` : ''}` };
  if (retomada.segura && disco.estado === 'pausar') retomada = { ...retomada, segura: false, motivo: `disco abaixo da margem (${fmtMB(livre)} livres, margem ${fmtMB(margem)}): libere espaço antes de retomar` };
  const linhas = [
    `Disco: ${livre == null ? 'espaço livre desconhecido neste ambiente' : `${fmtMB(livre)} livres${cabem != null ? `, cabem ~${cabem} capítulos` : ''}${disco.estado === 'insuficiente' ? ` (faltam ${faltam}: não cabe tudo)` : disco.estado === 'pausar' ? ' — abaixo da margem, pausar' : ''}`}`,
    `Último commit: ${ultimoCommit ? `revisão ${ultimoCommit.revisao ?? '?'}, até o capítulo ${ultimoCommit.capitulo}${ultimoCommit.quando ? ` (${ultimoCommit.quando})` : ''}${ultimoCommit.comCheckpoint ? ', com checkpoint' : ''}` : 'nenhum'}`,
    `Estimativa: ${msCap == null ? 'sem lote medido ainda' : `${fmtTempo(msCap)} por capítulo, ${fmtTempo(estimativa.msPorLote)} por lote de ${tamanho}; faltam ${faltam ?? '?'} capítulos (~${fmtTempo(estimativa.msRestantes)})`}`,
    `Gargalo: ${gargalo?.principal ? `${gargalo.principal.etapa} (${Math.round(gargalo.principal.fracao * 100)}% do tempo)` : 'sem medida'}`,
    `Retomada: ${retomada.segura ? `segura, a partir do capítulo ${retomada.de} — ${retomada.motivo}` : `não segura — ${retomada.motivo}`}`,
  ];
  return { disco, ultimoCommit, estimativa, gargalo, retomada, linhas };
}
