const express = require('express');
const { createInquiry } = require('../controllers/inquiryController');

const router = express.Router();

// Public contact form endpoint.
router.post('/', createInquiry);

module.exports = router;
