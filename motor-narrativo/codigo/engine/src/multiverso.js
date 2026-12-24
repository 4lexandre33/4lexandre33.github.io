/**
 * Motor narrativo — v4.0 · Multiverso e fidelidade canônica (Fase 8, seções 62 e 63).
 *
 * Um personagem atravessa de um universo para outro levando identidade, memórias, personalidade, inventário,
 * conhecimentos, habilidades, ferimentos, objetivos e relações. O que ele leva passa por regras de compatibilidade
 * entre os dois universos (energia, magia, física, biologia, tecnologia, cosmologia, dimensões, cronologia) e por
 * adaptadores declarativos do pacote de destino. Nenhuma habilidade funciona no destino só porque funcionava na origem:
 * cada uma sai com um estado (funciona, enfraquecida, convertida, bloqueada) e o motivo.
 *
 * Fidelidade canônica: o pacote lista eventos canônicos; a obra registra quais aconteceram no capítulo previsto, quais
 * foram alterados pelo protagonista, quais deixaram de acontecer, e o nível de fidelidade decide se os obrigatórios
 * entram no plano.
 *
 * Funções puras (o estado vive na obra).
 */
import { NOMES } from './prosa.js';
import { EIXOS_REGRAS } from './pacotes.js';

const tags = (r) => new Set([r?.tipo, ...(r?.tags || [])].filter(Boolean).map((x) => String(x).toLowerCase()));
const jaccard = (a, b) => { const A = tags(a), B = tags(b); if (!A.size && !B.size) return 1; let i = 0; for (const x of A) if (B.has(x)) i++; return i / (A.size + B.size - i); };

/** Compatibilidade por eixo (0 a 1) entre as regras de dois universos. Mesmo tipo = 1. */
export function compatibilidade(origem, destino) {
  const eixos = {};
  for (const e of EIXOS_REGRAS) { const a = origem.regras?.[e], b = destino.regras?.[e]; eixos[e] = a?.tipo && a.tipo === b?.tipo ? 1 : +jaccard(a, b).toFixed(2); }
  const media = +(Object.values(eixos).reduce((s, x) => s + x, 0) / EIXOS_REGRAS.length).toFixed(2);
  return { eixos, media };
}

/**
 * Adapta uma técnica ao universo de destino. Ordem: adaptador declarado no destino (por sistema ou por nome) →
 * sistema igual ao do destino (funciona) → sistema que não usa energia ("força física": funciona) → energias que
 * compartilham alguma característica (enfraquecida: custo × 1,5) → bloqueada.
 */
export function adaptarTecnica(t, origem, destino) {
  const sistema = t.sistema || origem.regras?.energia?.tipo || origem.energia;
  const ad = (destino.adaptadores || []).find((a) => (a.nome && a.nome === t.nome) || (a.sistema && a.sistema === sistema));
  if (ad) {
    if (ad.estado === 'bloqueada') return { ...t, estado: 'bloqueada', motivo: ad.motivo || `${sistema} não existe aqui`, funciona: false };
    return { ...t, custo: Math.round(t.custo * (ad.fator ?? 1)), sistema: ad.para || destino.regras.energia.tipo, estado: ad.estado || 'convertida', motivo: ad.motivo || `${sistema} vira ${ad.para || destino.regras.energia.tipo}`, funciona: true };
  }
  if (sistema === destino.regras?.energia?.tipo) return { ...t, estado: 'funciona', motivo: 'mesmo sistema de energia', funciona: true };
  if (/força física|sem energia/.test(sistema)) return { ...t, estado: 'funciona', motivo: 'não depende de energia', funciona: true };
  const comum = [...tags(origem.regras?.energia)].filter((x) => tags(destino.regras?.energia).has(x) && x !== destino.regras?.energia?.tipo?.toLowerCase());
  if (comum.length) return { ...t, custo: Math.round(t.custo * 1.5), sistema: destino.regras.energia.tipo, estado: 'enfraquecida', motivo: `${sistema} e ${destino.regras.energia.tipo} só têm em comum: ${comum.join(', ')}`, funciona: true };
  return { ...t, estado: 'bloqueada', motivo: `${sistema} não tem equivalente em ${destino.nome}`, funciona: false };
}

/** Exporta o protagonista de uma obra terminada para viajar (estado completo, com nomes do universo de origem). */
export function exportarViajante({ P, AG, E, NUC, U, capitulos = [], registro = [], id = 'G' }) {
  const p = P[id]; const est = NUC?.estado || { posse: {} };
  const inventario = Object.entries(est.posse || {}).filter(([, dono]) => dono === p.nome || dono === id || NUC?.entidadePorId?.(dono)?.nome === p.nome).map(([obj]) => NUC?.entidadePorId?.(obj)?.nome || obj).filter((x) => x && !/^\w+_\d+$/.test(x)).slice(0, 12);
  const R = AG?.R?.[id] || {};
  const relacoes = Object.entries(R).filter(([o]) => P[o]).map(([o, r]) => ({ id: o, nome: P[o].nome, papel: P[o].papel, afeto: r.afeto ?? 0, confianca: r.confianca ?? 0, rivalidade: r.rivalidade ?? 0 })).filter((r) => Math.abs(r.afeto) + Math.abs(r.confianca) + Math.abs(r.rivalidade) > 0.5).sort((a, b) => Math.abs(b.afeto) + Math.abs(b.confianca) - Math.abs(a.afeto) - Math.abs(a.confianca));
  const memorias = [
    ...registro.filter((r) => r.componente === 'conhecimento' || r.componente === 'objetivo da cena').slice(-12).map((r) => ({ capitulo: r.capitulo, texto: typeof r.depois === 'string' ? r.depois : JSON.stringify(r.depois), causa: r.causa })),
    ...capitulos.slice(-5).map((c) => ({ capitulo: c.numero, texto: `capítulo "${c.titulo}"`, causa: 'lembrança do capítulo' })),
  ];
  return {
    formato: 1, origem: { id: U.id, nome: U.nome, regras: U.regras, energia: U.energia },
    identidade: { id, nome: p.nome, genero: p.genero, apelidos: p.apelidos || [], voz: p.voz, tracos: p.tracos || [], excecoes: p.excecoes || [] },
    personalidade: AG?.A?.[id] ? { ...AG.A[id].tracos } : null,
    conhecimentos: [...(p.saber || [])], inventario, ferimentos: { ferido: !!p.ferido, energia: p.energia ?? 100 },
    habilidades: (U.tecnicas?.[id] || []).map((t) => ({ ...t, sistema: t.sistema || U.regras?.energia?.tipo })), controle: { ...(E?.mundo?.controle || {}) },
    objetivos: (E?.O?.lista || []).filter((g) => g.dono === id && !['concluido', 'abandonado', 'impossivel'].includes(g.estado)).map((g) => ({ chave: g.chave, descricao: g.descricao, escala: g.escala, estado: g.estado })),
    relacoes, memorias, capitulosVividos: capitulos.length,
    promessas: (E?.O?.lista || []).filter((g) => g.dono === id && g.tipo === 'promessa' && !['concluido', 'abandonado', 'impossivel'].includes(g.estado)).map((g) => ({ chave: g.chave, descricao: g.descricao, para: g.paraNome ?? g.para ?? null, estado: g.estado })), /* v5.40 · P16-G-01 */
  };
}

/**
 * Prepara a chegada: adapta habilidades, marca itens que dependem de tecnologia ausente, transforma relações em
 * relações com ausentes (memória) e devolve o relatório do que mudou e por quê.
 */
export function adaptarViajante(v, destino) {
  const origem = v.origem; const comp = compatibilidade(origem, destino);
  const habilidades = v.habilidades.map((t) => adaptarTecnica(t, origem, destino));
  const tecnologiaFalta = [...tags(origem.regras?.tecnologia)].filter((x) => !tags(destino.regras?.tecnologia).has(x));
  const inventario = v.inventario.map((nome) => adaptarItem(typeof nome === 'string' ? nome : nome.nome, origem, destino)); /* v5.37 · P13-D-02: conversão ou bloqueio por regra */
  const ausentes = v.relacoes.map((r) => ({ ...r, ausente: true, universo: origem.nome }));
  const relatorio = {
    origem: origem.nome, destino: destino.nome, compatibilidade: comp,
    habilidades: habilidades.map((t) => ({ nome: t.nome, estado: t.estado, motivo: t.motivo, custo: t.custo })),
    inventario, tecnologiaAusente: tecnologiaFalta,
    preservado: { identidade: v.identidade.nome, personalidade: !!v.personalidade, conhecimentos: v.conhecimentos.length, memorias: v.memorias.length, objetivos: v.objetivos.length, relacoes: v.relacoes.length, ferido: v.ferimentos.ferido },
  };
  return { ...v, habilidades, inventario, ausentes, destino: { id: destino.id, nome: destino.nome }, relatorio };
}

/**
 * v5.37 · P13-D-02: compatibilidade e conversão de um recurso entre universos, sempre por uma regra declarada.
 * Ordem:
 * 1. regra de conversão do destino (`destino.conversoes: [{ de: regex, para, motivo }]`): o item vira outro;
 * 2. regra de bloqueio do destino (`{ de, bloqueia: true, motivo }`);
 * 3. regra de tecnologia: item que depende de uma tecnologia que o destino não tem (eletricidade: celular, rádio…) é
 *    bloqueado, com a tecnologia que falta no motivo;
 * 4. sem regra contra: funciona como era.
 * → { nome, original, estado: 'funciona'|'convertido'|'bloqueado', funciona, regra, motivo }
 */
const DEPENDE_DE = [['eletricidade', /(celular|telefone|lanterna elétrica|rádio|relógio digital|notebook|tablet|fone)/i], ['motor', /(moto|carro|motocicleta|lancha a motor)/i], ['pólvora', /(revólver|pistola|espingarda|rifle|munição)/i]];
export function adaptarItem(nome, origem, destino) {
  for (const c of destino.conversoes || []) { if (!new RegExp(c.de, 'i').test(nome)) continue;
    if (c.bloqueia) return { nome, original: nome, estado: 'bloqueado', funciona: false, regra: `conversão do destino: ${c.de}`, motivo: c.motivo || `${nome} não existe em ${destino.nome}` };
    return { nome: c.para, original: nome, estado: 'convertido', funciona: true, regra: `conversão do destino: ${c.de} → ${c.para}`, motivo: c.motivo || `em ${destino.nome}, ${nome} vira ${c.para}` }; }
  const falta = [...tags(origem.regras?.tecnologia)].filter((x) => !tags(destino.regras?.tecnologia).has(x));
  for (const [tec, re] of DEPENDE_DE) if (re.test(nome) && (falta.includes(tec) || (tec !== 'eletricidade' && !tags(destino.regras?.tecnologia).has(tec) && tags(origem.regras?.tecnologia).has(tec)))) return { nome, original: nome, estado: 'bloqueado', funciona: false, regra: `tecnologia: ${tec}`, motivo: `${nome} depende de ${tec}, que ${destino.nome} não tem` };
  return { nome, original: nome, estado: 'funciona', funciona: true, regra: null, motivo: 'nenhuma regra contra' };
}
/** Frases de chegada: a travessia e o que mudou no corpo e nos poderes (texto próprio, sem depender do pacote). */
export function frasesDeChegada(va, nomeEnergia) {
  const n = va.identidade.nome; const out = [`${n} atravessou a fenda e caiu num mundo que não era o dele: ${va.destino.nome}.`];
  const lista = (xs) => { const ns = xs.map((h) => h.nome); return ns.length > 1 ? ns.slice(0, -1).join(', ') + ' e ' + ns[ns.length - 1] : ns[0]; };
  const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const por = (e) => va.habilidades.filter((h) => h.estado === e);
  const bl = por('bloqueada'), fr = por('enfraquecida'), cv = por('convertida');
  if (bl.length) out.push(`${cap1(lista(bl))} não ${bl.length > 1 ? 'responderam' : 'respondeu'}: ali não havia nada de que ${bl.length > 1 ? 'eles pudessem' : 'aquilo pudesse'} se alimentar.`);
  if (fr.length) out.push(`${cap1(lista(fr))} ainda ${fr.length > 1 ? 'funcionavam' : 'funcionava'}, mas pela metade, e ${fr.length > 1 ? 'cobravam' : 'cobrava'} mais caro: a ${nomeEnergia} daquele lugar não era a mesma coisa.`);
  if (cv.length) out.push(`${cap1(lista(cv))} ${cv.length > 1 ? 'funcionaram' : 'funcionou'}, mas ${cv.length > 1 ? 'puxavam' : 'puxava'} outra coisa por dentro: ${cv[0].motivo}.`);
  if (va.ferimentos.ferido) out.push('O ferimento tinha vindo junto; doía igual nos dois mundos.');
  // v4.59 · BUG-022: o que ele trouxe consigo (e o que deixou de funcionar ali)
  const art = (nome) => { const n = NOMES.find((x) => x.s === nome); const g = n?.g ?? (/a$|ção$|dade$|gem$/.test(nome.split(' ')[0]) ? 'f' : 'm'); return (g === 'f' ? 'a ' : 'o ') + nome; };
  const itens = (va.inventario || []).map((x) => (typeof x === 'string' ? { nome: x, funciona: true } : x)).filter((x) => x?.nome).map((x) => ({ ...x, nome: art(x.nome) }));
  const ok = itens.filter((x) => x.funciona !== false), mortos = itens.filter((x) => x.funciona === false);
  if (ok.length) out.push(`${ok.length > 1 ? 'Nos bolsos' : 'No bolso'}, ainda ${ok.length > 1 ? 'estavam' : 'estava'} ${ok.length > 3 ? ok.slice(0, 3).map((h) => h.nome).join(', ') + ' e mais algumas coisas' : lista(ok)}, ${ok.length > 1 ? 'trazidos' : 'trazido'} de ${va.origem?.nome ?? 'longe'}.`);
  if (mortos.length) out.push(`${cap1(lista(mortos))} não ${mortos.length > 1 ? 'davam' : 'dava'} sinal de vida: ali não havia ${va.relatorio?.tecnologiaAusente?.includes('eletricidade') ? 'eletricidade' : 'como ' + (mortos.length > 1 ? 'funcionarem' : 'funcionar')}.`);
  const a = va.ausentes.filter((r) => r.afeto > 0).slice(0, 2).map((r) => r.nome);
  if (a.length) out.push(`${a.join(' e ')} ${a.length > 1 ? 'tinham' : 'tinha'} ficado do outro lado.`);
  return out;
}

/** Fidelidade canônica: quais eventos canônicos do pacote aconteceram, mudaram ou deixaram de acontecer.
 * MN-C06: a cena do tipo previsto no capítulo previsto não prova o acontecimento: fica 'cena-sem-prova'. Só o contrato
 * de evento e resultado (avaliarContratos) confirma. `fidelidadeDeCena` guarda a medida antiga, por cena. */
export function avaliarCanone(eventosCanonicos, capitulos, { nivel = 0.5 } = {}) {
  const out = [];
  for (const ev of eventosCanonicos || []) {
    const cap = capitulos.find((c) => c.numero === ev.cap);
    if (!cap) { out.push({ id: ev.id, estado: 'futuro', cap: ev.cap, descricao: ev.descricao }); continue; }
    const cenas = cap.plano || cap.cenas || [];
    const naHora = cenas.includes(ev.cena); const depois = capitulos.find((c) => c.numero > ev.cap && (c.plano || c.cenas || []).includes(ev.cena));
    const antes = capitulos.find((c) => c.numero < ev.cap && (c.plano || c.cenas || []).includes(ev.cena));
    out.push({ id: ev.id, cap: ev.cap, descricao: ev.descricao, obrigatorio: !!ev.obrigatorio, estado: naHora ? 'cena-sem-prova' : antes ? 'antecipado' : depois ? 'adiado' : 'nao-aconteceu', quando: naHora ? ev.cap : (antes || depois)?.numero ?? null });
  }
  const conta = (e) => out.filter((x) => x.estado === e).length;
  return { nivel, eventos: out, aconteceu: conta('aconteceu'), cenaSemProva: conta('cena-sem-prova'), fidelidadeDeCena: out.length ? +((conta('aconteceu') + conta('cena-sem-prova')) / Math.max(1, out.filter((x) => x.estado !== 'futuro').length)).toFixed(3) : 1, divergencias: out.filter((x) => !['aconteceu', 'futuro', 'cena-sem-prova'].includes(x.estado)).length, fidelidade: out.length ? +(conta('aconteceu') / Math.max(1, out.filter((x) => x.estado !== 'futuro').length)).toFixed(2) : 1 };
}

/** Com fidelidade alta, os eventos obrigatórios entram no plano no capítulo previsto (sem apagar outras cenas). */
export function aplicarCanoneAoPlano(plano, eventosCanonicos, nivel = 0.5) {
  if (nivel < 0.5) return { plano, inseridos: 0 };
  let n = 0;
  for (const ev of eventosCanonicos || []) {
    if (!(ev.obrigatorio || nivel >= 0.9)) continue;
    const pc = plano[ev.cap - 1]; if (!pc || pc.cenas.includes(ev.cena)) continue;
    pc.cenas = [...pc.cenas.slice(0, Math.floor(pc.cenas.length / 2)), ev.cena, ...pc.cenas.slice(Math.floor(pc.cenas.length / 2))]; pc.canone = [...(pc.canone || []), ev.id]; n++;
  }
  return { plano, inseridos: n };
}

/**
 * v5.36 · P13-D-01: o inventário e os objetivos trazidos de outro universo entram nas decisões.
 * opcoesComBagagem(opcoes, viajanteAdaptado) → opções novas (as originais não mudam). Para cada opção:
 * - com `usa: [nome do item]`: se o viajante trouxe o item e ele funciona no destino, a falta de recursos some
 *   (recursos 0, caminho aberto) e a chance sobe 0,15; sem o item, ou com o item sem funcionar, a opção fica como estava;
 * - com `serve: texto`: se o texto aparece num objetivo trazido, o benefício sobe 0,2 e a opção ganha a identidade
 *   "o que veio de antes".
 * Cada mudança deixa o motivo em `bagagem`. O agente decide com os mesmos critérios de sempre (compararOpcoes).
 */
export function opcoesComBagagem(opcoes = [], v = null) {
  const itens = (v?.inventario || []).map((x) => (typeof x === 'string' ? { nome: x, funciona: true } : x));
  const objetivos = (v?.objetivos || []).map((o) => String(o.descricao || o.chave || '').toLowerCase());
  const origem = v?.origem?.nome || 'outro universo';
  return opcoes.map((o) => {
    const x = { ...o, bagagem: [] };
    for (const nome of o.usa || []) {
      const it = itens.find((i) => i.nome.toLowerCase() === String(nome).toLowerCase());
      if (it && it.funciona !== false) { x.recursos = 0; x.caminho = true; x.chance = Math.min(1, (o.chance ?? 0.5) + 0.15); x.bagagem.push(`usa ${it.nome}, trazido de ${origem}`); }
      else if (it) x.bagagem.push(`${it.nome} não funciona aqui`);
    }
    if (o.serve && objetivos.some((d) => d.includes(String(o.serve).toLowerCase()))) { x.beneficio = Math.min(1, (o.beneficio ?? 0.5) + 0.2); x.identidade = [...(o.identidade || []), 'o que veio de antes']; x.bagagem.push(`serve ao objetivo trazido: ${o.serve}`); }
    return x;
  });
}

/**
 * v5.40 · P16-G-01: viagens em sequência com preservação de estado (seção 111).
 * Cada salto parte do universo onde o viajante está, mas cada recurso é readaptado do original contra as regras do
 * mundo natal (é de lá que vêm a energia das técnicas e a tecnologia dos itens), então uma
 * travessia não degrada a seguinte: a técnica bloqueada num mundo volta a funcionar no próximo que a aceita, e o
 * isqueiro convertido em pederneira volta a ser isqueiro onde há fogo químico. Identidade, inventário (com o nome
 * original de cada item), ferimentos, promessas e objetivos atravessam intactos, e as relações deixadas para trás se
 * acumulam como ausentes de cada mundo. O diário traz um relatório por salto.
 */
export function viajarEmSequencia(v0, destinos = []) {
  const base = structuredClone(v0); const tecnicasOriginais = base.habilidades.map((t) => ({ ...(t.original || t) }));
  const itensOriginais = base.inventario.map((x) => (typeof x === 'string' ? x : x.original || x.nome));
  const natal = base.origem; let origem = base.origem; let ausentes = []; const diario = [];
  let atual = null;
  for (const destino of destinos) {
    const v = { ...base, origem: natal, habilidades: tecnicasOriginais.map((t) => ({ ...t })), inventario: [...itensOriginais], relacoes: base.relacoes };
    atual = adaptarViajante(v, destino);
    ausentes = [...ausentes, ...atual.ausentes.filter((r) => !ausentes.some((a) => a.id === r.id && a.universo === r.universo))];
    atual = { ...atual, ausentes, promessas: (base.promessas || []).map((p) => ({ ...p })), ferimentos: { ...base.ferimentos }, identidade: { ...base.identidade } };
    diario.push({ salto: diario.length + 1, de: origem.nome, para: destino.nome, relatorio: atual.relatorio });
    origem = { id: destino.id, nome: destino.nome, regras: destino.regras, energia: destino.energia }; base.relacoes = [];
  }
  return { viajante: atual, diario };
}
