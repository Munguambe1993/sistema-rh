const express = require('express');
const router = express.Router();
const departamentoController = require('../controllers/departamentoController');

// Rotas de departamentos
router.post('/departamentos', departamentoController.criarDepartamento);
router.get('/departamentos', departamentoController.listarTodos);
router.get('/departamentos/:id', departamentoController.buscarPorId);
router.put('/departamentos/:id', departamentoController.atualizarDepartamento);
router.delete('/departamentos/:id', departamentoController.deletarDepartamento);

module.exports = router;