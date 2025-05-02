const userAccModel = require('../models/userAccountModel');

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

module.exports = { createUserAccount };
