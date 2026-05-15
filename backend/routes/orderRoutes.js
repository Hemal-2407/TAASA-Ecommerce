// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const ctrl = require('../controllers/orderController');

router.get('/my',      protect, ctrl.getMyOrders);
router.get('/',        protect, admin, ctrl.getAllOrders);
router.get('/:id',     protect, ctrl.getOrder);
router.put('/:id/status', protect, admin, ctrl.updateOrderStatus);

module.exports = router;
