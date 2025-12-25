const express = require('express');
const router = express.Router();
const adminController = require('../Controllers/AdminController');

router.post("/register", adminController.RegisterAdmin);

module.exports = router;