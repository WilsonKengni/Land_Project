const pool = require('../config/db');

const createUser = async (name, surname, e_mail, password) => {
  const query = `INSERT INTO UserAccount(Name, Surname, E_mail, Password)
                    VALUES ($1, $2, $3, $4) RETURNING *`;
  const result = await pool.query(query, [name, surname, e_mail, password]);
  return result;
};

module.exports = { createUser };
