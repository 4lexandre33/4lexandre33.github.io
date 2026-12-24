/**
 * Motor narrativo — v5.39 · P13-E-01: eventos canônicos com dependências.
 *
 * Um evento canônico pode depender de outros (`depende: [id]`). Ele só pode acontecer depois deles, e quem depende dele
 * fica sabendo quando ele muda. `alterarCanone(eventos, id, mudanca, { fidelidade })` aplica a mudança e recalcula os
 * dependentes, de forma transitiva e em ordem topológica.
 * - **Adiado** (`{ cap }`): cada dependente que ficaria antes da causa é empurrado para depois dela, mantendo a
 *   distância original.
 * - **Removido** (`{ removido: true }`): com fidelidade alta (≥ 0,5), o dependente fica, marcado com "precisa de nova
 *   causa". Com fidelidade baixa, cai junto e entra no registro como derrubado. O evento obrigatório nunca cai: fica
 *   marcado.
 * O grau de fidelidade é configurável (0 a 1), e cada recálculo entra no registro com o motivo. Nada muda na lista
 * original; ciclo de dependências é recusado.
 */
export function validarCanone(eventos = []) {
  const ids = new Set(eventos.map((e) => e.id)); const erros = [];
  for (const e of eventos) for (const d of e.depende || []) { if (!ids.has(d)) erros.push(`${e.id}: depende de ${d}, que não existe`); else { const c = eventos.find((x) => x.id === d); if (c.cap > e.cap) erros.push(`${e.id} (cap ${e.cap}) depende de ${d}, que vem depois (cap ${c.cap})`); } }
  const visit = new Map(); const ciclo = (id, pilha = []) => { if (visit.get(id) === 1) return [...pilha, id]; if (visit.get(id) === 2) return null; visit.set(id, 1); for (const d of eventos.find((x) => x.id === id)?.depende || []) { const c = ciclo(d, [...pilha, id]); if (c) return c; } visit.set(id, 2); return null; };
  for (const e of eventos) { const c = ciclo(e.id); if (c) { erros.push(`ciclo: ${c.join(' → ')}`); break; } }
  return erros;
}
const dependentesDe = (eventos, id) => eventos.filter((e) => (e.depende || []).includes(id));
export function alterarCanone(eventos0, id, mudanca = {}, { fidelidade = 0.5 } = {}) {
  const erros = validarCanone(eventos0); if (erros.length) return { ok: false, erros, eventos: eventos0, registro: [] };
  const E = eventos0.map((e) => ({ ...e, depende: [...(e.depende || [])] })); const registro = []; const por = (i) => E.find((e) => e.id === i);
  const alvo = por(id); if (!alvo) return { ok: false, erros: [`evento desconhecido: ${id}`], eventos: eventos0, registro };
  const fila = [];
  if (mudanca.removido) { alvo.removido = true; registro.push({ id, mudou: 'removido', motivo: mudanca.motivo || 'removido pela trama' }); fila.push(id); }
  else if (mudanca.cap != null) { const de = alvo.cap; alvo.cap = mudanca.cap; registro.push({ id, mudou: 'capítulo', de, para: mudanca.cap, motivo: mudanca.motivo || 'mudado pela trama' }); fila.push(id); }
  while (fila.length) {
    const cid = fila.shift(); const causa = por(cid);
    for (const d of dependentesDe(E, cid)) {
      if (d.removido) continue;
      if (causa.removido) {
        if (fidelidade >= 0.5 || d.obrigatorio) { if (!d.precisaNovaCausa) { d.precisaNovaCausa = [...(d.precisaNovaCausa || []), cid]; registro.push({ id: d.id, mudou: 'precisa de nova causa', causa: cid, motivo: d.obrigatorio ? 'obrigatório: não cai, mas a causa sumiu' : `fidelidade ${fidelidade}: mantido sem a causa` }); } }
        else { d.removido = true; registro.push({ id: d.id, mudou: 'derrubado', causa: cid, motivo: `fidelidade ${fidelidade}: sem ${cid}, não acontece` }); fila.push(d.id); }
      } else {
        const orig = eventos0.find((x) => x.id === d.id).cap - eventos0.find((x) => x.id === cid).cap; const minimo = causa.cap + Math.max(1, orig);
        if (d.cap <= causa.cap) { const de = d.cap; d.cap = minimo; registro.push({ id: d.id, mudou: 'capítulo', de, para: d.cap, causa: cid, motivo: `depende de ${cid}, que agora acontece no capítulo ${causa.cap}` }); fila.push(d.id); }
      }
    }
  }
  return { ok: true, erros: [], eventos: E, registro };
}
