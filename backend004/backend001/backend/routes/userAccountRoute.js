const express = require('express');
const router = express.Router();
const userAccController = require('../controllers/userAccountController');
const authenticateToken = require('../middleware/authenticateToken');
const validateLogin = require('../middleware/validateLogin');
const validateSignup = require('../middleware/validateSignup');

router.post('/login',validateLogin, userAccController.login);
router.post('/userAccount',validateSignup, userAccController.createUserAccount);
router.get('/userAccount',authenticateToken, userAccController.getAllUserAccount);
router.get('/userAccount/:id',authenticateToken, userAccController.getUserAccoutById);
router.put('/userAccount/:id',authenticateToken, userAccController.updateUserAccount);
router.delete('/userAccount/:id',authenticateToken, userAccController.deleteUserAccount);

module.exports = router;
