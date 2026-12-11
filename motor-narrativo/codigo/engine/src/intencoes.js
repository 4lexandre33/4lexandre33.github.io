/**
 * Motor narrativo — v1.8 · Leitor de intenções (objetivos em qualquer texto).
 *
 * Acha marcas de intenção (querer, precisar, decidir, resolver, prometer, jurar, planejar, tentar,
 * pretender) com o verbo que vem depois, e marcas de desfecho (conseguiu, enfim, cumpriu, falhou,
 * desistiu, adiou, mudou de ideia, já não havia como…). Liga cada desfecho à intenção aberta mais
 * recente com o mesmo objeto (palavras em comum) ou o mesmo dono. Relata: abertos, resolvidos
 * (por estado) e "sem desfecho explícito" (o objeto some do texto sem marca de fim — prosa humana
 * muitas vezes resolve sem dizer "conseguiu"; o leitor não afirma que foi esquecido).
 */
import { frasesDe } from './qualidade.js';

const VAZIAS = new Set('a o as os um uma de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se como quando já não mais muito tão ele ela eles elas seu sua dele dela isso isto era foi ser estava tinha havia ao à às aos me te lhe nos'.split(' '));
const INTENCAO = /(?<![\p{L}])(quer(?:ia|o|em)?|precis(?:a|ava|o|am)|decidiu|decidi|resolveu|prometeu|prometo|jurou|juro|planejava|pretendia|tentou|tentaria|tentava|queria muito)\s+(?:que\s+)?((?:se\s+)?\p{L}+(?:ar|er|ir|ôr|or))(?![\p{L}])([^.;!?]{0,70})/gu;
const DESFECHOS = [
  [/(?<![\p{L}])(conseguiu|enfim|finalmente|cumpriu|estava feito|tinha conseguido|realizou)(?![\p{L}])/u, 'concluído'],
  [/(?<![\p{L}])(não conseguiu|falhou|fracassou|não deu|perdeu a chance|venceu sem ser cumprida)(?![\p{L}])/u, 'frustrado'],
  [/(?<![\p{L}])(desistiu|abriu mão|largou de vez)(?![\p{L}])/u, 'abandonado'],
  [/(?<![\p{L}])(adiou|deixou para depois|teria de esperar|ficou para outra|por enquanto)(?![\p{L}])/u, 'suspenso'],
  [/(?<![\p{L}])(mudou de ideia|mudou de forma|já não bastava|deixou de ser o ponto)(?![\p{L}])/u, 'alterado'],
  [/(?<![\p{L}])(já não havia como|tornou-se impossível|ficou impossível)(?![\p{L}])/u, 'impossível'],
  [/(?<![\p{L}])(fez o que .{1,30} queria|chegou antes)(?![\p{L}])/u, 'cumprido por outro'],
];
const raiz = (w) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').slice(0, 5);
const chaves = (t) => [...new Set((t.toLowerCase().match(/\p{L}+/gu) || []).filter((w) => w.length > 3 && !VAZIAS.has(w)).map(raiz))];

/**
 * @param texto o texto
 * @param nomes nomes de personagens (para achar o dono); sem eles, usa a última palavra com maiúscula
 */
export function analisarIntencoes(texto, nomes = []) {
  const fs = frasesDe(texto);
  const nomesRe = nomes.length ? new RegExp(`(?<![\\p{L}])(${nomes.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}])`, 'u') : /(?<=\s|^)(\p{Lu}\p{Ll}{2,})(?![\p{L}])/u;
  const abertos = [], todos = [];
  let ultimoDono = null;
  fs.forEach((f, i) => {
    const dn = f.match(nomesRe); if (dn) ultimoDono = dn[1];
    // desfechos primeiro (a frase pode fechar uma intenção e abrir outra)
    for (const [re, estado] of DESFECHOS) {
      if (!re.test(f)) continue;
      const k = chaves(f);
      let alvo = null;
      for (let j = abertos.length - 1; j >= 0 && !alvo; j--) { const a = abertos[j]; if (i - a.frase > 400) break; if (a.chaves.some((x) => k.includes(x))) alvo = a; }
      if (!alvo) for (let j = abertos.length - 1; j >= 0 && !alvo; j--) { const a = abertos[j]; if (a.dono && dn && a.dono === dn[1] && i - a.frase < 40) alvo = a; }
      if (alvo) { alvo.estado = estado; alvo.desfecho = { frase: i, texto: f }; if (!['suspenso'].includes(estado)) abertos.splice(abertos.indexOf(alvo), 1); }
      break;
    }
    INTENCAO.lastIndex = 0;
    let m;
    while ((m = INTENCAO.exec(f))) {
      const dono = (f.slice(0, m.index).match(nomesRe) || [])[1] || ultimoDono;
      const objeto = (m[2] + m[3]).split(/\s[—–]\s/)[0].replace(/[,;:]\s*$/, '').trim();
      const it = { frase: i, dono, marca: m[1], objeto, chaves: chaves(objeto), estado: 'aberto', texto: f };
      if (!it.chaves.length) continue;
      todos.push(it); abertos.push(it);
    }
    // menção ao objeto mantém a intenção viva
    const kk = chaves(f);
    for (const a of abertos) if (a.frase < i && a.chaves.some((x) => kk.includes(x))) a.ultimaMencao = i;
  });
  const n = fs.length;
  for (const a of todos) if (a.estado === 'aberto' && n - (a.ultimaMencao ?? a.frase) > 60) a.estado = 'sem desfecho explícito';
  const por = {};
  for (const a of todos) por[a.estado] = (por[a.estado] || 0) + 1;
  return { total: todos.length, porEstado: por, resolvidos: todos.filter((a) => !['aberto', 'sem desfecho explícito'].includes(a.estado)).length, lista: todos.map(({ chaves: _, ...a }) => a) };
}
