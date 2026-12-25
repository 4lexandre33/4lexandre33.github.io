/**
 * Motor narrativo — MN-Q02: semântica de transferência, posse e direção. "Lara entrega a chave a Caetano" e "Caetano
 * recebe a chave de Lara" são o MESMO acontecimento: as duas formas viram um único evento 'transferir' (de → para), e
 * relatar as duas não muda a posse duas vezes (a segunda encontra o evento e devolve o mesmo ID). A direção importa:
 * só quem tem o objeto pode entregar. Nome ambíguo (dois objetos com o mesmo nome, ou nenhum, nas mãos de quem entrega)
 * impede a confirmação e devolve os candidatos para desambiguar.
 */
export function registrarTransferencia(N) {
  if (!N.$transferenciaRegistrada) { N.registrarAcao('transferir', { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'dono', sujeito: '$objeto', objeto: '$paciente' }] }); N.$transferenciaRegistrada = true; }
}
function resolverObjeto(N, dono, objeto) {
  if (typeof objeto === 'string' && objeto.startsWith('ent_')) return { id: objeto };
  const id = N.pers(dono); const meus = Object.entries(N.estado.posse || {}).filter(([o, d]) => d === id && N.entidadePorId(o)?.nome === objeto).map(([o]) => o);
  if (meus.length === 1) return { id: meus[0] }; return { ambiguo: true, candidatos: meus, motivo: meus.length ? `"${objeto}" é ambíguo: ${meus.length} objetos com esse nome` : `${dono} não tem "${objeto}"` };
}
export function transferir(N, forma) {
  registrarTransferencia(N);
  const { de, para, objeto } = forma.tipo === 'receber' ? { de: forma.de, para: forma.quem, objeto: forma.objeto } : { de: forma.quem, para: forma.para, objeto: forma.objeto };
  const o = resolverObjeto(N, de, objeto); if (o.ambiguo) return { ok: false, confirmado: false, ...o };
  const idDe = N.pers(de), idPara = N.pers(para); const inst = N.capAtual();
  const ja = N.eventos.find((e) => e.tipo === 'transferir' && e.papeis.agente === idDe && e.papeis.paciente === idPara && e.papeis.objeto === o.id && e.instante.cap === inst && (forma.ref == null || e.intencao === `ref:${forma.ref}`));
  if (ja) return { ok: true, confirmado: true, evento: ja.id, repetido: true };
  if (N.estado.posse?.[o.id] !== idDe) return { ok: false, confirmado: false, motivo: `${de} não tem o objeto: a direção não confere` };
  const id = N.emitir('transferir', { agente: de, paciente: para, objeto: o.id }, forma.ref != null ? { intencao: `ref:${forma.ref}` } : {}); return { ok: !!id, confirmado: !!id, evento: id, repetido: false };
}
