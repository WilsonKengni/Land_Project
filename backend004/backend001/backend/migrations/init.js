const pool = require('../config/db');

const initMigration = async () => {
  //CREATING USER ACCOUNT TABLE
  const createUserTableQuery = `CREATE TABLE IF NOT EXISTS UserAccount( UserId SERIAL PRIMARY KEY, Name VARCHAR(255) NOT NULL,
                                Surname VARCHAR(255) NOT NULL, E_mail VARCHAR(255) UNIQUE, Password VARCHAR(255) NOT NULL)`;

  try {
    await pool.query(createUserTableQuery);
    console.log('UserAccount Table has been created...');
  } catch (error) {
    console.log('Error: when creating UserAccount Table: ', error);
  }

  //CREATING USER PROFILE TABLE
  const createUserProfileTableQuery = `CREATE TABLE IF NOT EXISTS UserProfile(UserProfileId SERIAL PRIMARY KEY,E_mail VARCHAR(255) NOT NULL UNIQUE,
                                       Country VARCHAR(255) NOT NULL, Town VARCHAR(255) NOT NULL, Neighborhood VARCHAR(255) NOT NULL, Contact CHAR(9) NOT NULL)`;
  try {
    await pool.query(createUserProfileTableQuery);
    console.log('UserProfile Table has been created successfully...');
  } catch (error) {
    console.log('Error: when creating userProfile Table: ', error);
  }
 
  // CREATION DE LA TABLE TERRAIN EN VENTE 
  const createTerrainVenteTableQuery = `CREATE TABLE IF NOT EXISTS TerrainVente (TerrainVenteId SERIAL PRIMARY KEY, NumTitre VARCHAR(100) UNIQUE NOT NULL,
                                         Surface DECIMAL(10,2) NOT NULL, Prix DECIMAL(10,2) NOT NULL, Localite VARCHAR(100) NOT NULL, images TEXT)`;
  try {
    await pool.query(createTerrainVenteTableQuery);
    console.log(`TerrainVente Table has been created successfully...`);
  } catch (error) {
    console.log(`Error: when creating TerrainVente Table: `, error);
    
  }
};

module.exports = initMigration;
