const express = require('express');
const router = express.Router();
const userAccController = require('../controllers/userAccountController');

router.post('/userAccount', userAccController.createUserAccount);

module.exports = router;
