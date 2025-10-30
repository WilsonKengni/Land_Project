const pool = require('../config/db');

const add = async (
    nom,
    societe,
    adresse,
    telephone,
    email,
    numero_licence,
    specialisation,
    zone_couverture
) => {
    const query = `INSERT INTO geometre(
    nom,
    societe,
    adresse,
    telephone,
    email,
    numero_licence,
    specialisation,
    zone_couverture) VALUES($1, $2, $3, $4, $5, $6, $7, $8) RETURNING*`;

    const result = await pool.query(query, [
    nom,
    societe,
    adresse,
    telephone,
    email,
    numero_licence,
    specialisation,
    zone_couverture
    ]);

    return result;
};

const getByNeighborhood = async (quartier) => {
    const query = `SELECT * FROM geometre WHERE zone_couverture = $1`;
    const result = await pool.query(query, [quartier]);
    return result;
}

module.exports = { add, getByNeighborhood };