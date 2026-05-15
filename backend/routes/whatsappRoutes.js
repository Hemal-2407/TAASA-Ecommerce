const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/blogController');
router.post('/webhook', ctrl.whatsappWebhook);
module.exports = router;
