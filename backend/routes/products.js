const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getTopProducts,
  getProductCategories,
} = require('../controllers/productController');

router.route('/').get(getProducts);

router.get('/categories', getProductCategories);
router.get('/featured', getFeaturedProducts);
router.get('/top', getTopProducts);

router.get('/:id', getProductById);

router.post(
  '/',
  protect,
  admin,
  [
    body('name').trim().notEmpty().withMessage('Product name is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').isIn(['electronics', 'clothing', 'books', 'home', 'sports', 'other']).withMessage('Invalid category'),
    body('countInStock').isInt({ min: 0 }).withMessage('Stock must be a positive number'),
  ],
  createProduct
);

router.put(
  '/:id',
  protect,
  admin,
  [
    body('name').optional().trim().notEmpty().withMessage('Product name cannot be empty'),
    body('price').optional().isNumeric().withMessage('Price must be a number'),
    body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
    body('category').optional().isIn(['electronics', 'clothing', 'books', 'home', 'sports', 'other']).withMessage('Invalid category'),
    body('countInStock').optional().isInt({ min: 0 }).withMessage('Stock must be a positive number'),
  ],
  updateProduct
);

router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
