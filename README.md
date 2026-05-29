# TDE - Padroes de Projeto de Software

Projeto desenvolvido para o Trabalho Discente Efetivo da disciplina de Padroes de Projeto de Software, no curso de Analise e Desenvolvimento de Sistemas da UNIFACEMA.

## Tema

Sistema de notificacoes acionado apos uma venda realizada.

## Objetivo

Criar um prototipo que integre os padroes Observer e Strategy, permitindo que diferentes acoes sejam executadas apos um evento e que o meio de comunicacao possa ser alterado dinamicamente sem modificar a estrutura principal do sistema.

## Padroes utilizados

### Observer

O padrao Observer foi aplicado na classe `VendaSubject`. Ela mantem uma lista de observadores e os notifica quando uma venda e realizada.

Classes relacionadas:

- `VendaSubject`
- `Observer`
- `NotificadorVendaObserver`

### Strategy

O padrao Strategy foi aplicado para definir diferentes formas de envio de notificacao.

Classes relacionadas:

- `NotificacaoStrategy`
- `EmailStrategy`
- `SmsStrategy`
- `LogStrategy`

## Como executar

```bash
npm start
```

## Estrutura do projeto

```txt
tde-padroes-notificacoes/
├── src/
│   ├── events/
│   │   └── VendaSubject.js
│   ├── observers/
│   │   ├── Observer.js
│   │   └── NotificadorVendaObserver.js
│   ├── services/
│   │   └── VendaService.js
│   ├── strategies/
│   │   ├── NotificacaoStrategy.js
│   │   ├── EmailStrategy.js
│   │   ├── SmsStrategy.js
│   │   └── LogStrategy.js
│   └── index.js
├── docs/
│   └── RELATORIO_TECNICO.md
├── package.json
└── README.md
```

## Diagrama de Classes UML

```mermaid
classDiagram
    class VendaService {
        -vendaSubject
        +realizarVenda(dadosVenda)
    }

    class VendaSubject {
        -observers
        +adicionarObserver(observer)
        +removerObserver(observer)
        +notificar(venda)
    }

    class Observer {
        +atualizar(venda)
    }

    class NotificadorVendaObserver {
        -nome
        -estrategiaNotificacao
        +atualizar(venda)
        +trocarEstrategia(novaEstrategia)
    }

    class NotificacaoStrategy {
        +enviar(mensagem, venda)
    }

    class EmailStrategy {
        +enviar(mensagem, venda)
    }

    class SmsStrategy {
        +enviar(mensagem, venda)
    }

    class LogStrategy {
        +enviar(mensagem, venda)
    }

    VendaService --> VendaSubject
    VendaSubject --> Observer
    Observer <|-- NotificadorVendaObserver
    NotificadorVendaObserver --> NotificacaoStrategy
    NotificacaoStrategy <|-- EmailStrategy
    NotificacaoStrategy <|-- SmsStrategy
    NotificacaoStrategy <|-- LogStrategy
```

## Por que a solucao e escalavel

A solucao e escalavel porque novos observadores podem ser adicionados sem alterar o servico de vendas, e novos canais de notificacao podem ser criados implementando novas estrategias. Dessa forma, o sistema pode crescer sem exigir mudancas diretas nas classes principais.
