/**
 * Motor narrativo — MN-H02: cada frase vinculada ao que a autoriza. Tipos: 'fato' (aponta eventos confirmados),
 * 'fala' (aponta o evento de fala e o locutor), 'interioridade' (aponta personagem focal e um evento ou crença dele) e
* 'sobre' em fala e interioridade aponta o acontecimento de que se fala; 'descricao' (aponta o lugar ou entidades presentes na cena). O verificador confere que os IDs existem, que cada
 * entidade nomeada na frase está autorizada (participante de um evento citado, presente na cena ou o próprio lugar) e
 * que a frase não cria objeto por acidente (nome de entidade inexistente ou fora do alcance da frase).
 */
const norm = (s) => String(s).toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{M}/gu, '');
function todasEntidades(N) { const out = []; for (let i = 1; i < 1e6; i++) { const id = 'ent_' + String(i).padStart(5, '0'); const e = N.entidadePorId(id); if (!e) break; out.push(e); } return out; }
export function verificarVinculos(N, frases, { presentes = [], lugar = null, vocabularioDeObjetos = [] } = {}) {
  const ents = todasEntidades(N); const porNome = new Map(ents.map((e) => [norm(e.nome), e.id])); const erros = []; const vinculos = [];
  const doEvento = (id) => { const ev = N.eventoPorId(id); return ev ? Object.values(ev.papeis).filter((v) => typeof v === 'string' && v.startsWith('ent_')) : null; };
  const idDe = (x) => (x == null ? null : N.acharEntidade(x) ?? x);
  frases.forEach((f, i) => {
    const cam = `frases[${i}]`; const autorizadas = new Set(); const e = (codigo, msg) => erros.push({ frase: i, caminho: cam, codigo, mensagem: msg });
    if (!['fato', 'fala', 'interioridade', 'descricao'].includes(f.tipo)) { e('TIPO', `tipo desconhecido: ${f.tipo}`); return; }
    for (const id of f.eventos || []) { const ps = doEvento(id); if (!ps) e('ID_INEXISTENTE', `evento ${id} não existe`); else ps.forEach((p) => autorizadas.add(p)); }
    if (['fala', 'interioridade'].includes(f.tipo)) for (const id of f.sobre || []) { const ps = doEvento(id); if (!ps) e('ID_INEXISTENTE', `evento ${id} (conteúdo) não existe`); else ps.forEach((p) => autorizadas.add(p)); } /* conteúdo dito ou pensado: de que acontecimento se fala */
    if (f.tipo === 'fato' && !(f.eventos || []).length) e('SEM_FONTE', 'afirmação material sem evento de origem');
    if (f.tipo === 'fala') { if (!f.locutor) e('SEM_LOCUTOR', 'fala sem locutor'); else autorizadas.add(idDe(f.locutor)); if (!(f.eventos || []).length) e('SEM_FONTE', 'fala sem evento de fala'); }
    if (f.tipo === 'interioridade') { if (!f.focal) e('SEM_FOCAL', 'interioridade sem personagem focal'); else autorizadas.add(idDe(f.focal)); if (!(f.eventos || []).length && !f.crenca) e('SEM_FONTE', 'interioridade sem evento nem crença'); else if (f.crenca && !N.sabe(f.focal, f.crenca)) e('CRENCA_ALHEIA', `${f.focal} não tem a crença ${f.crenca}`); }
    if (f.tipo === 'descricao') { presentes.forEach((p) => autorizadas.add(idDe(p))); if (lugar) autorizadas.add(N.lugarId?.(lugar) ?? idDe(lugar)); }
    const t = ' ' + norm(f.texto) + ' ';
    for (const [nome, id] of porNome) if (new RegExp(`[^\\p{L}]${nome.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^\\p{L}]`, 'u').test(t) && !autorizadas.has(id)) e('FORA_DO_ALCANCE', `"${nome}" aparece sem estar em evento citado, cena ou locutor`);
    for (const obj of vocabularioDeObjetos) if (new RegExp(`[^\\p{L}]${norm(obj)}[^\\p{L}]`, 'u').test(t) && !porNome.has(norm(obj))) e('OBJETO_ACIDENTAL', `"${obj}" não existe no mundo: a frase criaria o objeto`);
    vinculos.push({ frase: i, tipo: f.tipo, ids: [...(f.eventos || [])], entidades: [...autorizadas].filter(Boolean) });
  });
  return { ok: !erros.length, erros, vinculos };
}
