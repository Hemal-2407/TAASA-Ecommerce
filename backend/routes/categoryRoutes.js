// This file contains all route definitions
// Individual files are created below

const express = require('express');

// categoryRoutes.js content
const categoryRouter = express.Router();
const { protect, admin } = require('../middleware/auth');
const pCtrl = require('../controllers/productController');

categoryRouter.get('/', pCtrl.getCategories);
categoryRouter.post('/', protect, admin, pCtrl.createCategory);
categoryRouter.put('/:id', protect, admin, pCtrl.updateCategory);
categoryRouter.delete('/:id', protect, admin, pCtrl.deleteCategory);

module.exports = categoryRouter;
