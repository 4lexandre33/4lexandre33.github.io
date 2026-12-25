/**
 * Motor narrativo — MN-A06: persistência da obra (extraída de obra-preparo-02.js, sem mudar o comportamento).
 * Escritas no armazenamento (fila, falhas com coleção e chave, espera), checkpoint e manifesto da obra, controle de
 * parada e contrapressão, arquivamento de páginas e retomada do checkpoint. Tudo vive no contexto da obra (__ob).
 */
import { hashTexto, criarCheckpointer, dadosDoMotor, Objetivos, resolverClasse, VERSAO_SALVO } from './obra-base.js';
export const CAMADA = 'persistencia';

export function instalarEscritas(__ob) {
  // v4.2 · P02-B: armazenamento persistente opcional — capítulos arquivados e salvamentos vão para o adaptador (memória,
  // arquivos ou IndexedDB); as escritas são assíncronas e ficam em ESCRITAS até persistir()
  __ob.ARM = __ob.opcoes.armazenamento || null; __ob.pad = (n) => String(n).padStart(9, '0');
  // v4.68 · P02-G-01: só as escritas pendentes ficam guardadas (antes, toda promessa ficava no array para sempre: 8 por capítulo)
  __ob.PENDENTES = new Set(); __ob.NESCRITAS = 0; __ob.FALHAS_ESCRITA = []; // MN-B02: falha de put não some num contador: quem espera as escritas recebe o erro com coleção e chave
  __ob.aguardarEscritas = async () => { await Promise.all(__ob.ESCRITAS.todas); if (__ob.FALHAS_ESCRITA.length) { const f = __ob.FALHAS_ESCRITA; const e = new Error(`armazenamento: ${f.length} escrita(s) falharam; a primeira foi ${f[0].colecao}/${f[0].chave}: ${f[0].erro}`); e.falhas = f.map((x) => ({ ...x })); throw e; } }; __ob.ESCRITAS = { get todas() { return [...__ob.PENDENTES]; } };
  __ob.gravarArm = (col, k, v) => { if (!__ob.ARM) return null; __ob.NESCRITAS++; __ob.OBS.filaMaxima = Math.max(__ob.OBS.filaMaxima || 0, __ob.PENDENTES.size + 1); const p = Promise.resolve().then(() => __ob.ARM.put(col, k, v)).then(() => true, (e) => { __ob.OBS.errosArmazenamento = (__ob.OBS.errosArmazenamento || 0) + 1; __ob.OBS.ultimoErroArmazenamento = e.message; __ob.FALHAS_ESCRITA.push({ colecao: col, chave: k, erro: e.message }); return false; }).finally(() => __ob.PENDENTES.delete(p)); __ob.PENDENTES.add(p); return p; }; /* MN-B06: devolve a promessa (true se gravou), para liberar memória só depois da confirmação */
}

export function instalarCheckpoint(__ob) {
  __ob.CKA = Math.max(0, Math.floor(Number(__ob.opcoes.checkpointACada) || 0));
  __ob.CTRL = __ob.opcoes.controle || null; // v4.3: { checkpoint, parar } — pedido do chamador (ex.: botão parar do site)
  if (__ob.CTRL) { __ob.CTRL.escritasPendentes = () => __ob.PENDENTES.size; __ob.CTRL.umaEscrita = () => (__ob.PENDENTES.size ? Promise.race([...__ob.PENDENTES]) : Promise.resolve()); } /* MN-B06: o lote mede e espera a fila */
  __ob.CKP = !(__ob.CKA || __ob.opcoes.retomar || __ob.CTRL || __ob.opcoes.transacaoCena || __ob.opcoes.checkpointNoFim) ? null : criarCheckpointer({ sistemas: __ob.SISTEMAS, estaticos: dadosDoMotor(), classes: { Objetivos }, versao: __ob.$VERSAO_CHECKPOINT, referencias: { classe: resolverClasse }, fabricas: { ...__ob.FAB, ...__ob.E.FABRICAS, ...__ob.SG.FABRICAS, ...__ob.AG.FABRICAS, ...__ob.NI.FABRICAS } });
  // MN-B03: manifesto da obra no checkpoint. Retomar com outra semente, outro alvo, outro universo ou pacote, ou outro motor
  // é recusado com motivo legível; mudar de propósito exige declarar um ramo novo (opcoes.ramo diferente do salvo).
  __ob.manifestoObra = () => ({ obraId: __ob.opcoes.obraId ?? null, ramo: __ob.opcoes.ramo ?? 'principal', semente: __ob.opcoes.semente ?? null, palavras: __ob.opcoes.palavras ?? null, universo: __ob.U0.id ?? null, versaoPacote: __ob.U0.versao ?? __ob.U0.manifesto?.versao ?? null, pacote: __ob.opcoes.pacote ? hashTexto(JSON.stringify(__ob.opcoes.pacote)) : null, viajante: __ob.opcoes.viajante ? hashTexto(JSON.stringify(__ob.opcoes.viajante)) : null, ...(__ob.opcoes.sementes ? { sementes: __ob.opcoes.sementes } : {}), motor: __ob.$VERSAO_CHECKPOINT });
  __ob.checkpoint = (c) => __ob.CKP.exportar({ capitulo: c, capitulosPlanejados: __ob.nCap, semente: __ob.opcoes.semente ?? null, hashes: [...__ob.HASHES], manifesto: __ob.manifestoObra() });
  // v4.4 · BUG-031: a janela vale só com destino para o que sai (sem ele, nada é apagado) e nunca menor que o maior
  // atraso das regras de cascata + 3 (uma consequência cita a causa alguns capítulos depois)
  __ob.JANELA_MEM = __ob.LIM.historicoEmMemoria && (__ob.ARM || __ob.opcoes.arquivarHistorico) ? Math.max(__ob.LIM.historicoEmMemoria, 3 + Math.max(0, ...__ob.REGRAS_CASCATA.map((r) => r.atraso || 0))) : 0;
  __ob.arquivarPagina = (colecao, chave, pagina) => { const pg = JSON.parse(JSON.stringify(pagina)); __ob.gravarArm(colecao, chave, pg); __ob.opcoes.arquivarHistorico?.({ colecao, chave, ...pg }); __ob.OBS.paginas = (__ob.OBS.paginas || 0) + 1; };
}

export function retomarDoCheckpoint(__ob) {
  __ob.C0 = 0;
  if (__ob.opcoes.retomar) { // v4.27 · P02-D-02: confere tudo antes de escrever qualquer estado
    const v = __ob.CKP.verificar(__ob.opcoes.retomar); if (!v.ok) { const e = new Error(v.erro); e.motivo = v.motivo; e.versaoCheckpoint = v.versao; throw e; }
    const m0 = __ob.opcoes.retomar.meta; if (m0.capitulosPlanejados !== __ob.nCap && !(__ob.opcoes.estenderHorizonte && m0.capitulosPlanejados < __ob.nCap && m0.capitulo === m0.capitulosPlanejados)) { /* MN-B09: ampliar o horizonte só a partir do fim de um volume concluído */ const e = new Error(`checkpoint de uma obra com ${m0.capitulosPlanejados} capítulos; pedida com ${__ob.nCap}`); e.motivo = 'obra'; throw e; }
    const ma = m0.manifesto; if (ma) { const mb = __ob.manifestoObra(); const NOMES = { semente: 'semente', palavras: 'alvo de palavras', universo: 'universo', versaoPacote: 'versão do pacote', pacote: 'pacote', viajante: 'viajante', obraId: 'obra', sementes: 'sementes (decisão/prosa/ensaio)' };
      const dif = Object.keys(NOMES).filter((k) => JSON.stringify(ma[k] ?? null) !== JSON.stringify(mb[k] ?? null));
      if (dif.length && mb.ramo === ma.ramo) { const e = new Error(`retomada recusada: ${dif.map((k) => `${NOMES[k]} ${JSON.stringify(ma[k] ?? null)} no checkpoint, ${JSON.stringify(mb[k] ?? null)} pedido`).join('; ')}. Para continuar com outra configuração, declare um ramo novo (opcoes.ramo).`); e.motivo = 'manifesto'; e.campos = dif; throw e; }
      if (dif.length) __ob.$ramificadoDe = { ramo: ma.ramo, capitulo: m0.capitulo, campos: dif }; }
    const meta = __ob.CKP.restaurar(__ob.opcoes.retomar); __ob.C0 = meta.capitulo; __ob.OBS.retomadaEm = __ob.C0; if (m0.capitulosPlanejados !== __ob.nCap) __ob.OBS.horizonteEstendido = { de: m0.capitulosPlanejados, para: __ob.nCap }; if (__ob.$ramificadoDe) __ob.OBS.ramificadoDe = __ob.$ramificadoDe; }
}
