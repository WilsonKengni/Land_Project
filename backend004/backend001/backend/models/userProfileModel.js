const pool = require('../config/db');

const createUserProfile = async (
  e_mail,
  country,
  town,
  neighborhood,
  contact
) => {
  const query = `INSERT INTO UserProfile(E_mail, Country, Town, Neighborhood, Contact)
                    VALUES($1, $2, $3, $4, $5) RETURNING *`;
  const result = pool.query(query, [
    e_mail,
    country,
    town,
    neighborhood,
    contact,
  ]);
  return result;
};

const getAllUserProfile = async () => {
  const query = `SELECT * FROM UserProfile`;
  const result = pool.query(query);
  return result;
};

const getUserProfileById = async (id) => {
  const query = `SELECT * FROM UserProfile WHERE UserProfileId = $1`;
  const result = pool.query(query, [id]);
  return result;
};

const getUserProfileByEmail = async (e_mail) => {
  const query = `SELECT * FROM UserProfile WHERE E_mail = $1`;
  const result = pool.query(query, [e_mail]);
  return result;
};

const updateUserProfile = async (
  e_mail,
  country,
  town,
  neighborhood,
  contact
) => {
  const query = `UPDATE UserProfile SET E_mail =  $1, Country = $2, Town = $3, Neighborhood = $4, Contact = $5 RETURNING* `;
  const result = await pool.query(query, [
    e_mail,
    country,
    town,
    neighborhood,
    contact,
  ]);
  return result;
};

const deleteUserProfile = async (id) => {
  const query = `DELETE FROM UserProfile WHERE UserProfileId = $1`;
  const result = await pool.query(query, [id]);
  return result;
};

module.exports = {
  createUserProfile,
  getAllUserProfile,
  getUserProfileById,
  getUserProfileByEmail,
  updateUserProfile,
  deleteUserProfile,
};
