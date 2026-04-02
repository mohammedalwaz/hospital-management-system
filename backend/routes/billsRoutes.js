const express = require('express');
const controller = require('../controllers/billsController');

const router = express.Router();

router.get('/bills', controller.listBills);
router.get('/bills/:id', controller.getBill);
router.post('/bills', controller.createBill);
router.put('/bills/:id', controller.updateBill);
router.delete('/bills/:id', controller.deleteBill);

module.exports = router;
