class VendaService {
  constructor(vendaSubject) {
    this.vendaSubject = vendaSubject;
  }

  realizarVenda(dadosVenda) {
    const venda = {
      id: dadosVenda.id,
      cliente: dadosVenda.cliente,
      valor: dadosVenda.valor,
      data: new Date().toISOString()
    };

    return this.vendaSubject.notificar(venda);
  }
}

module.exports = VendaService;
