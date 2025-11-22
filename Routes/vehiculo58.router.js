// Routes/vehiculo58.router.js

const express = require('express');
const router = express.Router();
// Importar el controlador
const controller = require('../Controllers/vehiculo58.controller');

// GET /terrenos -> Muestra el listado
router.get('/terrenos', controller.list); 

// POST /terrenos/guardar -> Guarda un nuevo terreno
router.post('/terrenos/guardar', controller.save);

// GET /terrenos/eliminar/:id -> Elimina un terreno
router.get('/terrenos/eliminar/:id', controller.delete);

// GET /terrenos/editar/:id -> Muestra el formulario con datos
router.get('/terrenos/editar/:id', controller.edit);

// POST /terrenos/modificar/:id -> Actualiza un terreno
router.post('/terrenos/modificar/:id', controller.update);

module.exports = router;