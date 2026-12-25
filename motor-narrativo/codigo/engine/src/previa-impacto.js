/**
 * Motor narrativo — MN-N07: explicar, antes de fazer, o que acontece se um acontecimento for desfeito ou substituído.
 * A prévia lê só o registro confirmado (diário durável) e separa o que é certo do que é incerto:
 *  - dependentes: eventos ligados por vínculo causal registrado (diretos e indiretos, com o caminho) — estes deixam de
 *    ter base e precisam ser revistos;
 *  - efeitos: o que o evento mudava e deixa de mudar (perdidos), o que continua (mantidos) e o que a versão nova
 *    passa a mudar (novos);
 *  - incertezas: eventos posteriores sem vínculo registrado que tocam as mesmas pessoas ou coisas dos efeitos perdidos
 *    ou novos — podem ou não depender; o motor não inventa a causa, só aponta.
 * Nada é gravado na prévia. `cancelar()` não toca no ramo; `confirmar()` cria um ramo novo (nunca reescreve o atual) e
 * recusa uma prévia velha (o ramo mudou depois dela).
 */
import { aplicarRetcon } from './retcon.js';
const chaveEf = (f) => `${f.tipo}|${f.sujeito ?? ''}|${f.objeto ?? ''}|${f.campo ?? ''}|${JSON.stringify(f.valor ?? null)}`;
const quem = (e) => [...new Set([...(e.participantes || []).map((p) => (typeof p === 'string' ? p : p.id)), ...Object.values(e.papeis || {}).filter((v) => typeof v === 'string')])];
const onde = (e) => ({ id: e.id, tipo: e.tipo, cap: e.instante?.cap ?? null, cena: e.instante?.cena ?? null });

export async function prepararMudanca(D, obra, ramo, idEvento, { acao = 'desfazer', novaVersao = null, novoRamo = null } = {}) {
  if (!['desfazer', 'substituir'].includes(acao)) throw new Error(`ação desconhecida: ${acao} (desfazer ou substituir)`);
  if (acao === 'substituir' && !novaVersao) throw new Error('substituir precisa da versão nova do acontecimento');
  const revisao = await D.revisao(obra, ramo); const e = await D.porId(obra, ramo, idEvento);
  if (!e) throw Object.assign(new Error(`acontecimento inexistente: ${idEvento}`), { codigo: 'ORFA' });
  const todos = await D.eventos(obra, ramo); const porId = new Map(todos.map((x) => [x.id, x]));
  const dep = await D.consultaCausal(obra, ramo, { evento: idEvento, direcao: 'dependentes', porPagina: 1e6 });
  const dependentes = dep.nos.map((n) => ({ ...onde(porId.get(n.id) || { id: n.id }), distancia: n.distancia, vinculo: n.vinculo ?? 'causa', caminho: n.caminho, direto: n.distancia === 1 }));
  const antigos = e.efeitos || []; const novos = acao === 'substituir' ? novaVersao.efeitos || [] : [];
  const kNovos = new Set(novos.map(chaveEf)); const kAnt = new Set(antigos.map(chaveEf));
  const efeitos = { perdidos: antigos.filter((f) => !kNovos.has(chaveEf(f))), mantidos: antigos.filter((f) => kNovos.has(chaveEf(f))), novos: novos.filter((f) => !kAnt.has(chaveEf(f))) };
  /* incertezas: depois do evento, sem vínculo causal registrado, tocando quem os efeitos perdidos/novos envolvem (ou os
     participantes que a versão nova tira ou põe) */
  const tocados = new Set(); for (const f of [...efeitos.perdidos, ...efeitos.novos]) { if (f.sujeito) tocados.add(f.sujeito); if (typeof f.objeto === 'string') tocados.add(f.objeto); }
  if (acao === 'desfazer') for (const p of quem(e)) tocados.add(p);
  else { const a = new Set(quem(e)), b = new Set(quem(novaVersao)); for (const p of a) if (!b.has(p)) tocados.add(p); for (const p of b) if (!a.has(p)) tocados.add(p); }
  const ehDep = new Set([idEvento, ...dependentes.map((d) => d.id)]);
  const incertezas = todos.filter((x) => x.pos > e.pos && !ehDep.has(x.id)).map((x) => ({ x, comuns: quem(x).filter((p) => tocados.has(p)) })).filter((r) => r.comuns.length)
    .map(({ x, comuns }) => ({ ...onde(x), motivo: `envolve ${comuns.join(', ')}, que ${acao === 'desfazer' ? 'o acontecimento desfeito afetava' : 'a mudança afeta'}, sem vínculo causal registrado` }));
  const afetados = [e, ...dependentes.map((d) => porId.get(d.id))].filter(Boolean).sort((a, b) => a.pos - b.pos);
  const previa = { obra, ramo, revisao, acao, evento: onde(e), primeiraCenaAfetada: onde(afetados[0]), dependentes, efeitos, incertezas,
    resumo: [
      `${acao === 'desfazer' ? 'Desfazer' : 'Substituir'} ${e.tipo} (cap. ${e.instante?.cap}, cena ${e.instante?.cena ?? '?'}) no ramo ${ramo}.`,
      dependentes.length ? `${dependentes.length} acontecimento(s) dependem dele por vínculo registrado (${dependentes.filter((d) => d.direto).length} direto(s)): ${dependentes.map((d) => `${d.tipo} no cap. ${d.cap}`).join(', ')}.` : 'Nenhum acontecimento depende dele por vínculo registrado.',
      `Efeitos perdidos: ${efeitos.perdidos.length}${efeitos.mantidos.length ? `; mantidos: ${efeitos.mantidos.length}` : ''}${efeitos.novos.length ? `; novos: ${efeitos.novos.length}` : ''}.`,
      incertezas.length ? `Incerto: ${incertezas.length} acontecimento(s) posteriores tocam as mesmas pessoas ou coisas sem vínculo registrado (${incertezas.map((i) => `${i.tipo} no cap. ${i.cap}`).join(', ')}).` : 'Sem incertezas: nada posterior toca o que muda fora dos vínculos registrados.',
      `Nada muda até confirmar; confirmar cria ${novoRamo ? `o ramo ${novoRamo}` : 'um ramo novo'} e mantém ${ramo} intacto.`,
    ] };
  let usada = false;
  return {
    previa,
    async cancelar() { usada = true; return { cancelado: true, ramo, revisao: await D.revisao(obra, ramo) }; },
    async confirmar({ ramoNovo = novoRamo } = {}) {
      if (usada) throw new Error('esta prévia já foi usada'); if (!ramoNovo) throw new Error('informe o nome do ramo novo');
      const agora = await D.revisao(obra, ramo); if (agora !== revisao) throw Object.assign(new Error(`prévia velha: o ramo ${ramo} mudou (revisão ${revisao} → ${agora}); refaça a prévia`), { codigo: 'PREVIA_VELHA' });
      usada = true;
      if (acao === 'substituir') return { ...(await aplicarRetcon(D, obra, ramo, idEvento, novaVersao, { novoRamo: ramoNovo })), previa };
      await D.criarRamo(obra, ramoNovo, { pai: ramo, divergencia: e.pos - 1 }); /* desfazer: o ramo novo segue até antes do evento; os dependentes ficam para regenerar */
      const inc = new Set(incertezas.map((i) => i.id)); return { novoRamo: ramoNovo, preservado: ramo, divergencia: e.pos - 1, aRegenerar: dependentes.map((d) => d.id), aConferir: [...inc], seguros: todos.filter((x) => x.pos > e.pos && !ehDep.has(x.id) && !inc.has(x.id)).map((x) => x.id), previa };
    },
  };
}
