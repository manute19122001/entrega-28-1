// Importar modelo de producto
const Product = require('../models/Product');

// Función para obtener todos los productos
async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener productos' });
  }
}

// Función para crear un nuevo producto
async function createProduct(req, res) {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear producto' });
  }
}

module.exports = { getAllProducts, createProduct };