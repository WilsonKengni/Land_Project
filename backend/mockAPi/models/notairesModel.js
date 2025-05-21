const pool = require("../config/db");

const add = async (
  nom,
  cabinet,
  adresse,
  telephone,
  email,
  specialite,
  numero_licence,
  langues,
  quartier
) => {
  let query = `INSERT INTO notaires (
    nom,
    cabinet,
    adresse, 
    telephone,
    email,
    specialite,
    numero_licence,
    langues,
    quartier) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING*`;
  const result = await pool.query(query, [
    nom,
    cabinet,
    adresse,
    telephone,
    email,
    specialite,
    numero_licence,
    langues,
    quartier,
  ]);

  return result;
};

const getByNeighborhood = async () => {
  const query = `SELECT * FROM notaires `;
  const result = await pool.query(query, []);
  return result;
}

module.exports = { add, getByNeighborhood };
