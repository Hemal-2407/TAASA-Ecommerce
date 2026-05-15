const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const ctrl = require('../controllers/blogController');
const { uploadResume } = require('../config/cloudinary');

router.post('/',     uploadResume.single('resume'), ctrl.submitApplication);
router.get('/',      protect, admin, ctrl.getApplications);
router.put('/:id',   protect, admin, ctrl.updateApplication);

module.exports = router;
