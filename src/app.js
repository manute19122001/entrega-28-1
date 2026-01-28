// Importar dependencias
const express = require('express');
const app = express();
const mongoose = require('../config/db');

// Configurar middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Importar routers
const productRouter = require('../router/products.router');
const cartRouter = require('../router/carts.router');
const viewRouter = require('../router/views.router');

// Utilizar routers
app.use('/api/products', productRouter);
app.use('/api/carts', cartRouter);
app.use('/', viewRouter);

// Iniciar servidor
const port = 3000;
app.listen(port, () => {
  console.log(`Servidor iniciado en el puerto ${port}`);
});