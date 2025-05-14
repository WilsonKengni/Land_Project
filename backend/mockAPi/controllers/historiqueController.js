const historiqueModel = require('../models/historiqueModel');


const NewHistorique = async (req, res) => {
    const {
        titre_id,
        type_transaction,
        ancien_proprietaire,
        nouveau_proprietaire,
        description,
        utilisateur_enregistrement,
    } = req.body;

    try {
        const result = await historiqueModel.add(
            titre_id,
            type_transaction,
            ancien_proprietaire,
            nouveau_proprietaire,
            description,
            utilisateur_enregistrement,
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ Error: error.message });
    }
    
};

module.exports = { NewHistorique };