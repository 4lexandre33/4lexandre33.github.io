# Escala medida e projetada (J06, J07, J08, R03–R06)

Por decisão do dono (2026-12-26), as homologações grandes foram medidas em parte e projetadas. Nada aqui é rotulado como executado sem ter sido.

## J06 · 1.000 × 5.000 (medido)
Capítulos: 1000 · palavras: 5997434 · abaixo do mínimo: 0 · íntegros: true · reinícios: {"trocasDeProcesso":25,"quedasPorFaltaDeMemoria":4,"quedaInjetada":null,"processosQueTerminaramComErro":7}

## J07 · 1.000 × 10.000 (não homologado)
Sem piso: 100 capítulos sem piso (alvo interno 14500) · abaixo de 10 mil: 100 · média: 7528 · projeção de 1.000: {"capitulos":1000,"msTotal":59432210,"horas":16.51,"msUltimoCapitulo":101211.2,"discoBytes":1074421760,"discoMB":1024.6,"cabe":true,"extrapolacao":false}
Com o piso (sem bloquear): 30 capítulos com o piso de 10 mil sem bloquear (cenas extras e alvo interno do piso) · abaixo de 10 mil: 26 · média: 9039

## J08 · 10.000 × 5.000 (não homologado)
Projeção: {"capitulos":10000,"msTotal":622365957,"horas":172.88,"msUltimoCapitulo":118127.9,"discoBytes":3914096640,"discoMB":3732.8,"cabe":true,"extrapolacao":false}
Apoio medido: {"capitulos":60,"reinicios":{"trocasDeProcesso":4,"quedasPorFaltaDeMemoria":0,"quedaInjetada":{"queda":"3:eventos","em":"2026-12-26T14:41:40.842Z"},"processosQueTerminaramComErro":0},"marcos":[{"capitulo":1,"ok":true,"palavras":6686},{"capitulo":10,"ok":true,"palavras":6749},{"capitulo":60,"ok":true,"palavras":6209}],"exportacao":{"capitulos":60,"palavras":387328,"impressao":"9ea8753b"},"integros":true,"causasSoltas":0}

## R03 · antes do ensaio de 100 mil
Espaço livre: 44.6 GB · custo marginal: {"a":6334.156,"b":11.17937,"bytesPorCapitulo":391409.664,"amostras":1000,"maiorCapituloMedido":1000} · limites: {"checkpointMBPorCapitulo":0.153,"memoriaPorProcessoMB":4500,"observacao":"o checkpoint cresce com o histórico (≈0,15 MB por capítulo medido): em 100 mil capítulos passaria de 15 GB por lote — o runner atual não serve para essa escala sem checkpoint incremental"}

## R04 · 50 mil e 100 mil × 5.000 (só projeção)
50 mil: {"capitulos":50000,"msTotal":14291199784,"horas":3969.78,"msUltimoCapitulo":565302.7,"discoBytes":19570483200,"discoMB":18663.9,"cabe":true,"extrapolacao":true}
100 mil: {"capitulos":100000,"msTotal":56530824569,"horas":15703.01,"msUltimoCapitulo":1124271.2,"discoBytes":39140966400,"discoMB":37327.7,"cabe":true,"extrapolacao":true}

## R05 · teto 100 mil × 10.000
Orçamento teórico: 1 bilhão de palavras; projeção: {"capitulos":100000,"msTotal":419968913278,"horas":116658.03,"msUltimoCapitulo":8381725,"discoBytes":107442176000,"discoMB":102464.8,"cabe":false,"extrapolacao":true}; execução real: nenhuma; não exigido no perfil principal.

## R06 · relatório de escala extrema
Rótulo "100 mil integrais": não — sem manifesto completo, indexação, consultas remotas e provas de restauração de 100 mil capítulos integrais: nada é rotulado como tal.


Nota: a medição com piso de 10 mil sem bloquear foi refeita com o motor da v5.77 (`execucoes/j07c/`: 30 capítulos, média 9.039, 26 abaixo de 10 mil). A primeira (`execucoes/j07b/`, média 9.217, 26 abaixo) usou o motor antes do alvo interno do piso subir para 1,45× (teto 15 mil). As duas dizem o mesmo: o piloto não sustenta 10 mil palavras por capítulo.
