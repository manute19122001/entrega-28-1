// Importar modelo de producto
const Product = require('../models/products');

// Función para renderizar la vista de productos
async function index(req, res) {
  try {
    const products = await Product.find();
    res.render('index', { products });
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener productos' });
  }
}

module.exports = { index };