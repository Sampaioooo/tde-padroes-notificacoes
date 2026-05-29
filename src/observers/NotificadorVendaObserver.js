const Observer = require('./Observer');

class NotificadorVendaObserver extends Observer {
  constructor(nome, estrategiaNotificacao) {
    super();
    this.nome = nome;
    this.estrategiaNotificacao = estrategiaNotificacao;
  }

  atualizar(venda) {
    const mensagem = this.#montarMensagem(venda);
    return this.estrategiaNotificacao.enviar(mensagem, venda);
  }

  trocarEstrategia(novaEstrategia) {
    this.estrategiaNotificacao = novaEstrategia;
  }

  #montarMensagem(venda) {
    return `Venda realizada para ${venda.cliente.nome} no valor de R$ ${venda.valor.toFixed(2)}.`;
  }
}

module.exports = NotificadorVendaObserver;
