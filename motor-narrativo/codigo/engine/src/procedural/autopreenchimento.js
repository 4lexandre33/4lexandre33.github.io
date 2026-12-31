/**
 * Motor procedural — VA-C01..C05: autopreenchimento. O que a ficha não diz, a aplicação preenche sozinha, sem IA externa:
 * elenco com nomes da ambientação, lugares pelo papel que têm na história, objeto central, entidades coerentes com os lugares
 * e com a ambientação, e valores (aposta, motivo, perigo…) escolhidos entre variantes que fazem sentido para o estado.
 * Determinístico: a mesma semente dá a mesma ficha; a probabilidade só escolhe entre opções que já passaram pelos filtros.
 * Nada aqui é de uma obra. Sem estado de módulo.
 */
import { AMBIENTACOES, ambientacaoDe } from './ambientacoes.js';
import { gerarNome } from '../criatividade.js';

const rndDe = (semente) => { let h = 0x811c9dc5; for (const ch of String(semente)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } let a = h || 1; return () => { a = (Math.imul(a ^ (a >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; a ^= a >>> 12; return (a >>> 0) / 4294967296; }; };
const pegar = (l, rnd) => l[Math.floor(rnd() * l.length)];
const embaralhar = (l, rnd) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** nome gerado não pode ser palavra do dicionário ("Cama") nem repetir sílaba ("Monmonina") */
const PALAVRAS_COMUNS = new Set('cama casa mala sala lama rato gato mato pato vela tela mesa lata data nata cara vara rosa sono ano mano dona lona tona mina sina rima lima cima vida lida ida ela elas ele eles mar dar lar par por cor dor amor ramo remo rumo sapo sopa soma toma tema lado dado nado fada nada cada roda moda lona sala vila lua rua sua tua mia dia tia via ria rio tio fio pio rei lei mel fel sal mal cal tal qual oral moral real areia teia meia dama fama lama gema rede sede vede vale male tale salada lagos'.split(' '));
const ehPalavra = (w) => /(..+)\1/.test(w) || /([bcdfghjklmnpqtvwxz])\1/.test(w) || PALAVRAS_COMUNS.has(w); /* lista fixa: o resultado não depende de dicionário carregado */
const vazio = (x) => x == null || (Array.isArray(x) ? !x.filter((p) => (typeof p === 'string' ? p.trim() : p && String(p.nome || '').trim())).length : !String(x).trim());

/** VA-C04: palavras fora da época. medieval herda a lista do mundo (mundo.js L4) e acrescenta a técnica moderna e futurista. */
export const ANACRONISMOS_VA = Object.freeze({
  medieval: /\b(celular|carro|ônibus|trem|semáforo|e-?mails?|letreiro|poste|motos?|asfalto|relógio de pulso|televisão|computador|plástico|elevador|fotografias?|fotos?|holograma|tablet|pen drive|chip|plasma|nave|androides?|café da esquina|calçada|telefone|garrafa térmica)\b/i,
  atual: /\b(holograma|plasma|androides?|ciborgues?|teletransporte|nave estelar|salto de fase|implante de reflexos|créditos orbitais)\b/i,
  futurista: null,
});
export const temAnacronismoVA = (texto, epoca) => !!ANACRONISMOS_VA[epoca]?.test(String(texto || ''));

/** Tons que combinam com cada ambientação (quando a ficha não diz o tom). */
const TONS_DA_AMBIENTACAO = { fantasia: ['aventura', 'drama', 'aventura', 'misterio'], moderno: ['drama', 'romance', 'misterio', 'comedia'], sobrenatural: ['terror', 'misterio', 'terror', 'drama'], ficcaoCientifica: ['aventura', 'misterio', 'drama', 'aventura'] };
const PAPEIS = ['protagonista', 'antagonista', 'aliado', 'mentor'];

function nomePessoa(A, genero, rnd, usados) {
  const prop = A.nomes.proprios?.[genero];
  if (prop?.length) { const livres = prop.filter((n) => !usados.has(n.toLowerCase())); if (livres.length) return pegar(livres, rnd); }
  return gerarNome({ silabas: A.nomes.silabas, finais: A.nomes[genero] }, { rnd, usados, ehPalavra }) || (genero === 'f' ? 'Ana' : 'Rui');
}
const nomeLugar = (A, rnd, usados) => gerarNome({ silabas: A.nomes.silabas, finais: [...A.nomes.m, ...A.nomes.f] }, { rnd, usados, ehPalavra }) || 'Alto';
const comN = (molde, A, rnd, usados) => (molde.includes('{N}') ? molde.replace('{N}', () => { const n = nomeLugar(A, rnd, usados); usados.add(n.toLowerCase()); return n; }) : molde);

/** VA-C02: a rota pelos papéis dos lugares — começa onde se vive, passa por travessia ou lugar selvagem, termina num lugar sagrado ou de poder. */
const ROTAS = [['habitado', 'passagem', 'selvagem', 'sagrado'], ['habitado', 'selvagem', 'sagrado'], ['habitado', 'passagem', 'habitado'], ['habitado', 'selvagem', 'passagem', 'habitado']];
function gerarLugares(A, rnd, usados) {
  const rota = pegar(ROTAS, rnd); const ja = new Set(); const out = [];
  for (const papel of rota) {
    const ops = A.lugares.filter((l) => l.papel === papel && !l.plural && !ja.has(l.molde)); const l = ops.length ? pegar(ops, rnd) : null;
    if (!l) continue; ja.add(l.molde); out.push({ nome: comN(l.molde, A, rnd, usados), papel });
  }
  return out;
}

/** VA-C03: entidades coerentes — criatura no lugar selvagem, entidade no sagrado, técnica só onde há poder, evento onde se vive. */
function gerarEntidades(A, { elenco, lugares, rnd, usados }) {
  const nomeDo = (papel) => elenco.find((p) => p.papel === papel)?.nome; const lugarDo = (papel) => lugares.find((l) => l.papel === papel)?.nome || null;
  const c = A.coisas; const pedidos = [];
  if (c.criatura?.length && lugarDo('selvagem')) pedidos.push({ tipo: 'criatura', nome: pegar(c.criatura, rnd), lugar: lugarDo('selvagem') });
  if (c.organizacao?.length) pedidos.push({ tipo: 'organizacao', nome: pegar(c.organizacao, rnd) });
  if (A.temPoder && c.entidade?.length) pedidos.push({ tipo: 'entidade', nome: pegar(c.entidade, rnd), lugar: lugarDo('sagrado') });
  if (A.temPoder && c.tecnica?.length && (nomeDo('mentor') || nomeDo('protagonista'))) pedidos.push({ tipo: 'tecnica', nome: pegar(c.tecnica, rnd), dono: nomeDo('mentor') || nomeDo('protagonista') });
  if (c.grupo?.length && nomeDo('aliado')) pedidos.push({ tipo: 'grupo', nome: pegar(c.grupo, rnd), lider: nomeDo('aliado') });
  if (c.evento?.length && lugarDo('habitado')) pedidos.push({ tipo: 'evento', nome: pegar(c.evento, rnd), lugar: lugarDo('habitado') });
  if (c.veiculo?.length && lugarDo('passagem')) pedidos.push({ tipo: 'veiculo', nome: pegar(c.veiculo, rnd), dono: nomeDo('aliado') || nomeDo('protagonista') });
  if (c.titulo?.length && nomeDo('mentor')) pedidos.push({ tipo: 'titulo', nome: pegar(c.titulo, rnd) });
  const n = Math.min(pedidos.length, 4 + Math.floor(rnd() * 3)); const escolhidos = [...pedidos.slice(0, 2), ...embaralhar(pedidos.slice(2), rnd)].slice(0, n);
  return escolhidos.map((e) => { const o = { ...e, nome: comN(e.nome, A, rnd, usados) }; for (const k of Object.keys(o)) if (o[k] == null) delete o[k]; if (o.tipo === 'especie') o.plural = true; return o; });
}

/**
 * VA-C01: preenche o que falta na ficha. Sem pedido, só age quando a ficha não tem elenco ou pede uma ambientação; com
 * `pedido` (opcoes.auto === true no planejador) preenche também a ficha parcial. Ficha completa, ou parcial sem pedido, volta
 * igual (o texto antigo não muda). `entidades: []` na ficha desliga as entidades automáticas.
 * Devolve { ficha, gerado } — gerado diz a ambientação, os campos que a aplicação preencheu e a procedência de cada um.
 */
export function gerarFichaAutomatica(ficha0 = {}, opcoes = {}) {
  const f = { ...(ficha0 || {}) }; const semente = String(f.semente ?? opcoes.semente ?? '1'); const rnd = rndDe('auto|' + semente);
  const faltam = ['personagens', 'lugares', 'objeto'].filter((k) => vazio(f[k]));
  const pediuAmbientacao = !!(f.ambientacao || opcoes.ambientacao);
  /* age sozinho quando não há elenco ou quando a ficha pede ambientação; com opcoes.pedido (auto: true) preenche também a ficha parcial */
  if (!pediuAmbientacao && (!faltam.length || (!opcoes.pedido && !faltam.includes('personagens')))) return { ficha: ficha0, gerado: null };
  if (opcoes.ambientacao && !f.ambientacao) f.ambientacao = opcoes.ambientacao;
  const amb0 = f.ambientacao ? ambientacaoDe(f, f.tom || 'aventura') : null;
  const procedencia = {};
  if (!f.tom) { f.tom = pegar(TONS_DA_AMBIENTACAO[amb0 || 'fantasia'], rnd); procedencia.tom = 'aplicação'; } else procedencia.tom = 'ficha';
  const amb = amb0 || ambientacaoDe(f, f.tom); const A = AMBIENTACOES[amb];
  const usados = new Set((Array.isArray(f.personagens) ? f.personagens : []).map((p) => String(p?.nome || '').toLowerCase()));
  if (vazio(f.personagens)) {
    f.personagens = PAPEIS.map((papel) => { const genero = rnd() < 0.5 ? 'f' : 'm'; const nome = nomePessoa(A, genero, rnd, usados); usados.add(nome.toLowerCase()); return { nome, genero, papel }; });
    procedencia.personagens = 'aplicação';
  } else procedencia.personagens = 'ficha';
  let lugaresGerados = null;
  if (vazio(f.lugares)) { lugaresGerados = gerarLugares(A, rnd, usados); f.lugares = lugaresGerados.map((l) => l.nome); procedencia.lugares = 'aplicação'; } else procedencia.lugares = 'ficha';
  if (vazio(f.objeto)) { f.objeto = comN(pegar(A.coisas.objeto, rnd), A, rnd, usados); procedencia.objeto = 'aplicação'; } else procedencia.objeto = 'ficha';
  if (f.entidades === undefined && opcoes.entidades === undefined && lugaresGerados) {
    const dono = f.personagens.find((p) => p.papel === 'antagonista')?.nome; /* VA-C03: o objeto central também é entidade, e {X} das funções de entidade é ele */
    f.entidades = [{ tipo: 'objeto', nome: f.objeto, ...(dono ? { dono } : { lugar: lugaresGerados.at(-1)?.nome }), central: true }, ...gerarEntidades(A, { elenco: f.personagens, lugares: lugaresGerados, rnd, usados })].map((e) => ({ ...e, origem: 'gerado' })); procedencia.entidades = 'aplicação';
  } else procedencia.entidades = 'ficha';
  f.ambientacao = amb;
  return { ficha: Object.freeze(f), gerado: Object.freeze({ ambientacao: amb, epoca: A.epoca, campos: Object.keys(procedencia).filter((k) => procedencia[k] === 'aplicação'), procedencia, papeisDosLugares: lugaresGerados?.map((l) => l.papel) || null }) };
}

/**
 * VA-C02: variantes de valores. Cada opção diz o que exige (um antagonista vivo, um aliado, um lugar onde se vive);
 * a escolha é pela semente da história (a mesma em todos os blocos) entre as que passam. A primeira de cada lista é a antiga.
 */
const VARIANTES = {
  aposta: {
    aventura: [['o futuro {Ld}'], ['a liberdade de quem vive {Ln}', 'habitado'], ['a última chance de voltar para casa'], ['a promessa feita a {C}', 'aliado']],
    drama: [['tudo o que ainda prende {A} às pessoas que ama'], ['o lugar de {A} na própria família'], ['a confiança de {C}', 'aliado']],
    terror: [['a vida de quem ainda resta {Ln}', 'habitado'], ['a própria sanidade de {A}'], ['a vida de {C}', 'aliado']],
    romance: [['a única chance de não perder quem importa'], ['o que {A} sentia por {C}', 'aliado'], ['a coragem de dizer a verdade']],
    misterio: [['a verdade sobre o que aconteceu'], ['o nome de quem foi acusado sem culpa'], ['a segurança de {C}', 'aliado']],
    comedia: [['o pouco de dignidade que ainda restava'], ['a reputação de {A} {Ln}', 'habitado'], ['uma aposta boba feita com {C}', 'aliado']],
  },
  motivo: {
    aventura: [['porque ninguém mais teria coragem de ir'], ['porque {B} não ia parar sozinho', 'antagonista'], ['porque devia isso a {O}', 'mentor']],
    drama: [['porque uma promessa antiga pesa mais do que o medo'], ['porque não queria repetir o erro de antes'], ['porque {O} contava com isso', 'mentor']],
    terror: [['porque fugir já não adianta'], ['porque a coisa já sabia o nome de {A}'], ['porque {C} não voltou', 'aliado']],
    romance: [['porque não suporta a ideia de perder quem ama'], ['porque o coração já tinha decidido'], ['porque {C} merecia a verdade', 'aliado']],
    misterio: [['porque não consegue deixar uma pergunta sem resposta'], ['porque as peças não fechavam'], ['porque {B} sabia demais', 'antagonista']],
    comedia: [['porque, sinceramente, ninguém mais se ofereceu'], ['porque perdeu no par ou ímpar'], ['porque {C} insistiu muito', 'aliado']],
  },
  perigo: {
    aventura: [['uma armadilha que ninguém tinha previsto'], ['os homens de {B} no caminho', 'antagonista'], ['uma tempestade fora de hora']],
    drama: [['uma verdade que ninguém queria dizer em voz alta'], ['uma briga que podia não ter volta'], ['o orgulho de {A}']],
    terror: [['alguma coisa que não devia existir'], ['passos que não eram de ninguém'], ['o que {B} tinha acordado', 'antagonista']],
    romance: [['o medo de dizer em voz alta o que sentia'], ['um mal-entendido que crescia a cada dia'], ['a distância entre os dois']],
    misterio: [['alguém que sabia mais do que devia'], ['uma pista falsa bem plantada'], ['o silêncio de {B}', 'antagonista']],
    comedia: [['uma sequência de azares quase cômica'], ['um plano bom demais para dar certo'], ['a língua solta de {C}', 'aliado']],
  },
};
/** Variantes que dependem do estado das entidades e do objeto (VA-C01): só entram quando o estado as permite. */
const DO_ESTADO = {
  perigo: [['{K} que rondava {Ld}', 'criatura'], ['a gente de {R}, que já procurava {A}', 'organizacao'], ['o preço do pacto feito com {N}', 'pacto'], ['{N}, que despertava aos poucos', 'entidade']],
  aposta: [['{X}, antes que caísse nas mãos erradas', 'objetoComAlguem'], ['achar {X} antes que alguém achasse primeiro', 'objetoPerdido'], ['consertar {X} enquanto ainda havia tempo', 'objetoQuebrado']],
};
/**
 * Valores coerentes para o estado. `dados` = { tom, A, B?, C?, O?, Ln, Ld, papelLugar, X?, objeto?: 'comAlguem'|'perdido'|'quebrado',
 * K? (criatura hostil por perto), R? (organização ativa), N? (entidade manifesta), pacto? (nome da entidade do pacto) }.
 * Devolve aposta, motivo e perigo. A escolha é pela semente da história, depois do filtro.
 */
export function valoresCoerentes(dados, semente) {
  const tem = { antagonista: !!dados.B, aliado: !!dados.C, mentor: !!dados.O, habitado: dados.papelLugar ? dados.papelLugar === 'habitado' : true,
    criatura: !!dados.K, organizacao: !!dados.R, entidade: !!dados.N && !dados.pacto, pacto: !!dados.pacto,
    objetoComAlguem: !!dados.X && dados.objeto === 'comAlguem', objetoPerdido: !!dados.X && dados.objeto === 'perdido', objetoQuebrado: !!dados.X && dados.objeto === 'quebrado' };
  const d = { ...dados, N: dados.pacto || dados.N };
  const out = {};
  for (const [chave, porTom] of Object.entries(VARIANTES)) {
    const ops = [...(porTom[dados.tom] || porTom.aventura), ...(DO_ESTADO[chave] || [])].filter(([, req]) => !req || tem[req]); const rnd = rndDe(`valor|${chave}|${semente}`);
    const [molde] = ops[Math.floor(rnd() * ops.length)];
    out[chave] = molde.replace(/\{(A|B|C|O|Ln|Ld|X|K|R|N)\}/g, (_, k) => d[k] || '');
  }
  return out;
}
/**
 * VA-C02 e VA-C05: confere os valores — nenhum vazio, nenhuma variável sobrando, nada fora da época, e nenhum valor citando
 * morto como vivo, ausente como presente, criatura domada como ameaça ou entidade selada como desperta.
 * `estado` = { epoca, mortos: [], ausentes: [], domadas: [], seladas: [], perdidos: [] } (nomes).
 */
const QUE_CITAM_ATIVOS = ['aposta', 'motivo', 'perigo', 'decisao'];
export function conferirValores(valores, estado = {}) {
  const prob = []; const cita = (v, n) => n && new RegExp(`(^|[^\\p{L}])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'u').test(v);
  for (const [k, v] of Object.entries(valores || {})) {
    if (typeof v !== 'string') continue;
    if (!v.trim()) prob.push(`${k}: vazio`); if (/\{[^}]*\}/.test(v)) prob.push(`${k}: variável sem preencher`);
    if (temAnacronismoVA(v, estado.epoca)) prob.push(`${k}: fora da época (${estado.epoca})`);
    if (!QUE_CITAM_ATIVOS.includes(k)) continue;
    for (const n of estado.mortos || []) if (cita(v, n)) prob.push(`${k}: cita ${n}, que morreu`);
    for (const n of estado.ausentes || []) if (cita(v, n)) prob.push(`${k}: cita ${n}, que não está em cena`);
    if (k === 'perigo') for (const n of estado.domadas || []) if (cita(v, n)) prob.push(`${k}: trata ${n}, domada, como ameaça`);
    if (k === 'perigo') for (const n of estado.seladas || []) if (cita(v, n)) prob.push(`${k}: trata ${n}, selada, como desperta`);
    if (/mãos erradas/.test(v)) for (const n of estado.perdidos || []) if (cita(v, n)) prob.push(`${k}: trata ${n}, perdido, como em mãos`);
  }
  return prob;
}
