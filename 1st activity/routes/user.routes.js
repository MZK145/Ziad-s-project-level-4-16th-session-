const express = require('express');
const router = express.Router();
const { registerUser, getUserById, listUsers } = require('../controllers/user.controller');
const { validateRegister, validateUserId, validateListUsers } = require('../utils/validators');

router.post('/register', validateRegister, registerUser);
router.get('/:id', validateUserId, getUserById);
router.get('/', validateListUsers, listUsers);

module.exports = router;
