const pool = require("../config/db");

const add = async (
  titre_id,
  type_transaction,
  ancien_proprietaire,
  nouveau_proprietaire,
  description,
  utilisateur_enregistrement
) => {
  const query = `INSERT INTO historique_titre_foncier(
  titre_id,
  type_transaction,
  ancien_proprietaire,
  nouveau_proprietaire,
  description,
  utilisateur_enregistrement
    ) VALUES ($1, $2, $3, $4, $5, $6) RETURNING*`;

  const result = await pool.query(query, [
    titre_id,
    type_transaction,
    ancien_proprietaire,
    nouveau_proprietaire,
    description,
    utilisateur_enregistrement,
  ]);

  return result;
};

const getById = async (id) => {
    const query = `SELECT * FROM historique_titre_foncier WHERE titre_id = $1`;
    const result = await pool.query(query, [id]);
    return result;
}


module.exports = { add, getById};