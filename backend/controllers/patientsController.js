const { readDatabase, writeDatabase } = require('../data/store');

function listPatients(req, res) {
    return res.json(readDatabase().patients);
}

function getPatient(req, res) {
    const patient = readDatabase().patients.find((entry) => entry.id === req.params.id);

    if (!patient) {
        return res.status(404).json({ error: 'Patient not found' });
    }

    return res.json(patient);
}

function createPatient(req, res) {
    const database = readDatabase();
    const patient = req.body;

    if (!patient.id || !patient.fullName || !patient.phone) {
        return res.status(400).json({ error: 'Patient ID, name, and phone are required' });
    }

    if (database.patients.some((entry) => entry.id === patient.id)) {
        return res.status(400).json({ error: 'Patient ID already exists' });
    }

    database.patients.push(patient);
    writeDatabase(database);
    return res.status(201).json({ message: 'Patient added successfully' });
}

function updatePatient(req, res) {
    const database = readDatabase();
    const index = database.patients.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'Patient not found' });
    }

    database.patients[index] = {
        ...database.patients[index],
        ...req.body,
        id: database.patients[index].id
    };

    writeDatabase(database);
    return res.json({ message: 'Patient updated successfully' });
}

function deletePatient(req, res) {
    const database = readDatabase();
    const patientId = req.params.id;
    const hasLinks = database.appointments.some((entry) => entry.patientId === patientId)
        || database.bills.some((entry) => entry.patientId === patientId)
        || database.medicalRecords.some((entry) => entry.patientId === patientId);

    if (hasLinks) {
        return res.status(400).json({
            error: 'Cannot delete patient with linked appointments, bills, or medical records'
        });
    }

    const filteredPatients = database.patients.filter((entry) => entry.id !== patientId);

    if (filteredPatients.length === database.patients.length) {
        return res.status(404).json({ error: 'Patient not found' });
    }

    database.patients = filteredPatients;
    writeDatabase(database);
    return res.json({ message: 'Patient deleted successfully' });
}

module.exports = {
    listPatients,
    getPatient,
    createPatient,
    updatePatient,
    deletePatient
};
