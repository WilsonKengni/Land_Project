const notairesModel = require("../models/notairesModel");

const NewNotaire = async (req, res) => {
  const {
    nom,
    cabinet,
    adresse,
    telephone,
    email,
    specialite,
    numero_licence,
    langues,
    quartier,
  } = req.body;

  try {
    const result = await notairesModel.add(
      nom,
      cabinet,
      adresse,
      telephone,
      email,
      specialite,
      numero_licence,
      langues,
      quartier
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getNotaireByNeighborhood = async (req, res) => {
    const { quartier } = req.body;
    try {
        const result = await notairesModel.getByNeighborhood(quartier);
        res.status(201).json( result.rows[0]);
    } catch (error) {
        res.status(500).json({ Error: error.message });
    }
}

module.exports = { NewNotaire, getNotaireByNeighborhood };
