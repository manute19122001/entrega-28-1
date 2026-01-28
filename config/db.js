// Importar mongoose
const mongoose = require('mongoose');

// Configurar conexión a la base de datos
const dbUrl = 'mongodb://localhost:27017/mydatabase';

mongoose.connect(dbUrl);

const db = mongoose.connection;

db.on('error', (err) => {
  console.error(err);
});

db.once('open', () => {
  console.log('Conectado a la base de datos');
});

module.exports = mongoose;