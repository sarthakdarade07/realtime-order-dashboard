const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// SSE stream for real-time updates
router.get('/stream', orderController.streamOrders);

// Standard CRUD endpoints
router.get('/', orderController.getOrders);
router.post('/', orderController.createOrder);
router.put('/:id', orderController.updateOrderStatus);
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
