#!/usr/bin/env node
/**
 * MN-K03 · comparação de novas gramáticas e léxico com ablação. Cada candidato é um experimento opcional (desligado por
 * padrão) que só mexe na superfície do texto:
 * - comDicendiAmplo (léxico): mais verbos de dizer por ato de fala;
 * - comPronomeDeContinuidade (gramática): a mesma pessoa de novo, sem rival do mesmo gênero, abrindo pelo nome → pronome;
 * - comElipseFrequente (gramática): sujeito oculto com chance 0,6 em vez de 0,4.
 * Para cada candidato, nas mesmas sementes e com o mesmo avaliador (avaliarQualidade sobre o corpo), compara com a base:
 * nota, repetição de trigramas, a medida que o candidato deveria mudar (aberturas pelo nome do protagonista; parcela de
 * "disse" nas falas) e a saúde do estado: defeitos de continuidade (fala de ausente sem reparo, descrição sem finalidade) e
 * ocorrências causais e de plano dos críticos (causa ausente, precedência), por mil palavras. Mudar a superfície muda quais
 * frases são aceitas e, com isso, eventos seguintes (as diferenças de estado são listadas); regressão é a saúde piorar.
 * Há sementes de calibração e sementes separadas de confirmação; só fica o candidato que melhora nas duas, sem par pior
 * que −1 e sem regressão de estado.
 *   node tools/mn/comparar-linguagem.mjs [--json saida.json]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
export const CANDIDATOS_LINGUAGEM = Object.freeze([
  { flag: 'comDicendiAmplo', tipo: 'léxico', medida: 'parcela de "disse" entre os verbos de dizer', sentido: 'cai' },
  { flag: 'comPronomeDeContinuidade', tipo: 'gramática', medida: 'frases que abrem pelo nome do protagonista', sentido: 'cai' },
  { flag: 'comElipseFrequente', tipo: 'gramática', medida: 'frases que abrem pelo nome do protagonista', sentido: 'cai' },
]);
const corpo = (t) => String(t).split('\n').filter((l) => { const x = l.trim(); return x && (/[.!?…»"”:)]$/.test(x) || x.split(/\s+/).length > 8); }).join('\n');
const DIZER = /\b(disse|contou|explicou|relatou|avisou|pediu|quis saber|concordou|assentiu|discordou|rebateu|objetou|garantiu|jurou|desconversou|mudou de assunto|encerrou|arrematou|agradeceu|respondeu|perguntou|falou|comentou|insistiu|admitiu)\b/g;
function medir(M, o) { const txt = o.capitulos.map((c) => corpo(c.texto)).join('\n\n'); const q = M.avaliarQualidade(txt); const nome = o.personagens?.G?.nome || 'Gojo';
  const frases = txt.split(/(?<=[.!?…])\s+/); const abreNome = frases.filter((f) => f.startsWith(nome + ' ')).length / Math.max(1, frases.length);
  const oc = o.critica?.ocorrenciasPorCodigo || {}; const ct = o.continuidade || {}; const n = (x) => (Array.isArray(x) ? x.length : Number(x) || 0); const mil = Math.max(1, (txt.match(/\S+/g) || []).length) / 1000;
  const saude = +((n(ct.falasDeAusentesSemReparo) + n(ct.descricoesSemFinalidade) + (oc['CAUSAL-SEM-CAUSA'] || 0) + (oc['PLAN-PRECEDENCIA'] || 0) + (oc['DIAL-FALA-SOLTA'] || 0)) / mil).toFixed(3);
  const dz = txt.match(DIZER) || []; return { defeitosDeEstadoPorMil: saude, nota: q.nota, rep3: q.medidas.rep3, abreNome: +abreNome.toFixed(4), disse: dz.length ? +(dz.filter((x) => x === 'disse').length / dz.length).toFixed(4) : 0 }; }

export function compararLinguagem(M, { universos = ['jujutsu', 'ilhas-de-sal'], calibracao = ['k03a', 'k03b', 'k03c'], confirmacao = ['k03d', 'k03e', 'k03f'], capitulos = 20, palavras = 600, candidatos = CANDIDATOS_LINGUAGEM } = {}) {
  const linhas = [];
  for (const grupo of ['calibracao', 'confirmacao']) for (const u of universos) for (const s of (grupo === 'calibracao' ? calibracao : confirmacao)) {
    const op = { universo: u, semente: s, capitulos, palavras }; const base = M.escreverObra(op); const mb = medir(M, base);
    for (const c of candidatos) { const o = M.escreverObra({ ...op, experimento: { [c.flag]: true } }); const mc = medir(M, o); const estado = M.diferencasDeEstado(o, base);
      linhas.push({ grupo, universo: u, semente: s, flag: c.flag, base: mb, com: mc, deltaNota: +(mc.nota - mb.nota).toFixed(2), deltaRep3: +(mc.rep3 - mb.rep3).toFixed(2), deltaDefeitosDeEstado: +(mc.defeitosDeEstadoPorMil - mb.defeitosDeEstadoPorMil).toFixed(3), diferencasDeEstado: estado.length, exemploEstado: estado.slice(0, 3), textoMudou: o.capitulos.map((x) => x.texto).join() !== base.capitulos.map((x) => x.texto).join() }); } }
  const media = (a) => +(a.reduce((x, y) => x + y, 0) / Math.max(1, a.length)).toFixed(3);
  const decisoes = candidatos.map((c) => { const L = linhas.filter((l) => l.flag === c.flag); const cal = L.filter((l) => l.grupo === 'calibracao'), con = L.filter((l) => l.grupo === 'confirmacao');
    const chave = c.medida.includes('disse') ? 'disse' : 'abreNome'; const efeito = media(L.map((l) => l.com[chave] - l.base[chave]));
    const r = { flag: c.flag, tipo: c.tipo, medida: c.medida, efeitoNaMedida: efeito, efeitoNoSentido: c.sentido === 'cai' ? efeito < 0 : efeito > 0, notaCalibracao: media(cal.map((l) => l.deltaNota)), notaConfirmacao: media(con.map((l) => l.deltaNota)), piorPar: Math.min(...L.map((l) => l.deltaNota)), rep3: media(L.map((l) => l.deltaRep3)), diferencasDeEstado: L.reduce((a, l) => a + l.diferencasDeEstado, 0), defeitosDeEstado: media(L.map((l) => l.deltaDefeitosDeEstado)), textoMudouEm: L.filter((l) => l.textoMudou).length + '/' + L.length };
    r.mantem = r.efeitoNoSentido && r.notaCalibracao > 0 && r.notaConfirmacao > 0 && r.piorPar > -1 && r.defeitosDeEstado <= 0; r.motivo = r.mantem ? 'melhora na calibração e na confirmação, sem regressão de estado' : [!r.efeitoNoSentido && 'não mudou a medida no sentido esperado', !(r.notaCalibracao > 0) && 'não melhorou a nota na calibração', !(r.notaConfirmacao > 0) && 'não melhorou a nota nas histórias separadas', !(r.piorPar > -1) && 'algum par piorou mais de 1 ponto', r.defeitosDeEstado > 0 && 'piorou a saúde do estado (defeitos de continuidade, causais ou de plano)'].filter(Boolean).join('; '); return r; });
  return { linhas, decisoes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const M = await import(RAIZ + 'engine/src/index.js'); const r = compararLinguagem(M); const i = process.argv.indexOf('--json');
  if (i > 0) (await import('node:fs')).writeFileSync(process.argv[i + 1], JSON.stringify(r, null, 1)); console.log(JSON.stringify(r.decisoes, null, 1));
}
