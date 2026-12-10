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
- Limite de 50 caracteres por frase.

## Tecnologias

React, TypeScript, Vite, Vitest e Testing Library.

## Como rodar

Pré-requisito: [Node.js] instalado.

1. Clone o repositório: `git clone https://github.com/Gui092/libras-cards.git`
2. Entre na pasta: `cd libras-cards`
3. Instale as dependências: `npm install`
4. Inicie o projeto: `npm run dev`
5. Abra no navegador: `http://localhost:5173`

## Testes

Para rodar os testes uma vez: `npm run test:run`

Os testes cobrem a regra da frase (função pura) e o comportamento da tela:
formar frases, apagar, limpar e o botão de espaço.

## Decisões de projeto

- Estado guardado no componente `App`, que repassa dados e funções por props.
- A regra de quando uma tecla pode ser adicionada fica numa função pura (`podeAdicionar`), testada em separado. Os cards e o botão de espaço usam a mesma regra.
- Limite de 50 caracteres: evita que a página trave ou quebre o layout.
- O espaço não pode ser o primeiro caractere nem aparecer duas vezes seguidas.
- O botão de espaço fica desabilitado quando a regra o recusaria, para mostrar o estado ao usuário.
- `id` restrito ao tipo `Caractere`: o TypeScript recusa qualquer valor fora dos 36 caracteres.
- Acessibilidade: cards e botões são `<button>` (funcionam com teclado), têm nome acessível e foco visível. A frase é uma região `status`, anunciada por leitores de tela.
- Nenhum uso de `dangerouslySetInnerHTML`, e o estado nunca é alterado diretamente.

## Imagens

Esta versão ainda não inclui imagens dos sinais.

## Status e próximos passos

- Adicionar imagens dos 36 sinais, feitas pelo autor.
- Letras que exigem movimento (como J e Z) precisam de GIF ou vídeo.
