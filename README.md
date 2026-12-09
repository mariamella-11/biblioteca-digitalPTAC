# Biblioteca Digital

## 1. Sobre o projeto

A Biblioteca Digital é uma aplicação desenvolvida com React que permite visualizar um catálogo de livros, filtrar por gênero, realizar empréstimos e devoluções, fazer reservas por e-mail e consultar a disponibilidade dos livros.

## 2. Como executar o projeto

1. Instale as dependências:

```bash
npm install
```

2. Inicie o projeto:

```bash
npm run dev
```

3. Acesse o endereço indicado no terminal.

## 3. Decisões técnicas

- **React:** utilizado para construir a interface por meio de componentes.
- **Vite:** utilizado para iniciar e executar o projeto.
- **Tailwind CSS:** utilizado para estilizar a aplicação e criar o layout responsivo.
- **shadcn/ui:** utilizado para os componentes de interface.
- **useState:** utilizado para controlar os estados da aplicação.
- **useEffect:** utilizado para gerenciar a inscrição e a limpeza dos eventos.
- **Event Bus:** utilizado para comunicar as ações da aplicação ao painel de atividades.
- **Separação de arquivos:** os dados dos livros ficam em um arquivo separado dos componentes.

## 4. RF7 — Consulta de disponibilidade e Event Loop

O JavaScript executa primeiro o código síncrono. Depois, processa as microtasks, como as callbacks de `Promise.then()`, e, em seguida, as macrotasks, como as callbacks de `setTimeout()`.

Assim, em um exemplo com uma Promise já resolvida e um `setTimeout`, a ordem é:

1. Código síncrono.
2. Promise (`microtask`).
3. setTimeout (`macrotask`).

No projeto, a Promise possui um atraso de 2 segundos. Por isso, o `setTimeout` com atraso de 0 ms é executado antes da resolução dessa Promise.

## 5. Diagrama do Observer

```text
Ação realizada na aplicação
          |
          v
      eventBus
          |
          v
        emit()
          |
          v
Listeners inscritos
      subscribe()
          |
          v
    ActivityPanel
          |
          v
Exibe o registro da atividade
```

O método `subscribe()` registra os ouvintes dos eventos, enquanto `emit()` comunica uma nova atividade. O `unsubscribe()` remove a inscrição quando o componente deixa de utilizá-la.

## 6. Capturas de tela

### Desktop

![Biblioteca Desktop](public/imagem/print-desktop.png)

### Celular

![Biblioteca Desktop](public/imagem/print-celular.png)

### Tema escuro

![Biblioteca Desktop](public/imagem/temaescuro.png)

## 7. Lista de commits

1. `Initial commit`
2. `chore: configurar projeto com React, Vite e Tailwind`
3. `feat: adicionei catalogo de livros e sistema de eventos`
4. `feat: criei o componente de cabecalho da biblioteca`
5. `feat: criei componente de filtros por genero`
6. `feat: criar componentes de cartoes e grade de livros`
7. `feat: integrar catalogo e implementar filtros por genero`
8. `feat: implementar painel de emprestimos e devolucoes`
9. `feat: adicionei formulario de reservas com validacao`
10. `feat: implementei o modo escuro na biblioteca`
11. `feat: implementei o painel de atividades com observer`
12. `feat: adicionar consulta de disponibilidade com promise`
13. `feat: adicionar rodape da biblioteca`
14. `feat: adicionei o README e fiz algumas alterações`
