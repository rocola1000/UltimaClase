// server.js
require('dotenv').config(); // ← carga las variables del .env

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const tareaRoutes = require('./src/routes/tareaRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Conexión a MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB Atlas');
  })
  .catch((error) => {
    console.error('❌ Error conectando a MongoDB Atlas');
    console.error(error);
  });

// Servir carpeta public
app.use(express.static(path.join(__dirname, 'src', 'public')));

// Rutas API
app.use('/api/tareas', tareaRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
