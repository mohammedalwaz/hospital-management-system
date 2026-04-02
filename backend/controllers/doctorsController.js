const { readDatabase, writeDatabase } = require('../data/store');

function listDoctors(req, res) {
    return res.json(readDatabase().doctors);
}

function getDoctor(req, res) {
    const doctor = readDatabase().doctors.find((entry) => entry.id === req.params.id);

    if (!doctor) {
        return res.status(404).json({ error: 'Doctor not found' });
    }

    return res.json(doctor);
}

function createDoctor(req, res) {
    const database = readDatabase();
    const doctor = req.body;

    if (!doctor.id || !doctor.fullName || !doctor.specialization) {
        return res.status(400).json({ error: 'Doctor ID, name, and specialization are required' });
    }

    if (database.doctors.some((entry) => entry.id === doctor.id)) {
        return res.status(400).json({ error: 'Doctor ID already exists' });
    }

    database.doctors.push(doctor);
    writeDatabase(database);
    return res.status(201).json({ message: 'Doctor added successfully' });
}

function updateDoctor(req, res) {
    const database = readDatabase();
    const index = database.doctors.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'Doctor not found' });
    }

    database.doctors[index] = {
        ...database.doctors[index],
        ...req.body,
        id: database.doctors[index].id
    };

    writeDatabase(database);
    return res.json({ message: 'Doctor updated successfully' });
}

function deleteDoctor(req, res) {
    const database = readDatabase();
    const doctorId = req.params.id;
    const hasLinks = database.appointments.some((entry) => entry.doctorId === doctorId)
        || database.medicalRecords.some((entry) => entry.doctorId === doctorId);

    if (hasLinks) {
        return res.status(400).json({
            error: 'Cannot delete doctor with linked appointments or medical records'
        });
    }

    const filteredDoctors = database.doctors.filter((entry) => entry.id !== doctorId);

    if (filteredDoctors.length === database.doctors.length) {
        return res.status(404).json({ error: 'Doctor not found' });
    }

    database.doctors = filteredDoctors;
    writeDatabase(database);
    return res.json({ message: 'Doctor deleted successfully' });
}

module.exports = {
    listDoctors,
    getDoctor,
    createDoctor,
    updateDoctor,
    deleteDoctor
};
