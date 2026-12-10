// v1.4 · Ida e volta da estrutura: o escritor longo registra arco/ato/sequência/cena/beat de cada frase;
// o leitor (detectarEstrutura) lê o texto e tenta achar as mesmas fronteiras. Com e sem marcadores (◇◇◇, títulos).
// Uso: node tools/estrutura.mjs [--lexico] [--json] [--n 12]
import { readFileSync } from 'node:fs';
import { analisar, escreverLonga, detectarEstrutura, compararEstrutura, carregarLexico, carregarAfixos, carregarRelacoes } from '../engine/src/index.js';
if (process.argv.includes('--lexico')) {
  const L = new URL('../lexico/', import.meta.url);
  carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8')); carregarRelacoes(readFileSync(new URL('relacoes.txt', L), 'utf8'));
}
const nArg = process.argv.indexOf('--n');
const N = nArg > 0 ? Number(process.argv[nArg + 1]) : 8;
const lerOp = (t) => { const r = analisar(t, { sugestoes: false }); const p = r.camadas.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra'); const id = p && p.c1.principal; return id == null ? null : r.camadas.c1.operacoes[id].n; };
const ELENCOS = [
  [['Kenji', 'm', 'protagonista'], ['Sora', 'f', 'antagonista'], ['Rin', 'f', 'aliado'], ['Haru', 'm', 'mentor']],
  [['Ana', 'f', 'protagonista'], ['Diego', 'm', 'antagonista'], ['Mateus', 'm', 'aliado']],
  [['Yuki', 'f', 'protagonista'], ['Toji', 'm', 'antagonista'], ['Naoya', 'm', 'antagonista'], ['Mei', 'f', 'mentor']],
  [['Rafael', 'm', 'protagonista'], ['Carla', 'f', 'antagonista']],
];
const TONS = ['aventura', 'drama', 'terror', 'romance'];
const LUGARES = [['vila', 'floresta', 'castelo'], ['cidade', 'porto', 'ilha'], ['aldeia', 'montanha', 'templo', 'caverna'], ['capital', 'estrada', 'fortaleza']];

/** Alinha as frases da leitura às do escritor pela posição de início no texto. */
function gabaritoDaLeitura(h, r, comMarcas) {
  const pos = comMarcas ? h.posicoes : h.posicoesSemMarcas;
  const inicios = h.frases.map((f, i) => (pos[i] == null || f.tipo ? null : { ini: pos[i], fim: pos[i] + f.texto.length, f }));
  return r.frases.map((fr) => {
    if (fr.tipo === 'quebra' || fr.tipo === 'titulo') return null;
    const m = inicios.find((x) => x && fr.inicio >= x.ini && fr.inicio < x.fim);
    return m ? { arco: m.f.arco, ato: m.f.ato, seq: m.f.seq, cena: m.f.cena, beat: m.f.beat } : null;
  });
}
const soma = {};
const linhas = [];
let fid = 0, frasesTot = 0, palavras = 0, divididas = 0;
const t0 = Date.now();
for (let k = 0; k < N; k++) {
  const el = ELENCOS[k % ELENCOS.length];
  const ficha = { personagens: el.map(([nome, genero, papel]) => ({ nome, genero, papel })), lugares: LUGARES[k % LUGARES.length], tom: TONS[k % TONS.length], destino: ['sucesso', 'fracasso', 'revelacao', 'sacrificio'][k % 4], arcos: 2 + (k % 3), sequencias: 2 + (k % 3), semente: 'ev' + k };
  const h = escreverLonga(ficha, lerOp);
  fid += h.fidelidade; frasesTot += h.contagem.frases; palavras += h.contagem.palavras;
  // terceira variante, mais dura: sem marcadores E sem as frases de transição de tempo (só conteúdo, lugar e elenco)
  const semTr = (() => {
    let texto = ''; const pos = [];
    h.frases.forEach((f, i) => {
      if (f.tipo || (f.apoio && f.d === 'D8.1')) { pos[i] = null; return; }
      if (texto) texto += ' ';
      pos[i] = texto.length; texto += f.texto;
    });
    return { texto, pos };
  })();
  for (const ch of ['com', 'sem', 'semTransicao']) {
    const comMarcas = ch === 'com';
    const r = analisar(ch === 'com' ? h.texto : ch === 'sem' ? h.textoSemMarcas : semTr.texto, { sugestoes: false });
    const g = ch === 'semTransicao' ? gabaritoDaLeitura({ ...h, posicoesSemMarcas: semTr.pos }, r, false) : gabaritoDaLeitura(h, r, comMarcas);
    const est = detectarEstrutura(r, { usarMarcadores: comMarcas });
    const c = compararEstrutura(est, g);
    for (const [nv, v] of Object.entries(c)) { const s = (soma[ch] ||= {})[nv] ||= { gabarito: 0, lidas: 0, acertos: 0 }; s.gabarito += v.gabarito; s.lidas += v.lidas; s.acertos += v.acertos; }
    linhas.push({ k, ch, ...Object.fromEntries(Object.entries(c).map(([nv, v]) => [nv, v.f1])) });
  }
}
const tabela = {};
for (const [ch, nvs] of Object.entries(soma)) for (const [nv, s] of Object.entries(nvs)) {
  const p = s.lidas ? s.acertos / s.lidas : 0, r = s.gabarito ? s.acertos / s.gabarito : 0;
  (tabela[ch] ||= {})[nv] = { fronteiras: s.gabarito, lidas: s.lidas, precisao: Math.round(p * 100), cobertura: Math.round(r * 100), f1: Math.round((p + r ? (2 * p * r) / (p + r) : 0) * 100) };
}
const saida = { historias: N, frases: frasesTot, palavras, fidelidadeMedia: Math.round(fid / N), segundos: Math.round((Date.now() - t0) / 100) / 10, tabela, porHistoria: linhas };
if (process.argv.includes('--json')) console.log(JSON.stringify(saida, null, 1));
else {
  console.log(`${N} histórias longas · ${frasesTot} frases · ${palavras} palavras · leitor confirmou ${saida.fidelidadeMedia}% dos beats · ${saida.segundos}s`);
  for (const [ch, nvs] of Object.entries(tabela)) {
    console.log(`\n${{ com: 'COM marcadores (◇◇◇, títulos de arco)', sem: 'SEM marcadores (só o conteúdo; parágrafos a cada 5 frases)', semTransicao: 'SEM marcadores e SEM frases de transição de tempo (o mais difícil)' }[ch]}`);
    for (const [nv, v] of Object.entries(nvs)) console.log(`  ${nv.padEnd(5)} fronteiras ${String(v.fronteiras).padStart(4)} · lidas ${String(v.lidas).padStart(4)} · precisão ${String(v.precisao).padStart(3)}% · cobertura ${String(v.cobertura).padStart(3)}% · F1 ${String(v.f1).padStart(3)}%`);
  }
}
