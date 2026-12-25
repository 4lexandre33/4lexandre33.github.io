# Técnicas opcionais — benefício × custo em CPU (MN-S01)

Gerado por `node tools/mn/comparar-tecnicas.mjs`. Orçamento por chamada: 5% do custo de um capítulo nesta máquina (257.5 ms → 12.876 ms). A e B rodam sobre a mesma entrada e com os mesmos limites.

| Família | Módulo | Onde se aplica | Métrica | A | B | Decisão |
|---|---|---|---|---|---|---|
| recuperação | recuperacao-hibrida.js | lembranças opcionais (fatos obrigatórios continuam por ID e causa) | MRR em 6 consultas rotuladas | BM25 só léxico: 0.3333 · 0.152 ms | híbrida (expansão, estrutura, causal): 1 · 1.212 ms | **incorporar** |
| emoções | emocoes-multitemporais.js | personagens com arco longo (desgaste que se acumula sem virar emoção do momento) | expectativas do cenário cumpridas (de 2) | uma escala, meia-vida de 1 capítulo: 1 · 0.004 ms | quatro escalas (OCC, regulação): 2 · 0.044 ms | **incorporar** |
| repetição estrutural | diversidade-niveis.js | revisão da obra (cena, conflito e arco repetidos com outras palavras) | repetições plantadas achadas (de 1) | frase igual no texto: 0 · 0.201 ms | assinatura por nível: 1 · 1.906 ms | **auditar** |
| planejamento hierárquico | htn-niveis.js × htn-operadores.js | execução de planos de personagem (o esqueleto por níveis segue como estrutura e horizonte) | obstáculo muda a cadeia de planos (0/1) | esqueleto por níveis (htn-niveis): 0 · 2.081 ms | HTN com operadores reais (htn-operadores): 1 · 0.748 ms | **incorporar** |
| intenção do autor × do personagem | ipocl.js | auditoria: ação voluntária sem intenção que a explique | ação solta plantada achada (de 1) | sem auditoria: 0 · 0.008 ms | acoesSemIntencao: 1 · 0.142 ms | **auditar** |
| cânone com dependências | canone.js | carregar pacote (eventos canônicos) | defeitos plantados achados (de 3) | sem validação: 0 · 0 ms | validarCanone: 3 · 0.01 ms | **auditar** |
| confirmar depois de validar | confirmacao.js | revisão de rascunho com efeitos no mundo | rascunhos inválidos que não sujam o núcleo (de 10) | emitir e validar depois: 0 · 0.182 ms | transacional (revisarEConfirmar): 10 · 0.084 ms | **incorporar** |

## Decisões fundamentadas

- **recuperação** (incorporar): MRR em 6 consultas rotuladas: A 0.3333 × B 1; CPU A 0.152 ms × B 1.212 ms (orçamento 12.876 ms); custo por consulta.
- **emoções** (incorporar): expectativas do cenário cumpridas (de 2): A 1 × B 2; CPU A 0.004 ms × B 0.044 ms (orçamento 12.876 ms).
- **repetição estrutural** (auditar): repetições plantadas achadas (de 1): A 0 × B 1; CPU A 0.201 ms × B 1.906 ms (orçamento 12.876 ms).
- **planejamento hierárquico** (incorporar): obstáculo muda a cadeia de planos (0/1): A 0 × B 1; CPU A 2.081 ms × B 0.748 ms (orçamento 12.876 ms); htn-niveis continua útil para horizonte móvel, não como executor.
- **intenção do autor × do personagem** (auditar): ação solta plantada achada (de 1): A 0 × B 1; CPU A 0.008 ms × B 0.142 ms (orçamento 12.876 ms); na obra real de 4 capítulos o auditor aponta 0 ação(ões) sem intenção registrada.
- **cânone com dependências** (auditar): defeitos plantados achados (de 3): A 0 × B 3; CPU A 0 ms × B 0.01 ms (orçamento 12.876 ms).
- **confirmar depois de validar** (incorporar): rascunhos inválidos que não sujam o núcleo (de 10): A 0 × B 10; CPU A 0.182 ms × B 0.084 ms (orçamento 12.876 ms); custo por rascunho.

Os números variam entre máquinas e execuções; a regra de decisão é fixa (melhor e barato → incorporar ou auditar; melhor e caro → opcional; não melhor → descartar).
