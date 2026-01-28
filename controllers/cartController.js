const Cart = require('../models/cart');

async function getCart(req, res) {
  try {
    const cart = await Cart.find().populate('products');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener carrito' });
  }
}

async function addProductToCart(req, res) {
  try {
    const cart = await Cart.findOneAndUpdate({ userId: req.user._id }, { $push: { products: req.body.productId } }, { new: true });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Error al agregar producto al carrito' });
  }
}

module.exports = { getCart, addProductToCart };