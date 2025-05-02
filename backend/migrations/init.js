const pool = require('../config/db');

const initMigration = async () => {
  const createUserTableQuery = `CREATE TABLE IF NOT EXISTS UserAccount( UserId SERIAL PRIMARY KEY, Name VARCHAR(255) NOT NULL,
                                Surname VARCHAR(255) NOT NULL, E_mail VARCHAR(255) UNIQUE, Password VARCHAR(255) NOT NULL)`;

  try {
    await pool.query(createUserTableQuery);
    console.log('UserAccount Table has been created...');
  } catch (error) {
    console.log('Error: when creating UserAccount Table: ', error);
  }
};

module.exports = initMigration;
