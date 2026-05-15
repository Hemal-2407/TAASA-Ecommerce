const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/orderController');

// router.post('/create-order', protect, ctrl.createPaymentOrder);
router.post('/create-order', ctrl.createPaymentOrder);
router.post('/verify',       protect, ctrl.verifyPayment);

module.exports = router;
