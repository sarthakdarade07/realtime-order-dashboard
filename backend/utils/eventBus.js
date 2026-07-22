const EventEmitter = require('events');

const dbEvents = new EventEmitter();
let clients = [];

const addClient = (res) => {
  clients.push(res);
  return () => {
    clients = clients.filter(client => client !== res);
  };
};

const broadcast = (eventData) => {
  clients.forEach(client => {
    client.write(`data: ${JSON.stringify(eventData)}\n\n`);
  });
};

dbEvents.on('order_changed', broadcast);

module.exports = {
  dbEvents,
  addClient
};
