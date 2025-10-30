const titreFoncierModel = require("../models/titreFoncierModel");

const addTitreFoncier = async (req, res) => {
  try {
    const {
      numero_titre,
      nom_proprietaire,
      date_naissance,
      cni_proprietaire,
      adresse_proprietaire,
      superficie,
      localisation,
      region,
      departement,
      arrondissement,
      latitude,
      longitude,
      reference_cadastrale,
    } = req.body;
    const result = await titreFoncierModel.add(
      numero_titre,
      nom_proprietaire,
      date_naissance,
      cni_proprietaire,
      adresse_proprietaire,
      superficie,
      localisation,
      region,
      departement,
      arrondissement,
      latitude,
      longitude,
      reference_cadastrale
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getAllTitreFoncier = async (req, res) => {
  try {
    const result = await titreFoncierModel.getAll();
    res.status(201).json(result.rows);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getTitreFoncierByNum = async (req, res) => {
  try {
    const { numero_titre } = req.body;
    const result = await titreFoncierModel.getByNum(numero_titre);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

module.exports = { addTitreFoncier, getAllTitreFoncier, getTitreFoncierByNum };
