const pool = require('../config/db');
//const bcrypt = require('bcrypt');

const createUser = async (name, surname, e_mail, password) => {
  const query = `INSERT INTO UserAccount(Name, Surname, E_mail, Password)
                    VALUES ($1, $2, $3, $4) RETURNING *`;

  /*const salt = await bcrypt.genSalt(10);
  password = await bcrypt.hash(password, salt);*/
  const result = await pool.query(query, [name, surname, e_mail, password]);
  return result;
};

const getAllUser = async () => {
  const query = `SELECT * FROM UserAccount`;
  const result = await pool.query(query);
  return result;
};

const getUserById = async (id) => {
  const query = `SELECT * FROM UserAccount WHERE UserAccount.UserId = $1`;
  const result = await pool.query(query, [id]);
  return result;
};

const getUserByEmail = async (e_mail) => {
  const query = `SELECT * FROM UserAccount WHERE UserAccount.E_mail = $1`;
  const result = await pool.query(query, [e_mail]);
  return result.rows[0];
};

const updateUser = async (name, surname, e_mail, password, id) => {
  const query = `UPDATE UserAccount SET Name = $1, Surname = $2, E_mail = $3,
                  Password = $4 WHERE UserId = $5 `;
  const result = await pool.query(query, [name, surname, e_mail, password, id]);
  return result;
};

const deleteUser = async (id) => {
  const query = `DELETE FROM UserAccount WHERE UserId = $1`;
  const result = await pool.query(query, [id]);
  return result;
};

module.exports = {
  createUser,
  getAllUser,
  getUserById,
  updateUser,
  deleteUser,
  getUserByEmail,
};
