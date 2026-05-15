const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const ctrl = require('../controllers/blogController');
const { uploadBlog } = require('../config/cloudinary');

router.get('/',          ctrl.getBlogs);
router.get('/admin/all', protect, admin, ctrl.getAdminBlogs);
router.get('/:slug',     ctrl.getBlog);
router.post('/',         protect, admin, ctrl.createBlog);
router.put('/:id',       protect, admin, ctrl.updateBlog);
router.delete('/:id',    protect, admin, ctrl.deleteBlog);

module.exports = router;
