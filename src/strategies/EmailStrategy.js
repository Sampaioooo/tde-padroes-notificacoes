const NotificacaoStrategy = require('./NotificacaoStrategy');

class EmailStrategy extends NotificacaoStrategy {
  enviar(mensagem, venda) {
    return `[EMAIL] Para: ${venda.cliente.email} | ${mensagem}`;
  }
}

module.exports = EmailStrategy;
