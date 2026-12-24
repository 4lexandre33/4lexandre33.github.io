/**
 * Motor narrativo — MN-M05: memória em quatro níveis. Trabalho (a cena: o que está sendo usado agora), ativa (cache
 * limitado de consultas recentes), histórica (o diário em disco, autoridade do que aconteceu) e permanente (o pacote do
 * universo: regras, cânone, vocabulário, que não mudam com a história). Uma consulta obrigatória sempre pode descer até a
 * histórica: esvaziar trabalho e ativa muda só de onde a resposta veio (nivel), nunca a resposta nem a fonte (IDs dos
 * eventos). Cada instância vive dentro de quem a cria.
 */
export const NIVEIS_MEMORIA = Object.freeze(['trabalho', 'ativa', 'historica', 'permanente']);
export function criarMemoriaNiveis({ diario, obra, ramo = 'principal', permanente = {}, limiteAtiva = 256 } = {}) {
  if (!diario) throw new Error('memória em níveis: informe o diário (memória histórica)');
  const trabalho = new Map(); const ativa = new Map(); const st = { trabalho: 0, ativa: 0, historica: 0, permanente: 0, expulsoes: 0 };
  const lembrar = (k, v) => { ativa.delete(k); ativa.set(k, v); while (ativa.size > limiteAtiva) { ativa.delete(ativa.keys().next().value); st.expulsoes++; } };
  /** consulta obrigatória por termo do índice (ex.: 'ent:…', 'fato:…', 'posse:…'): devolve { eventos, fonte, nivel } */
  async function consultar(termo) {
    const k = 'termo:' + termo;
    if (trabalho.has(k)) { st.trabalho++; return { ...trabalho.get(k), nivel: 'trabalho' }; }
    if (ativa.has(k)) { st.ativa++; const v = ativa.get(k); lembrar(k, v); return { ...v, nivel: 'ativa' }; }
    st.historica++; const evs = await diario.porTermo(obra, ramo, termo); const v = { termo, eventos: evs.map((e) => e.id), fonte: evs.map((e) => ({ id: e.id, pos: e.pos })) };
    lembrar(k, v); return { ...v, nivel: 'historica' };
  }
  /** fato permanente do universo (regra, cânone): nunca vai para o diário nem é expulso */
  function permanenteDe(caminho) { st.permanente++; const v = caminho.split('.').reduce((o, p) => (o == null ? o : o[p]), permanente); return { valor: v === undefined ? null : JSON.parse(JSON.stringify(v)), fonte: 'pacote:' + caminho, nivel: 'permanente' }; }
  return {
    consultar, permanenteDe,
    /** traz para a cena (memória de trabalho) o resultado de uma consulta */
    async trazerParaCena(termo) { const r = await consultar(termo); const { nivel, ...v } = r; trabalho.set('termo:' + termo, v); return r; },
    fecharCena() { trabalho.clear(); },
    expulsarTudo() { st.expulsoes += trabalho.size + ativa.size; trabalho.clear(); ativa.clear(); },
    estatisticas: () => ({ ...st, trabalho0: trabalho.size, ativa0: ativa.size }),
  };
}
