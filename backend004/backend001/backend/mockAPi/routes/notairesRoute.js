const notairesController = require("../controllers/notairesController");
const express = require("express");
const router = express.Router();

router.post("/notaire", notairesController.NewNotaire);
router.get("/notaireByNeighborhood", notairesController.getNotaireByNeighborhood);

module.exports = router;
