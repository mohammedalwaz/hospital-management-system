const express = require('express');
const controller = require('../controllers/appointmentsController');

const router = express.Router();

router.get('/appointments', controller.listAppointments);
router.get('/appointments/:id', controller.getAppointment);
router.post('/appointments', controller.createAppointment);
router.put('/appointments/:id', controller.updateAppointment);
router.delete('/appointments/:id', controller.deleteAppointment);

module.exports = router;
