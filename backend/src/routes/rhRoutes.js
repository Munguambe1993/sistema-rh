const express = require('express');
const router = express.Router();
const rhController = require('../controllers/rhController');

// Rotas de colaboradores
router.post('/colaboradores', rhController.contratarColaborador);
router.get('/colaboradores', rhController.listarTodos);
router.get('/colaboradores/:id', rhController.buscarPorId);
router.put('/colaboradores/:id', rhController.atualizarColaborador);
router.delete('/colaboradores/:id', rhController.deletarColaborador);

module.exports = router;