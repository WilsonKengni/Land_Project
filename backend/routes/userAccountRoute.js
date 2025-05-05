const express = require('express');
const router = express.Router();
const userAccController = require('../controllers/userAccountController');
const authenticateToken = require('../authentication/authenticateToken');

router.post('/login', userAccController.login);
router.post('/userAccount',authenticateToken, userAccController.createUserAccount);
router.get('/userAccount',authenticateToken, userAccController.getAllUserAccount);
router.get('/userAccount/:id',authenticateToken, userAccController.getUserAccoutById);
router.put('/userAccount/:id',authenticateToken, userAccController.updateUserAccount);
router.delete('/userAccount/:id',authenticateToken, userAccController.deleteUserAccount);

module.exports = router;
