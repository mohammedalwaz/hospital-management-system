const { readDatabase, writeDatabase } = require('../data/store');

function withDetails(database, appointment) {
    const patient = database.patients.find((entry) => entry.id === appointment.patientId);
    const doctor = database.doctors.find((entry) => entry.id === appointment.doctorId);

    return {
        ...appointment,
        patientName: patient ? patient.fullName : 'Unknown Patient',
        doctorName: doctor ? doctor.fullName : 'Unknown Doctor'
    };
}

function listAppointments(req, res) {
    const database = readDatabase();
    return res.json(database.appointments.map((appointment) => withDetails(database, appointment)));
}

function getAppointment(req, res) {
    const database = readDatabase();
    const appointment = database.appointments.find((entry) => entry.id === req.params.id);

    if (!appointment) {
        return res.status(404).json({ error: 'Appointment not found' });
    }

    return res.json(withDetails(database, appointment));
}

function createAppointment(req, res) {
    const database = readDatabase();
    const appointment = req.body;
    const doctor = database.doctors.find((entry) => entry.id === appointment.doctorId);

    if (!appointment.id || !appointment.patientId || !appointment.doctorId || !appointment.appointmentDate) {
        return res.status(400).json({ error: 'Appointment ID, patient, doctor, and date are required' });
    }

    if (database.appointments.some((entry) => entry.id === appointment.id)) {
        return res.status(400).json({ error: 'Appointment ID already exists' });
    }

    if (!database.patients.some((entry) => entry.id === appointment.patientId)) {
        return res.status(400).json({ error: 'Selected patient does not exist' });
    }

    if (!doctor) {
        return res.status(400).json({ error: 'Selected doctor does not exist' });
    }

    database.appointments.push({
        ...appointment,
        department: appointment.department || doctor.department
    });

    writeDatabase(database);
    return res.status(201).json({ message: 'Appointment scheduled successfully' });
}

function updateAppointment(req, res) {
    const database = readDatabase();
    const index = database.appointments.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'Appointment not found' });
    }

    const nextPatientId = req.body.patientId || database.appointments[index].patientId;
    const nextDoctorId = req.body.doctorId || database.appointments[index].doctorId;
    const doctor = database.doctors.find((entry) => entry.id === nextDoctorId);

    if (!database.patients.some((entry) => entry.id === nextPatientId)) {
        return res.status(400).json({ error: 'Selected patient does not exist' });
    }

    if (!doctor) {
        return res.status(400).json({ error: 'Selected doctor does not exist' });
    }

    database.appointments[index] = {
        ...database.appointments[index],
        ...req.body,
        id: database.appointments[index].id,
        department: req.body.department || doctor.department
    };

    writeDatabase(database);
    return res.json({ message: 'Appointment updated successfully' });
}

function deleteAppointment(req, res) {
    const database = readDatabase();

    if (database.bills.some((entry) => entry.appointmentId === req.params.id)) {
        return res.status(400).json({ error: 'Cannot delete appointment with linked billing records' });
    }

    const filteredAppointments = database.appointments.filter((entry) => entry.id !== req.params.id);

    if (filteredAppointments.length === database.appointments.length) {
        return res.status(404).json({ error: 'Appointment not found' });
    }

    database.appointments = filteredAppointments;
    writeDatabase(database);
    return res.json({ message: 'Appointment deleted successfully' });
}

module.exports = {
    listAppointments,
    getAppointment,
    createAppointment,
    updateAppointment,
    deleteAppointment
};
