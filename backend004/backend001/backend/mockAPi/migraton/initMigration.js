const pool = require("../config/db");

const db_init = async () => {
  //creation de la table titre foncier
  try {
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
    console.log("Titre foncier cree avec succes..");
  } catch (error) {
    console.log(
      "Erreur lors de la création de la table titre_foncier :",
      error.message
    );
  }
  //creation de la table historique
  try {
    const query0 = `CREATE TABLE IF NOT EXISTS historique_titre_foncier(
        id SERIAL PRIMARY KEY,
        titre_id INTEGER NOT NULL REFERENCES titre_foncier(id) ON DELETE CASCADE,
        date_transaction DATE NOT NULL DEFAULT CURRENT_DATE,
        type_transaction VARCHAR(100) NOT NULL,
        ancien_proprietaire VARCHAR(255),
        nouveau_proprietaire VARCHAR(255),
        description TEXT, 
        utilisateur_enregistrement VARCHAR(100))`;

    await pool.query(query0);
    console.log("table historique créer avec succès...");
  } catch (error) {
    console.log(
      "Erreur lors de la création de la table historique_titre_foncier: ",
      error.message
    );
  }

  //création des notaires
  try {
    const query1 = `CREATE TABLE IF NOT EXISTS notaires(
    id SERIAL PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    cabinet VARCHAR(255) NOT NULL,
    adresse VARCHAR(255) NOT NULL,
    telephone VARCHAR(100) NOT NULL,
    email VARCHAR(127) UNIQUE NOT NULL,
    specialite TEXT NOT NULL,
    numero_licence TEXT NOT NULL,
    langues TEXT NOT NULL,
    quartier VARCHAR(255) NOT NULL)`;

    await pool.query(query1);
    console.log("Table notaires crée avec succès");
  } catch (error) {
    console.log(
      "Erreur lors de la création de la table notaires : ",
      error.message
    );
  }

  try {
    const query2 = `CREATE TABLE IF  NOT EXISTS geometre(
    id SERIAL PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    societe VARCHAR(255),
    adresse TEXT NOT NULL,
    telephone VARCHAR(30) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    numero_licence TEXT NOT NULL,
    specialisation VARCHAR(100) NOT NULL,
    zone_couverture VARCHAR(255) NOT NULL)`;
    await pool.query(query2);
    console.log("Table géomètre crée avec succès..");
  } catch (error) {
    console.log("Erreur lors de la création de la table géomètre..");
  }
};

module.exports = db_init;
