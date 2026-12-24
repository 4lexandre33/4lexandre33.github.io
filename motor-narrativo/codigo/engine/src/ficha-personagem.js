/**
 * Motor narrativo — MN-O01: ficha formal do personagem (seção 9 do prompt). Vinte e cinco campos, com tipo e faixa;
 * uma classe (molde) gera instâncias com estado próprio. Toda mudança passa por `alterar`, que valida e registra o
 * motivo; `exportar`/`importarFicha` fazem a ida e volta em JSON. Duas instâncias da mesma classe nunca compartilham
 * objetos. Nada fica guardado no módulo.
 */
export const CAMPOS_FICHA_MN = Object.freeze({
  identidade: 'objeto', personalidade: 'tracos', temperamento: 'tracos', valores: 'tracos', necessidades: 'tracos', desejos: 'lista', objetivos: 'lista', intencoes: 'lista',
  crencas: 'lista', conhecimento: 'lista', memorias: 'lista', traumas: 'lista', medos: 'lista', preferencias: 'objeto', limitacoes: 'lista', habilidades: 'tracos', recursos: 'tracos',
  relacionamentos: 'objeto', reputacao: 'tracos', segredos: 'lista', estrategias: 'lista', expectativas: 'lista', conflitosInternos: 'lista', autocontrole: 'escala', experiencia: 'tracos',
});
const vazio = (t) => (t === 'lista' ? [] : t === 'escala' ? 50 : {});
function validarCampo(campo, v) {
  const t = CAMPOS_FICHA_MN[campo]; if (!t) return `campo desconhecido: ${campo}`;
  if (t === 'lista' && !Array.isArray(v)) return `${campo}: esperada lista`;
  if (t === 'escala' && !(typeof v === 'number' && v >= 0 && v <= 100)) return `${campo}: esperado número de 0 a 100`;
  if (t === 'tracos') { if (!v || typeof v !== 'object' || Array.isArray(v)) return `${campo}: esperado objeto de traços`; for (const [k, x] of Object.entries(v)) if (!(typeof x === 'number' && x >= 0 && x <= 100)) return `${campo}.${k}: esperado número de 0 a 100`; }
  if (t === 'objeto' && (!v || typeof v !== 'object' || Array.isArray(v))) return `${campo}: esperado objeto`;
  return null;
}
export function validarFichaMN(f) { const erros = []; if (!f?.id) erros.push('id obrigatório'); for (const c of Object.keys(f?.estado || {})) { const e = validarCampo(c, f.estado[c]); if (e) erros.push(e); } for (const c of Object.keys(CAMPOS_FICHA_MN)) if (!(c in (f?.estado || {}))) erros.push(`${c}: ausente`); return erros; }
/** classe (molde): valores padrão de uma categoria de personagem; instanciar dá uma ficha com estado independente */
export function criarClasseDePersonagem(nome, padrao = {}) {
  for (const [c, v] of Object.entries(padrao)) { const e = validarCampo(c, v); if (e) throw new Error(`classe ${nome}: ${e}`); }
  return { nome, instanciar(id, proprio = {}) { const estado = {}; for (const c of Object.keys(CAMPOS_FICHA_MN)) estado[c] = structuredClone(proprio[c] ?? padrao[c] ?? vazio(CAMPOS_FICHA_MN[c])); const f = { id, classe: nome, estado, historico: [] }; const erros = validarFichaMN(f); if (erros.length) throw new Error(`ficha ${id}: ${erros.join('; ')}`); return criarFichaViva(f); } };
}
function criarFichaViva(f) {
  return {
    get id() { return f.id; }, get classe() { return f.classe; }, ler: (campo) => structuredClone(f.estado[campo]),
    alterar(campo, valor, motivo) { if (!motivo) throw new Error('alterar a ficha exige o motivo (evento ou razão)'); const e = validarCampo(campo, valor); if (e) throw new Error(e); const antes = structuredClone(f.estado[campo]); f.estado[campo] = structuredClone(valor); f.historico.push({ campo, antes, depois: structuredClone(valor), motivo }); },
    historico: () => structuredClone(f.historico), exportar: () => structuredClone(f),
  };
}
export function importarFicha(dados) { const erros = validarFichaMN(dados); if (erros.length) throw new Error(`ficha inválida: ${erros.join('; ')}`); return criarFichaViva(structuredClone(dados)); }
