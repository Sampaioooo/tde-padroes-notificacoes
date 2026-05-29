# Relatorio Tecnico - TDE de Padroes de Projeto de Software

## 1. Introducao

Este trabalho apresenta o desenvolvimento de um prototipo de sistema de notificacoes acionado apos a realizacao de uma venda. A proposta foi aplicar os padroes Observer e Strategy de forma integrada, simulando uma situacao comum em sistemas reais: executar diferentes acoes apos um evento importante do sistema.

## 2. Objetivo

O objetivo do projeto foi criar uma solucao simples, organizada e escalavel para disparar notificacoes apos uma venda realizada. O sistema permite o envio de mensagens por diferentes canais, como email, SMS e registro em log, sem alterar diretamente a classe responsavel pela venda.

## 3. Ferramentas utilizadas

Foram utilizadas as seguintes ferramentas:

- JavaScript, para implementar o prototipo.
- Node.js, para executar o codigo.
- VS Code, para edicao do projeto.
- Git e GitHub, para versionamento e hospedagem.
- Mermaid, para representar o Diagrama de Classes UML.

## 4. Contexto do sistema

O sistema simula uma venda realizada. Quando a venda acontece, o evento e enviado para uma estrutura observavel. Essa estrutura notifica todos os observadores cadastrados. Cada observador utiliza uma estrategia de notificacao para definir como a mensagem sera enviada.

## 5. Aplicacao do padrao Observer

O padrao Observer foi aplicado por meio da classe `VendaSubject`. Ela possui uma lista de observadores e disponibiliza metodos para adicionar, remover e notificar esses observadores.

Quando uma venda e realizada pela classe `VendaService`, o metodo `notificar` da classe `VendaSubject` e executado, avisando todos os observadores cadastrados.

Classes principais do Observer:

- `VendaSubject`
- `Observer`
- `NotificadorVendaObserver`

## 6. Aplicacao do padrao Strategy

O padrao Strategy foi aplicado para permitir diferentes formas de comunicacao. Em vez de fixar uma unica forma de envio, o sistema trabalha com estrategias independentes.

Estrategias implementadas:

- `EmailStrategy`
- `SmsStrategy`
- `LogStrategy`

Cada estrategia possui seu proprio metodo `enviar`, permitindo substituir o canal de comunicacao sem alterar a classe principal do notificador.

## 7. Integracao entre Observer e Strategy

A integracao acontece na classe `NotificadorVendaObserver`. Ela e acionada pelo Observer quando uma venda ocorre e, ao receber o evento, utiliza uma Strategy para definir como a notificacao sera enviada.

Fluxo resumido:

```txt
Venda realizada
-> VendaSubject notifica os observers
-> NotificadorVendaObserver recebe a venda
-> Strategy escolhida envia a mensagem
```

## 8. Diagrama de Classes UML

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

## 9. Boas praticas aplicadas

O codigo foi separado por responsabilidade, evitando que uma unica classe concentrasse todo o comportamento do sistema. Cada estrategia possui uma funcao especifica, e o servico de vendas nao precisa conhecer os detalhes de envio das notificacoes.

Tambem foi aplicada uma nomenclatura clara para classes, metodos e arquivos, facilitando a leitura e manutencao do projeto.

## 10. Conclusao

A atividade demonstrou como os padroes Observer e Strategy podem ser usados juntos para criar sistemas mais flexiveis. O Observer permite reagir a eventos sem acoplar diretamente os componentes, enquanto o Strategy permite trocar o comportamento de envio de notificacoes sem modificar a estrutura principal.

Com isso, o sistema pode ser expandido facilmente, adicionando novos observadores ou novas estrategias de comunicacao conforme a necessidade.

## 11. Link do codigo-fonte

Adicionar aqui o link final do GitHub ou informar que o codigo sera entregue em arquivo compactado.
