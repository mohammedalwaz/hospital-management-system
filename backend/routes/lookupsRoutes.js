const express = require('express');
const { getLookups } = require('../controllers/lookupsController');

const router = express.Router();

router.get('/lookups', getLookups);

module.exports = router;
