// inquiryRoutes.js
const express = require('express');
const r1 = express.Router();
const { protect, admin } = require('../middleware/auth');
const bc = require('../controllers/blogController');

r1.post('/',     bc.createInquiry);
r1.get('/',      protect, admin, bc.getInquiries);
r1.put('/:id',   protect, admin, bc.updateInquiry);

module.exports = r1;
