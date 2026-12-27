/**
 * Motor narrativo — CA-B06: o diário da obra registra, para cada evento motivado, o gatilho do catálogo e o nível dele.
 *
 * Roda depois da geração (não muda texto nem estado; os eventos do núcleo são congelados, então o registro é um diário à parte,
 * uma entrada por evento motivado). Para cada evento com objetivo, a cadeia causal (explicarEvento) dá o
 * acontecimento que levou ao objetivo e o primitivo (G0), que é o que se registra. Não se desce para um gatilho de franquia
 * por adivinhação (escolher "a queda do mais forte" para qualquer perda seria inventar): o nível concreto só entra quando o
 * próprio evento é um marco canônico com gatilho declarado (CA-G05). Módulo sem estado.
 */
import { explicarEvento } from './cadeia-narrativa.js';
import { criarCatalogoGatilhos } from './gatilhos.js';

export function registrarGatilhosNoDiario(obra, { extras = [] } = {}) {
  const N = obra?.nucleoAPI; if (!N) throw new Error('registrarGatilhosNoDiario: a obra não traz o núcleo');
  const C = criarCatalogoGatilhos({ extras }); const objetivos = obra.objetivos?.lista || []; const lista = [];
  const porMarco = new Map((obra.marcosRealizados || []).filter((m) => m.evento).map((m) => [m.evento, m])); /* CA-G05: evento de marco canônico */
  const existe = (id) => { try { C.obter(id); return true; } catch { return false; } };
  for (const ev of N.eventos) {
    if (!ev.papeis?.objetivo) continue;
    const g = explicarEvento(N, ev.id, { objetivos }).cadeia.nos[0];
    let prim = g.primitivo || 'acaso'; try { C.obter(prim); } catch { prim = 'acaso'; }
    const mk = porMarco.get(ev.id); const canonico = mk ? (mk.gatilhos || []).map((x) => (x.startsWith('@') ? x.slice(1) : x)).find(existe) : null;
    const id = canonico || prim;
    const reg = { evento: ev.id, gatilho: id, nivel: C.obter(id).nivel, primitivo: prim, eventoGatilho: g.evento || null, origem: canonico ? 'marco canônico' : g.origem, ...(mk ? { marco: mk.marco } : {}) };
    lista.push(reg);
  }
  return lista;
}
