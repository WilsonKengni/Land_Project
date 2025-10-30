const express = require('express');
const router = express.Router();
const userProfileController = require('../controllers/userProfileController');

router.post('/userProfile', userProfileController.AddProfile);
router.get('/userProfile', userProfileController.getAllProfile);
router.get('/userProfile/:id', userProfileController.getProfileByid);
router.get('/userProfile', userProfileController.getProfileEmail);
router.put('/userProfile', userProfileController.udpdateProfile);
router.delete('/userProfile/:id', userProfileController.deleteProfile);

module.exports = router;
