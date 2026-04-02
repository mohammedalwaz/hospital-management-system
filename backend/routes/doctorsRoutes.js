const express = require('express');
const controller = require('../controllers/doctorsController');

const router = express.Router();

router.get('/doctors', controller.listDoctors);
router.get('/doctors/:id', controller.getDoctor);
router.post('/doctors', controller.createDoctor);
router.put('/doctors/:id', controller.updateDoctor);
router.delete('/doctors/:id', controller.deleteDoctor);

module.exports = router;
