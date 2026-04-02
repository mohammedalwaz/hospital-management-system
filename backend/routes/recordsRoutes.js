const express = require('express');
const controller = require('../controllers/recordsController');

const router = express.Router();

router.get('/records', controller.listRecords);
router.get('/records/:id', controller.getRecord);
router.post('/records', controller.createRecord);
router.put('/records/:id', controller.updateRecord);
router.delete('/records/:id', controller.deleteRecord);

module.exports = router;
