/**
 * Motor narrativo — MN-Q04: reação, emoção, humor, estado persistente e traço duradouro num só personagem.
 * Por cima das quatro escalas de P05-D (criarEmocional), acrescenta:
 *  - gatilhos: uma emoção forte fica associada a coisas concretas (o violino do pai); reencontrar uma delas reativa
 *    parte da emoção, menos quanto mais tempo ficcional passou (meia-vida da lembrança, em capítulos);
 *  - mascaramento social: em público, a emoção mostrada é a sentida reduzida pelo autocontrole e pela norma da cena;
 *    em privado, mostra-se o que se sente; a diferença fica registrada;
 *  - traço duradouro: emoção muito forte entra na ficha (traumas) com o motivo, pelo caminho validado da ficha.
 * Toda reação devolve o porquê (gatilho, tempo passado, força). Estado só dentro da instância.
 */
import { criarEmocional } from './emocoes-multitemporais.js';

export function criarVidaEmocional(ficha, { meiaVidaLembranca = 30, limiarTrauma = 7 } = {}) {
  const autocontrole = (ficha.ler('autocontrole') ?? 50) / 100;
  const E = criarEmocional({ autocontrole, personalidade: { neuroticismo: (ficha.ler('temperamento')?.neuroticismo ?? 50) / 100 } }, { nome: ficha.id });
  const gatilhos = new Map(); const registro = [];
  function sentir(emocao, intensidade, cap, { gatilhos: gs = [], motivo = null } = {}) {
    const r = E.sentir(emocao, intensidade, cap, motivo);
    for (const g of gs) gatilhos.set(g, { emocao, forca: intensidade, cap, motivo });
    if (intensidade >= limiarTrauma && motivo && !(ficha.ler('traumas') || []).includes(motivo)) ficha.alterar('traumas', [...(ficha.ler('traumas') || []), motivo], `emoção ${emocao} ${intensidade} no capítulo ${cap}`);
    registro.push({ tipo: 'sentiu', emocao, intensidade, cap, motivo }); return r;
  }
  function encontrar(coisa, cap) {
    const g = gatilhos.get(coisa); if (!g) { registro.push({ tipo: 'sem gatilho', coisa, cap }); return null; }
    const passou = Math.max(0, cap - g.cap); const forca = +(g.forca * 0.6 * 0.5 ** (passou / meiaVidaLembranca)).toFixed(3);
    E.sentir(g.emocao, forca, cap, `lembrou: ${g.motivo || coisa}`); const r = { coisa, emocao: g.emocao, forca, passou, origem: g.motivo }; registro.push({ tipo: 'reativou', ...r }); return r;
  }
  function mostrar(cap, { publico = false, norma = 1 } = {}) {
    const sentida = E.ler(cap).emocao; const fator = publico ? Math.max(0, 1 - autocontrole * norma) : 1;
    const mostrada = Object.fromEntries(Object.entries(sentida).map(([k, v]) => [k, +(v * fator).toFixed(4)]));
    return { sentida, mostrada, mascarando: publico && fator < 1 ? Object.keys(sentida) : [], fator };
  }
  return { sentir, encontrar, mostrar, ler: (cap) => E.ler(cap), get registro() { return [...registro, ...E.registro]; } };
}
