const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Product images storage
const productStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'taasa/products', allowed_formats: ['jpg', 'jpeg', 'png', 'webp'] },
});

// Blog images storage
const blogStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'taasa/blogs', allowed_formats: ['jpg', 'jpeg', 'png', 'webp'] },
});

// Resume storage (PDF)
const resumeStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'taasa/resumes',
    allowed_formats: ['pdf', 'doc', 'docx'],
    resource_type: 'raw',
  },
});

// Catalog storage (PDF)
const catalogStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'taasa/catalogs',
    allowed_formats: ['pdf'],
    resource_type: 'raw',
  },
});

const uploadProduct  = multer({ storage: productStorage });
const uploadBlog     = multer({ storage: blogStorage });
const uploadResume   = multer({ storage: resumeStorage });
const uploadCatalog  = multer({ storage: catalogStorage });

module.exports = { cloudinary, uploadProduct, uploadBlog, uploadResume, uploadCatalog };
