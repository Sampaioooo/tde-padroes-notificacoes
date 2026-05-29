class NotificacaoStrategy {
  enviar() {
    throw new Error('O metodo enviar deve ser implementado pela estrategia concreta.');
  }
}

module.exports = NotificacaoStrategy;
