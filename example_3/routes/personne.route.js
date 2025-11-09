const express = require('express')

const router = express.Router();

const personneController = require('../controllers/personne.controller');




router.get('/', personneController.getAll);

router.get('/:id', personneController.getOneByID);

router.post('/', personneController.add);

router.put('/:id', personneController.edit);

router.delete('/:id', personneController.delete);

module.exports = router