#!/usr/bin/env node
/**
 * MN-S01 · compara técnicas opcionais por benefício e custo em CPU. Para cada família dos módulos fora do caminho da
 * geração (análise de alcance do prompt), A e B rodam sobre a MESMA entrada e com o MESMO limite; mede-se o benefício
 * (métrica própria da família, com verdade conhecida) e o tempo de CPU; a decisão sai de uma regra única:
 *  - B melhor que A e custo abaixo do orçamento → incorporar (no caminho onde se aplica) ou auditar (verificação);
 *  - B melhor e caro → manter opcional; B não melhor → descartar.
 * Orçamento: 5% do custo medido de um capítulo nesta máquina (amostra própria), por chamada típica.
 *   node tools/mn/comparar-tecnicas.mjs [--md docs/desenvolvimento/TECNICAS_OPCIONAIS.md] [--json]
 */
import { readFileSync, writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const cpu = (f, rep = 1) => { const t = process.cpuUsage(); let r; for (let i = 0; i < rep; i++) r = f(); const d = process.cpuUsage(t); return { r, ms: +((d.user + d.system) / 1000 / rep).toFixed(3) }; };

/** A regra única de decisão (também usada nos testes): melhor e barato → incorporar/auditar; melhor e caro → opcional; senão descartar. */
export function decidirTecnica(f, orcamento) { const melhor = f.B.beneficio > f.A.beneficio; const decisao = !melhor ? 'descartar' : f.B.ms <= orcamento ? (f.papel === 'verificacao' ? 'auditar' : 'incorporar') : 'manter-opcional';
  return { ...f, decisao, motivo: `${f.metrica}: A ${f.A.beneficio} × B ${f.B.beneficio}; CPU A ${f.A.ms} ms × B ${f.B.ms} ms (orçamento ${orcamento} ms)${f.observacao ? '; ' + f.observacao : ''}` }; }

export async function compararTecnicas({ M: Mx } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js'));
  /* orçamento: 5% do custo de um capítulo desta máquina */
  const ch = cpu(() => M.escreverObra({ universo: 'jujutsu', semente: 's01', capitulos: 4, palavras: 600 })); const msCapitulo = ch.ms / 4; const orcamento = +(msCapitulo * 0.05).toFixed(3);
  const obra = ch.r; const familias = [];
  const decidir = (f) => familias.push(decidirTecnica(f, orcamento));

  // 1. recuperação: só léxica (BM25) × híbrida (léxica + expansão + estrutura + causal), mesmo limite de 5 itens
  M.carregarLexico(readFileSync(RAIZ + 'lexico/lexico.txt', 'utf8')); M.carregarRelacoes(readFileSync(RAIZ + 'lexico/relacoes.txt', 'utf8'));
  { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); const MEM = M.criarMemoria({ nucleo: N }); const G = M.criarGrafoCausal(N); const ev = {};
    const ep = (cap, oque, e) => MEM.gravar('A', { cap, oque, evento: e, importancia: 0.4, emo: 0.3 });
    N.definirInstante({ cap: 1, cena: 0 }); ev.m = N.emitir('mentir', { agente: 'B', paciente: 'A', fato: 'afundou', falso: 'partiu' }); ep(1, 'Bia contou que o barco tinha partido cedo', ev.m);
    ev.b = N.emitir('consequencia', { agente: 'C', papel: 'briga' }, { causas: [ev.m] }); ep(1, 'Caio discutiu com a irmã na varanda', ev.b);
    N.definirInstante({ cap: 2, cena: 0 }); ev.f = N.emitir('ferir', { agente: 'C', paciente: 'B' }, { causas: [ev.b] }); ep(2, 'Caio machucou Bia perto do cais', ev.f);
    ev.e = N.emitir('pegar', { agente: 'A', objeto: 'espada' }); ep(2, 'brandiu a espada velha no pátio', ev.e); ev.g = N.emitir('pegar', { agente: 'A', objeto: 'gato' }); ep(2, 'segurou o felino arisco no colo', ev.g);
    N.definirInstante({ cap: 3, cena: 0 }); ev.c = N.emitir('transferir_propriedade', { agente: 'A', objeto: 'caderno', paciente: 'C' }); ep(3, 'deixou o caderno nas mãos dele antes de sair', ev.c);
    for (let c = 4; c <= 30; c++) { N.definirInstante({ cap: c, cena: 0 }); ep(c, c % 2 ? 'treinou no campo até cansar' : 'comeu no refeitório em silêncio', N.emitir('mover', { agente: 'A', local: c % 2 ? 'campo' : 'refeitório' })); }
    const H = M.criarRecuperacaoHibrida({ memoria: MEM, nucleo: N, grafo: G });
    const rot = [{ dono: 'A', consulta: { texto: 'arma', cap: 30 }, relevante: 'ev:' + ev.e }, { dono: 'A', consulta: { texto: 'gato', cap: 30 }, relevante: 'ev:' + ev.g }, { dono: 'A', consulta: { predicado: 'transferir_propriedade', papeis: { agente: 'A', paciente: 'C' }, cap: 30 }, relevante: 'ev:' + ev.c },
      { dono: 'A', consulta: { entidade: 'Bia', predicado: 'ferir', cap: 30 }, relevante: 'ev:' + ev.f }, { dono: 'A', consulta: { texto: 'machucou', cap: 30 }, relevante: 'ev:' + ev.f }, { dono: 'A', consulta: { texto: 'espada', cap: 30 }, relevante: 'ev:' + ev.e }];
    const a = cpu(() => M.mrrRecuperacao(H, rot, { limite: 5, canais: ['lexico'] }), 5); const b = cpu(() => M.mrrRecuperacao(H, rot, { limite: 5 }), 5);
    decidir({ familia: 'recuperação', modulo: 'recuperacao-hibrida.js', aplicavel: 'lembranças opcionais (fatos obrigatórios continuam por ID e causa)', papel: 'geracao', metrica: 'MRR em 6 consultas rotuladas', limites: { itens: 5, consultas: rot.length },
      A: { tecnica: 'BM25 só léxico', beneficio: a.r, ms: +(a.ms / rot.length).toFixed(3) }, B: { tecnica: 'híbrida (expansão, estrutura, causal)', beneficio: b.r, ms: +(b.ms / rot.length).toFixed(3) }, observacao: 'custo por consulta' }); }

  // 2. emoções: uma escala com meia-vida de 1 capítulo × quatro escalas (emoção, humor, estado, personalidade)
  { const cenario = (sentir) => { sentir('medo', 9, 1); for (let c = 2; c <= 10; c++) sentir('raiva', 2, c); };
    const simples = () => { const v = new Map(); const s = (e, i, c) => { const x = v.get(e) || { v: 0, t: c }; x.v = x.v * 0.5 ** (c - x.t) + i; x.t = c; v.set(e, x); }; cenario(s); const ler = (e, c) => { const x = v.get(e); return x ? x.v * 0.5 ** (c - x.t) : 0; }; return { medo: ler('medo', 10), acumulado: ler('raiva', 10) + ler('medo', 10) }; };
    const multi = () => { const E = M.criarEmocional(); cenario((e, i, c) => E.sentir(e, i, c)); const l = E.ler(10); return { medo: l.emocao.medo || 0, acumulado: l.estado.estresse }; };
    /* verdade do cenário: o susto do cap. 1 já passou (< 0,5) e o desgaste de nove ofensas pequenas está alto (≥ 6) */
    const nota = (x) => (x.medo < 0.5 ? 1 : 0) + (x.acumulado >= 6 ? 1 : 0);
    const a = cpu(() => nota(simples()), 50); const b = cpu(() => nota(multi()), 50);
    decidir({ familia: 'emoções', modulo: 'emocoes-multitemporais.js', aplicavel: 'personagens com arco longo (desgaste que se acumula sem virar emoção do momento)', papel: 'geracao', metrica: 'expectativas do cenário cumpridas (de 2)', limites: { capitulos: 10, eventos: 10 },
      A: { tecnica: 'uma escala, meia-vida de 1 capítulo', beneficio: a.r, ms: a.ms }, B: { tecnica: 'quatro escalas (OCC, regulação)', beneficio: b.r, ms: b.ms } }); }

  // 3. repetição: frase repetida igual no texto × assinatura estrutural por nível (ação, cena, conflito, arco)
  { const base = M.itensDaObra(obra); const renomeados = [{ nivel: 'cena', tipo: 'luta', participantes: ['G', 'X'], desfecho: 'nao' }, { nivel: 'cena', tipo: 'conversa', participantes: ['G', 'Y'], desfecho: 'sim' }, { nivel: 'cena', tipo: 'luta', participantes: ['X', 'G'], desfecho: 'nao' }];
    const itens = [...base, ...renomeados]; const plantadas = 1; /* a luta repetida com a ordem dos participantes trocada */
    /* as mesmas cenas como texto: a luta repetida vem com outras palavras e a ordem trocada */
    const textos = ['Gojo enfrentou o rival no pátio e perdeu.', 'Gojo conversou com Yaga e conseguiu o que queria.', 'O rival atacou Gojo outra vez, e Gojo saiu derrotado.'];
    const superficie = (ts) => { const base0 = obra.capitulos.flatMap((c) => c.texto.split(/(?<=[.!?])\s+/)); const vistas = new Set(base0); let rep = 0; for (const t of ts) { if (vistas.has(t)) rep++; vistas.add(t); } return rep; };
    const a = cpu(() => Math.min(plantadas, superficie(textos)));
    const b = cpu(() => { const r = M.repeticaoPorNivel(itens); const r0 = M.repeticaoPorNivel(base); return Math.min(plantadas, (r.cena?.repeticoes ?? 0) - (r0.cena?.repeticoes ?? 0)); });
    decidir({ familia: 'repetição estrutural', modulo: 'diversidade-niveis.js', aplicavel: 'revisão da obra (cena, conflito e arco repetidos com outras palavras)', papel: 'verificacao', metrica: 'repetições plantadas achadas (de 1)', limites: { itens: itens.length },
      A: { tecnica: 'frase igual no texto', beneficio: a.r, ms: a.ms }, B: { tecnica: 'assinatura por nível', beneficio: b.r, ms: b.ms } }); }

  // 4. planejamento: esqueleto por níveis sem operadores × HTN sobre os operadores do núcleo, mesmo obstáculo
  { const prepara = () => { const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' } } }); N.emitir('mover', { agente: 'L', local: 'casa' });
      N.registrarAcao('trocar_por_mapa', { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'recurso', sujeito: '$agente', objeto: 'moedas', valor: 3 }], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: 'moedas', valor: 3, fator: -1 }] }); N.registrarAcao('copiar_mapa', { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] });
      N.emitir('mudar_estado', { objeto: N.pers('L'), atributo: 'moedas', valor: 5 }); return N; };
    const metodos = { 'obter mapa': [{ nome: 'comprar', custo: 1, subtarefas: ['ir à feira', { op: 'trocar_por_mapa', papeis: {} }] }, { nome: 'copiar', custo: 5, subtarefas: ['ir ao arquivo', { op: 'copiar_mapa', papeis: {} }] }], 'ir à feira': [{ nome: 'andar', subtarefas: [{ op: 'mover', papeis: { local: 'feira' } }] }], 'ir ao arquivo': [{ nome: 'andar', subtarefas: [{ op: 'mover', papeis: { local: 'arquivo' } }] }] };
    /* A: o esqueleto por níveis planeja capítulos e cenas sem tocar o mundo — o obstáculo (perder as moedas) não muda o plano */
    const plano = (moedas) => { const P = M.criarPlanejadorHTN({ capitulos: 12, horizonte: 3, mundo: () => ({ protagonistaFerido: false, aliados: 1, pistas: 1, testemunhas: 1, moedas }) }); return JSON.stringify([...P.nos.values()].map((x) => [x.id, x.estado, x.filhos])); };
    const a = cpu(() => (plano(5) !== plano(0) ? 1 : 0)); /* o mesmo obstáculo (moedas 5 → 0) visto pelo esqueleto: o plano muda? */
    const b = cpu(() => { const N = prepara(); const H = M.criarHTN(N, metodos); const r = H.executar('L', 'obter mapa', { aoPasso: (p) => { if (p.op === 'trocar_por_mapa') N.emitir('mudar_estado', { objeto: N.pers('L'), atributo: 'moedas', valor: 0 }); } }); return r.ok && r.reparos >= 1 && r.log.some((x) => x.passo === 'copiar_mapa') ? 1 : 0; });
    decidir({ familia: 'planejamento hierárquico', modulo: 'htn-niveis.js × htn-operadores.js', aplicavel: 'execução de planos de personagem (o esqueleto por níveis segue como estrutura e horizonte)', papel: 'geracao', metrica: 'obstáculo muda a cadeia de planos (0/1)', limites: { objetivo: 'obter mapa', obstaculo: 'perder as moedas' },
      A: { tecnica: 'esqueleto por níveis (htn-niveis)', beneficio: a.r, ms: a.ms }, B: { tecnica: 'HTN com operadores reais (htn-operadores)', beneficio: b.r, ms: b.ms }, observacao: 'htn-niveis continua útil para horizonte móvel, não como executor' }); }

  // 5. intenção (IPOCL): sem auditoria × acoesSemIntencao sobre os eventos da obra real e uma ação solta plantada
  { const N = obra.nucleoAPI; const planta = M.criarNucleo({ personagens: { B: { nome: 'Bia' } } }); planta.definirInstante({ cap: 1, cena: 0 }); const solta = planta.emitir('pegar', { agente: 'B', objeto: 'pedra' });
    const a = cpu(() => 0); const b = cpu(() => (M.acoesSemIntencao(planta).includes(solta) ? 1 : 0)); const naObra = M.acoesSemIntencao(N).length;
    decidir({ familia: 'intenção do autor × do personagem', modulo: 'ipocl.js', aplicavel: 'auditoria: ação voluntária sem intenção que a explique', papel: 'verificacao', metrica: 'ação solta plantada achada (de 1)', limites: { eventos: [...N.eventos].length },
      A: { tecnica: 'sem auditoria', beneficio: a.r, ms: a.ms }, B: { tecnica: 'acoesSemIntencao', beneficio: b.r, ms: b.ms }, observacao: `na obra real de 4 capítulos o auditor aponta ${naObra} ação(ões) sem intenção registrada` }); }

  // 6. cânone: carregar sem validar × validarCanone, com três defeitos plantados
  { const ok = M.PACOTES.jujutsu['eventos-canonicos']; const ruim = [...ok, { id: 'x1', cap: 1, depende: ['nao-existe'] }, { id: 'x2', cap: 1, depende: ['x3'] }, { id: 'x3', cap: 3 }, { id: 'y1', cap: 5, depende: ['y2'] }, { id: 'y2', cap: 5, depende: ['y1'] }];
    const a = cpu(() => 0, 100); const b = cpu(() => Math.min(3, M.validarCanone(ruim).length) - M.validarCanone(ok).length, 100);
    decidir({ familia: 'cânone com dependências', modulo: 'canone.js', aplicavel: 'carregar pacote (eventos canônicos)', papel: 'verificacao', metrica: 'defeitos plantados achados (de 3)', limites: { eventos: ruim.length }, A: { tecnica: 'sem validação', beneficio: a.r, ms: a.ms }, B: { tecnica: 'validarCanone', beneficio: b.r, ms: b.ms } }); }

  // 7. confirmação: emitir e depois validar × revisão transacional (confirma só depois de validar)
  { const novo = () => { const N = M.criarNucleo({ personagens: { G: { nome: 'Gojo' } } }); N.emitir('mover', { agente: 'G', local: 'sala' }); return N; };
    const ruins = 10; const validar = (t) => (/mapa/.test(t) ? [] : ['objeto fora da cena']);
    const a = cpu(() => { let limpos = 0; for (let i = 0; i < ruins; i++) { const N = novo(); const n0 = [...N.eventos].length; N.emitir('pegar', { agente: 'G', objeto: { lugar: 'sala', nome: 'chave' } }); if (validar('Gojo pegou a chave.').length === 0 || [...N.eventos].length === n0) limpos++; } return limpos; });
    const b = cpu(() => { let limpos = 0; for (let i = 0; i < ruins; i++) { const N = novo(); const n0 = [...N.eventos].length; try { M.revisarEConfirmar({ nucleo: N, rascunho: { texto: 'Gojo pegou a chave.', objetos: ['chave'] }, emitirEventos: (N2) => N2.emitir('pegar', { agente: 'G', objeto: { lugar: 'sala', nome: 'chave' } }, { transacional: true }), validar, revisar: (t) => t, orcamento: 1 }); } catch { /* recusado */ } if ([...N.eventos].length === n0) limpos++; } return limpos; });
    decidir({ familia: 'confirmar depois de validar', modulo: 'confirmacao.js', aplicavel: 'revisão de rascunho com efeitos no mundo', papel: 'geracao', metrica: `rascunhos inválidos que não sujam o núcleo (de ${ruins})`, limites: { rascunhos: ruins, orcamentoRevisao: 1 },
      A: { tecnica: 'emitir e validar depois', beneficio: a.r, ms: +(a.ms / ruins).toFixed(3) }, B: { tecnica: 'transacional (revisarEConfirmar)', beneficio: b.r, ms: +(b.ms / ruins).toFixed(3) }, observacao: 'custo por rascunho' }); }

  return { msCapitulo: +msCapitulo.toFixed(1), orcamento, familias };
}

export function tabelaMarkdown(r) {
  const L = ['# Técnicas opcionais — benefício × custo em CPU (MN-S01)', '', `Gerado por \`node tools/mn/comparar-tecnicas.mjs\`. Orçamento por chamada: 5% do custo de um capítulo nesta máquina (${r.msCapitulo} ms → ${r.orcamento} ms). A e B rodam sobre a mesma entrada e com os mesmos limites.`, '',
    '| Família | Módulo | Onde se aplica | Métrica | A | B | Decisão |', '|---|---|---|---|---|---|---|'];
  for (const f of r.familias) L.push(`| ${f.familia} | ${f.modulo} | ${f.aplicavel} | ${f.metrica} | ${f.A.tecnica}: ${f.A.beneficio} · ${f.A.ms} ms | ${f.B.tecnica}: ${f.B.beneficio} · ${f.B.ms} ms | **${f.decisao}** |`);
  L.push('', '## Decisões fundamentadas', ''); for (const f of r.familias) L.push(`- **${f.familia}** (${f.decisao}): ${f.motivo}.`);
  L.push('', 'Os números variam entre máquinas e execuções; a regra de decisão é fixa (melhor e barato → incorporar ou auditar; melhor e caro → opcional; não melhor → descartar).');
  return L.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = await compararTecnicas(); const i = process.argv.indexOf('--md'); if (i > 0) writeFileSync(process.argv[i + 1], tabelaMarkdown(r));
  console.log(process.argv.includes('--json') ? JSON.stringify(r) : tabelaMarkdown(r));
}
