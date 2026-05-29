const VendaSubject = require('./events/VendaSubject');
const VendaService = require('./services/VendaService');
const NotificadorVendaObserver = require('./observers/NotificadorVendaObserver');
const EmailStrategy = require('./strategies/EmailStrategy');
const SmsStrategy = require('./strategies/SmsStrategy');
const LogStrategy = require('./strategies/LogStrategy');

const vendaSubject = new VendaSubject();

const notificadorEmail = new NotificadorVendaObserver('Notificador por email', new EmailStrategy());
const notificadorSms = new NotificadorVendaObserver('Notificador por SMS', new SmsStrategy());
const notificadorLog = new NotificadorVendaObserver('Registro de log', new LogStrategy());

vendaSubject.adicionarObserver(notificadorEmail);
vendaSubject.adicionarObserver(notificadorSms);
vendaSubject.adicionarObserver(notificadorLog);

const vendaService = new VendaService(vendaSubject);

const resultados = vendaService.realizarVenda({
  id: 1001,
  cliente: {
    nome: 'Maria Silva',
    email: 'maria@email.com',
    telefone: '(99) 99999-9999'
  },
  valor: 250.5
});

console.log('Resultado das notificacoes:');
resultados.forEach((resultado) => console.log(resultado));

console.log('\nAlterando estrategia em tempo de execucao:');
notificadorSms.trocarEstrategia(new EmailStrategy());

const novosResultados = vendaService.realizarVenda({
  id: 1002,
  cliente: {
    nome: 'Joao Santos',
    email: 'joao@email.com',
    telefone: '(98) 98888-8888'
  },
  valor: 499.9
});

novosResultados.forEach((resultado) => console.log(resultado));
