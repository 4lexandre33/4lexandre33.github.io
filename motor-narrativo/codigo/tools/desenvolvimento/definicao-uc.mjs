/**
 * Programa UC (2026-12-30): universo coerente no motor procedural — atlas, rotas, presença, marcos, divergência, regras e verificador de coerência.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Universo-Coerente.json (gerada por tools/procedural/gerar-fonte-grafo-uc.mjs).
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_UC = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Universo-Coerente.json', 'utf8'));
export const PREFIXO_UC = 'UC-';
export const SITUACAO_UC = {
  A01: "docs/desenvolvimento/ANALISE_COERENCIA_UNIVERSO.md, gerado por tools/procedural/relatorios-uc.mjs: recursos usados (base canônica, estadoNoPonto, entradas, causas, sistemas e regras, validarFranquia, motor procedural) e lacunas medidas contra o ponto de partida guardado em fontes/uc-ponto-de-partida.json (18 lugares, 3 com mar, nenhuma rota, 1 personagem com origem)",
  B01: "canone/lotes/one-piece.py: quatro mares, Red Line, Grand Line com Paraíso e Novo Mundo, Calm Belt, Reino de Goa e as ilhas do East Blue (temporada 1) e da Grand Line (ordem dos arcos da obra), cada uma dentro do seu mar e com fonte",
  B02: "campo liga (ligação de navegação entre vizinhos da ordem canônica); os quatro mares só ligam à Reverse Mountain; validarFranquia confere liga (canone-base.js)",
  B03: "eventos com lugar de ilha: Zoro na cidade da base da Marinha, Usopp na Vila Syrup, Mihawk no Baratie, os irmãos no Reino de Goa e três novos (Buggy em Orange Town, Sanji e Zeff no Baratie, Smoker e Tashigi em Loguetown), com a fonte da temporada 1 e da página de Luffy",
  B04: "tools/procedural/gerar-universos-site.mjs gera engine/src/dados/universo-<id>.js (One Piece, Naruto, Jujutsu Kaisen, Bleach; cada um abaixo de 60 KB, só personagens que aparecem nos eventos) e o índice universos-procedurais.js",
  C01: "procedural/universo.js prepararUniverso: entrada → ponto de corte (estadoNoPonto), modo, era e lugar inicial (uma ilha dentro da região do corte); transmigração usa o corpo do personagem como protagonista",
  C02: "atlasDe: camadas (dentro), zona (mar ou metade da Grand Line), rota por busca em largura nas ligações; sem rotas na base, a ordem dos acontecimentos vira caminho; itinerário comprimido que mantém as passagens obrigatórias",
  C03: "posição de cada personagem pelo acontecimento do cânone mais próximo do corte; elenco com quem está no começo, um nome de cada parada (sem vilões) e o antagonista vivo do arco, no lugar dele",
  C04: "invalidarMarcos: o marco da divergência e todo marco que depende dele pelas causas; o rastro guarda os invalidados de cada bloco",
  C05: "valoresDoUniverso: {noticia} só com acontecimentos de antes do corte e de outro lugar; {marco} com o próximo marco futuro válido da zona",
  C06: "restrições a partir dos sistemas e regras da franquia: com poder na ficha e regra de não nadar, nenhum bloco mostra o protagonista nadando ou mergulhando",
  C07: "VALORES_UNIVERSO (mundo, regiao, poder, org, marco, noticia, era, ameaca) aceitos por validarMovimento com universo; organização com artigo",
  D01: "escreverProcedural com opcoes.universo: elenco e lugares do cânone; sem universo a ficha continua mandando",
  D02: "transição avança um passo e não volta ao começo; na chegada, quem está no lugar é apresentado; antes do clímax a rota é percorrida até o lugar do antagonista",
  D03: "presença na vinculação (lugar atual ou região que o contém, companheiro de viagem ou aliado); antagonista longe entra por boato ou notícia",
  D04: "procedural/nucleos-universo.js: 57 núcleos em 26 funções, para qualquer franquia; peso 4 na escolha do núcleo",
  D05: "conferirBloco antes de aceitar o bloco: lugar fora do alcance, personagem fora de cena, regra do mundo, marco invalidado; o que entra por valor é menção; recusas no rastro (universo.recusas)",
  D06: "preencherMovimento contrai a preposição antes de valor com artigo dentro do movimento; montarBloco e contarBlocos usam a mesma função, e a soma das palavras continua exata",
  E01: "index-mn.js exporta a API; tools/procedural/escrever.mjs --franquia --entrada --alvo --poder --auditar; painel do site com universo, entrada, arco, nome, gênero e poder, conferido no Chrome; testar-site com 3 IDÊNTICA",
  F01: "COERENCIA_UNIVERSO.md: 300 histórias de One Piece, nenhuma com erro nem violação na auditoria independente, todas chegam ao destino",
  F02: "Naruto, Jujutsu Kaisen e Bleach (60 cada no relatório, 40 no teste) sem erro nem violação, com caminho pela ordem dos acontecimentos",
  F03: "COMPARACAO_UNIVERSO.md com as réguas com e sem universo; sem viajante, os hashes do texto são os da v5.99.0 (fontes/uc-ab-antes.json); com viajante, só as contrações e o que elas mexem na escolha das camadas",
  F04: "manual e relatório final pelos dados; pilotos e escritor anterior com os mesmos hashes; 23 de 23 tarefas",
};
const ARQ_TESTE = { A: 'analise', B: 'dados', C: 'universo', D: 'planejador', E: 'integracao', F: 'verificacao' };
const DOD = 'Definição de concluído: teste positivo e negativo, nada mudado no escritor anterior, textos de controle do piloto e do escritor anterior inalterados';
export function tarefasUC() {
  const por = new Map(FONTE_UC.tarefas.map((t) => [t.id, t]));
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const n = 1 + Math.max(0, ...por.get(id).dependencias.map(niv)); nivel.set(id, n); return n; };
  return FONTE_UC.tarefas.map((t) => {
    const f = FONTE_UC.fases[t.fase]; const idp = PREFIXO_UC + t.id;
    return {
      id: idp, programa: 'UC', refPrompt: t.id, fase: PREFIXO_UC + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_UC + d),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/uc/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : /^procedural\//.test(a) ? 'engine/src/' + a : a)),
      riscos: [t.fase === 'E' ? 'pode mexer no site: o teste do site precisa continuar idêntico' : 'texto do bloco fora da faixa ou incoerente com o estado: validador, testes em massa e rastro'],
      migracao: null, rollback: 'reverter o commit; sem a opção universo o motor procedural segue lendo só a ficha',
      estimativaComplexidade: t.fase === 'C' || t.fase === 'D' ? 4 : 3,
      notas: SITUACAO_UC[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosUC(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_UC.fases)) R.push({ id: 'REQ-UC-' + f, origem: 'pedido do dono 2026-12-30 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_UC + f).map((t) => t.id), obrigatorio: true });
  const rig = [
    ['Fanfic de reencarnação feita pelo motor procedural com plot, arcos, blocos e variáveis do cânone, sem IA externa', ['C01', 'D01', 'D04', 'E01']],
    ['Coerência de lugar: nada de ilha de outro mar enquanto o personagem está num mar', ['B01', 'B02', 'C02', 'D02', 'F01']],
    ['Coerência de personagens, tempo, conhecimento e regras', ['B03', 'C03', 'C04', 'C05', 'C06', 'D03', 'D05']],
    ['Usar todos os recursos da aplicação e analisar como ter o máximo de coerência', ['A01', 'F02', 'F03']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-UC-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-30 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_UC + x), obrigatorio: true }));
  return R;
}
