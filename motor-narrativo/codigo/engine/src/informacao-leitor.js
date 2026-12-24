/**
 * Motor narrativo — MN-G04: suspense, curiosidade, surpresa e ironia dramática a partir de quem sabe o quê.
 * O leitor é tratado como mais um conhecedor, separado dos personagens (que vivem no núcleo):
 *  - suspense/ironia dramática: o leitor sabe de uma ameaça a um personagem que o personagem não sabe;
 *  - curiosidade: há pergunta aberta para o leitor (ele sabe que algo existe e não sabe o quê);
 *  - surpresa: um fato revelado que o leitor não esperava; é justa se houve pista antes, injusta se não houve.
 * Revelar ao leitor nunca ensina o personagem: `vazamentos` confere, pelas frases de interioridade e de fala, que nenhum
 * personagem pensa ou diz o que só o leitor sabe. Estado só na instância.
 */
export function criarInformacaoDoLeitor(N) {
  const leitor = new Map(); const perguntas = new Map(); const pistas = new Map(); const registro = [];
  return {
    revelarAoLeitor(fato, { cap, ameacaA = null, porQuem = null } = {}) { leitor.set(fato, { cap, ameacaA, porQuem }); for (const [q, p] of perguntas) if (p.respostas.includes(fato)) { p.fechada = cap; registro.push({ tipo: 'curiosidade-paga', pergunta: q, fato, cap }); }
      const pist = pistas.get(fato) || []; const tipo = ameacaA ? 'ironia-dramatica' : pist.length ? 'surpresa-justa' : 'surpresa'; registro.push({ tipo, fato, cap, pistas: pist.map((p) => p.cap) }); return { tipo, pistas: pist.length }; },
    abrirPergunta(id, { cap, respostas }) { perguntas.set(id, { cap, respostas, fechada: null }); registro.push({ tipo: 'curiosidade', pergunta: id, cap }); },
    plantarPista(fato, { cap, texto }) { (pistas.get(fato) || pistas.set(fato, []).get(fato)).push({ cap, texto }); },
    estado(cap) {
      const suspense = []; for (const [fato, i] of leitor) if (i.ameacaA && !N.sabe(i.ameacaA, fato)) suspense.push({ fato, personagem: i.ameacaA, desde: i.cap, tipo: 'ironia-dramatica' });
      const curiosidade = [...perguntas].filter(([, p]) => p.fechada == null).map(([id, p]) => ({ pergunta: id, desde: p.cap }));
      return { cap, suspense, curiosidade, leitorSabe: [...leitor.keys()] };
    },
    /** frases de interioridade/fala do personagem que mencionam fato que só o leitor sabe */
    vazamentos(frases) { const out = []; for (const f of frases) if (['interioridade', 'fala'].includes(f.tipo)) { const quem = f.focal ?? f.locutor; for (const fato of f.fatos || []) if (leitor.has(fato) && !N.sabe(quem, fato)) out.push({ frase: f.texto, personagem: quem, fato }); } return out; },
    get registro() { return registro.map((x) => ({ ...x })); },
  };
}
