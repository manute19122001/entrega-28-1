// Importar mongoose
const mongoose = require('mongoose');

// Definir esquema de producto
const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  category: String
});

// Crear modelo de producto
const Product = mongoose.model('Product', productSchema);

module.exports = Product;