const pool = require("../config/db");

const db_init = async () => {
  const query = `CREATE TABLE IF NOT EXISTS titre_foncier(
    id SERIAL PRIMARY KEY,
    numero_titre VARCHAR(100) UNIQUE NOT NULL,
    nom_proprietaire VARCHAR(255) NOT NULL,
    date_naissance DATE,
    cni_proprietaire VARCHAR(50),
    adresse_proprietaire TEXT,
    superficie DECIMAL(10,2) NOT NULL,
    localisation TEXT NOT NULL,
    region VARCHAR(100),
    departement VARCHAR(100), 
    arrondissement VARCHAR(100),
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    reference_cadastrale VARCHAR(100),
    date_creation DATE DEFAULT CURRENT_DATE, 
    statut VARCHAR(50) DEFAULT 'valide'
    )`;

    await pool.query(query);
    console.log('Titre foncier cree avec success..');
};

module.exports = db_init;
