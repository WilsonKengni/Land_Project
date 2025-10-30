const geometreModel = require('../models/geometreModel');

const NewGeometre = async (req, res) => {
    const {
    nom,
    societe,
    adresse,
    telephone,
    email,
    numero_licence,
    specialisation,
    zone_couverture
    } = req.body;

    try {
        const result = await geometreModel.add(
    nom,
    societe,
    adresse,
    telephone,
    email,
    numero_licence,
    specialisation,
    zone_couverture
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ Error: error.message });
    }
}

const GetGeometreByNeighborhood = async (req, res) => {
    const { quartier } = req.body;
    try {
        const result = await geometreModel.getByNeighborhood(quartier);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ Error : error.message });
    }
}

module.exports = { NewGeometre, GetGeometreByNeighborhood };