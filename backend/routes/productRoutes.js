const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const ctrl = require('../controllers/productController');
const { uploadProduct } = require('../config/cloudinary');

router.get('/',              ctrl.getProducts);
router.get('/admin',         protect, admin, ctrl.getAdminProducts);
router.get('/:slug',         ctrl.getProduct);
router.post('/',             protect, admin, ctrl.createProduct);
router.put('/:id',           protect, admin, ctrl.updateProduct);
router.delete('/:id',        protect, admin, ctrl.deleteProduct);
router.post('/upload-images',protect, admin, uploadProduct.array('images', 10), ctrl.uploadProductImages);
router.post('/:id/reviews',  protect, ctrl.addReview);
router.post('/wishlist/toggle', protect, ctrl.toggleWishlist);

module.exports = router;
