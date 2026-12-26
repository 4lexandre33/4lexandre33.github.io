#!/usr/bin/env node
/**
 * MN-K01 · calibra preferências por gênero (metas do diretor) e por estilo (distância narrativa) e confirma o ganho em
 * histórias separadas das de calibração.
 * - Avaliador ("dados revisados"): avaliarQualidade sobre o corpo, com os pesos de naturalidade revistos contra prosa
 *   humana (dados/calibracao-humana.js: trechos de Machado de Assis, domínio público × capítulos do motor, P11-F-01). A
 *   nota padrão do avaliador é guarda: o candidato não pode piorá-la. Não há leitores simulados.
 * - Gênero (o gênero de diretor de cada universo): a dramaturgia (MN-G09) inteira ou sem uma das peças, contra a obra sem
 *   ela; o melhor nas sementes de calibração vai para a confirmação.
 * - Estilo, pelo narrador que declara (intimista → limitado, crônica → onisciente): o conectivo gerado pela relação.
 * - Medido e descartado antes: metas de dimensão por gênero e distância narrativa não mudam o texto do gerador atual.
 * - Confirmação: sementes que não foram usadas na calibração; o ganho vale se a média da naturalidade sobe, nenhum par
 *   cai mais de 1 ponto e a nota padrão não cai em média. Só o que for confirmado entra em dados/preferencias-calibradas.js.
 *   node tools/mn/calibrar-preferencias.mjs [--gravar] [--json saida.json]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const corpo = (t) => String(t).split('\n').filter((l) => { const x = l.trim(); return x && (/[.!?…»"”:)]$/.test(x) || x.split(/\s+/).length > 8); }).join('\n');
const media = (a) => +(a.reduce((x, y) => x + y, 0) / Math.max(1, a.length)).toFixed(3);

export async function calibrarPreferencias({ M: Mx, calibracao = ['k01a', 'k01b', 'k01c'], confirmacao = ['k01d', 'k01e', 'k01f'], capitulos = 16, palavras = 600, universos = ['jujutsu', 'ilhas-de-sal'] } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js')); const { CALIBRACAO_HUMANA } = await import(RAIZ + 'engine/src/dados/calibracao-humana.js');
  const pesos = CALIBRACAO_HUMANA.pesosNaturalidade;
  const avaliar = (op, sementes) => sementes.map((s) => { const o = M.escreverObra({ ...op, semente: s, capitulos, palavras }); const t = o.capitulos.map((c) => corpo(c.texto)).join('\n\n'); return { semente: s, natural: M.avaliarQualidade(t, { pesos }).nota, nota: M.avaliarQualidade(t).nota }; });
  const comparar = (b, c) => ({ natural: media(c.map((x, i) => x.natural - b[i].natural)), nota: media(c.map((x, i) => x.nota - b[i].nota)), piorPar: +Math.min(...c.map((x, i) => x.natural - b[i].natural)).toFixed(2) });
  const relatorio = { avaliador: CALIBRACAO_HUMANA.versao, generos: [], estilos: [], semEfeito: 'metas de dimensão por gênero e distância narrativa: medidas sem efeito no texto do gerador atual' }; const tabela = { porGenero: {}, porNarrador: {} };
  const confirmar = (melhor, con) => melhor.cal.natural > 0 && con.natural > 0 && con.piorPar > -1 && con.nota >= 0;
  /* gênero (o gênero de diretor que o universo usa): a dramaturgia (G09) inteira ou sem uma peça, contra a obra sem ela */
  for (const u of universos) {
    const g = M.escreverObra({ universo: u, semente: 'k01g', capitulos: 1, palavras: 300 }).dimensoes?.genero || 'drama'; const base = { universo: u };
    const cands = [true, { escalada: false }, { viradas: false }, { climax: false }, { sequela: false }]; const bCal = avaliar(base, calibracao);
    const prov = cands.map((d) => ({ dramaturgia: d, cal: comparar(bCal, avaliar({ ...base, dramaturgia: d }, calibracao)) })); const melhor = [...prov].sort((a, b) => b.cal.natural - a.cal.natural)[0];
    const con = comparar(avaliar(base, confirmacao), avaliar({ ...base, dramaturgia: melhor.dramaturgia }, confirmacao)); const ok = confirmar(melhor, con); if (ok) tabela.porGenero[g] = { dramaturgia: melhor.dramaturgia };
    relatorio.generos.push({ genero: g, universo: u, candidatos: prov, escolhido: melhor.dramaturgia, calibracao: melhor.cal, confirmacao: con, confirmado: ok });
  }
  /* estilo, pelo narrador que declara (intimista → limitado, crônica → onisciente): conectivo gerado pela relação, nos dois universos */
  for (const narrador of ['limitado', 'onisciente']) {
    const sem = universos.flatMap((u) => avaliar({ universo: u, narrador }, calibracao)); const com = universos.flatMap((u) => avaliar({ universo: u, narrador, experimento: { conectivoDaRelacao: true } }, calibracao));
    const cal = comparar(sem, com); const semC = universos.flatMap((u) => avaliar({ universo: u, narrador }, confirmacao)); const comC = universos.flatMap((u) => avaliar({ universo: u, narrador, experimento: { conectivoDaRelacao: true } }, confirmacao));
    const con = comparar(semC, comC); const ok = confirmar({ cal }, con); if (ok) tabela.porNarrador[narrador] = { conectivoDaRelacao: true };
    relatorio.estilos.push({ narrador, estilo: narrador === 'limitado' ? 'intimista' : 'crônica', candidato: 'conectivoDaRelacao', calibracao: cal, confirmacao: con, confirmado: ok });
  }
  return { relatorio, tabela, sementes: { calibracao, confirmacao } };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const fs = await import('node:fs'); const r = await calibrarPreferencias(); const i = process.argv.indexOf('--json'); if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify(r, null, 1));
  if (process.argv.includes('--gravar')) fs.writeFileSync(RAIZ + 'engine/src/dados/preferencias-calibradas.js', `// gerado por tools/mn/calibrar-preferencias.mjs (MN-K01): só o que foi confirmado em sementes separadas (${r.sementes.confirmacao.join(', ')}).\nexport const PREFERENCIAS_CALIBRADAS = Object.freeze(${JSON.stringify({ versao: 'k01 · ' + new Date().toISOString().slice(0, 10), ...r.tabela })});\n`);
  console.log(JSON.stringify({ generos: r.relatorio.generos.map((g) => ({ g: g.genero, u: g.universo, escolhido: g.escolhido, cal: g.calibracao, con: g.confirmacao, ok: g.confirmado })), estilos: r.relatorio.estilos.map((e) => ({ n: e.narrador, cal: e.calibracao, con: e.confirmacao, ok: e.confirmado })), tabela: r.tabela }, null, 1));
}
