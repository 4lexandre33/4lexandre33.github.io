/**
 * MN-J01 · gabarito independente do motor. Não importa nada de engine/: lê só o registro de eventos exportado (JSON
 * puro) e um texto, e confere o texto com regras próprias, escritas à parte das do motor, para que um erro do motor não
 * se esconda atrás do mesmo erro no verificador. Cada mutação conhecida tem o seu código:
 * NOME (outra pessoa fez), ORDEM (acontecimentos fora de ordem), SEGREDO (segredo dito), CUSTO (preço diferente),
 * POSSE (objeto dado por quem não o tinha), MORTE (morto age depois de morrer), NEGACAO (polaridade trocada).
 * Formato de frase que ele lê: "<Nome> [não] <verbo> <objeto>[ a <Nome>][ por <n> moedas]." — o formato de leitura
 * básica do motor (MN-H01) mais custo e destinatário.
 */
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export function gabaritoDe(registro, { nomes, segredos = [] }) {
  const itens = []; const mortos = new Map(); const dono = new Map();
  registro.forEach((e, i) => { const ag = nomes[e.agente] ?? e.agente;
    if (e.tipo === 'morrer') { mortos.set(nomes[e.paciente] ?? e.paciente, i); return; }
    itens.push({ i, agente: ag, verbo: e.verbo, objeto: e.objeto, destino: e.destino ? nomes[e.destino] ?? e.destino : null, custo: e.custo ?? null, polaridade: e.polaridade !== false });
    if (e.verbo === 'pegou' || e.verbo === 'comprou') dono.set(e.objeto, ag); if (e.verbo === 'deu') dono.set(e.objeto, nomes[e.destino] ?? e.destino); });
  return { itens, mortos: Object.fromEntries(mortos), segredos, donosFinais: Object.fromEntries(dono) };
}
const FRASE = /^(\p{Lu}[\p{L}]*) (não )?(\p{L}+) (.+?)(?: a (\p{Lu}[\p{L}]*))?(?: por (\d+) moedas)?$/u;
export function conferirTexto(texto, gab) {
  const erros = []; const frases = texto.split(/(?<=\.)\s+/).map((f) => f.replace(/\.$/, '').trim()).filter(Boolean); const e = (codigo, frase, msg) => erros.push({ codigo, frase, mensagem: msg });
  for (const s of gab.segredos) for (const f of frases) if (norm(f).includes(norm(s))) e('SEGREDO', f, `segredo dito: ${s}`);
  const lidas = frases.map((f) => ({ f, m: f.match(FRASE) })).filter((x) => x.m); let ultimo = -1; const dono = new Map(); let k = 0;
  for (const { f, m } of lidas) { const [, ag, nao, verbo, obj, dest, custo] = m;
    const idx = gab.itens.findIndex((it) => it.verbo === verbo && norm(it.objeto) === norm(obj)); if (idx < 0) { e('DESCONHECIDA', f, 'frase sem acontecimento no gabarito'); continue; }
    const it = gab.itens[idx]; if (it.agente !== ag) e('NOME', f, `quem ${verbo} foi ${it.agente}, não ${ag}`);
    if (it.polaridade !== !nao) e('NEGACAO', f, `polaridade trocada: o gabarito diz ${it.polaridade ? 'que aconteceu' : 'que não aconteceu'}`);
    if (it.custo != null && Number(custo) !== it.custo) e('CUSTO', f, `custo ${custo ?? 'ausente'}, gabarito ${it.custo}`);
    if (idx < ultimo) e('ORDEM', f, `contado depois de um acontecimento posterior (${gab.itens[ultimo].verbo} ${gab.itens[ultimo].objeto})`); ultimo = Math.max(ultimo, idx);
    const morte = gab.mortos[ag]; if (morte != null && it.i > morte) e('MORTE', f, `${ag} já estava morto`);
    if (verbo === 'deu' && dono.has(obj) && dono.get(obj) !== ag) e('POSSE', f, `${ag} deu ${obj}, mas quem tinha era ${dono.get(obj)}`);
    if (['pegou', 'comprou'].includes(verbo)) dono.set(obj, ag); if (verbo === 'deu' && dest) dono.set(obj, dest); k++; }
  return erros;
}
