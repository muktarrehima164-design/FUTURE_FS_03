const express = require('express');
const { list, getById } = require('../controllers/menuController');

const router = express.Router();

// Public menu endpoints.
router.get('/', list);
router.get('/:id', getById);

module.exports = router;
