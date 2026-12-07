# Libras Cards

Aplicação web para ajudar na aprendizagem da Língua Brasileira de Sinais (Libras).

É um projeto de estudos. Os sinais devem ser conferidos em fontes oficiais.

> **Status:** esta versão ainda não inclui as imagens dos sinais.
> Os cards mostram apenas o caractere. As imagens serão adicionadas depois.

![Tela do Libras Cards com a palavra LIBRAS formada](docs/captura.png)

## Funcionalidades

- Grade com 36 cards (letras de A a Z e números de 0 a 9).
- Formar a palavra clicando em cada card.
- Apagar o último caractere.
- Apagar tudo.

## Tecnologias

React, TypeScript, Vite

## Como rodar

Pré-requisito: [Node.js] instalado.

1. Clone o repositório: `git clone https://github.com/Gui092/libras-cards.git`
2. Entre na pasta: `cd libras-cards`
3. Instale as dependências: `npm install`
4. Inicie o projeto: `npm run dev`
5. Abra no navegador: `http://localhost:5173`

## Decisões de projeto

- Estado guardado no componente `App`.
- Limite de 30 caracteres: evita que a página trave ou quebre o layout.
- `id` restrito a `Caractere`: o TypeScript recusa qualquer id fora dos 36 caracteres.

## Imagens

Esta versão ainda não inclui imagens dos sinais.

## Status e próximos passos

- Adicionar imagens dos 36 sinais, feitas pelo autor.
- Letras que exigem movimento (como J e Z) precisam de GIF ou vídeo.
