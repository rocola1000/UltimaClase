// src/models/tareaModel.js
const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
  },
  completada: {
    type: Boolean,
    default: false,
  },
  creadaEn: {
    type: Date,
    default: Date.now,
  },
});

const Tarea = mongoose.model('Tarea', tareaSchema);

module.exports = Tarea;
