# Canvas de imagens

Site estático com um canvas em tela cheia onde você cola imagens da área de transferência e as organiza livremente.

## Como usar

- **Colar:** copie qualquer imagem e pressione `Ctrl+V` (ou `Cmd+V`) na página. O botão **Colar** faz o mesmo onde o navegador permitir.
- **Arrastar arquivo:** solte um arquivo de imagem sobre o canvas.
- **Mover:** arraste a imagem (mouse ou toque). Ao selecionar, ela vai para a frente.
- **Redimensionar:** arraste os quadradinhos dos cantos (mantém a proporção).
- **Camadas:** botões **Frente** e **Trás**, ou `Ctrl+]` e `Ctrl+[`.
- **Excluir:** botão **Excluir** ou tecla `Delete`.
- **Exportar PNG:** gera uma imagem com todas as figuras do canvas.
- O estado é salvo automaticamente no navegador (IndexedDB).

## Rodar localmente

Abra `index.html` no navegador. Para testar o botão Colar, sirva por `http://localhost` (ex.: `python3 -m http.server`), pois a API da área de transferência exige contexto seguro.

## Publicar no GitHub Pages

1. Suba `index.html`, `style.css`, `app.js` e este README para a branch `main`.
2. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. Abra `https://<seu-usuario>.github.io/<nome-do-repositorio>/`.
