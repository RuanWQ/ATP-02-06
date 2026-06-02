# Lista de Tarefas

Aplicacao web simples desenvolvida com **HTML**, **CSS** e **JavaScript** para praticar manipulacao do DOM, eventos e interacoes dinamicas no navegador.

O projeto permite que o usuario adicione tarefas, visualize os itens criados, destaque tarefas ao passar o mouse e exclua itens com uma animacao de fade-out.

## Funcionalidades

- Adicionar novas tarefas pela entrada de texto.
- Validar o formulario para impedir tarefas vazias.
- Criar elementos dinamicamente com JavaScript.
- Excluir tarefas usando delegacao de eventos.
- Destacar tarefas com efeito visual ao passar o mouse.
- Remover tarefas com animacao de fade-out.
- Layout responsivo para telas menores.

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript

## Conceitos Praticados

Este projeto foi feito para praticar os seguintes recursos:

- Estruturacao de elementos HTML.
- Evento de clique.
- Uso de `addEventListener`.
- Criacao de elementos com `document.createElement`.
- Validacao de entrada com `preventDefault`.
- Delegacao de eventos.
- Remocao de elementos com `.remove()`.
- Evento `mouseover`.
- Animacao de remocao com `fade-out`.

## Como Executar

1. Clone ou baixe este repositorio.
2. Abra o arquivo `index.html` no navegador.
3. Digite uma tarefa no campo de texto.
4. Clique no botao `+` para adicionar.
5. Passe o mouse sobre uma tarefa para destacar.
6. Clique em `X` para excluir uma tarefa.

Nao e necessario instalar dependencias ou iniciar servidor local.

## Estrutura do Projeto

```text
.
+-- index.html
+-- style.css
+-- script.js
`-- README.md
```

## Arquivos

`index.html`  
Contem a estrutura principal da pagina, incluindo formulario, campo de texto, botao e lista de tarefas.

`style.css`  
Define o visual da aplicacao, responsividade, destaque dos itens e animacao de fade-out.

`script.js`  
Controla a logica da lista de tarefas: validacao, criacao dinamica, eventos, destaque e exclusao.

## Objetivo da Atividade

Construir uma pequena aplicacao interativa para reforcar o uso de eventos no JavaScript e a manipulacao dinamica de elementos HTML.

Ao final, a aplicacao permite adicionar, validar, destacar e excluir tarefas de forma simples e interativa.
