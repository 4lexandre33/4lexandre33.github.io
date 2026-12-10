# Corpus

Cada arquivo `.json` é um gabarito: o texto + a anotação de cada frase.

```json
{
  "fonte": "nome-ou-url",
  "personagens": ["Gojo|Satoru", "Megumi"],
  "texto": "parágrafos separados por linha em branco",
  "frases": [
    { "texto": "Megumi viu o sensei.", "funcoes": ["representar", "focalizar"], "dominante": "focalizar",
      "focalizador": "Megumi", "interiorizado": null, "modo": null }
  ]
}
```

- `gabarito/`: usado para ajustar as heurísticas.
- `teste-cego/`: anotado antes de rodar o motor e nunca usado nos ajustes; serve para medir de verdade.

Regras de anotação usadas até aqui:
- No indireto livre, juízo e ironia são da personagem: marque `interiorizar`, não `avaliar`.
- O focalizador da cena vale desde a primeira frase dela, mesmo antes da primeira marca.
- Em quebras de cena (`***`), `focalizador` fica `null`.

O userscript exporta neste mesmo formato (botão "Exportar anotação"). Fics de outras pessoas só com permissão.
