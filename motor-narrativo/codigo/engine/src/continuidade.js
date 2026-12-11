/**
 * Motor narrativo — v1.5 · Continuidade: o mundo da história como entidades com componentes (modelo ECS).
 *
 *   Entidade   = tudo o que existe na história (personagem, criatura, lugar, objeto, grupo).
 *   Componente = um aspecto com valor e história: identidade, local, vida, posse/dono, estado, conhecimento,
 *                relações, emoção, traços.
 *   Sistema    = regra que lê um acontecimento e muda componentes (movimento → local; roubo → dono;
 *                ferimento → vida; descoberta → conhecimento; ataque → relação…).
 *
 * Cada mudança fica registrada (frase, antes → depois, causa) — é um registro de eventos: o estado em qualquer
 * frase é a soma das mudanças até ela. Cada componente tem uma natureza:
 *   permanente  (identidade, espécie, gênero): não muda sem um acontecimento extraordinário;
 *   duradouro   (local, vida, posse, relação, conhecimento): muda só por acontecimento e PERSISTE até outro;
 *   transitório (emoção, estado de cena): pode passar sozinho com o tempo.
 * O estado final pode ser exportado e servir de ponto de partida para o próximo capítulo (persistência).
 */

export const NATUREZA = {
  identidade: 'permanente', tracos: 'permanente',
  local: 'duradouro', vida: 'duradouro', posse: 'duradouro', dono: 'duradouro', relacoes: 'duradouro', conhecimento: 'duradouro', estado: 'duradouro',
  emocao: 'transitório',
};
export const COMPONENTES = {
  identidade: 'Identidade (nome, tipo, gênero)', tracos: 'Traços', local: 'Onde está', vida: 'Vida e corpo', posse: 'O que carrega',
  dono: 'Com quem está', estado: 'Estado (aberto, quebrado…)', conhecimento: 'O que sabe', relacoes: 'Relações', emocao: 'Emoção',
};
const SERES = new Set(['personagem', 'criatura']);
const EMOCOES = /\b(medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio)\b/i;
const QUEBRADO = /\b(quebrad|destruíd|partid|despedaçad|estilhaçad|queimad|derretid)[oa]s?\b/i;

const NAO_LUGAR = new Set(['céu', 'lua', 'sol', 'horizonte', 'estrelas', 'estrela', 'nuvens', 'nuvem', 'ar', 'chão', 'mundo', 'costa', 'costas', 'cabeça', 'mão', 'mãos', 'peito', 'ombro', 'braço', 'bolso', 'espelho', 'escuridão', 'silêncio', 'império', 'terra', 'varanda', 'quarto', 'sala', 'ponte', 'calçada', 'tatame', 'degrau', 'fenda', 'fresta', 'buraco', 'canto', 'cantos', 'fundo', 'lado', 'frente', 'meio', 'alto', 'topo', 'beira', 'borda', 'centro', 'cima', 'ponta', 'parede', 'teto', 'janela', 'porta']);
/** Verbos de usar um objeto (só eles contam para "usa o que não tem"; procurar ou falar dele não conta). */
const USAR = /^(erguer|empunhar|usar|brandir|segurar|vestir|cravar|atirar|disparar|ler|abrir|tocar|girar|apontar|levantar|manejar|beber|acender)$/;
const norm = (s) => String(s || '').toLowerCase().replace(/^(o|a|os|as|um|uma)\s+/, '').trim();

/** Mundo vazio, ou a cópia de um mundo exportado (o capítulo anterior). */
function mundoInicial(anterior) {
  const ent = new Map();
  if (anterior && anterior.entidades) {
    for (const e of anterior.entidades) {
      ent.set(norm(e.nome), { nome: e.nome, categoria: e.categoria, comp: JSON.parse(JSON.stringify(e.comp)), herdado: true });
    }
  }
  return ent;
}

/**
 * Constrói o mundo persistente de um texto analisado (precisa de resultado.eventos e resultado.camadas).
 * @param anterior  mundo exportado do capítulo anterior (exportarMundo), opcional
 */
export function construirMundo(resultado, anterior = null) {
  const ent = mundoInicial(anterior);
  const mudancas = [];
  const avisos = [];
  const frases = resultado.frases || [];
  const evs = resultado.eventos?.eventos || [];
  const cam = resultado.camadas;

  const apelido = resultado.correferencia?.mapa || {};
  const pegar = (nome0, categoria = null) => {
    const nome = apelido[String(nome0 || '').toLowerCase().trim()] || nome0; // "a ladra" → Sora
    const k = norm(nome);
    if (!k) return null;
    if (!ent.has(k)) ent.set(k, { nome, categoria: categoria || 'outro', comp: { identidade: { nome, tipo: categoria || 'outro' } } });
    const e = ent.get(k);
    if (categoria && (e.categoria === 'outro' || !e.categoria)) { e.categoria = categoria; e.comp.identidade.tipo = categoria; }
    return e;
  };
  const mudar = (e, componente, depois, frase, causa) => {
    if (!e) return;
    const antes = e.comp[componente];
    const igual = JSON.stringify(antes) === JSON.stringify(depois);
    if (igual) return;
    e.comp[componente] = depois;
    mudancas.push({ frase, entidade: e.nome, componente, antes: antes ?? null, depois, causa, natureza: NATUREZA[componente] || 'duradouro' });
  };

  // 1) quem existe (C3 / mundo) e o estado inicial (posse e lugar ditos no começo)
  const cat = new Map();
  for (const p of resultado.elenco || []) cat.set(norm(p.nome), 'personagem');
  for (const el of cam?.c3?.elementos || []) {
    const c = el.categoria || (el.o === 'O.E1' ? 'personagem' : el.o === 'O.E4' ? 'lugar' : el.o === 'O.E2' ? 'objeto' : 'outro');
    cat.set(norm(el.nome), c);
    const e = pegar(el.nome, c);
    if (!e.comp.primeira) e.comp.primeira = el.frases?.[0] ?? 0;
    if (SERES.has(c) && !e.comp.vida) e.comp.vida = 'vivo';
  }
  for (const r of cam?.c3?.relacoes || []) {
    if (r.codigo === 'O.R4' && r.marca === 'possui') {
      const a = pegar(r.a), b = pegar(r.b, cat.get(norm(r.b)) || 'objeto');
      if (a && b && (b.categoria === 'objeto') && !b.comp.dono) { b.comp.dono = a.nome; a.comp.posse = [...new Set([...(a.comp.posse || []), b.nome])]; }
    }
  }
  // estados ditos (C3: "ficou ferido", "a porta estava quebrada") entram na linha do tempo junto com os acontecimentos
  const estadosDitos = [];
  for (const el of cam?.c3?.elementos || []) for (const s of el.estados || []) estadosDitos.push({ frase: s.frase, nome: el.nome, valor: s.valor, estado: true });
  const aplicarEstado = (s) => {
    const e = pegar(s.nome);
    if (/ferid|machucad/.test(s.valor)) { if (e.comp.vida !== 'morto') mudar(e, 'vida', 'ferido', s.frase, `"${s.valor}"`); }
    else if (/mort[oa]/.test(s.valor)) mudar(e, 'vida', 'morto', s.frase, `"${s.valor}"`);
    else if (QUEBRADO.test(s.valor)) mudar(e, 'estado', s.valor, s.frase, `"${s.valor}"`);
    else if (EMOCOES.test(s.valor)) mudar(e, 'emocao', s.valor, s.frase, `"${s.valor}"`);
  };

  // objetos citados numa frase (para roubo e troca, que o evento nem sempre traz)
  const objetosDa = (i) => (frases[i]?.entidades || []).filter((m) => m.categoria === 'objeto').map((m) => m.nome);
  const lugaresDa = (i) => (frases[i]?.entidades || []).filter((m) => m.categoria === 'lugar' && !NAO_LUGAR.has(norm(m.nome)) && !SERES.has(cat.get(norm(m.nome)))).map((m) => m.nome);
  const deQuem = (i, obj) => {
    const t = frases[i]?.texto || '';
    const m = t.match(new RegExp(`${obj.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+(?:de|do|da)\\s+([\\p{Lu}][\\p{L}'-]+)`, 'u'));
    return m ? m[1] : null;
  };
  const ultimaMudanca = (e, comp) => { for (let k = mudancas.length - 1; k >= 0; k--) if (mudancas[k].entidade === e.nome && mudancas[k].componente === comp) return mudancas[k]; return null; };
  const cenaDe = (i) => cam?.porFrase?.[i]?.cena ?? 0;

  // 2) sistemas: cada acontecimento real muda componentes
  // posse dita por qualquer verbo da frase (o evento só guarda o primeiro: "venceu Sora e retomou a espada")
  const POSSE = [
    [/\b(recuperou|recuperaram|retomou|retomaram|reconquistou|reconquistaram|resgatou|trouxe .{1,30} de volta|trazer .{1,30} de volta|pegou de volta|reaveu)\b/i, 'ganho', 'recuperar'],
    [/\b(roubou|roubaram|levou|levaram|arrancou|arrancaram|tomou|tomaram|furtou)\b/i, 'perda', 'roubar'],
    [/\b(entregou|entregaram|deu|deram|passou|devolveu|devolveram)\b/i, 'troca', 'entregar'],
    [/\b(desapareceu|desaparecido|sumiu|sumido|se perdeu|perdeu)\b/i, 'perda', 'perder'],
  ];
  const posseDita = [];
  frases.forEach((f, i) => {
    if (f.tipo === 'quebra' || f.tipo === 'titulo' || f.tipo === 'dialogo') return;
    const objs = objetosDa(i);
    if (!objs.length) return;
    const t = f.texto;
    for (const [re, subtipo, lema] of POSSE) {
      const m = t.match(re);
      if (!m) continue;
      if (evs.some((e) => e.frase === i && e.tipo === 'posse' && e.subtipo === subtipo)) break;
      const seres = (f.entidades || []).filter((x) => SERES.has(x.categoria) || SERES.has(cat.get(norm(x.nome))));
      const antes = seres.filter((x) => t.indexOf(x.nome) < m.index);
      const depois = seres.filter((x) => t.indexOf(x.nome) > m.index);
      const agente = lema === 'perder' && /desaparec|sumi/.test(m[1]) ? null : (antes[0]?.nome || null);
      const alvo = subtipo === 'troca' ? (t.slice(m.index).match(/\ba(?:o|os)?\s+([\p{Lu}][\p{L}'-]+)/u)?.[1] || depois[0]?.nome || null) : null;
      posseDita.push({ frase: i, tipo: 'posse', subtipo, lema, verbo: m[1], agente, alvo, alvoCategoria: alvo ? 'personagem' : null, modo: 'aconteceu', ordem: 'agora', relatado: false, sintetico: true, objeto: objs[objs.length - 1] });
      break;
    }
  });
  const linha = [...evs, ...posseDita, ...estadosDitos].sort((a, b) => a.frase - b.frase || (a.estado ? 1 : 0) - (b.estado ? 1 : 0));
  for (const ev of linha) {
    if (ev.estado) { aplicarEstado(ev); continue; }
    if (ev.relatado || ev.modo !== 'aconteceu' || ev.ordem === 'antes') continue;
    const i = ev.frase;
    const ag = ev.agente ? pegar(ev.agente, cat.get(norm(ev.agente)) || 'personagem') : null;
    const al = ev.alvo ? pegar(ev.alvo, ev.alvoCategoria || cat.get(norm(ev.alvo))) : null;
    const causa = `${ev.verbo} (frase ${i + 1})`;

    // regra de continuidade: quem morreu não age
    if (ag && ag.comp.vida === 'morto' && !/morte|lembranca/.test(ev.subtipo)) {
      const m = ultimaMudanca(ag, 'vida');
      avisos.push({ tipo: 'morto que age', frase: i, gravidade: 'erro', entidade: ag.nome, mensagem: `${ag.nome} morreu${m ? ` na frase ${m.frase + 1}` : ''}, mas aqui ${ev.verbo}.` });
    }

    if (ev.tipo === 'movimento' && ag && SERES.has(ag.categoria)) {
      const destino = [ev.lugar, ...lugaresDa(i).reverse()].find((l) => l && !NAO_LUGAR.has(norm(l)) && !SERES.has(cat.get(norm(l))));
      if (ev.subtipo === 'partida') mudar(ag, 'local', destino && /\b(para|rumo|até|em direção)\b/i.test(frases[i]?.texto || '') ? destino : `(fora de ${ag.comp.local || 'cena'})`, i, causa);
      else if (destino) mudar(ag, 'local', destino, i, causa);
      continue;
    }
    // presença: quem age num lugar dito está nele (e aviso se estava em outro, na mesma cena, sem se mover)
    const lugarValido = ev.lugar && !NAO_LUGAR.has(norm(ev.lugar)) && !SERES.has(cat.get(norm(ev.lugar)));
    // presença só conta com locativo explícito ("na floresta", "em Kyoto"), fora de oração com "que" e fora de verbos da mente
    const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const t0 = frases[i]?.texto || '';
    const locativo = lugarValido && new RegExp(`\\b(em|no|na|nos|nas|num|numa)\\s+(?:o |a |os |as )?${esc(norm(ev.lugar))}\\b`, 'i').test(t0) && !new RegExp(`\\bque\\b.*\\b${esc(norm(ev.lugar))}\\b`, 'i').test(t0);
    const lugarDito = locativo && ev.tipo !== 'mente' && !/\b(pens|lembr|imagin|sonh|esquec|record|costumava|outra vida|a vida era)\w*/i.test(t0) && lugaresDa(i).some((l) => norm(l) === norm(ev.lugar)) ? ev.lugar : null;
    if (ag && SERES.has(ag.categoria) && lugarDito) {
      const ult = ultimaMudanca(ag, 'local');
      if (ag.comp.local && norm(ag.comp.local) !== norm(ev.lugar) && !/^\(fora/.test(ag.comp.local) && ult && !/^está na cena/.test(ult.causa) && cenaDe(ult.frase) === cenaDe(i) && ult.frase < i) {
        avisos.push({ tipo: 'em dois lugares', frase: i, gravidade: 'aviso', entidade: ag.nome, mensagem: `${ag.nome} estava em ${ag.comp.local} (frase ${ult.frase + 1}) e aparece em ${ev.lugar} na mesma cena, sem ter ido até lá.` });
      }
      if (!ag.comp.local || /^\(fora/.test(ag.comp.local) || norm(ag.comp.local) !== norm(ev.lugar)) mudar(ag, 'local', ev.lugar, i, `está em ${ev.lugar}`);
    } else if (ag && SERES.has(ag.categoria) && !ag.comp.local && lugarValido) {
      mudar(ag, 'local', ev.lugar, i, `está na cena (${ev.lugar})`);
    }

    if (ev.tipo === 'vida') {
      const quem = al && SERES.has(al.categoria) ? al : ag;
      // oração relativa: "uma planta que morreu" — quem morre é o antecedente do "que", não o sujeito da frase
      if (ev.verbo && new RegExp(`\\bque\\s+(?:\\S+\\s+)?${esc(norm(ev.verbo))}\\b`, 'i').test(norm(t0)) && quem && !new RegExp(`\\b${esc(norm(quem.nome))}\\s+que\\b`, 'i').test(norm(t0))) continue;
      // fala é afirmação de personagem, não fato narrado: "— Já matei feiticeiros" não mata ninguém da cena
      if (/^\s*[—–-]/.test(t0) && quem && !new RegExp(`\\b${esc(norm(quem.nome))}\\b`, 'i').test(norm(t0))) continue;
      if (ev.subtipo === 'morte') mudar(quem, 'vida', 'morto', i, causa);
      else if (ev.subtipo === 'ferimento') { if (quem?.comp.vida !== 'morto') mudar(quem, 'vida', 'ferido', i, causa); }
      else if (ev.subtipo === 'cura') mudar(quem, 'vida', 'vivo', i, causa);
      continue;
    }

    if (ev.tipo === 'posse') {
      const objs = [ev.objeto, ev.alvoCategoria === 'objeto' ? ev.alvo : null, ...objetosDa(i)].filter(Boolean);
      const obj = objs[0] ? pegar(objs[0], 'objeto') : null;
      if (!obj) continue;
      const indefinido = new RegExp(`\\b(um|uma|uns|umas)\\s+${esc(norm(obj.nome))}`, 'i').test(norm(t0));
      if (obj.comp.estado && QUEBRADO.test(obj.comp.estado) && ev.subtipo !== 'criacao' && !indefinido) {
        avisos.push({ tipo: 'objeto destruído volta', frase: i, gravidade: 'aviso', entidade: obj.nome, mensagem: `${obj.nome} ficou ${obj.comp.estado} antes, mas aqui volta a ser usado sem conserto.` });
      }
      const tirar = (dono) => { if (!dono) return; const d = pegar(dono); mudar(d, 'posse', (d.comp.posse || []).filter((x) => norm(x) !== norm(obj.nome)), i, causa); };
      const dar = (p) => { if (!p) return; mudar(p, 'posse', [...new Set([...(p.comp.posse || []), obj.nome])], i, causa); mudar(obj, 'dono', p.nome, i, causa); };
      if (ev.subtipo === 'perda') {
        const vitima = deQuem(i, obj.nome) || obj.comp.dono;
        if ((/roub|furt|tom|arranc|lev|captur|confisc/.test(ev.lema || '') || /^(roub|lev|arranc|tom|furt|invad)/.test(ev.verbo || '')) && ag) { if (vitima && norm(vitima) !== norm(ag.nome)) tirar(vitima); dar(ag); }
        else { tirar(obj.comp.dono || ag?.nome); mudar(obj, 'dono', '(perdido)', i, causa); }
      } else if (ev.subtipo === 'ganho' && ag) { if (obj.comp.dono && norm(obj.comp.dono) !== norm(ag.nome) && obj.comp.dono !== '(perdido)') tirar(obj.comp.dono); dar(ag); }
      else if (ev.subtipo === 'troca' && al && SERES.has(al.categoria)) { tirar(obj.comp.dono || ag?.nome); dar(al); }
      else if (ev.subtipo === 'manipulacao' && ag && SERES.has(ag.categoria)) {
        // "abriu um pacote de doces": objeto novo/indefinido, não o mesmo de antes
        const definido = new RegExp(`\\b(o|a|os|as|seu|sua|seus|suas|meu|minha|teu|tua|dele|dela|do|da|no|na|pelo|pela)\\s+${esc(norm(obj.nome))}`, 'i').test(norm(t0));
        if (definido && USAR.test(ev.lema || '') && obj.comp.dono && obj.comp.dono !== '(perdido)' && norm(obj.comp.dono) !== norm(ag.nome)) {
          const m = ultimaMudanca(obj, 'dono');
          avisos.push({ tipo: 'usa o que não tem', frase: i, gravidade: 'aviso', entidade: ag.nome, mensagem: `${ag.nome} ${ev.verbo} ${obj.nome}, que está com ${obj.comp.dono}${m ? ` desde a frase ${m.frase + 1}` : ''}.` });
        } else if (!obj.comp.dono && USAR.test(ev.lema || '')) dar(ag);
      } else if (ev.subtipo === 'criacao' && obj.comp.estado && QUEBRADO.test(obj.comp.estado)) mudar(obj, 'estado', 'consertado', i, causa);
      continue;
    }

    if ((ev.tipo === 'mente' && ev.subtipo === 'descoberta') || (ev.tipo === 'comunicacao' && ev.subtipo === 'revelacao')) {
      const fato = (frases[i]?.texto || '').replace(/^.*?\b(que|onde|quem)\b\s*/i, '').replace(/[.!?…]+$/, '').slice(0, 90);
      const quem = ev.subtipo === 'revelacao' && al && SERES.has(al.categoria) ? [ag, al] : [ag];
      for (const q of quem.filter(Boolean)) mudar(q, 'conhecimento', [...new Set([...(q.comp.conhecimento || []), fato])], i, causa);
      continue;
    }

    if (ag && al && SERES.has(ag.categoria) && SERES.has(al.categoria)) {
      const rel = (x, y, tipo) => { const r = { ...(x.comp.relacoes || {}) }; r[y.nome] = tipo; mudar(x, 'relacoes', r, i, causa); };
      const atual = ag.comp.relacoes?.[al.nome];
      // dentro de fala, ataque sem o alvo nomeado é dito, não feito ("Eu luto melhor com açúcar")
      const temFala = /^\s*[—–-]/.test(t0) || /[—–]\s*\p{Ll}+(?:\s+\p{Ll}+)?\s+\p{Lu}/u.test(t0);
      const semEtiqueta = t0.replace(/[—–]\s*\p{Ll}+(?:\s+\p{Ll}+){0,2}\s+\p{Lu}[\p{L}]*\.?\s*$/u, '');
      const ditoNaFala = temFala && ![ag.nome, al.nome].some((n) => new RegExp(`\\b${esc(norm(n))}\\b`, 'i').test(norm(semEtiqueta)));
      if (ev.tipo === 'conflito' && ['ataque', 'combate'].includes(ev.subtipo) && !ditoNaFala) {
        if (atual === 'aliado') {
          const m = ultimaMudanca(ag, 'relacoes');
          avisos.push({ tipo: 'virada de relação sem motivo', frase: i, gravidade: 'dica', entidade: ag.nome, mensagem: `${ag.nome} e ${al.nome} eram próximos${m ? ` (frase ${m.frase + 1})` : ''}; o ataque pede um motivo (traição, engano, controle).` });
        }
        rel(ag, al, 'hostil'); rel(al, ag, 'hostil');
      } else if (ev.tipo === 'relacao' && ev.subtipo === 'aproximacao') { rel(ag, al, 'aliado'); rel(al, ag, 'aliado'); }
      else if (ev.tipo === 'relacao' && ev.subtipo === 'ruptura') { rel(ag, al, 'rompido'); rel(al, ag, 'rompido'); }
      else if (ev.tipo === 'relacao' && ev.subtipo === 'encontro') { if (ag.comp.local) mudar(al, 'local', ag.comp.local, i, causa); }
    }
    if (ev.tipo === 'mente' && ev.subtipo === 'sentimento' && ag) { const m = (frases[i]?.texto || '').match(EMOCOES); if (m) mudar(ag, 'emocao', m[1].toLowerCase(), i, causa); }
  }

  // 3) leitura: lista de entidades com componentes e a história de cada componente
  const entidades = [...ent.values()]
    .filter((e) => e.categoria !== 'outro' || mudancas.some((m) => m.entidade === e.nome))
    .map((e) => ({ nome: e.nome, categoria: e.categoria, herdado: !!e.herdado, comp: e.comp, historico: mudancas.filter((m) => m.entidade === e.nome) }));
  const porComponente = {};
  for (const m of mudancas) porComponente[m.componente] = (porComponente[m.componente] || 0) + 1;
  return { entidades, mudancas, avisos, resumo: { entidades: entidades.length, mudancas: mudancas.length, avisos: avisos.length, porComponente, herdadas: entidades.filter((e) => e.herdado).length } };
}

/** Estado de uma entidade na frase i (o mundo é a soma das mudanças até ali). */
export function estadoNaFrase(mundo, nome, i) {
  const e = mundo.entidades.find((x) => norm(x.nome) === norm(nome));
  if (!e) return null;
  const comp = {};
  // parte do valor de antes da primeira mudança de cada componente
  for (const [k, v] of Object.entries(e.comp)) {
    const primeira = e.historico.find((m) => m.componente === k);
    comp[k] = primeira ? primeira.antes : v;
  }
  for (const m of e.historico) if (m.frase <= i) comp[m.componente] = m.depois;
  return comp;
}

/** O que exportar para o próximo capítulo: só componentes duradouros e permanentes (emoção passa). */
export function exportarMundo(mundo) {
  return {
    versao: 1,
    entidades: mundo.entidades.map((e) => {
      const comp = {};
      for (const [k, v] of Object.entries(e.comp)) if (NATUREZA[k] !== 'transitório' && k !== 'primeira') comp[k] = v;
      return { nome: e.nome, categoria: e.categoria, comp };
    }),
  };
}
