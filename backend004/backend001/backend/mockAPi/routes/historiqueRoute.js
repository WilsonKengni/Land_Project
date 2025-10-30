const express = require('express');
const router = express.Router();
const historiqueController = require('../controllers/historiqueController');

router.post('/historique', historiqueController.NewHistorique);
router.get('/historique/:id', historiqueController.getHistoriqueById);


module.exports = router;