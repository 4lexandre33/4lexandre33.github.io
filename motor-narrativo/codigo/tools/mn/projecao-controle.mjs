const M = await import(process.argv[2]); const { createHash } = await import('node:crypto');
const h = createHash('sha1');
for (const [u, s] of [['jujutsu', 'p1'], ['ilhas-de-sal', 'p2']]) { const o = M.escreverObra({ capitulos: 4, semente: s, universo: u, palavras: 900 }); h.update(o.capitulos.map((c) => c.texto).join()); h.update(JSON.stringify(o.nucleoAPI.exportarEstado())); h.update(JSON.stringify(o.nucleoAPI.eventos.map((e) => [e.id, e.tipo, e.efeitos]))); }
console.log(h.digest('hex').slice(0, 16));
