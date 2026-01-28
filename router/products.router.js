// productRouter.js
const express = require('express');
const router = express.Router();

// Rutas del router
router.get('/', (req, res) => {
  res.send('Hola desde productRouter');
});

module.exports = router;