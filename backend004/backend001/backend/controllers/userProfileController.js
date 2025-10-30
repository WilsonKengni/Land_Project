const userProfileModel = require('../models/userProfileModel');

const AddProfile = async (req, res) => {
  const { e_mail, country, town, neighborhood, contact } = req.body;
  try {
    const result = await userProfileModel.createUserProfile(
      e_mail,
      country,
      town,
      neighborhood,
      contact
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getAllProfile = async (req, res) => {
  try {
    const result = await userProfileModel.getAllUserProfile();
    res.status(201).json(result.rows);
  } catch (error) {
    res.send(500).json({ Error: error.message });
  }
};

const getProfileByid = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await userProfileModel.getUserProfileById(id);
    res.status(201).json(result.rows);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const getProfileEmail = async (req, res) => {
  const { e_mail } = req.body;
  try {
    const result = await userProfileModel.getUserProfileByEmail(e_mail);
    res.status(201).json(result.rows);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const udpdateProfile = async (req, res) => {
  const { e_mail, country, town, neighborhood, contact } = req.body;
  try {
    const result = await userProfileModel.updateUserProfile(
      e_mail,
      country,
      town,
      neighborhood,
      contact
    );
    res.status(201).json(result.rows);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

const deleteProfile = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await userProfileModel.deleteUserProfile(id);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

module.exports = {
  AddProfile,
  getAllProfile,
  getProfileByid,
  getProfileEmail,
  udpdateProfile,
  deleteProfile,
};
