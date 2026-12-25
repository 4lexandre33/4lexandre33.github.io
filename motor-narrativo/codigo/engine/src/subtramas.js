/**
 * Motor narrativo — MN-F08: subtramas, elencos, reencontros e sincronização temporal. Cada subtrama tem elenco e um
 * relógio próprio que nunca fica atrás do relógio principal quando é retomada (sincronização). Quem sai de cena continua
 * vivendo pelos níveis de detalhe (MN-O05): envelhece, cumpre a agenda e aplica os efeitos. No reencontro, o estado de
 * quem volta é o que a ausência produziu, e `conferirReencontro` recusa a cena que o descreva como era antes
 * (idade, lugar, estado) — o reencontro respeita agenda e idade.
 */
import { criarNiveisDeDetalhe } from './niveis-detalhe.js';
export function criarSubtramas() {
  const D = criarNiveisDeDetalhe(); const S = new Map(); const saida = new Map(); let principal = 0;
  return {
    personagem: (id, dados) => D.criar(id, dados),
    subtrama(id, { elenco }) { S.set(id, { id, elenco, relogio: principal, ativa: true }); },
    avancarPrincipal(cap) { principal = cap; D.avancarAte(cap); },
    sair(id, cap) { D.mudar(id, 1, cap); saida.set(id, cap); },
    voltar(id, cap) { this.avancarPrincipal(cap); const v = D.mudar(id, 5, cap); const desde = saida.get(id); saida.delete(id); return { ...v, ausente: cap - desde }; },
    retomarSubtrama(id) { const s = S.get(id); const atras = principal - s.relogio; s.relogio = principal; return { id, sincronizada: true, avancouCapitulos: atras }; },
    conferirReencontro(id, descricao) { const v = D.ver(id); const erros = [];
      if (descricao.idade != null && Math.floor(descricao.idade) !== Math.floor(v.idade)) erros.push(`idade: a cena diz ${descricao.idade}, ${id} tem ${Math.floor(v.idade)}`);
      if (descricao.local && descricao.local !== v.local) erros.push(`lugar: a cena diz ${descricao.local}, ${id} está em ${v.local}`);
      for (const [k, x] of Object.entries(descricao.estado || {})) if ((v.estado[k] ?? 0) !== x) erros.push(`${k}: a cena diz ${x}, o estado é ${v.estado[k] ?? 0}`);
      return erros; },
    ver: (id) => D.ver(id),
  };
}
