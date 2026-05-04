const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require('../controllers/cartController');

router.use(protect);

router.post(
  '/',
  [
    body('productId').isInt({ min: 1 }).withMessage('Valid product ID is required'),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  ],
  addToCart
);

router.get('/', getCart);

router.put(
  '/:productId',
  [
    body('quantity').isInt({ min: 0 }).withMessage('Quantity must be a positive number'),
  ],
  updateCartItem
);

router.delete('/:productId', removeFromCart);
router.delete('/', clearCart);

module.exports = router;
