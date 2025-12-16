// src/controllers/tareaController.js
const Tarea = require('../models/tareaModel');

// GET /api/tareas
async function obtenerTareas(req, res) {
  try {
    const lista = await Tarea.find().sort({ creadaEn: -1 });
    res.json(lista);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener tareas' });
  }
}

// POST /api/tareas
async function crearTarea(req, res) {
  try {
    const { titulo } = req.body;

    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ mensaje: 'El título es obligatorio' });
    }

    const nueva = await Tarea.create({ titulo: titulo.trim() });
    res.status(201).json(nueva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear tarea' });
  }
}

module.exports = {
  obtenerTareas,
  crearTarea,
};
