const terrainVenteModel = require('../models/terrainVenteModel');


const AddterrainVente = async (req, res) => {
    const { NumTitre, Surface, Prix, Localite } = req.body;
    const fichiers = req.files || []
    //const images = req.files.map(file => file.filename);
    const imagePaths = fichiers.map(file => file.filename);
    try {
    const result = await terrainVenteModel.createterrainVente(
    {NumTitre,
    Surface,
    Prix,
    Localite,
    images: imagePaths
  });
     res.status(201).json(result.rows[0]);  
    } catch (error) {
     res.status(500).json({ Error: error.message });   
    }
};

const getAllterrainVente = async (req, res) => {
  try {
    const result = await terrainVenteModel.getAllterrainVente();
    res.status(201).json(result.rows);
  } catch (error) {
    res.send(500).json({ Error: error.message });
  }
};

module.exports = {
    AddterrainVente,
    getAllterrainVente,
    };