const express = require('express');
const { list, getById } = require('../controllers/categoryController');

const router = express.Router();

// Public category endpoints.
router.get('/', list);
router.get('/:id', getById);

module.exports = router;
