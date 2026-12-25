/**
 * Motor narrativo — MN-E07: a lembrança da vida anterior (o que o transmigrado leu ou viu da obra) é separada da
 * previsão sobre este ramo. A lembrança é fixa: nunca muda porque o ramo divergiu. A previsão é uma crença com
 * confiança, registrada no núcleo como 'prever', e é conferida contra os contratos dos marcos (avaliarContratos):
 * marco confirmado reforça; marco que não aconteceu ou ficou impossível derruba aquela previsão (refutada) e baixa a
 * confiança das que dependem dele e, um pouco, de todas (o ramo já não é o da obra). Cada revisão tem o motivo.
 */
import { avaliarContratos } from './contratos-canonicos.js';

export function criarConhecimentoDaObra(N, quem, { lembrancas, marcos, confiancaInicial = 0.9, quedaGeral = 0.15, quedaDependente = 0.4 }) {
  const memoria = Object.freeze(lembrancas.map((l) => Object.freeze({ ...l }))); const prev = new Map(); const revisoes = [];
  for (const m of marcos) { const fato = `previsao:${m.id}`; N.emitir('prever', { agente: quem, fato }); prev.set(m.id, { marco: m.id, fato, confianca: confiancaInicial, estado: 'ativa', dependencias: m.dependencias || [] }); }
  function conferir() {
    const r = avaliarContratos(N, marcos); const mudou = [];
    for (const x of r) { const p = prev.get(x.id); if (p.estado !== 'ativa') continue;
      if (x.estado === 'confirmado') { p.estado = 'cumprida'; p.confianca = 1; mudou.push({ marco: x.id, para: 'cumprida', motivo: `confirmado por ${x.evidencia}` }); }
      else if (['nao-aconteceu', 'impossivel', 'tipo-sem-resultado'].includes(x.estado)) { p.estado = 'refutada'; p.confianca = 0; mudou.push({ marco: x.id, para: 'refutada', motivo: x.motivo || x.estado });
        for (const q of prev.values()) if (q.estado === 'ativa') { const dep = q.dependencias.includes(x.id); q.confianca = +Math.max(0.05, q.confianca - (dep ? quedaDependente : quedaGeral)).toFixed(3); mudou.push({ marco: q.marco, para: q.confianca, motivo: dep ? `depende de ${x.id}, que não se cumpriu` : `o ramo divergiu em ${x.id}` }); } } }
    revisoes.push(...mudou); return mudou;
  }
  return { lembranca: () => memoria, previsao: (id) => ({ ...prev.get(id) }), previsoes: () => [...prev.values()].map((p) => ({ ...p })), conferir, revisoes: () => revisoes.map((r) => ({ ...r })) };
}
