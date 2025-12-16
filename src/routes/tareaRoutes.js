// src/routes/tareaRoutes.js
const express = require('express');
const router = express.Router();
const {
  obtenerTareas,
  crearTarea,
} = require('../controllers/tareaController');

router.get('/', obtenerTareas);
router.post('/', crearTarea);

module.exports = router;
