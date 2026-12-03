# Libras Card

Aplicação web para ajudar na aprendizagem da linguagem de sinais (libras).

## Funcionalidades

- Grade com 36 sinais.
- Formar a palavra clicando em cada card.
- Apagar último caractere escolhido.
- Apagar tudo.

## Tecnologias

React, TypeScript, Vite

## Como rodar

1. Clone o repositório: git clone https://github.com/Gui092/libras-cards.git
2. cd libras-cards
3. `npm install`
4. `npm run dev`

## Decisões de projeto

- Estado guardado no componente `App`.
- Limite de 30 caracteres -> Evita que a página trave ou quebre o layout.
- Id restrito a `Caractere` -> O TypeScript recusa qualquer id fora dos 36 caracteres.
- Imagem apenas local -> Não depende de sites externos e não expõe o IP do visitante.

## Créditos

Ícones: serão feitos por mim.
Créditos: conferi os sinais no site:

## Status e próximos passos

- Adicionar as fotos dos 36 sinais.
- Letras que exigem movimento (como J e Z) precisam de GIF ou vídeo.
- Mostrar o card sem imagem quando o arquivo não existir.
