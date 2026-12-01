const express = require('express');
const router = express.Router();
const OcorrenciaController = require('../controllers/ocorrencia.controller');

router.get('/', OcorrenciaController.getAll);
router.get('/:id', OcorrenciaController.getById);
router.post('/', OcorrenciaController.create);
router.put('/:id', OcorrenciaController.update);
router.delete('/:id', OcorrenciaController.delete);

module.exports = router;
