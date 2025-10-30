const userAccModel = require('../models/userAccountModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const createUserAccount = async (req, res) => {
  const { name, surname, e_mail, password } = req.body;
  try {
    const userAccount = await userAccModel.createUser(
      name,
      surname,
      e_mail,
      password
    );
    res.status(201).json(userAccount.rows[0]);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getAllUserAccount = async (req, res) => {
  try {
    const result = await userAccModel.getAllUser();
    res.status(201).json(result.rows);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getUserAccoutById = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await userAccModel.getUserById(id);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const updateUserAccount = async (req, res) => {
  const { name, surname, e_mail, password } = req.body;
  const id = req.params.id;
  try {
    const result = await userAccModel.updateUser(
      name,
      surname,
      e_mail,
      password,
      id
    );
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const deleteUserAccount = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await userAccModel.deleteUser(id);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ Error: error.messasge });
  }
};

const login = async (req, res) => {
  const { e_mail, password } = req.body;
  const result = await userAccModel.getUserByEmail(e_mail);
  if (!result) return res.status(401).json({ message: 'email non trouvé' });

  if (!(password == result.password))
    return res.status(401).json({ message: 'mot de passe invalide' });

  const token = jwt.sign({ name: result.name }, process.env.JWT_KEY, {
    expiresIn: '1h',
  });
  if (!token) res.json({ message: 'impossible de générer le token' });
  res.status(200).json({ token: token });
};

module.exports = {
  createUserAccount,
  getAllUserAccount,
  getUserAccoutById,
  updateUserAccount,
  deleteUserAccount,
  login,
};
