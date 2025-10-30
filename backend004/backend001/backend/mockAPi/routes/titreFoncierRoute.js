const titreFoncierController = require('../controllers/titre_foncierController');
const express = require('express');
const router = express.Router();

router.get('/titreFoncier', titreFoncierController.getAllTitreFoncier);
router.get('/titreFoncierByNum', titreFoncierController.getTitreFoncierByNum);
router.post('/titreFoncier', titreFoncierController.addTitreFoncier);

module.exports = router;