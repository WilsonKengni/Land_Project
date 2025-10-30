const express = require('express');
const router = express.Router();
const geometreController = require('../controllers/geometreController');


router.post('/geometre', geometreController.NewGeometre);
router.get('/geometre', geometreController.GetGeometreByNeighborhood);

module.exports =  router;