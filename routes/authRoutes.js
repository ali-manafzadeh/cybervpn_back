const express = require('express');
const { registerDevice } = require('../controllers/authController');

const router = express.Router();

router.post('/get_config', registerDevice);

module.exports = router;