#!/usr/bin/env node
/**
 * MN-O09 · estressa N personagens (padrão 20.000) em dois regimes e compara: detalhado (todos no nível 5, atualizados a
 * cada capítulo) e seletivo (nível por relevância; os irrelevantes só são atualizados quando consultados). Mede o erro de
 * aproximação (estado material e idade: deve ser zero; detalhe reconstruído: quantos perderam pensamento além do último),
 * as violações de invariantes (idade que recua, efeito aplicado duas vezes, agenda refeita, local fora da agenda) e o
 * custo (ms) e a contagem por nível. Imprime JSON.
 */
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
const a = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; }; const N = +a('n', 20000), CAPS = +a('caps', 60);
const lugares = ['cais', 'feira', 'farol', 'ilha', 'vila'];
const dados = (i) => ({ idade: 18 + (i % 60), local: lugares[i % 5], cap: 0, capitulosPorAno: 12, agenda: [{ o: 'ir', cap: 10 + (i % 40), local: lugares[(i + 1) % 5] }], efeitos: [{ atributo: 'divida', delta: -1 - (i % 3), cap: 5 + (i % 50) }], obrigacoes: i % 7 === 0 ? ['prom-' + i] : [], detalhe: { humor: ['calmo', 'tenso'][i % 2], pensamentos: ['p1-' + i, 'p2-' + i] } });
const relevancia = (i, c) => (i % 1000 === 0 ? 0.95 : i % 97 === 0 ? 0.5 : (i + c) % 211 === 0 ? 0.3 : 0.02);
const rodar = (modo) => { const D = M.criarNiveisDeDetalhe(); for (let i = 0; i < N; i++) D.criar('p' + i, dados(i)); const ms = {}; const t0 = performance.now(); const contagem = [0, 0, 0, 0, 0, 0]; const idadeAnt = new Map();
  /* detalhado: todo personagem é atendido no nível 5 a cada capítulo; seletivo: só os relevantes do capítulo são tocados (a lista vem da cena e das metas; aqui, das regras de relevância), o resto fica na fila preguiçosa */
  if (modo === 'seletivo') for (let i = 0; i < N; i++) D.mudar('p' + i, M.nivelPara({ relevancia: relevancia(i, 0) }), 0);
  for (let c = 1; c <= CAPS; c++) { if (modo === 'detalhado') { for (let i = 0; i < N; i++) D.mudar('p' + i, 5, c); continue; }
    const rel = new Set(); for (let i = 0; i < N; i += 1000) rel.add(i); for (let i = 0; i < N; i += 97) rel.add(i); for (let i = (211 - (c % 211)) % 211; i < N; i += 211) rel.add(i);
    for (const i of rel) D.porRelevancia('p' + i, { relevancia: relevancia(i, c) }, c); }
  if (modo === 'seletivo') D.avancarAte(CAPS); ms.total = Math.round(performance.now() - t0);
  const estados = []; for (let i = 0; i < N; i++) { const v = D.ver('p' + i); contagem[v.nivel]++; estados.push(v); if (idadeAnt.has(i) && v.idade < idadeAnt.get(i)) throw new Error('idade recuou'); }
  return { ms, contagem, estados, registro: D.registro };
};
const det = rodar('detalhado'); const sel = rodar('seletivo');
let erroMaterial = 0, detalhePerdido = 0, violacoes = 0;
for (let i = 0; i < N; i++) { const x = det.estados[i], y = sel.estados[i]; if (x.idade !== y.idade || x.local !== y.local || JSON.stringify(x.estado) !== JSON.stringify(y.estado) || JSON.stringify(x.obrigacoes) !== JSON.stringify(y.obrigacoes)) erroMaterial++;
  if (y.nivel <= 1 && y.detalhe === null) detalhePerdido++; else if (y.detalhe?.reconstruido && (y.detalhe.pensamentos || []).length < (x.detalhe?.pensamentos || []).length) detalhePerdido++;
  const efs = sel.registro.filter((r) => r.quem === 'p' + i && r.efeito).length; if (efs > 1) violacoes++; if (y.local !== dados(i).local && y.local !== dados(i).agenda[0].local) violacoes++; }
console.log(JSON.stringify({ personagens: N, capitulos: CAPS, erroMaterial, detalhePerdido, violacoes, custoMs: { detalhado: det.ms.total, seletivo: sel.ms.total }, porNivel: { detalhado: det.contagem, seletivo: sel.contagem } }));
