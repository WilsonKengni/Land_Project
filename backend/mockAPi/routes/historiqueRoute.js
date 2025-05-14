const express = require('express');
const router = express.Router();
const historiqueController = require('../controllers/historiqueController');

router.post('/historique', historiqueController.NewHistorique);


module.exports = router;