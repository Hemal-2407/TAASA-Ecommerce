// contactRoutes.js
const express = require('express');
const r = express.Router();
const ctrl = require('../controllers/blogController');
r.post('/', ctrl.sendContact);
module.exports = r;
