/**
 * Motor narrativo — v2.3 · Relógio da história e distâncias (Parte 27, T1–T6, P1).
 *
 * O relógio guarda dia, momento do dia (0 = madrugada … 10 = meia-noite) e estação. Cada transição de cena é
 * escolhida pelo relógio, não sorteada: se o momento pedido já passou, só vale uma transição que diga que o dia virou
 * ("Na manhã seguinte", "Dois dias depois"). Viajar entre lugares distantes gasta tempo.
 */
// cada expressão de tempo: momento do dia (ou relativo) e quantos dias pula
export const MOMENTOS = {
  'Na manhã seguinte': { m: 3, dias: 1 }, 'Dois dias depois': { m: null, dias: 2 }, 'Pouco antes do almoço': { m: 4, dias: 0 },
  'Quando o sol já baixava': { m: 7, dias: 0 }, 'Depois do jantar': { m: 9, dias: 0 }, 'Antes que alguém acordasse': { m: 1, dias: 0 },
  'No meio da tarde': { m: 6, dias: 0 }, 'Com a primeira luz': { m: 2, dias: 0 }, 'Horas mais tarde': { rel: 2, dias: 0 },
  'Ao cair da noite': { m: 8, dias: 0 }, 'Na volta do treino': { rel: 1, dias: 0 }, 'Assim que a chuva parou': { rel: 0, dias: 0 },
  'Naquela mesma tarde': { m: 6, dias: 0 }, 'Bem cedo': { m: 2, dias: 0 }, 'Perto da meia-noite': { m: 10, dias: 0 },
  'Três dias depois': { m: null, dias: 3 }, 'Numa manhã nublada': { m: 3, dias: 1 }, 'Quando ninguém olhava': { rel: 0, dias: 0 },
};
export const ITER_DIAS = { 'Nos dias seguintes': 2, 'Durante aquela semana': 5, 'Pelas manhãs': 2, 'Por quase um mês': 26, 'Naquele inverno': 40, 'Ao longo dos dias': 2, 'Por várias tardes seguidas': 3, 'Enquanto a estação mudava': 30 };
const ESTACOES = ['primavera', 'verão', 'outono', 'inverno'];
export const horaDe = (m) => (m <= 1 ? 'noite' : m <= 4 ? 'manha' : m <= 7 ? 'tarde' : 'noite');

export function criarRelogio({ dia = 1, m = 2, diaDoAno = 80, semRetrocesso = false } = {}) {
  const r = { dia, m, diaDoAno, saltos: 0, corrigidas: 0, retrocessosEvitados: 0, historico: [] };
  r.estacao = () => ESTACOES[Math.floor(((r.diaDoAno + r.dia) % 365) / 91.25) % 4];
  r.hora = () => horaDe(r.m);
  /** A expressão cabe no relógio agora? */
  r.cabe = (q) => { const x = MOMENTOS[q]; if (!x) return true; if (x.dias > 0) return true; if (x.rel != null) return r.m + x.rel <= 10; return x.m >= r.m; };
  /** Aplica a expressão (avança dia e momento). */
  r.aplicar = (q, cap) => { const x = MOMENTOS[q]; if (!x) return; if (x.dias > 0) { r.dia += x.dias; r.m = x.m ?? 3; r.saltos++; } else if (x.rel != null) r.m = Math.min(10, r.m + x.rel); else { if (semRetrocesso && x.m < r.m) { r.dia++; r.saltos++; r.retrocessosEvitados++; } r.m = x.m; } r.historico.push({ cap, q, dia: r.dia, m: r.m }); if (r.historico.length > 300) r.historico.shift(); };
  /** Escolhe, entre as expressões, uma que caiba (prefere o mesmo dia); conta quando precisou corrigir. */
  r.escolher = (lista, escolher, chave, rnd = Math.random) => {
    // um capítulo costuma caber em poucos dias: enquanto o dia não acabou, prefere continuar nele
    const mesmoDia = lista.filter((q) => r.cabe(q) && !(MOMENTOS[q]?.dias > 0));
    if (mesmoDia.length && r.m < 8 && rnd() < 0.8) return escolher(mesmoDia, chave + 'm');
    const q0 = escolher(lista, chave);
    if (r.cabe(q0)) return q0;
    r.corrigidas++;
    const mesmo = lista.filter((q) => r.cabe(q) && !(MOMENTOS[q]?.dias > 0));
    const outro = lista.filter((q) => MOMENTOS[q]?.dias > 0);
    return mesmo.length && r.m < 9 ? escolher(mesmo, chave + 'c') : escolher(outro, chave + 'd');
  };
  /** Viagem: lugares distantes gastam parte do dia; passar da meia-noite vira o dia. */
  r.viajar = (dist) => { r.m += dist * 2; if (r.m > 10) { r.dia++; r.m = 2; r.saltos++; return true; } return false; };
  r.iterar = (q) => { const d = ITER_DIAS[q] || 3; r.dia += d; r.m = 0; r.saltos++; };
  /** Entre capítulos: dorme-se, e o dia vira (às vezes mais de um). */
  r.novoCapitulo = (rnd) => { r.dia += 1 + (rnd() < 0.25 ? 1 : 0); r.m = 0; };
  r.exportar = () => ({ dia: r.dia, momento: r.m, hora: r.hora(), estacao: r.estacao(), saltosDeDia: r.saltos, transicoesCorrigidas: r.corrigidas });
  Object.defineProperty(r, '_estado', { enumerable: false, value: () => ({ pinos: { r }, ler: () => ({}), escrever: () => {} }) });
  return r;
}

/** Distância entre lugares (0 perto · 1 na mesma região · 2 longe) pelo tipo de ambiente. */
export function distancia(a, b) {
  if (!a || !b || a.nome === b.nome) return 0;
  const grupo = (L) => (L.amb.some((x) => ['casa', 'jardim'].includes(x)) ? 'casa' : L.amb.some((x) => ['rua', 'escola'].includes(x)) ? 'cidade' : 'longe');
  const ga = grupo(a), gb = grupo(b);
  if (ga === gb && ga !== 'longe') return 0;
  return ga === 'longe' || gb === 'longe' ? 2 : 1;
}
