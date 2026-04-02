const { readDatabase } = require('../data/store');

function getLookups(req, res) {
    const database = readDatabase();

    return res.json({
        patients: database.patients.map((patient) => ({ id: patient.id, name: patient.fullName })),
        doctors: database.doctors.map((doctor) => ({
            id: doctor.id,
            name: doctor.fullName,
            department: doctor.department
        })),
        appointments: database.appointments.map((appointment) => ({
            id: appointment.id,
            patientId: appointment.patientId,
            doctorId: appointment.doctorId
        }))
    });
}

module.exports = { getLookups };
