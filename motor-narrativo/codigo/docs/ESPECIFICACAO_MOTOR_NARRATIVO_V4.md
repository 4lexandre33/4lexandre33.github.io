Abaixo está um **prompt mestre completo para o Claude Code**, elaborado com base em toda a auditoria do Motor Narrativo v2.5.0. Ele inclui os problemas encontrados, as correções necessárias, a arquitetura proposta, os 46 sistemas e mecânicas, os algoritmos recomendados, a estratégia de implementação, os testes e os critérios de aceitação.

O prompt foi estruturado para que o Claude não se limite a sugerir melhorias ou criar módulos superficiais. Ele deverá analisar, implementar, integrar, testar e aperfeiçoar efetivamente o projeto, preservando o que já funciona.

# PROMPT MESTRE — REENGENHARIA, EVOLUÇÃO E APERFEIÇOAMENTO INTEGRAL DO MOTOR NARRATIVO

## 1. MISSÃO PRINCIPAL

Atue simultaneamente como arquiteto de software sênior, engenheiro de inteligência artificial simbólica, especialista em processamento de linguagem natural, linguista computacional, engenheiro de sistemas multiagentes, especialista em geração procedural, narratologista, escritor literário e engenheiro de qualidade de software.

Sua missão é analisar integralmente, corrigir, reorganizar, aperfeiçoar, expandir e evoluir o projeto Motor Narrativo v2.5.0.

O objetivo final é transformar o projeto em um motor narrativo universal, autônomo, inteligente, contextual, adaptativo, determinístico e probabilístico, capaz de produzir narrativas extensas com níveis elevados de:

- Coerência.
- Coesão.
- Continuidade.
- Consistência.
- Naturalidade linguística.
- Criatividade combinatória.
- Profundidade psicológica.
- Inteligência narrativa.
- Planejamento de curto, médio e longo prazo.
- Memória persistente.
- Causalidade.
- Desenvolvimento de personagens.
- Diálogos contextualizados.
- Fidelidade às regras dos universos.
- Capacidade de revisão e autocorreção.
- Capacidade de aprendizado por feedback.
- Autonomia na construção de histórias.

O objetivo é aproximar o comportamento do motor ao máximo possível de uma inteligência artificial generativa especializada em literatura, mesmo que seu funcionamento seja baseado exclusivamente em algoritmos, estruturas de dados, regras, probabilidades, mecanismos de busca, sistemas especialistas e inteligência artificial simbólica.

Não se trata simplesmente de aumentar a quantidade de frases disponíveis, acrescentar sinônimos, desenvolver mais templates ou produzir combinações aleatórias.

O objetivo é construir um sistema capaz de representar, simular, planejar, interpretar e narrar realidades fictícias.

O motor deve produzir literatura a partir de acontecimentos significativos, e não inventar acontecimentos apenas para preencher frases ou atingir uma quantidade de palavras.

---

## 2. RESTRIÇÕES FUNDAMENTAIS

Respeite obrigatoriamente os seguintes princípios:

1. O motor deve continuar funcionando sem depender de APIs externas de inteligência artificial.
2. Não utilizar LLMs como requisito de funcionamento.
3. Não depender de serviços pagos, chaves de API ou processamento remoto.
4. Preservar a capacidade de execução local e, sempre que possível, offline.
5. Manter a compatibilidade com a execução em navegadores.
6. Preservar o determinismo mediante sementes pseudoaleatórias.
7. Permitir geração probabilística controlada e reproduzível.
8. Priorizar JavaScript e tecnologias compatíveis com a arquitetura existente.
9. Preservar funcionalidades anteriores que estejam funcionando corretamente.
10. Evitar reescrever integralmente o projeto sem necessidade.
11. Reaproveitar os sistemas, catálogos, gramáticas, ontologias, bancos linguísticos e mecanismos já existentes.
12. Não substituir sistemas funcionais por implementações superficiais.
13. Não criar módulos vazios, placeholders, mocks ou funções que apenas simulem possuir inteligência.
14. Não considerar um sistema implementado somente porque existe um arquivo com seu nome.
15. Toda nova mecânica deve estar efetivamente integrada ao fluxo principal de geração.
16. Não adicionar complexidade arquitetural sem finalidade prática.
17. Garantir que o motor possa evoluir sem depender de um universo fictício específico.
18. Não sacrificar a coerência narrativa para atingir metas de quantidade de palavras.
19. Priorizar qualidade real do texto em vez de métricas artificiais.
20. Não alegar equivalência com um LLM sem evidências experimentais.

O determinismo deve significar que a mesma versão do motor, com os mesmos dados, configurações, estado inicial e semente, produz resultados reproduzíveis.

---

## 3. AUDITORIA INICIAL OBRIGATÓRIA

Antes de modificar o projeto:

- Leia integralmente a estrutura de arquivos.
- Examine o README e toda documentação existente.
- Analise o histórico de versões e changelogs.
- Analise os módulos da engine.
- Identifique dependências e responsabilidades.
- Mapeie os fluxos de execução.
- Identifique estados globais mutáveis.
- Identifique estruturas duplicadas.
- Identifique sistemas existentes que podem ser reaproveitados.
- Identifique funções que existem, mas não são efetivamente utilizadas.
- Identifique dados disponíveis que ainda não participam da geração.
- Analise catálogos, ontologias, léxicos e gramáticas.
- Execute os testes existentes.
- Gere narrativas utilizando diferentes sementes.
- Analise manualmente os textos produzidos.
- Registre uma linha de base de qualidade, desempenho e consumo de memória.
- Verifique o funcionamento em modo normal e modo leve.
- Identifique problemas de integração, arquitetura, lógica, gramática e narrativa.

Considere a auditoria anterior descrita neste documento como uma referência inicial, mas confirme as observações diretamente no código atual.

Caso algum problema já tenha sido corrigido, não reintroduza mudanças desnecessárias.

Produza um mapa arquitetural contendo:

- Módulos.
- Responsabilidades.
- Dependências.
- Dados recebidos.
- Dados produzidos.
- Efeitos colaterais.
- Sistemas ausentes.
- Sistemas parcialmente implementados.
- Sistemas duplicados.
- Pontos de integração.

Mantenha esse diagnóstico atualizado durante a implementação.

---

# PARTE I — CORREÇÃO DOS PROBLEMAS EXISTENTES

## 4. PROBLEMAS IDENTIFICADOS NA AUDITORIA DA VERSÃO 2.5.0

A auditoria anterior identificou aproximadamente 13.500 linhas de JavaScript nos principais módulos da engine, além de catálogos, bancos de dados linguísticos, ferramentas e interface.

Os principais módulos identificados incluem:

- obra.js
- prosa.js
- enredo.js
- saga.js
- mundo.js
- continuidade.js
- seres.js
- objetivos.js
- motivos.js
- afeto.js
- obstaculos.js
- rede.js
- metas.js
- tempo.js
- universos.js
- combinacoes.js
- correferencia.js
- qualidade.js
- eventos.js
- camadas.js

Esses módulos devem ser analisados individualmente e também como componentes de um sistema integrado.

### 4.1. Diálogos desconectados

Foi identificado o seguinte tipo de produção:

> Gojo queria passar um tempo com Shoko sem falar do clã, um passo a mais para aprender a confiar em alguém de novo.
>
> — Sabe a proposta do Geto? Continua de pé — falou Gojo.
>
> Megumi entrou e ficou por perto.
>
> — Pode ser. O que me preocupa é que ela continua de pé — devolveu Megumi.

O objetivo da cena era desenvolver a relação entre Gojo e Shoko, mas o diálogo passou para assuntos e personagens diferentes sem uma transição narrativa adequada.

Corrigir:

- Mudanças injustificadas de assunto.
- Respostas que não correspondem à fala anterior.
- Personagens que entram em cenas sem necessidade.
- Diálogos que não desenvolvem o objetivo narrativo.
- Falas semanticamente vazias.
- Repetição artificial de proposições.
- Ausência de encadeamento entre perguntas e respostas.

### 4.2. Descrições aleatórias e redundantes

Exemplo encontrado:

> Os gatos de rua corriam no fim do corredor, teimosamente; perto dali, a batida do portão vinha no corredor ao lado; os gatos de rua passavam num canto escuro, e a penumbra sobre a esteira se movia com o vento.

Corrigir:

- Descrições selecionadas sem relação com a situação.
- Repetições de elementos ambientais.
- Acúmulo de detalhes irrelevantes.
- Descrições que não possuem função narrativa.
- Combinações sensoriais incompatíveis.
- Excesso de frases descritivas utilizadas como preenchimento.

Toda descrição deve contribuir para pelo menos uma função relevante: atmosfera, localização, caracterização, ação, percepção, emoção, preparação narrativa, informação ou desenvolvimento temático.

### 4.3. Erros gramaticais

Exemplos identificados:

- A mansão quase nunca ficava vazio.
- O reflexo sobre o armário de metal ficou mais fraca.
- Gojo prometeu não usar o Vermelho dentro da escola (a Yaga).

Formas mais adequadas:

- A mansão quase nunca ficava vazia.
- O reflexo sobre o armário de metal ficou mais fraco.
- Gojo prometeu a Yaga que não usaria o Vermelho dentro da escola.

Corrigir profundamente:

- Concordância nominal.
- Concordância verbal.
- Gênero.
- Número.
- Pessoa gramatical.
- Regência verbal e nominal.
- Colocação pronominal.
- Pontuação.
- Tempos verbais.
- Modos verbais.
- Formação de orações.
- Uso de artigos e preposições.
- Contrações.
- Crase.
- Ambiguidade sintática.
- Construções artificiais.

### 4.4. Avaliação de qualidade artificialmente elevada

Durante uma execução com a semente `auditoria`, dois capítulos e meta de 1.000 palavras por capítulo, foram observados aproximadamente:

- Capítulo 1: 1.893 palavras.
- Capítulo 2: 2.077 palavras.
- Nota interna do capítulo 1: 96,9/100.
- Erros de forma detectados: zero.

Entretanto, o texto apresentava problemas evidentes de gramática, coesão, diálogo e relevância.

O sistema qualidade.js precisa ser reformulado para não confundir propriedades superficiais com qualidade literária real.

Não permitir que uma narrativa semanticamente incoerente obtenha uma avaliação elevada apenas porque possui diversidade lexical, pontuação adequada ou quantidade suficiente de palavras.

### 4.5. Estado global compartilhado entre obras

Foram identificadas estruturas semelhantes a:

```
const POSSE = { donos: null, quem: null };
const MUNDO = { W: null };
```

Em prosa.js.

Testes anteriores indicaram que:

- Execuções isoladas com a mesma semente eram reproduzíveis.
- Obras geradas de maneira intercalada apresentavam interferências.
- O segundo capítulo de uma obra podia mudar quando outra obra era gerada simultaneamente.

Eliminar estados globais mutáveis que possam contaminar instâncias.

Cada obra deve possuir:

- Contexto independente.
- Mundo independente.
- Memória independente.
- Gerador pseudoaleatório independente.
- Estado narrativo independente.
- Configuração independente.
- Planejador independente.
- Contexto linguístico independente.

Permitir compartilhamento apenas de recursos imutáveis ou caches comprovadamente seguros.

### 4.6. Alterações no mundo por candidatos rejeitados

Existem indícios de que a geração de candidatos em prosa.js pode alterar entidades, atributos, posses e outros componentes antes da aprovação definitiva da frase.

Implementar transações completas.

O fluxo deve ser:

1. Criar candidato.
2. Simular alterações em estado temporário.
3. Avaliar pré-condições.
4. Avaliar consequências.
5. Validar regras.
6. Validar consistência.
7. Avaliar qualidade.
8. Aprovar ou rejeitar.
9. Confirmar alterações somente após aprovação.
10. Descartar integralmente os efeitos do candidato rejeitado.

Utilizar mecanismos como:

- Transações.
- Rollback.
- Copy-on-write.
- Deltas de estado.
- Journaling.
- Snapshots.
- Estados imutáveis quando apropriado.

Um acontecimento rejeitado não pode alterar inventários, relacionamentos, emoções, memória, conhecimentos, estados físicos, cronologia ou qualquer outro elemento da obra confirmada.

### 4.7. Perda de estatísticas no modo leve

A auditoria anterior identificou aproximadamente:

- 251 frases na rede narrativa em modo normal.
- Apenas 13 frases contabilizadas em modo leve.
- Classificação indevida de 100% das funções narrativas como representação no modo leve.

Corrigir o descarte prematuro de metadados.

O modo leve deve reduzir consumo de memória sem alterar:

- Texto produzido.
- Decisões narrativas.
- Estado do mundo.
- Estatísticas agregadas.
- Continuidade.
- Resultados da avaliação.
- Reprodutibilidade.

### 4.8. Preenchimento artificial de capítulos

Identificar e eliminar laços de geração cuja principal finalidade seja produzir palavras até alcançar determinada meta.

A extensão de um capítulo deve decorrer de:

- Acontecimentos relevantes.
- Desenvolvimento de conflitos.
- Progressão dos personagens.
- Interações.
- Consequências.
- Revelações.
- Mudanças no mundo.
- Desenvolvimento emocional.
- Desenvolvimento temático.

Metas de palavras devem funcionar como preferências flexíveis, não como justificativa para gerar conteúdo vazio.

Caso falte desenvolvimento, o diretor narrativo deve decidir entre aprofundar uma cena, desenvolver outra situação relevante ou encerrar o capítulo.

### 4.9. Dependência excessiva de Jujutsu Kaisen

O núcleo atual contém referências específicas a Gojo, Shoko, Geto, Yaga, Seis Olhos, Infinito e outros elementos de Jujutsu Kaisen.

O arquivo universos.js precisa ser analisado e generalizado.

Remover gradualmente dependências específicas de conteúdo fictício do núcleo da engine.

A engine deve funcionar com universos originais, universos cadastrados pelo usuário e histórias multiversais.

### 4.10. Acoplamento excessivo

O arquivo obra.js possui aproximadamente 118 KB segundo a auditoria anterior.

Identificar responsabilidades excessivamente concentradas nesse módulo.

Separar progressivamente:

- Orquestração.
- Planejamento.
- Simulação.
- Memória.
- Geração semântica.
- Realização linguística.
- Avaliação.
- Persistência.
- Gerenciamento de capítulos.

Não dividir arquivos apenas para reduzir seu tamanho. A modularização deve estabelecer responsabilidades reais e contratos claros.

---

# PARTE II — NOVA ARQUITETURA FUNDAMENTAL

## 5. MUDANÇA DE PARADIGMA

O motor não deve funcionar prioritariamente desta maneira:

Tipo de cena → ação sorteada → template → frase → verificação superficial.

A arquitetura desejada deve funcionar assim:

1. Interpretar o estado atual do mundo.
2. Recuperar memórias relevantes.
3. Identificar agentes, objetivos e conflitos.
4. Verificar acontecimentos pendentes.
5. Planejar alternativas narrativas.
6. Simular ações e consequências.
7. Selecionar acontecimentos relevantes.
8. Construir uma representação semântica.
9. Planejar a apresentação da informação.
10. Definir perspectiva, ritmo e estilo.
11. Construir parágrafos e orações.
12. Realizar linguisticamente o conteúdo.
13. Avaliar coerência, consistência e naturalidade.
14. Revisar e corrigir.
15. Confirmar os acontecimentos.
16. Atualizar a memória e o estado do mundo.
17. Avançar a narrativa.

A geração linguística deve representar os acontecimentos planejados, e não ser a principal responsável por inventar o estado do mundo.

Separar explicitamente:

- A realidade fictícia.
- A percepção dos personagens.
- As decisões dos personagens.
- Os acontecimentos.
- O planejamento narrativo.
- O conhecimento do leitor.
- A forma textual utilizada para representar tudo isso.

---

# PARTE III — SISTEMAS DE INTELIGÊNCIA SEMÂNTICA E SIMULAÇÃO

## 6. REPRESENTAÇÃO SEMÂNTICA INTERMEDIÁRIA

Criar uma representação semântica narrativa universal, independente da linguagem textual.

Toda ação, acontecimento, pensamento, percepção, intenção, diálogo ou mudança de estado relevante deve possuir uma representação estruturada.

Exemplo conceitual:

```
{
  id: "evento_000192",
  tipo: "transferir_objeto",
  agente: "gojo",
  destinatario: "shoko",
  objeto: "artefato_031",
  intencao: "demonstrar_confianca",
  precondicoes: [
    {
      tipo: "possui",
      sujeito: "gojo",
      objeto: "artefato_031"
    }
  ],
  efeitos: [
    {
      tipo: "transferir_posse",
      objeto: "artefato_031",
      destino: "shoko"
    }
  ],
  causas: ["promessa_00018"],
  testemunhas: ["gojo", "shoko"],
  local: "sala_001",
  instante: 12040
}
```

Utilizar estruturas declarativas, evitando executar expressões arbitrárias armazenadas como strings.

Acrescentar:

- Frames semânticos.
- Proposições.
- Predicados.
- Argumentos.
- Papéis temáticos.
- Agentes.
- Pacientes.
- Instrumentos.
- Destinatários.
- Beneficiários.
- Causas.
- Finalidades.
- Condições.
- Efeitos.
- Modalidades.
- Negação.
- Possibilidade.
- Obrigação.
- Desejo.
- Intenção.
- Crença.
- Evidência.
- Incerteza.

Uma mesma representação semântica deve poder produzir diversas realizações linguísticas sem modificar seu significado.

## 7. GRAFO DE CONHECIMENTO

Implementar um grafo narrativo e semântico integrado.

Representar:

- Personagens.
- Objetos.
- Criaturas.
- Lugares.
- Organizações.
- Universos.
- Poderes.
- Habilidades.
- Acontecimentos.
- Conhecimentos.
- Segredos.
- Promessas.
- Objetivos.
- Conflitos.
- Relacionamentos.
- Leis.
- Recursos.
- Conceitos.

As relações devem possuir:

- ID.
- Sujeito.
- Predicado.
- Objeto.
- Origem.
- Evidências.
- Instante inicial.
- Instante final.
- Validade temporal.
- Confiança.
- Contexto.
- Histórico.
- Agentes autorizados a conhecer a relação.

O motor deve conseguir consultar, por algoritmos, informações como:

- Quem possui determinado objeto?
- Quem conhece determinado segredo?
- Por que dois personagens são inimigos?
- Onde determinado personagem estava em um momento anterior?
- Qual acontecimento provocou determinada consequência?
- Quais promessas continuam pendentes?
- Quais acontecimentos dependem de determinada informação?

Utilizar índices eficientes para entidades, relações, tempo, universo e causalidade.

## 8. EVENT SOURCING E HISTÓRICO IMUTÁVEL

Implementar um registro persistente de acontecimentos confirmados.

O estado atual deve poder ser reconstruído a partir de acontecimentos anteriores e snapshots.

Permitir:

- Reconstrução histórica.
- Auditoria narrativa.
- Flashbacks.
- Recuperação de estados anteriores.
- Comparação de estados.
- Depuração.
- Reescrita controlada.
- Ramificações narrativas.
- Continuação de obras.
- Identificação da origem de alterações.

O registro de acontecimentos deve constituir uma fonte autoritativa da realidade narrativa.

Índices, projeções e caches devem ser derivados de forma consistente.

Quando capítulos forem reescritos, criar mecanismos de revisão, ramificação ou substituição controlada do histórico, preservando a integridade das dependências.

## 9. MOTOR UNIVERSAL DE REGRAS

Expandir os sistemas existentes de seres, ontologias, ações e efeitos.

Representar regras relativas a:

- Física.
- Biologia.
- Anatomia.
- Saúde.
- Ferimentos.
- Morte.
- Envelhecimento.
- Alimentação.
- Sono.
- Percepção.
- Movimento.
- Espaço.
- Magia.
- Energia.
- Poderes.
- Tecnologia.
- Fabricação.
- Economia.
- Propriedade.
- Comércio.
- Política.
- Sociedade.
- Autoridade.
- Cultura.
- Religião fictícia.
- Aprendizado.
- Cosmologia.
- Viagens dimensionais.
- Sistemas de progressão.

Cada ação deve possuir pré-condições, custos, duração, requisitos, efeitos, riscos, probabilidades e consequências.

Implementar níveis de simulação configuráveis.

Não é necessário simular toda a física real. Simular apenas o nível de detalhe necessário para preservar a plausibilidade narrativa.

## 10. IDENTIDADE ÚNICA DE ENTIDADES

Toda entidade deve possuir um ID estável e independente de seu nome.

Distinguir:

- Classe.
- Tipo.
- Protótipo.
- Instância.
- Nome.
- Apelido.
- Identidade.
- Versão temporal.
- Universo de origem.
- Universo atual.

Permitir que diversos objetos tenham o mesmo nome sem serem confundidos.

O mesmo princípio deve valer para clones, personagens homônimos, versões alternativas de personagens e entidades multiversais.

## 11. SISTEMA ESPACIAL

Implementar hierarquia e relações espaciais.

Exemplo:

Universo → galáxia → planeta → continente → país → cidade → região → edifício → andar → cômodo.

Acrescentar:

- Distâncias.
- Conexões.
- Portas.
- Rotas.
- Barreiras.
- Tempos de viagem.
- Meios de transporte.
- Visibilidade.
- Alcance auditivo.
- Presença.
- Capacidade de ocupação.
- Acessibilidade.
- Ambientes internos e externos.

O motor deve verificar se um personagem pode alcançar, observar, ouvir ou interagir com determinada entidade.

## 12. SISTEMA TEMPORAL AVANÇADO

Implementar:

- Tempo absoluto.
- Tempo relativo.
- Calendários.
- Horários.
- Duração de acontecimentos.
- Idade.
- Envelhecimento.
- Simultaneidade.
- Compromissos.
- Prazos.
- Eventos futuros.
- Efeitos temporários.
- Recuperação.
- Intervalos.
- Cronologias paralelas.
- Diferenças temporais entre universos.

Separar a ordem cronológica dos acontecimentos da ordem em que são narrados.

Permitir flashbacks, antecipações, elipses temporais e narrativas não lineares sem comprometer a consistência.

---

# PARTE IV — MEMÓRIA E CONHECIMENTO

## 13. MEMÓRIA HIERÁRQUICA COMPLETA

Substituir limitações arbitrárias de memória por uma arquitetura hierárquica e persistente.

A auditoria identificou mecanismos de redução da memória episódica quando ultrapassava aproximadamente 400 registros, reduzindo-a a 300, e exportações limitadas a aproximadamente 60 episódios por personagem.

O motor não deve perder permanentemente acontecimentos relevantes apenas porque são antigos.

Implementar:

### Memória de trabalho

Informações necessárias para a frase, parágrafo, beat e cena atuais.

### Memória de curto prazo

Eventos recentes, interações recentes, referências discursivas e contextos ativos.

### Memória episódica

Experiências vividas pelos personagens.

### Memória semântica

Fatos, conceitos, regras, conhecimentos e relações adquiridas.

### Memória procedural

Habilidades, técnicas, hábitos, estratégias e formas de executar ações.

### Memória emocional

Traumas, lembranças afetivas, associações, experiências importantes e reações condicionadas.

### Memória relacional

Histórico de interações entre personagens.

### Memória prospectiva

Promessas, compromissos, planos, tarefas e objetivos futuros.

### Memória narrativa

Arcos, mistérios, pistas, preparações, pagamentos, conflitos e pendências.

### Memória discursiva

Informações recentemente apresentadas ao leitor, entidades mencionadas, assuntos, referências, conectivos e estruturas utilizadas.

### Memória permanente

Histórico integral dos acontecimentos confirmados da obra.

Distinguir claramente memória acessível, memória arquivada e esquecimento psicológico de um personagem.

O esquecimento de um personagem não pode apagar automaticamente a verdade histórica do mundo.

## 14. RECUPERAÇÃO INTELIGENTE DE MEMÓRIA

Implementar mecanismos de recuperação por relevância, utilizando:

- BM25.
- TF-IDF.
- Índices invertidos.
- Tags semânticas.
- Ontologias.
- Relações do grafo.
- Similaridade estrutural.
- Correspondência de entidades.
- Similaridade por predicados e papéis temáticos.
- Importância narrativa.
- Proximidade causal.
- Intensidade emocional.
- Proximidade temporal.
- Pendências.
- Objetivos ativos.

Utilizar inicialmente uma função de relevância configurável semelhante a:

```
R = 0,30 × similaridade semântica
  + 0,20 × importância narrativa
  + 0,15 × intensidade emocional
  + 0,15 × relação contextual
  + 0,10 × proximidade temporal
  + 0,10 × pendência
```

Calibrar os pesos experimentalmente.

Permitir que acontecimentos antigos sejam recuperados centenas ou milhares de capítulos depois.

Não recuperar apenas memórias recentes.

Garantir que a recuperação respeite o conhecimento disponível ao personagem ou narrador.

## 15. CONSOLIDAÇÃO AUTOMÁTICA

Após cada cena, capítulo, arco, saga ou volume, consolidar:

- Mudanças relevantes.
- Novos conhecimentos.
- Acontecimentos.
- Objetivos.
- Consequências.
- Relações alteradas.
- Promessas.
- Segredos.
- Pistas.
- Conflitos.
- Planos interrompidos.
- Objetos adquiridos ou perdidos.
- Mudanças psicológicas.

Produzir resumos estruturados a partir dos acontecimentos, sem depender de um LLM.

Os resumos devem atuar como índices para a recuperação da informação original, não como substitutos destrutivos do histórico.

## 16. MEMÓRIA INDIVIDUAL DOS PERSONAGENS

Cada personagem deve possuir conhecimentos, experiências e crenças próprios.

Distinguir:

- Verdade objetiva do mundo.
- Conhecimento comprovado.
- Crença.
- Suspeita.
- Hipótese.
- Rumor.
- Informação falsa.
- Informação desconhecida.
- Informação esquecida.
- Informação conhecida pelo leitor.

Exemplo:

- Gojo sabe que é reencarnado.
- Shoko acredita que ele esconde algo.
- Geto suspeita de outra habilidade.
- O leitor conhece a verdade.
- Outros personagens não sabem nada sobre isso.

Impedir vazamentos indevidos de conhecimento.

## 17. SISTEMA EPISTEMOLÓGICO

Implementar aquisição, transmissão e transformação de informações.

Cada informação deve possuir:

- Fonte.
- Destinatário.
- Testemunhas.
- Evidências.
- Grau de confiança.
- Data de aquisição.
- Método de aquisição.
- Validade.
- Possibilidade de erro.
- Relações com outras informações.

Permitir:

- Mentiras.
- Rumores.
- Deduções.
- Investigações.
- Descobertas.
- Mal-entendidos.
- Manipulações.
- Contradições aparentes.
- Revisão de crenças.
- Confirmação ou refutação de hipóteses.

O motor deve distinguir uma informação falsa intencionalmente narrada de um erro real de continuidade.

## 18. PERSISTÊNCIA E RETOMADA

Implementar salvamento integral da obra.

Salvar:

- Estado do mundo.
- Grafo de conhecimento.
- Histórico.
- Memórias.
- Entidades.
- Agentes.
- Objetivos.
- Planos.
- Eventos futuros.
- Pendências.
- Estados emocionais.
- Estado dos geradores pseudoaleatórios.
- Configuração.
- Contexto discursivo.
- Estado dos planejadores.
- Versão dos dados.
- Versão do esquema.

Utilizar IndexedDB para navegador, com abstração que permita adaptadores como SQLite em outros ambientes.

Permitir:

- Salvamento automático.
- Exportação.
- Importação.
- Snapshots.
- Migração entre versões.
- Recuperação após interrupção.
- Retomada determinística.
- Validação de integridade.

Uma obra interrompida no capítulo 600 deve poder continuar de forma equivalente à execução ininterrupta, desde que sejam preservadas as condições de determinismo.

---

# PARTE V — INTELIGÊNCIA E AUTONOMIA DOS PERSONAGENS

## 19. AGENTES AUTÔNOMOS BDI

Implementar uma arquitetura de agentes baseada em Beliefs, Desires and Intentions.

Cada personagem deve possuir:

- Crenças.
- Desejos.
- Intenções.
- Objetivos.
- Motivações.
- Necessidades.
- Recursos.
- Restrições.
- Personalidade.
- Conhecimentos.
- Emoções.
- Relacionamentos.
- Planos.
- Prioridades.

O ciclo de decisão deve ser:

Perceber → interpretar → atualizar crenças → identificar necessidades → selecionar objetivos → elaborar planos → escolher ações → executar → observar consequências → aprender.

Os personagens não devem existir exclusivamente para reagir ao protagonista.

## 20. PERSONALIDADE MULTIDIMENSIONAL

Representar atributos como:

- Ambição.
- Curiosidade.
- Impulsividade.
- Prudência.
- Empatia.
- Agressividade.
- Honestidade.
- Lealdade.
- Orgulho.
- Disciplina.
- Autocontrole.
- Inteligência.
- Criatividade.
- Tolerância ao risco.
- Adaptabilidade.
- Sociabilidade.
- Paciência.
- Competitividade.

Esses atributos devem influenciar concretamente decisões, diálogos, estratégias, reações e relações.

Não devem existir apenas como números decorativos.

## 21. SISTEMA DE NECESSIDADES

Implementar necessidades:

- Físicas.
- Psicológicas.
- Emocionais.
- Sociais.
- Materiais.
- Intelectuais.
- Existenciais.
- Estratégicas.

Uma necessidade pode gerar um desejo, que pode gerar um objetivo, que pode gerar um plano e uma sequência de ações.

Permitir necessidades concorrentes e prioridades dinâmicas.

## 22. CONFLITOS INTERNOS

Permitir objetivos incompatíveis no mesmo personagem.

Exemplo:

Um personagem deseja obter poder, preservar sua saúde, proteger sua identidade e manter a confiança de seus aliados.

Uma situação pode obrigá-lo a escolher entre esses objetivos.

O dilema deve existir na simulação antes de ser apresentado na narrativa.

Implementar:

- Escolhas difíceis.
- Sacrifícios.
- Arrependimentos.
- Hesitação.
- Mudanças de prioridade.
- Dissonância entre valores e ações.
- Abandono de objetivos.
- Conflitos morais e emocionais.

## 23. TEORIA DA MENTE

Implementar uma representação simplificada do que cada agente acredita que outros agentes sabem, desejam ou pretendem.

Exemplo:

- A acredita que B conhece um segredo.
- B não conhece o segredo.
- C suspeita que A esteja enganando B.

Limitar inicialmente a profundidade de raciocínio a dois níveis, evitando explosão combinatória.

Utilizar esse sistema para diálogos, negociações, conflitos, alianças, investigações e estratégias sociais.

## 24. RELACIONAMENTOS PROFUNDOS

Expandir o sistema atual com dimensões como:

- Afeto.
- Confiança.
- Respeito.
- Medo.
- Rivalidade.
- Admiração.
- Gratidão.
- Ressentimento.
- Dependência.
- Obrigação.
- Intimidade.
- Atração.
- Inveja.
- Interesse.
- Dívida.
- Autoridade.
- Lealdade.
- Hostilidade.

Os relacionamentos devem ser direcionais, históricos, contextuais e dinâmicos.

A confia em B não significa que B confia em A.

Toda alteração relevante deve possuir causas rastreáveis.

## 25. APRENDIZADO E EVOLUÇÃO DOS PERSONAGENS

Permitir que personagens:

- Aprendam habilidades.
- Desenvolvam estratégias.
- Adquiram hábitos.
- Cometam erros.
- Aprendam com derrotas.
- Desenvolvam traumas.
- Superem medos.
- Mudem crenças.
- Abandonem objetivos.
- Alterem comportamentos.
- Desenvolvam especializações.
- Transmitam conhecimentos.

Não implementar evolução apenas como incremento automático de atributos.

## 26. SIMULAÇÃO FORA DE CENA

O mundo deve continuar existindo quando o protagonista não está presente.

Personagens, facções, organizações, governos e antagonistas devem possuir atividades independentes.

Implementar:

- Agendamento de acontecimentos.
- Simulação em níveis de detalhe.
- Atualizações periódicas.
- Eventos em segundo plano dentro da simulação.
- Consequências acumuladas.
- Simulação agregada para entidades distantes.
- Reativação detalhada quando se tornarem relevantes.

Não simular todos os personagens com o mesmo nível de profundidade a cada frase.

---

# PARTE VI — PLANEJAMENTO NARRATIVO INTELIGENTE

## 27. PLANEJAMENTO HIERÁRQUICO HTN

Implementar Hierarchical Task Networks ou arquitetura equivalente.

O planejamento deve contemplar:

- Obra.
- Saga.
- Volume.
- Arco.
- Subarco.
- Capítulo.
- Sequência.
- Cena.
- Beat.
- Acontecimento.
- Parágrafo.
- Oração.
- Frase.

Os níveis superiores estabelecem intenções, objetivos e restrições.

Os níveis inferiores concretizam essas intenções, respeitando o estado real do mundo.

O planejamento deve ser adaptativo e permitir replanejamento quando acontecimentos inesperados alterarem as condições iniciais.

Não transformar a história em uma sequência rígida de cenas predeterminadas.

## 28. PLANEJAMENTO DE AÇÕES GOAP

Implementar Goal-Oriented Action Planning.

Cada ação deve possuir:

- Pré-condições.
- Efeitos.
- Custos.
- Duração.
- Riscos.
- Recursos necessários.
- Compatibilidade com objetivos.
- Probabilidade de sucesso.

Os personagens devem conseguir encontrar sequências de ações necessárias para atingir objetivos, mesmo quando a sequência completa não foi programada manualmente.

Utilizar busca A\*, heurísticas admissíveis quando necessário, limites de expansão e caches.

## 29. BUSCA DE ALTERNATIVAS NARRATIVAS

Implementar geração e avaliação de múltiplos candidatos.

Considerar:

- Beam Search.
- A\*.
- Busca em árvore.
- Backtracking.
- Constraint Satisfaction Problems.
- Monte Carlo Tree Search quando houver benefício demonstrado.
- Programação dinâmica quando apropriada.
- Planejamento por horizonte móvel.
- Algoritmos evolutivos para otimizações específicas.

Priorizar inicialmente HTN, GOAP e Beam Search.

Não implementar algoritmos sofisticados apenas para aumentar a lista de funcionalidades.

A busca deve explorar alternativas semanticamente diferentes, não apenas frases com palavras diferentes.

## 30. CAUSALIDADE NARRATIVA

Todo acontecimento significativo deve possuir:

- Causas.
- Agente responsável, quando aplicável.
- Condições.
- Objetivos.
- Efeitos.
- Consequências.
- Dependências.
- Relações com acontecimentos anteriores.

Evoluir rede.js para um grafo causal real.

Distinguir:

- Causa.
- Motivação.
- Condição necessária.
- Condição suficiente.
- Consequência.
- Correlação.
- Coincidência.
- Informação explicativa.
- Antecedência temporal.

Evitar que toda coincidência seja incorretamente tratada como causalidade.

## 31. CONSEQUÊNCIAS EM CASCATA

Uma ação deve poder gerar consequências imediatas e futuras.

Exemplo:

Um personagem utiliza uma habilidade proibida.

Isso pode provocar:

- Ferimento.
- Perda de recursos.
- Descoberta de um segredo.
- Alteração de reputação.
- Investigação.
- Mudança de relacionamento.
- Novos objetivos.
- Novos obstáculos.
- Conflitos políticos.
- Necessidade de tratamento.

Cada consequência deve poder desencadear outras consequências.

Utilizar propagação controlada, limites, deduplicação e prevenção de ciclos infinitos.

## 32. PREPARAÇÃO E PAGAMENTO NARRATIVO

Implementar mecanismos de setup e payoff.

Representar:

- Objetos apresentados.
- Habilidades introduzidas.
- Promessas.
- Frases importantes.
- Profecias.
- Segredos.
- Pistas.
- Conflitos futuros.
- Eventos históricos.
- Personagens secundários.
- Decisões importantes.

Cada preparação deve possuir:

- ID.
- Origem.
- Relevância.
- Condições de recuperação.
- Dependências.
- Possíveis resoluções.
- Janela temporal flexível.
- Estado de resolução.

Não permitir que preparações importantes sejam abandonadas inadvertidamente.

## 33. SISTEMA DE MISTÉRIOS E SEGREDOS

Cada mistério deve possuir:

- Verdade oculta.
- Pistas verdadeiras.
- Evidências ambíguas.
- Falsas interpretações.
- Agentes envolvidos.
- Conhecedores da verdade.
- Suspeitos.
- Hipóteses.
- Condições de descoberta.
- Revelações intermediárias.
- Revelação final.
- Consequências da descoberta.

Garantir que as resoluções sejam compatíveis com as pistas anteriores.

Impedir revelações arbitrárias que contradigam o histórico.

## 34. CONTROLE DE RITMO NARRATIVO

Implementar um diretor de ritmo que monitore:

- Tensão.
- Suspense.
- Ação.
- Descanso.
- Exposição.
- Mistério.
- Desenvolvimento emocional.
- Revelações.
- Expectativa.
- Frustração.
- Satisfação.
- Resolução.
- Novidade.
- Densidade informacional.

Evitar ritmos uniformes.

Criar curvas narrativas adaptáveis ao gênero, extensão, estilo e acontecimentos atuais.

Evitar repetir continuamente os mesmos padrões de conflito e resolução.

## 35. SISTEMA DE CENAS FUNCIONAIS

Cada cena deve possuir um contrato narrativo:

- Estado inicial.
- Local.
- Instante.
- Participantes.
- Focalizador.
- Objetivo.
- Conflito.
- Informações disponíveis.
- Informações que podem ser reveladas.
- Transformação pretendida.
- Consequências possíveis.
- Condições de encerramento.

A cena pode modificar o mundo, as relações, o conhecimento, o estado emocional, as expectativas do leitor ou desenvolver um tema.

Não exigir artificialmente conflitos explosivos em todas as cenas.

---

# PARTE VII — GERAÇÃO LINGUÍSTICA AVANÇADA

## 36. GRAMÁTICA COMPOSICIONAL

Reformular progressivamente prosa.js.

Implementar geração de texto por estruturas sintáticas e semânticas, reduzindo dependência de templates de frases completas.

Utilizar:

- Gramáticas de constituintes.
- Gramáticas de dependência.
- Gramáticas de traços.
- Unificação de atributos.
- Gramáticas livres de contexto quando adequadas.
- Gramáticas probabilísticas.
- Frames de valência verbal.
- Regras morfológicas.
- Regras sintáticas.

Representar:

- Sintagmas nominais.
- Sintagmas verbais.
- Sintagmas preposicionais.
- Orações principais.
- Orações subordinadas.
- Coordenação.
- Subordinação.
- Elipse.
- Apostos.
- Adjuntos.
- Predicativos.
- Complementos.

Cada estrutura deve preservar gênero, número, pessoa, tempo, regência e significado.

Criar tratamento adequado para verbos irregulares e particularidades do português brasileiro.

## 37. PLANEJADOR DE DISCURSO

Antes de produzir um parágrafo, determinar quais informações devem ser apresentadas e em qual ordem.

Implementar relações discursivas inspiradas em Rhetorical Structure Theory e modelos semelhantes.

Representar:

- Causa.
- Consequência.
- Contraste.
- Concessão.
- Condição.
- Explicação.
- Elaboração.
- Exemplificação.
- Comparação.
- Sequência temporal.
- Motivação.
- Evidência.
- Justificativa.
- Preparação.
- Transição.
- Resolução.

Conectivos devem resultar dessas relações.

Não selecionar palavras como “entretanto”, “portanto”, “apesar disso” ou “enquanto” sem uma relação semântica que justifique seu uso.

Implementar continuidade temática, progressão tópico-comentário e manutenção de foco.

## 38. INTEGRAÇÃO DO LÉXICO COMBINATÓRIO

O README da versão 2.5.0 informa aproximadamente 269.702 pares de combinações observadas envolvendo 18.205 palavras.

Verificar esses números e a estrutura real dos dados.

Integrar efetivamente o léxico combinatório a:

- Seleção de verbos.
- Seleção de substantivos.
- Seleção de adjetivos.
- Seleção de complementos.
- Regência.
- Colocações.
- Expressões.
- Estruturas sintáticas.
- Avaliação de naturalidade.
- Desambiguação semântica.

Utilizar frequências normalizadas, suavização estatística, medidas de associação lexical e herança semântica.

Uma combinação ausente do corpus não deve ser automaticamente proibida.

Distinguir combinações raras, inéditas, metafóricas, improváveis e realmente incompatíveis.

## 39. MODELO PROBABILÍSTICO DE LINGUAGEM NÃO NEURAL

Implementar modelos estatísticos de linguagem que funcionem localmente.

Avaliar:

- N-gramas.
- Cadeias de Markov.
- PCFG.
- Modelos de máxima entropia.
- Classificadores bayesianos.
- Modelos de tópicos.
- Frequência condicional.
- Interpolação de probabilidades.
- Backoff.
- Suavização Kneser-Ney ou alternativas apropriadas.
- Similaridade lexical e semântica não neural.

Utilizar esses modelos para classificar e selecionar realizações linguísticas semanticamente válidas.

Não substituir o planejamento narrativo por geração isolada de palavras.

Permitir treinamento incremental com corpus fornecido pelo usuário, respeitando licenças e origem dos dados.

## 40. CORREFERÊNCIA AVANÇADA

Aperfeiçoar correferencia.js.

Implementar resolução e geração de referências considerando:

- Entidades mencionadas.
- Saliência.
- Distância discursiva.
- Gênero.
- Número.
- Pessoa.
- Ambiguidade.
- Proximidade.
- Função sintática.
- Foco narrativo.
- Perspectiva.
- Contexto social.

Permitir selecionar entre:

- Nome.
- Sobrenome.
- Apelido.
- Pronome.
- Título.
- Descrição definida.
- Sujeito oculto.

Evitar ambiguidades em cenas com vários personagens.

Não utilizar epítetos excessivos apenas para evitar a repetição de nomes.

## 41. SISTEMA DE DIÁLOGOS INTELIGENTES

Criar um gerenciador de diálogos dedicado.

Cada conversa deve possuir um estado estruturado:

- Participantes.
- Assunto principal.
- Assuntos secundários.
- Perguntas pendentes.
- Respostas anteriores.
- Objetivos individuais.
- Intenções.
- Conhecimentos compartilhados.
- Informações ocultas.
- Estado emocional.
- Relações sociais.
- Contexto físico.
- Histórico recente.
- Condições de encerramento.

Implementar atos de fala:

- Perguntar.
- Responder.
- Informar.
- Solicitar.
- Ordenar.
- Prometer.
- Concordar.
- Discordar.
- Recusar.
- Negociar.
- Acusar.
- Justificar.
- Corrigir.
- Mentir.
- Provocar.
- Consolar.
- Ameaçar.
- Persuadir.
- Admitir.
- Desviar.
- Interromper.
- Encerrar.

Utilizar estruturas de pares adjacentes, gerenciamento de turnos e contexto conversacional.

Uma pergunta deve receber uma resposta, recusa, desvio consciente ou interrupção justificável.

As falas devem produzir consequências informacionais, emocionais, sociais ou narrativas.

## 42. VOZ INDIVIDUAL DOS PERSONAGENS

Cada personagem deve possuir perfil linguístico próprio.

Representar:

- Formalidade.
- Vocabulário.
- Extensão das frases.
- Complexidade sintática.
- Objetividade.
- Ironia.
- Humor.
- Expressões recorrentes.
- Formas de tratamento.
- Hesitação.
- Agressividade verbal.
- Estilo argumentativo.
- Comportamento sob pressão.

A voz deve variar conforme idade, cultura, educação, personalidade, interlocutor, situação e estado emocional.

Evitar caricaturas baseadas em uma única expressão repetida.

## 43. SUBTEXTO E COMUNICAÇÃO IMPLÍCITA

Separar:

- Conteúdo literal.
- Intenção real.
- Informação ocultada.
- Emoção verdadeira.
- Emoção demonstrada.
- Interpretação do interlocutor.
- Efeito produzido.

Um personagem pode afirmar que está bem enquanto tenta esconder medo ou ressentimento.

Implementar pragmática simplificada, implicaturas, evasivas, ironia contextual e intenções indiretas.

Não gerar contradições psicológicas sem justificativa.

## 44. SISTEMA DE ESTILO LITERÁRIO

Permitir estilos configuráveis:

- Aventura.
- Fantasia.
- Ficção científica.
- Suspense.
- Drama.
- Comédia.
- Romance.
- Psicológico.
- Contemplativo.
- Cinematográfico.
- Épico.
- Terror.
- Mistério.
- Realista.
- Light novel.
- Narrativa experimental.

Permitir configurar tendências de:

- Ação.
- Diálogo.
- Interiorização.
- Descrição.
- Exposição.
- Densidade informacional.
- Extensão das frases.
- Complexidade sintática.
- Figuras de linguagem.
- Intensidade emocional.
- Ritmo.

Os pesos devem representar tendências adaptativas, não cotas obrigatórias de preenchimento.

## 45. CONTROLE REAL DE PONTO DE VISTA

Implementar:

- Primeira pessoa.
- Terceira pessoa limitada.
- Terceira pessoa onisciente.
- Alternância controlada de perspectivas.
- Narrador não confiável.
- Distância narrativa.
- Discurso indireto livre.
- Pensamento direto.
- Pensamento indireto.

O focalizador deve controlar quais fatos, percepções, informações e emoções podem ser narrados.

Não basta acrescentar uma tag de POV à frase.

## 46. DIVERSIDADE E VARIAÇÃO SEMÂNTICA

Evitar repetição de significado, não apenas repetição de palavras.

Estas frases são semanticamente semelhantes:

- Gojo olhou para a janela.
- Satoru observou a abertura de vidro.
- O herdeiro voltou os olhos para a janela.

Implementar assinaturas semânticas para detectar repetição de:

- Ações.
- Pensamentos.
- Emoções.
- Descrições.
- Intenções.
- Proposições.
- Estruturas de cena.
- Padrões de diálogo.
- Conflitos.
- Resoluções.

Permitir repetições intencionais quando servirem a funções literárias, como motivos recorrentes, ênfase, paralelismo ou preparação narrativa.

---

# PARTE VIII — CRÍTICA, REFLEXÃO E AUTOCORREÇÃO

## 47. GERAÇÃO DE MÚLTIPLOS CANDIDATOS

Para decisões relevantes, gerar múltiplas alternativas.

Utilizar inicialmente quantidades adaptativas, como 4 a 32 candidatos, conforme complexidade e orçamento computacional.

Avaliar primeiro a estrutura semântica.

Realizar linguisticamente apenas os candidatos mais promissores.

Separar:

- Candidatos de acontecimentos.
- Candidatos de planos.
- Candidatos de cenas.
- Candidatos de discurso.
- Candidatos de parágrafos.
- Candidatos de frases.

Evitar explosão combinatória.

## 48. CRÍTICOS ESPECIALIZADOS

Substituir a dependência de uma avaliação superficial por um conjunto integrado de críticos.

Implementar críticos:

1. Gramatical.
2. Morfológico.
3. Sintático.
4. Semântico.
5. Causal.
6. Temporal.
7. Espacial.
8. Epistemológico.
9. Psicológico.
10. Emocional.
11. Narrativo.
12. Estilístico.
13. Canônico.
14. Discursivo.
15. Lexical.
16. De repetição.
17. De diálogos.
18. De relevância.
19. De informação.
20. De continuidade.
21. De perspectiva.
22. De planejamento.
23. De resolução de pendências.
24. De qualidade de transições.

Cada crítico deve retornar informações estruturadas:

- Código da ocorrência.
- Severidade.
- Evidência.
- Elementos afetados.
- Motivo.
- Possível correção.
- Impacto na pontuação.
- Indicação de rejeição obrigatória.
- Confiança da avaliação.

Não permitir que um crítico apenas retorne uma nota arbitrária sem justificar o resultado.

## 49. RESTRIÇÕES OBRIGATÓRIAS E PREFERÊNCIAS

Separar hard constraints de soft constraints.

Restrições obrigatórias podem incluir:

- Identidade.
- Cronologia.
- Estado de entidades.
- Pré-condições.
- Regras do universo.
- Continuidade.
- Conhecimento dos personagens.
- Integridade de transações.

Preferências podem incluir:

- Variedade.
- Naturalidade.
- Ritmo.
- Estilo.
- Complexidade.
- Extensão.
- Densidade emocional.

Uma pontuação elevada de estilo não pode compensar uma contradição grave de continuidade.

## 50. PONTUAÇÃO MULTIDIMENSIONAL

Utilizar inicialmente uma distribuição como:

| Dimensão                    | Peso inicial |
| --------------------------- | ------------ |
| Coerência causal            | 18%          |
| Continuidade e consistência | 17%          |
| Personagens e motivações    | 15%          |
| Naturalidade linguística    | 15%          |
| Coesão textual              | 10%          |
| Qualidade dos diálogos      | 8%           |
| Relevância narrativa        | 7%           |
| Impacto emocional           | 5%           |
| Diversidade                 | 5%           |

Esses valores são hipóteses iniciais e devem ser calibrados.

Utilizar métricas independentes, evitando que a função de avaliação seja facilmente satisfeita por textos artificialmente longos ou lexicalmente diversos.

Registrar os motivos das avaliações.

## 51. AUTORREVISÃO EM MÚLTIPLAS PASSAGENS

Implementar um pipeline de revisão:

1. Validar a estrutura semântica.
2. Validar as regras do mundo.
3. Validar os agentes.
4. Validar causalidade.
5. Validar continuidade.
6. Validar o discurso.
7. Realizar linguisticamente.
8. Verificar gramática.
9. Verificar correferência.
10. Remover redundâncias.
11. Melhorar transições.
12. Avaliar naturalidade.
13. Verificar diálogos.
14. Reavaliar o texto.
15. Confirmar a versão final.

Permitir revisões de:

- Frases.
- Parágrafos.
- Cenas.
- Capítulos.
- Arcos.

Reescritas que alterem acontecimentos devem retornar à camada semântica e atualizar dependências por transações ou ramificações controladas.

Estabelecer limites de tentativas e critérios de convergência.

Evitar ciclos infinitos de geração e correção.

## 52. APRENDIZADO POR FEEDBACK

Mesmo sem redes neurais, implementar mecanismos de adaptação.

Avaliar:

- Contadores adaptativos.
- Atualização bayesiana.
- Multi-armed bandits.
- Otimização de pesos.
- Busca de parâmetros.
- Aprendizado estatístico.
- Memória de correções.
- Preferências do usuário.
- Frequências condicionais.

O motor deve registrar:

- Construções aceitas.
- Construções rejeitadas.
- Erros recorrentes.
- Correções realizadas.
- Preferências estilísticas.
- Estratégias narrativas eficientes.
- Avaliações humanas.

Separar o aprendizado global da adaptação específica de cada obra.

Versionar configurações aprendidas para preservar reprodutibilidade.

Não utilizar apenas a própria nota interna como fonte de aprendizado, pois isso pode amplificar defeitos do avaliador.

---

# PARTE IX — SISTEMAS COMPLEMENTARES PARA APROXIMAÇÃO DE IA GENERATIVA

## 53. SISTEMA DE INFERÊNCIA E RACIOCÍNIO

Implementar mecanismos simbólicos para deduzir novos fatos a partir de conhecimentos existentes.

Avaliar:

- Forward chaining.
- Backward chaining.
- Regras de produção.
- Lógica de predicados restrita.
- Inferência por grafos.
- Raciocínio baseado em casos.
- Inferência probabilística.
- Raciocínio não monotônico.
- Sistemas de manutenção de verdade.

Exemplo:

Se um personagem perdeu determinado artefato, não pode utilizá-lo até recuperá-lo ou adquirir uma alternativa.

Se uma crença dependia de uma evidência posteriormente refutada, sua confiança deve ser recalculada.

Evitar inferências infinitas e conclusões não sustentadas.

## 54. SISTEMA DE COMPREENSÃO CONTEXTUAL

Construir um contexto estruturado para cada decisão.

O contexto deve reunir:

- Mundo.
- Cena.
- Participantes.
- Objetivos.
- Acontecimentos anteriores.
- Emoções.
- Conhecimentos.
- Assuntos.
- Intenções.
- Restrições.
- Estilo.
- Informações recuperadas da memória.

Não tratar contexto como simples concatenação de strings.

Implementar seleção de informações relevantes e orçamento de contexto computacional.

## 55. SISTEMA DE CRIATIVIDADE COMBINATÓRIA

Permitir criação de novos acontecimentos a partir da composição de:

- Ações.
- Objetivos.
- Entidades.
- Regras.
- Conflitos.
- Motivações.
- Obstáculos.
- Consequências.
- Estratégias.
- Situações.
- Relações.

Implementar analogia estrutural, adaptação de situações anteriores, transformação de planos e recombinação de padrões narrativos.

A criatividade deve respeitar as regras do mundo.

Medir novidade sem recompensar incoerência.

## 56. GERAÇÃO DE CONCEITOS E CONTEÚDO NOVO

Permitir criar proceduralmente:

- Personagens.
- Lugares.
- Objetos.
- Organizações.
- Criaturas.
- Habilidades.
- Culturas.
- Tecnologias.
- Sistemas mágicos.
- Acontecimentos históricos.
- Relações sociais.

Cada conteúdo gerado deve possuir identidade, propriedades, regras, origem, relações e função narrativa.

O conteúdo novo deve ser integrado à ontologia, ao grafo e à memória.

Não criar palavras ou nomes aleatórios sem verificar adequação cultural, temática e linguística.

## 57. CONTROLE DE INFORMAÇÃO DO LEITOR

Implementar um estado informacional separado para o leitor.

Registrar:

- Fatos já apresentados.
- Informações sugeridas.
- Informações ocultadas.
- Pistas disponíveis.
- Expectativas estabelecidas.
- Perguntas narrativas abertas.
- Revelações.
- Informações que precisam de contextualização.

Evitar explicar repetidamente fatos que já foram apresentados.

Permitir exposição gradual, contextualização e recuperação natural de acontecimentos antigos.

## 58. TEMAS, MOTIVOS E SIMBOLISMOS

Implementar controle de:

- Tema principal.
- Temas secundários.
- Motivos recorrentes.
- Metáforas.
- Paralelismos.
- Simbolismos.
- Contrastes temáticos.
- Transformações de valores.

Esses mecanismos devem influenciar a seleção e a apresentação de acontecimentos, sem forçar todas as cenas a abordar diretamente o tema.

## 59. GERENCIAMENTO DE INCERTEZA

Nem toda informação precisa ser verdadeira, conhecida ou determinada imediatamente.

Representar:

- Probabilidade.
- Confiança.
- Ambiguidade.
- Informação incompleta.
- Hipóteses concorrentes.
- Possibilidades futuras.
- Resultados desconhecidos.

Distinguir escolhas probabilísticas da engine de incertezas existentes dentro da realidade fictícia.

Quando uma possibilidade se tornar um acontecimento confirmado, registrar a decisão de forma reproduzível.

## 60. PLANEJAMENTO E REPLANEJAMENTO AUTÔNOMOS

O motor deve detectar quando:

- Um plano tornou-se impossível.
- Um objetivo perdeu importância.
- Um personagem morreu.
- Um recurso deixou de existir.
- Um segredo foi revelado antecipadamente.
- Uma consequência alterou o cenário.
- Uma nova oportunidade surgiu.

Nesses casos, o planejamento deve ser recalculado.

Não forçar acontecimentos planejados anteriormente quando suas pré-condições deixaram de ser verdadeiras.

---

# PARTE X — UNIVERSALIZAÇÃO E MULTIVERSO

## 61. ARQUITETURA DE PACOTES DE UNIVERSOS

Separar completamente engine e conteúdo.

Estrutura conceitual:

```
universos/
├── jujutsu/
│   ├── manifesto.json
│   ├── entidades.json
│   ├── personagens.json
│   ├── lugares.json
│   ├── cronologia.json
│   ├── regras.json
│   ├── poderes.json
│   ├── faccoes.json
│   ├── eventos-canonicos.json
│   └── vocabulario.json
├── universo-original/
└── outros-universos/
```

Cada pacote deve definir:

- Identidade.
- Versão.
- Entidades.
- Personagens.
- Ontologia.
- Cosmologia.
- Regras.
- História.
- Cronologia.
- Sistemas de poder.
- Lugares.
- Organizações.
- Cultura.
- Vocabulário.
- Restrições canônicas.
- Eventos obrigatórios ou opcionais.

Implementar validação de esquema e mensagens claras para pacotes inválidos.

## 62. SUPORTE MULTIVERSAL

Permitir viagens entre universos preservando:

- Identidade.
- Memórias.
- Personalidade.
- Inventário.
- Conhecimentos.
- Habilidades.
- Ferimentos.
- Objetivos.
- Relacionamentos relevantes.

Implementar regras de compatibilidade entre:

- Sistemas de energia.
- Sistemas mágicos.
- Física.
- Biologia.
- Tecnologia.
- Cosmologia.
- Dimensões.
- Cronologias.

Não assumir automaticamente que todas as habilidades funcionam da mesma maneira em universos diferentes.

Criar adaptadores declarativos de regras.

## 63. FIDELIDADE CANÔNICA E DIVERGÊNCIAS

Distinguir:

- Fatos canônicos.
- Eventos canônicos.
- Informações alternativas.
- Alterações provocadas pelo protagonista.
- Eventos que deixaram de acontecer.
- Linhas temporais alternativas.
- Personagens originais.

Permitir níveis configuráveis de fidelidade ao cânone.

Uma divergência deve produzir consequências coerentes, em vez de o motor insistir cegamente na cronologia original.

---

# PARTE XI — ORGANIZAÇÃO ARQUITETURAL

## 64. ESTRUTURA DE REFERÊNCIA

Utilize a organização abaixo como referência arquitetural, adaptando-a aos módulos existentes.

```
engine/
├── core/
│   ├── engine.js
│   ├── contexto.js
│   ├── transacoes.js
│   ├── eventos.js
│   ├── seed.js
│   └── scheduler.js
│
├── world/
│   ├── entidades.js
│   ├── ontologia.js
│   ├── regras.js
│   ├── espaco.js
│   ├── tempo.js
│   ├── inventario.js
│   └── causalidade.js
│
├── memory/
│   ├── trabalho.js
│   ├── episodica.js
│   ├── semantica.js
│   ├── emocional.js
│   ├── procedural.js
│   ├── relacional.js
│   ├── prospectiva.js
│   ├── narrativa.js
│   ├── discursiva.js
│   ├── recuperacao.js
│   ├── consolidacao.js
│   └── persistencia.js
│
├── agents/
│   ├── personalidade.js
│   ├── necessidades.js
│   ├── crencas.js
│   ├── desejos.js
│   ├── objetivos.js
│   ├── intencoes.js
│   ├── decisoes.js
│   ├── relacionamentos.js
│   ├── emocoes.js
│   ├── teoria-da-mente.js
│   └── aprendizado.js
│
├── planner/
│   ├── htn.js
│   ├── goap.js
│   ├── busca.js
│   ├── diretor.js
│   ├── saga.js
│   ├── arcos.js
│   ├── capitulos.js
│   ├── cenas.js
│   ├── beats.js
│   ├── misterios.js
│   ├── consequencias.js
│   ├── preparacoes.js
│   └── ritmo.js
│
├── semantics/
│   ├── frames.js
│   ├── proposicoes.js
│   ├── grafo.js
│   ├── inferencia.js
│   ├── papeis-tematicos.js
│   ├── conhecimento.js
│   └── contexto.js
│
├── language/
│   ├── gramatica.js
│   ├── sintaxe.js
│   ├── morfologia.js
│   ├── lexico.js
│   ├── combinacoes.js
│   ├── modelo-estatistico.js
│   ├── discurso.js
│   ├── dialogos.js
│   ├── correferencia.js
│   ├── focalizacao.js
│   ├── estilo.js
│   └── realizador.js
│
├── critics/
│   ├── gramatical.js
│   ├── semantico.js
│   ├── causal.js
│   ├── continuidade.js
│   ├── temporal.js
│   ├── espacial.js
│   ├── epistemologico.js
│   ├── psicologico.js
│   ├── narrativo.js
│   ├── dialogos.js
│   └── revisor.js
│
├── learning/
│   ├── feedback.js
│   ├── estatistica.js
│   ├── pesos.js
│   └── preferencias.js
│
├── storage/
├── universos/
├── corpus/
├── schemas/
├── benchmarks/
└── tests/
```

Essa estrutura não deve ser copiada mecanicamente.

Priorize responsabilidades, coesão interna, dependências claras, compatibilidade e integração real.

## 65. CONTRATOS ENTRE MÓDULOS

Definir contratos explícitos para os principais componentes.

Exemplos conceituais:

```
WorldState
WorldSnapshot
NarrativeEvent
EventDelta
SemanticFrame
Proposition
AgentState
AgentBelief
AgentGoal
ActionPlan
NarrativePlan
ScenePlan
BeatPlan
DiscoursePlan
DialogueState
LinguisticCandidate
ValidationResult
MemoryRecord
MemoryQuery
StoryCheckpoint
```

Utilizar JSDoc, TypeScript ou mecanismos equivalentes conforme a compatibilidade do projeto.

Definir esquemas, invariantes e responsabilidades.

Evitar estruturas de dados informais cujo significado varie entre módulos.

## 66. ORQUESTRAÇÃO PRINCIPAL

A engine deve possuir um fluxo semelhante a:

```
async function gerarProximoCapitulo(contexto) {
  const memoria = recuperarContextoRelevante(contexto);

  const plano = planejarCapitulo(contexto, memoria);

  const candidatos = explorarPlanos(plano, contexto);

  const planoEscolhido = selecionarPlanoValido(candidatos);

  const transacao = iniciarTransacao(contexto);

  const acontecimentos = simularAcontecimentos(
    planoEscolhido,
    transacao
  );

  const representacao = construirSemantica(
    acontecimentos,
    transacao
  );

  const discurso = planejarDiscurso(
    representacao,
    contexto
  );

  const texto = realizarLinguisticamente(
    discurso,
    contexto
  );

  const revisao = revisarNarrativa(
    texto,
    representacao,
    transacao
  );

  if (!revisao.valida) {
    descartarTransacao(transacao);

    return replanejarComLimite(
      contexto,
      revisao
    );
  }

  confirmarTransacao(transacao);

  consolidarMemoria(contexto, acontecimentos);

  return revisao.texto;
}
```

Esse código é apenas um contrato conceitual.

A implementação real deve possuir tratamento de falhas, limites de busca, isolamento de candidatos, transações aninhadas quando necessárias, consistência e recuperação.

O texto final não pode contradizer a representação semântica confirmada.

---

# PARTE XII — DESEMPENHO E ESCALABILIDADE

## 67. GERAÇÃO DE OBRAS EXTENSAS

O motor deve ser projetado para suportar obras com centenas ou milhares de capítulos.

Implementar:

- Geração incremental.
- Processamento em fluxo.
- Snapshots periódicos.
- Índices eficientes.
- Paginação de memória.
- Carregamento sob demanda.
- Cache LRU.
- Deduplicação.
- Compactação.
- Arquivamento.
- Simulação multinível.
- Controle de orçamento computacional.

Não manter necessariamente todos os textos, candidatos e metadados detalhados em RAM.

Preservar os dados importantes em armazenamento persistente.

## 68. CONTROLE DE EXPLOSÃO COMBINATÓRIA

Estabelecer limites configuráveis para:

- Profundidade de planejamento.
- Largura de busca.
- Quantidade de candidatos.
- Profundidade de inferência.
- Profundidade de teoria da mente.
- Número de agentes simulados detalhadamente.
- Quantidade de memórias recuperadas.
- Tentativas de revisão.
- Propagação de consequências.
- Tempo máximo de operações.

Implementar podas heurísticas, memoização e descarte seguro de estados temporários.

## 69. PARALELISMO E WEB WORKERS

Quando houver benefício comprovado, utilizar Web Workers para:

- Avaliação de candidatos.
- Processamento linguístico.
- Indexação.
- Construção de modelos estatísticos.
- Consultas pesadas.
- Simulações independentes.

Preservar determinismo mediante sementes derivadas de identificadores estáveis e critérios determinísticos de desempate.

O resultado não deve depender da ordem em que workers terminam suas tarefas.

## 70. OBSERVABILIDADE E DEPURAÇÃO

Implementar ferramentas para visualizar:

- Estado do mundo.
- Memórias.
- Grafo causal.
- Grafo de conhecimento.
- Planos.
- Objetivos.
- Decisões dos agentes.
- Candidatos rejeitados.
- Motivos de rejeição.
- Avaliações.
- Alterações de estado.
- Tempo de execução.
- Uso de memória.
- Estatísticas de geração.

Permitir rastrear uma frase até:

- Sua proposição.
- Seu acontecimento.
- Seu agente.
- Sua intenção.
- Suas causas.
- Sua realização sintática.
- Seus críticos.

Essa rastreabilidade é essencial para aperfeiçoar o motor continuamente.

---

# PARTE XIII — TESTES E VALIDAÇÃO

## 71. TESTES OBRIGATÓRIOS

Preservar os testes existentes e acrescentar testes para todos os novos sistemas.

A auditoria anterior identificou aproximadamente 151 declarações de testes na engine e outras 11 no userscript, mas não conseguiu executar a suíte completa porque as dependências, incluindo Vitest, não estavam instaladas.

Verificar a situação atual, instalar as dependências permitidas pelo projeto e executar a suíte.

Implementar testes unitários, integração, regressão, propriedades, testes metamórficos, fuzzing e benchmarks.

Casos obrigatórios:

| Teste                        | Resultado esperado                    |
| ---------------------------- | ------------------------------------- |
| Mesma semente e configuração | Resultado reproduzível                |
| Obras simultâneas            | Nenhuma interferência                 |
| Salvar e retomar             | Equivalência com execução contínua    |
| Candidato rejeitado          | Nenhuma alteração indevida            |
| Personagem morto             | Não age sem exceção válida            |
| Objeto destruído             | Não reaparece sem justificativa       |
| Objeto transferido           | Propriedade corretamente atualizada   |
| Segredo desconhecido         | Personagem não utiliza a informação   |
| Crença falsa                 | Não altera automaticamente a verdade  |
| Promessa antiga              | Pode ser recuperada posteriormente    |
| Pergunta em diálogo          | Resposta ou desvio justificado        |
| Personagens homônimos        | Identidades independentes             |
| Viagem entre universos       | Identidade e memória preservadas      |
| Modo leve                    | Equivalência semântica e estatística  |
| Reescrita de cena            | Dependências posteriores atualizadas  |
| Concordância                 | Detecção ou prevenção de erros        |
| Cronologia                   | Ausência de contradições              |
| Movimento                    | Respeito às condições espaciais       |
| POV                          | Ausência de vazamento de conhecimento |
| Planos impossíveis           | Replanejamento ou rejeição            |
| Mistério                     | Revelação sustentada por evidências   |
| Simulação de longo prazo     | Estado íntegro                        |
| Falha durante geração        | Recuperação segura                    |
| Worker paralelo              | Determinismo preservado               |

## 72. CORPUS DE REGRESSÃO NARRATIVA

Criar um conjunto versionado de exemplos de:

- Frases corretas.
- Frases incorretas.
- Diálogos coerentes.
- Diálogos desconectados.
- Cenas relevantes.
- Cenas redundantes.
- Contradições temporais.
- Contradições espaciais.
- Erros de conhecimento.
- Erros psicológicos.
- Repetições semânticas.
- Problemas de correferência.
- Erros de continuidade.

Cada problema corrigido deve, quando viável, originar um teste de regressão.

## 73. BENCHMARKS DE QUALIDADE REAL

Avaliar as versões utilizando conjuntos equivalentes de configurações e sementes.

Realizar testes com:

- Obras curtas.
- Obras médias.
- Obras extensas.
- Diferentes gêneros.
- Diferentes quantidades de personagens.
- Diferentes universos.
- Histórias multiversais.
- Cenas de ação.
- Cenas emocionais.
- Diálogos.
- Investigações.
- Conflitos políticos.
- Treinamento.
- Desenvolvimento cotidiano.

Medir:

- Erros gramaticais por mil palavras.
- Contradições por capítulo.
- Violações de conhecimento.
- Erros de continuidade.
- Repetições semânticas.
- Relevância das cenas.
- Coerência de diálogos.
- Resolução de pendências.
- Diversidade narrativa.
- Latência.
- Consumo de memória.
- Taxa de rejeição de candidatos.
- Quantidade de revisões.
- Crescimento do armazenamento.

Não utilizar somente métricas internas como evidência de melhoria.

Criar mecanismos de avaliação humana cega, comparando versões sem identificar qual motor gerou cada texto.

Relatar limitações dos avaliadores automáticos.

## 74. CRITÉRIOS DE ACEITAÇÃO

Um sistema só será considerado implementado quando:

1. Possuir comportamento funcional.
2. Estiver integrado ao fluxo principal.
3. Possuir contratos definidos.
4. Possuir testes relevantes.
5. Não introduzir regressões conhecidas.
6. Possuir documentação suficiente.
7. Demonstrar melhoria verificável ou resolver um problema identificado.
8. Preservar determinismo quando aplicável.
9. Respeitar as restrições de desempenho.
10. Possuir mecanismos de falha e recuperação apropriados.

Não considerar funcionalidades concluídas com base apenas na existência de classes, funções ou arquivos.

---

# PARTE XIV — ROADMAP DE IMPLEMENTAÇÃO

## 75. FASE 1 — ESTABILIZAÇÃO DO NÚCLEO

Versão de referência: 2.6.

Implementar:

- Isolamento de instâncias.
- Eliminação de estados globais mutáveis.
- Transações.
- Rollback.
- Correção do modo leve.
- Correção da geração artificial de preenchimento.
- Testes de determinismo.
- Identificação das dependências específicas de Jujutsu.
- Linha de base de qualidade.
- Correção de erros gramaticais conhecidos.

## 76. FASE 2 — NÚCLEO SEMÂNTICO

Versão de referência: 3.0.

Implementar:

- Representação intermediária.
- IDs únicos.
- Grafo de conhecimento.
- Event sourcing.
- Pré-condições.
- Efeitos.
- Motor universal de regras.
- Inferência básica.
- Estados temporais e espaciais.
- Contratos entre módulos.

## 77. FASE 3 — MEMÓRIA AVANÇADA

Versão de referência: 3.1.

Implementar:

- Memória hierárquica.
- Memórias individuais.
- Recuperação contextual.
- Memória semântica.
- Memória episódica.
- Consolidação.
- Persistência.
- Snapshots.
- Retomada determinística.
- Sistema epistemológico.

## 78. FASE 4 — INTELIGÊNCIA DOS AGENTES

Versão de referência: 3.2.

Implementar:

- Agentes BDI.
- Necessidades.
- Personalidade dinâmica.
- Conflitos internos.
- Teoria da mente.
- Relacionamentos avançados.
- GOAP.
- Evolução individual.
- Simulação fora de cena.

## 79. FASE 5 — INTELIGÊNCIA NARRATIVA

Versão de referência: 3.3.

Implementar:

- Planejamento HTN.
- Busca de alternativas.
- Grafo causal.
- Consequências em cascata.
- Planejamento de cenas.
- Ritmo.
- Mistérios.
- Setup e payoff.
- Controle de informações.
- Replanejamento.

## 80. FASE 6 — LINGUAGEM NATURAL

Versão de referência: 3.4.

Implementar:

- Gramática composicional.
- Morfologia avançada.
- Sintaxe.
- Planejamento discursivo.
- Diálogos inteligentes.
- Voz individual.
- Correferência.
- Focalização.
- Léxico combinatório.
- Modelos probabilísticos.
- Diversidade semântica.

## 81. FASE 7 — CRÍTICA E AUTORREVISÃO

Versão de referência: 3.5.

Implementar:

- Críticos especializados.
- Restrições obrigatórias.
- Pontuação multidimensional.
- Revisão em múltiplas passagens.
- Reescrita controlada.
- Seleção de candidatos.
- Benchmarks.
- Calibração de métricas.

## 82. FASE 8 — MOTOR UNIVERSAL AUTÔNOMO

Versão de referência: 4.0.

Implementar:

- Aprendizado por feedback.
- Criatividade combinatória.
- Universalização.
- Pacotes independentes.
- Geração multiversal.
- Otimização.
- Web Workers.
- Simulação de obras extensas.
- Ferramentas de observabilidade.
- Interface de configuração avançada.

As versões são referências organizacionais, não exigências rígidas.

Ajuste a ordem conforme as dependências reais identificadas.

Não aguarde concluir toda a arquitetura semântica para corrigir problemas gramaticais evidentes ou melhorar diálogos existentes. Desenvolva incrementos verticais que produzam melhorias perceptíveis no fluxo real.

---

# PARTE XV — DOCUMENTAÇÃO E PROCEDIMENTO DE TRABALHO

## 83. DOCUMENTAÇÃO PERSISTENTE DO PROJETO

Criar e manter, adaptando aos padrões existentes:

```
docs/
├── AUDITORIA_TECNICA.md
├── ARQUITETURA_ATUAL.md
├── ARQUITETURA_ALVO.md
├── MAPA_DE_DEPENDENCIAS.md
├── ROADMAP.md
├── PROGRESSO.md
├── DECISOES_ARQUITETURAIS.md
├── CONTRATOS_DA_ENGINE.md
├── SISTEMAS_NARRATIVOS.md
├── SISTEMA_DE_MEMORIA.md
├── SISTEMA_LINGUISTICO.md
├── TESTES_E_BENCHMARKS.md
└── LIMITACOES_CONHECIDAS.md
```

Esses arquivos devem funcionar como memória persistente do desenvolvimento.

Registrar:

- O que foi identificado.
- O que foi corrigido.
- O que foi implementado.
- O que foi integrado.
- O que foi testado.
- O que continua pendente.
- Decisões arquiteturais.
- Motivos das decisões.
- Problemas conhecidos.
- Resultados experimentais.
- Próximas tarefas.

Se houver CLAUDE.md, integrá-lo às orientações do projeto.

Manter CLAUDE.md conciso, utilizando referências à documentação detalhada para evitar desperdício de contexto.

## 84. MODO DE EXECUÇÃO DO DESENVOLVIMENTO

Não responda somente com uma análise teórica, uma lista de ideias ou um roadmap.

Execute as modificações efetivamente no projeto.

Para cada etapa:

1. Analise o código relacionado.
2. Identifique o comportamento existente.
3. Defina os contratos necessários.
4. Implemente a solução.
5. Integre-a ao fluxo principal.
6. Execute os testes.
7. Gere narrativas de demonstração.
8. Analise os resultados.
9. Corrija regressões.
10. Atualize a documentação.
11. Registre pendências.
12. Prossiga para o próximo incremento viável.

Quando encontrar uma implementação existente que já resolve parte do problema, aperfeiçoe-a em vez de criar um sistema paralelo desnecessário.

Quando encontrar alternativas arquiteturais, escolha a mais adequada considerando qualidade, manutenção, desempenho e integração.

Não solicite aprovação para decisões técnicas rotineiras que possam ser tomadas de forma segura e reversível.

Preserve alterações anteriores do usuário e evite operações destrutivas no repositório.

Caso o volume de trabalho exceda a capacidade da sessão, conclua incrementos funcionais, registre o estado exato e deixe o projeto preparado para continuidade.

Nunca declare toda a missão concluída se sistemas importantes permanecerem pendentes.

---

# PARTE XVI — VERIFICAÇÃO FINAL DO COMPORTAMENTO NARRATIVO

## 85. COMPORTAMENTO ESPERADO

O motor deve conseguir produzir situações como a seguinte, sem depender de uma sequência de cenas integralmente pré-programada:

Um personagem deseja aprender uma técnica proibida.

O sistema identifica:

- Sua motivação.
- Seu conhecimento atual.
- Os requisitos da técnica.
- Os recursos necessários.
- Seus riscos.
- Os personagens capazes de ajudá-lo.
- As consequências potenciais.

O planejador cria alternativas.

O personagem decide investigar a técnica.

Outro agente percebe a investigação.

Esse agente possui seus próprios objetivos e decide agir.

A investigação produz novas informações.

Uma promessa antiga torna-se relevante.

O personagem encontra uma oportunidade, mas precisa escolher entre preservar sua saúde e aumentar seu poder.

A decisão altera seu estado físico e emocional.

Outros personagens reagem de acordo com seus conhecimentos e personalidades.

As consequências são registradas na memória.

Capítulos posteriores recuperam essas informações.

A realização linguística transforma toda essa cadeia em uma narrativa natural, com diálogos coerentes, pensamentos relevantes, transições adequadas e progressão emocional.

O motor verifica a produção, corrige problemas e preserva a continuidade.

Esse é o tipo de inteligência emergente que deve ser desenvolvido.

## 86. PERGUNTAS QUE O MOTOR DEVE CONSEGUIR RESPONDER INTERNAMENTE

Para cada acontecimento relevante, o motor deve conseguir determinar:

- O que aconteceu?
- Quem participou?
- Onde aconteceu?
- Quando aconteceu?
- Por que aconteceu?
- O acontecimento era possível?
- Quais eram as pré-condições?
- Qual era a intenção?
- O que mudou?
- Quem percebeu?
- Quem ficou sabendo?
- Quem ainda desconhece?
- Quais emoções foram produzidas?
- Quais objetivos foram alterados?
- Quais relações mudaram?
- Quais consequências surgiram?
- Quais acontecimentos anteriores se relacionam com isso?
- O que o leitor já sabe?
- Qual é a melhor maneira de narrar o acontecimento?
- Essa informação é relevante agora?
- Existem contradições?
- Existem alternativas melhores?
- O texto produzido representa corretamente a situação?

Essas perguntas devem ser resolvidas por estruturas e algoritmos, não necessariamente por processamento textual de linguagem natural.

## 87. OBJETIVO QUALITATIVO FINAL

O resultado final deve ser uma engine capaz de produzir narrativas que transmitam a impressão de possuir:

- Memória.
- Conhecimento.
- Intenção.
- Planejamento.
- Raciocínio.
- Contexto.
- Criatividade.
- Continuidade.
- Personalidade.
- Capacidade de revisão.
- Sensibilidade narrativa.

Não confundir essa impressão funcional com consciência ou compreensão humana real.

Em aspectos como continuidade factual, inventário, cronologia, causalidade e regras de universo, buscar uma precisão superior à geração textual não estruturada.

Em aspectos como naturalidade literária, variedade, criatividade aberta e flexibilidade linguística, buscar melhoria contínua por gramáticas composicionais, modelos estatísticos, planejamento discursivo e avaliação experimental.

Reconhecer que uma arquitetura não neural possui limitações e depende da cobertura de seus dados, regras e mecanismos de composição.

Não utilizar essas limitações como justificativa para aceitar sistemas superficiais.

---

# INSTRUÇÃO FINAL

Inicie agora a auditoria do repositório e a implementação.

Sua responsabilidade não é apenas produzir mais código, mais templates ou mais funcionalidades independentes.

Sua responsabilidade é construir um ecossistema narrativo integrado.

Priorize os cinco pilares fundamentais:

1. Representação semântica.
2. Memória hierárquica.
3. Planejamento causal.
4. Realização linguística.
5. Autorrevisão.

Todos esses pilares devem compartilhar uma representação consistente da realidade narrativa.

O objetivo é transformar o Motor Narrativo de um gerador procedural predominantemente baseado em frases em um simulador inteligente de realidades fictícias, capaz de converter suas próprias simulações em literatura.

Ao final de cada incremento, apresente:

- Arquivos modificados.
- Sistemas implementados.
- Correções realizadas.
- Integrações realizadas.
- Testes executados.
- Resultados dos testes.
- Exemplos de narrativas antes e depois.
- Impacto de desempenho.
- Limitações restantes.
- Próximos passos concretos.

Não invente resultados de testes, não esconda falhas e não considere funcionalidades incompletas como concluídas.

Analise, implemente, integre, teste, revise e aperfeiçoe continuamente.

## **Como recomendo utilizar esse prompt**

O prompt contém **87 seções de requisitos técnicos**, abrangendo todos os sistemas da auditoria anterior e alguns mecanismos complementares de inferência, criatividade combinatória, observabilidade e gerenciamento de incerteza.

Para um projeto dessa dimensão, recomendo utilizar o Claude Code diretamente na pasta do repositório, permitindo acesso aos arquivos, terminal e testes.

Também recomendo salvar o prompt como `ESPECIFICACAO_MOTOR_NARRATIVO_V4.md` dentro do projeto. Assim, mesmo quando o contexto do Claude for compactado ou uma nova sessão for iniciada, a especificação continuará disponível.

A prioridade relativa dos investimentos deveria ser aproximadamente esta:

### **Distribuição sugerida do esforço de desenvolvimento**

Linguagem, gramática e diálogos

**25%**

Semântica, simulação e causalidade

**25%**

Memória e conhecimento

**15%**

Planejamento narrativo

**15%**

Inteligência dos personagens

**10%**

Autorrevisão e aprendizado

**10%**

Distribuição conceitual de esforço, não uma estimativa de tempo de implementação.

## **Resultado arquitetural pretendido**

A principal preocupação que tive ao elaborar o prompt foi impedir que o Claude simplesmente acrescentasse dezenas de módulos independentes, aumentando enormemente o tamanho do projeto sem melhorar efetivamente a narrativa.

**O verdadeiro avanço acontecerá quando cada frase produzida possuir uma razão semântica, contextual, psicológica ou narrativa para existir.** Essa deve ser a premissa central de toda a evolução do motor.