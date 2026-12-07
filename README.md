# Biblioteca da Hello Kitty 🎀

Projeto de uma biblioteca digital desenvolvido com React, Vite e Tailwind CSS.

## Como executar

```bash
npm install
npm run dev
```

## Tecnologias utilizadas

- React
- Vite
- Tailwind CSS
- JavaScript

## Funcionamento

O projeto permite visualizar livros, filtrar por gênero, realizar empréstimos, devolver livros e solicitar reservas por e-mail.

## Observer Pattern

O Event Bus permite que os componentes recebam notificações sobre as atividades realizadas.

```mermaid
flowchart TD
    A[App] --> B[Event Bus]
    B --> C[ActivityPanel]
    C --> D[Exibe atividades]
```

## Teste de disponibilidade (RF7)

A execução acontece nesta ordem:

1. Código síncrono.
2. Promise (`.then`), na fila de microtasks.
3. `setTimeout`, na fila de macrotasks.

## Prints do projeto

### Tela principal
![Tela principal](biblioteca/prints/telaInicial.png)

### Tela em dispositivo móvel - claro
![Tela mobile - claro](biblioteca/prints/mobileClaro.jpeg)

### Tela em dispositivo móvel - escuro
![Tela mobile - escuro](biblioteca/prints/mobileEscuro.jpeg)

### Modo escuro - desktop
![Modo escuro - desktop](biblioteca/prints/escuroDesktop.png)

## Commits
- feat: configuração do projeto e criação do catálogo de livros
- feat: criação dos componentes da biblioteca principal
- feat: adição de componentes de reserva e atividade
- feat: adição de tema escuro à biblioteca
- feat: estilização completa para o tema escuro
- feat: simulação de verificação de disponibilidade de livro
- feat : adição de imagens e README


