/**
 * Motor narrativo — MN-B08: backup completo de uma obra num só documento JSON e restauração em processo limpo.
 * Leva: registros das coleções da obra (capítulos, checkpoint com estado e sorteios, manifesto, e as demais que forem
 * pedidas), o diário inteiro do ramo na ordem de confirmação (com causas e dados, inclusive promessas), e os arquivos
 * externos que o manifesto usa (base64 com sha256). Cada parte tem impressão; restaurar confere tudo antes de gravar e
 * recusa backup adulterado. Restaurar escreve num armazenamento novo e vazio (nunca por cima de uma obra existente).
 */
const node = (m) => import('node:' + m);
export const COLECOES_BACKUP = Object.freeze(['capitulos', 'checkpoints', 'manifestos']);
async function sha(x) { const { createHash } = await node('crypto'); return createHash('sha256').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex'); }
export async function exportarBackup(A, dir, { obra, ramo = 'principal', colecoes = COLECOES_BACKUP }) {
  const fs = await node('fs/promises'); const path = await node('path'); const pref = `${obra}@${ramo}`;
  const registros = []; for (const c of colecoes) for (const k of await A.listar(c, { prefixo: pref })) registros.push({ colecao: c, chave: k, valor: await A.get(c, k) });
  const eventos = (await A.diario.eventos(obra, ramo)).map(({ pos, ...e }) => ({ ...e, pos })); const man = registros.find((r) => r.colecao === 'manifestos')?.valor;
  const arquivos = []; for (const a of man?.arquivos || []) { const b = await fs.readFile(path.join(dir, a.arquivo)); arquivos.push({ arquivo: a.arquivo, base64: b.toString('base64'), sha256: a.sha256 }); }
  const corpo = { formato: 1, obra, ramo, revisaoDiario: await A.diario.revisao(obra, ramo), registros, eventos, arquivos };
  return { ...corpo, impressoes: { registros: await sha(registros), eventos: await sha(eventos), arquivos: await sha(arquivos.map((a) => a.sha256)) } };
}
export async function restaurarBackup(b, A, dir) {
  const fs = await node('fs/promises'); const path = await node('path'); const { createHash } = await node('crypto'); const erros = [];
  if (b?.formato !== 1) erros.push('formato de backup desconhecido');
  if (await sha(b.registros) !== b.impressoes?.registros) erros.push('registros não conferem com a impressão'); if (await sha(b.eventos) !== b.impressoes?.eventos) erros.push('eventos não conferem com a impressão');
  for (const a of b.arquivos || []) if (createHash('sha256').update(Buffer.from(a.base64, 'base64')).digest('hex') !== a.sha256) erros.push(`arquivo ${a.arquivo} adulterado`);
  if (erros.length) throw Object.assign(new Error('backup recusado: ' + erros.join('; ')), { codigo: 'BACKUP_INVALIDO', erros });
  if (await A.diario.revisao(b.obra, b.ramo) !== null) throw Object.assign(new Error(`a obra ${b.obra} já existe neste armazenamento: restaure num vazio`), { codigo: 'EXISTE' });
  await A.diario.criarObra(b.obra); if (b.eventos.length) await A.diario.anexar(b.obra, b.ramo, b.eventos.map(({ pos, ...e }) => e));
  await fs.mkdir(dir, { recursive: true }); for (const a of b.arquivos) await fs.writeFile(path.join(dir, a.arquivo), Buffer.from(a.base64, 'base64'));
  for (const r of b.registros) await A.put(r.colecao, r.chave, r.valor);
  return { obra: b.obra, ramo: b.ramo, registros: b.registros.length, eventos: b.eventos.length, arquivos: b.arquivos.length };
}
