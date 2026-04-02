const express = require('express');
const controller = require('../controllers/patientsController');

const router = express.Router();

router.get('/patients', controller.listPatients);
router.get('/patients/:id', controller.getPatient);
router.post('/patients', controller.createPatient);
router.put('/patients/:id', controller.updatePatient);
router.delete('/patients/:id', controller.deletePatient);

module.exports = router;
