/**
 * Motor narrativo — v5.47 · P15-A-01: obra-funcoes-01 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: instala as funções auditarFontes, compactarAte.
 * Contrato: recebe o contexto da obra (__ob) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { valorEmocional } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"instala as funções auditarFontes, compactarAte","modulo":"obra-funcoes-01","funcoes":["instalarFuncoes1"],"obra":["AF","AG","CRIT","DLG","DO_VIAJANTE","E","EXP","FONTES","FRIO","GC","HASHES","MEM","MEMP","MW","NI","NUC","OB","OBS","P","RD","REGISTRO_VIAJANTE","arquivarPagina","auditarFontes","capitulos","compactadosAte","compactarAte","gravarArm","objLidos","opcoes","pad","registro","saberes"],"capitulo":[]});
export const CAMADA = 'execucao'; // MN-A06

export function instalarFuncoes1(__ob) {
  __ob.auditarFontes = function auditarFontes(cap) {
    if (__ob.EXP.semNucleo) return; const EN = __ob.NUC.estadoInterno; const PC = __ob.NUC._estado().pinos.porChave; const entP = (k) => PC.get('pers:' + k) || null; /* sem criar entidade: a auditoria não mexe no estado */ const ex = (t) => { if (__ob.FONTES.exemplos.length < 20) __ob.FONTES.exemplos.push(`cap ${cap}: ${t}`); };
    for (const id of Object.keys(__ob.P)) { const ent = entP(id); const f = EN.fisico[ent] || { vivo: true, ferido: false }; __ob.FONTES.fisico.verificados++; if (!!f.ferido !== !!__ob.P[id].ferido || (f.vivo !== false) !== (__ob.P[id].vivo !== false)) { __ob.FONTES.fisico.divergentes++; ex(`${id} físico`); } }
    const porInst = __ob.NUC._estado().pinos.porInstancia; let PN = null; const porNome = () => (PN ||= new Map([...__ob.NUC._estado().pinos.entidades.values()].filter((e) => e.classe === 'personagem').map((e) => [e.nome, e.id])));
    // posse: o mundo lê o núcleo (posseDe); o campo antigo da instância não pode ter sido escrito por ninguém
    const POSSE_VISTA = !__ob.EXP.posseAntiga && !__ob.EXP.semNucleo;
    for (const L of __ob.MW._estado().pinos.lugares.values()) for (const i of L.inv.values()) { const ent = porInst.get(i); if (!ent) continue; __ob.FONTES.posse.verificados++;
      if (POSSE_VISTA) { if (i.dono != null) { __ob.FONTES.posse.divergentes++; ex(`posse de ${i.s}: campo do mundo escrito (${i.dono})`); } continue; }
      const dn = EN.posse[ent] || null; const idDono = i.dono ? (__ob.P[i.dono] ? i.dono : Object.keys(__ob.P).find((k) => __ob.P[k].nome === i.dono)) : null; const dm = i.dono ? (idDono ? entP(idDono) : (porNome().get(i.dono) || 'nome:' + i.dono)) : null;
      if (dn !== dm) { __ob.FONTES.posse.divergentes++; ex(`posse de ${i.s}: mundo ${i.dono || '—'} × núcleo ${__ob.NUC.entidadePorId(dn)?.nome || '—'}`); } }
    if (__ob.MW.sit.lugar) { __ob.FONTES.local.verificados++; const ln = __ob.NUC.entidadePorId(EN.local[entP('G')])?.nome || null; if (ln !== (__ob.MW.sit.lugar.nome || __ob.MW.sit.lugar)) { __ob.FONTES.local.divergentes++; ex(`lugar de G: mundo ${__ob.MW.sit.lugar.nome || __ob.MW.sit.lugar} × núcleo ${ln}`); } }
    for (const a of Object.keys(__ob.P)) for (const [b, r] of Object.entries(__ob.P[a].rel || {})) for (const [campo, v] of Object.entries(r)) { if (!__ob.P[b]) continue; __ob.FONTES.relacao.verificados++; const vn = EN.rel[entP(a) + '|' + entP(b) + '|' + campo] || 0; const d = Math.abs(vn - v); if (d > 1e-6) { __ob.FONTES.relacao.divergentes++; __ob.FONTES.relacao.maiorDiferenca = Math.max(__ob.FONTES.relacao.maiorDiferenca, +d.toFixed(2)); ex(`relação ${a}→${b} ${campo}: personagens ${v} × núcleo ${+vn.toFixed(2)}`); } }
    // v4.10 · P03-C-02: estado das coisas (aceso, aberto) da instância × núcleo, para as instâncias que o núcleo conhece
    for (const L of __ob.MW._estado().pinos.lugares.values()) for (const i of L.inv.values()) { const ent = porInst.get(i); if (!ent) continue; for (const k of ['aceso', 'aberto']) { const vn = EN.estado[ent]?.[k]; const vm = i.estado[k]; /* o que o mundo lê */ if (vn === undefined) continue; __ob.FONTES.coisas.verificados++; if ((vn === null ? undefined : vn) !== vm) { __ob.FONTES.coisas.divergentes++; ex(`coisa: ${i.s}.${k} mundo ${vm} × núcleo ${vn}`); } } }
    // v4.10 · P03-C-01: conhecimento — K3 (`saberes`: quem sabe cada fato) e a ficha (`P[id].saber`) conferidos com o saber do núcleo
    for (const [fato, ids] of Object.entries(__ob.saberes)) for (const id of ids) { __ob.FONTES.saber.verificados++; if (!(EN.saber[fato] || []).includes(entP(id))) { __ob.FONTES.saber.divergentes++; ex(`saber: ${id} sabe "${fato}" na trama, não no núcleo`); } }
    for (const id of Object.keys(__ob.P)) for (const f of __ob.P[id].saber) { __ob.FONTES.fichas.verificados++; if (!(EN.saber[f] || []).includes(entP(id))) { __ob.FONTES.fichas.divergentes++; ex(`ficha: ${id} sabe "${f}" só na ficha`); } }
  };
  __ob.compactarAte = function compactarAte(ate) {
    const saem = __ob.NUC.paginar(ate);
    if (saem.length) { __ob.GC.esquecer(saem); __ob.OBS.eventosPaginados = (__ob.OBS.eventosPaginados || 0) + saem.length; const pags = new Map(); for (const ev of saem) (pags.get(ev.instante.cap) || pags.set(ev.instante.cap, []).get(ev.instante.cap)).push(ev);
      for (const [cp, evs] of pags) __ob.arquivarPagina('historico', __ob.pad(cp), { capitulo: cp, eventos: evs }); }
    const rels = __ob.NUC.paginarRelacoes(ate); if (rels.length) { __ob.OBS.relacoesPaginadas = (__ob.OBS.relacoesPaginadas || 0) + rels.length; __ob.arquivarPagina('relacoes', __ob.pad(ate), { ateCapitulo: ate, relacoes: rels }); }
    __ob.OBS.episodiosNoFrio = (__ob.OBS.episodiosNoFrio || 0) + __ob.MEM.esfriar(ate); __ob.MEMP?.esfriar(ate); // v4.85: o plantio antigo também vai para o frio
    if (!__ob.EXP.obstaculosQuentes) __ob.OB.compactar(ate, __ob.FRIO); // v4.14 · BUG-031
    const tObj = __ob.E.O.compactarLog(ate, __ob.objLidos); if (!__ob.opcoes.experimento?.objetivosQuentes) __ob.E.O.esfriar(__ob.FRIO, ate); /* v4.10 · P03-C-04 */ const rsm = __ob.MEM.compactar(ate); if (tObj.length || rsm.length) __ob.arquivarPagina('objetivos', __ob.pad(ate), { ateCapitulo: ate, transicoes: tObj, resumos: rsm });
    const rds = __ob.RD.compactar(ate); if (rds.questoes.length || rds.selecoes.length || rds.consequencias.length) __ob.arquivarPagina('rede', __ob.pad(ate), { ateCapitulo: ate, ...rds });
    const ags = __ob.AG.compactar(ate); const mws = __ob.MW.compactar(ate); const afs = __ob.AF.compactar(ate); if (ags.acoes.length || ags.aprendizados.length || ags.relacoes.length || mws.length || afs.length) __ob.arquivarPagina('personagens', __ob.pad(ate), { ateCapitulo: ate, ...ags, memoriasDoMundo: mws, emocoes: afs });
    __ob.OBS.memoriasNoFrio = (__ob.OBS.memoriasNoFrio || 0) + __ob.MW.esfriar(ate); // depois de compactar: só as que ainda podem virar lembrança
    const ctr = __ob.NI.compactar(ate); const cvs = __ob.DLG.compactar(ate); if (ctr.length || cvs.length) __ob.arquivarPagina('cenas', __ob.pad(ate), { ateCapitulo: ate, contratos: ctr, conversas: cvs });
    // capítulos: o texto vai para o armazenamento; na memória fica o que a obra ainda consulta (plano, desfechos, contagens)
    for (; __ob.compactadosAte < __ob.capitulos.length && __ob.capitulos[__ob.compactadosAte].numero <= ate; __ob.compactadosAte++) {
      const k = __ob.compactadosAte; const x = __ob.capitulos[k]; const ve = valorEmocional(x.texto);
      if (!x.arquivado) { __ob.opcoes.arquivar?.({ numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras }); __ob.gravarArm('capitulos', __ob.pad(x.numero), { numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras, hash: __ob.HASHES[k] }); x.hash = __ob.HASHES[k]; x.resumo = x.texto.slice(x.titulo.length + 1, x.titulo.length + 241).trim(); x.texto = ''; x.arquivado = true; __ob.OBS.arquivados++; }
      x.valorEmocional = ve; x.frasesComEvento = x.frases.filter((f) => f.evento).length; x.frases = x.frases.filter((f) => f.tipo === 'nucleo' && f.resultado).map((f) => ({ tipo: f.tipo, resultado: f.resultado })); x.compacto = true;
      // v4.12 · BUG-031-05: o que só o resumo final lê (título, resumo, funções de Propp, cena central) vai para o frio
      if (__ob.FRIO && !__ob.EXP.capitulosQuentes && !x.frioCap) { __ob.FRIO.gravar('cap', x.numero, { titulo: x.titulo, resumo: x.resumo, propp: x.propp, central: x.central }); delete x.titulo; delete x.resumo; delete x.propp; delete x.central; x.frioCap = true; }
      // v4.19 · BUG-031-05: o resto do capítulo compactado (plano, desfechos, contagens) também vai para o frio; fica um esqueleto com o número
      if (__ob.FRIO && !__ob.EXP.capitulosQuentes && !x.frioQ) { __ob.FRIO.gravar('capq', x.numero, x); __ob.capitulos[k] = { numero: x.numero, arquivado: true, frioQ: true }; }
    }
    // crítica por capítulo: soma no acumulado; registro de mudanças: fica o que a travessia de universo ainda usa
    let nc = 0; while (nc < __ob.CRIT.capitulos.length - 40 && __ob.CRIT.capitulos[nc].cap <= ate) nc++; // os 40 últimos ficam (o resumo os mostra)
    for (const x of __ob.CRIT.capitulos.splice(0, nc)) { const F = __ob.CRIT.fora; F.n++; F.total += x.total; F.antes += x.antes; if (x.teto < 100) F.comTeto++; for (const [d, v] of Object.entries(x.dimensoes)) F.dimensoes[d] = (F.dimensoes[d] || 0) + v; for (const [k, v] of Object.entries(x.criticas.porCritico)) F.porCritico[k] = (F.porCritico[k] || 0) + v; for (const [k, v] of Object.entries(x.criticas.porCodigo)) F.porCodigo[k] = (F.porCodigo[k] || 0) + v; }
    let nr = 0; while (nr < __ob.registro.length && __ob.registro[nr].capitulo <= ate) nr++;
    if (nr) { const velhos = __ob.registro.splice(0, nr); __ob.arquivarPagina('registro', __ob.pad(ate), { ateCapitulo: ate, registro: velhos }); __ob.REGISTRO_VIAJANTE.push(...velhos.filter(__ob.DO_VIAJANTE)); __ob.REGISTRO_VIAJANTE.splice(0, Math.max(0, __ob.REGISTRO_VIAJANTE.length - 12)); }
  };
}
