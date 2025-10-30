const pool = require('../config/db');

const add = async function (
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
) {
  const query = `INSERT INTO titre_foncier(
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
    ) VALUES ($1, $2, $3, $4, $5, $6,
  $7, $8, $9, $10, $11, $12, $13) RETURNING*`;

  const result = await pool.query(query, [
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
  ]);
  return result;
};

const getAll = async () => {
  const query = `SELECT * FROM titre_foncier`;
  const result = await pool.query(query);
  return result;
};

const getByNum = async (numero_titre) => {
  const query = `SELECT * FROM titre_foncier WHERE numero_titre = $1`;
  const result = await pool.query(query, [numero_titre]);
  return result;
};

module.exports = { add, getAll, getByNum };
