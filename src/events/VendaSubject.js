class VendaSubject {
  constructor() {
    this.observers = [];
  }

  adicionarObserver(observer) {
    this.observers.push(observer);
  }

  removerObserver(observerRemovido) {
    this.observers = this.observers.filter((observer) => observer !== observerRemovido);
  }

  notificar(venda) {
    return this.observers.map((observer) => observer.atualizar(venda));
  }
}

module.exports = VendaSubject;
