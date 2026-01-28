// Importar express
const express = require('express');
const router = express.Router();

// Importar controlador de vista
const viewController = require('../controllers/viewController');

// Definir rutas
router.get('/', viewController.index);

module.exports = router;