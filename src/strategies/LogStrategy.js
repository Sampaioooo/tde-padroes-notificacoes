const NotificacaoStrategy = require('./NotificacaoStrategy');

class LogStrategy extends NotificacaoStrategy {
  enviar(mensagem, venda) {
    return `[LOG] Venda ${venda.id} registrada no sistema | ${mensagem}`;
  }
}

module.exports = LogStrategy;
