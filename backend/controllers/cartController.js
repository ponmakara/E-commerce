const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.addItem(req.user.id, Number(productId), Number(quantity));
    res.json(cart);
  } catch (error) {
    const statusCode = error.message === 'Product not found' ? 404 : error.message === 'Insufficient stock' ? 400 : 500;
    res.status(statusCode).json({ message: statusCode === 500 ? 'Server error' : error.message, error: error.message });
  }
};

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findByUserId(req.user.id);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:productId
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    const cart = await Cart.updateItemQuantity(req.user.id, Number(productId), Number(quantity));
    res.json(cart);
  } catch (error) {
    const statusCode = error.message === 'Product not found' ? 404 : error.message === 'Insufficient stock' ? 400 : 500;
    res.status(statusCode).json({ message: statusCode === 500 ? 'Server error' : error.message, error: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.removeItem(req.user.id, Number(productId));
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
  try {
    await Cart.clear(req.user.id);
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
