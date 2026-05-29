const NotificacaoStrategy = require('./NotificacaoStrategy');

class SmsStrategy extends NotificacaoStrategy {
  enviar(mensagem, venda) {
    return `[SMS] Para: ${venda.cliente.telefone} | ${mensagem}`;
  }
}

module.exports = SmsStrategy;
