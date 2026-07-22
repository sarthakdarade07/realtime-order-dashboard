const pool = require('../config/db');
const { dbEvents, addClient } = require('../utils/eventBus');

exports.streamOrders = (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const removeClient = addClient(res);

  req.on('close', () => {
    removeClient();
  });
};

exports.getOrders = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM orders ORDER BY updated_at DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { customer_name, product_name, status } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO orders (customer_name, product_name, status) VALUES (?, ?, ?)',
      [customer_name, product_name, status || 'pending']
    );
    
    dbEvents.emit('order_changed', { type: 'INSERT', id: result.insertId, details: `New order added for ${customer_name}` });
    
    res.status(201).json({ id: result.insertId, message: 'Order created' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    await pool.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    
    dbEvents.emit('order_changed', { type: 'UPDATE', id, details: `Status changed to '${status}'` });
    
    res.json({ message: 'Order updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    
    await pool.execute('DELETE FROM orders WHERE id = ?', [id]);
    
    dbEvents.emit('order_changed', { type: 'DELETE', id, details: `Order permanently deleted` });
    
    res.json({ message: 'Order deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
