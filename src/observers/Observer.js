class Observer {
  atualizar() {
    throw new Error('O metodo atualizar deve ser implementado pelo observer concreto.');
  }
}

module.exports = Observer;
