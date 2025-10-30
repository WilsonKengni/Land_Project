const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const terrainVenteController = require('../controllers/terrainVenteController');

//configuration de multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.post('/terrainVente',upload.array('images', 5), terrainVenteController.AddterrainVente);
router.get('/terrainVente', terrainVenteController.getAllterrainVente);

module.exports = router;