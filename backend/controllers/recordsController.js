const { readDatabase, writeDatabase } = require('../data/store');

function withDetails(database, record) {
    const patient = database.patients.find((entry) => entry.id === record.patientId);
    const doctor = database.doctors.find((entry) => entry.id === record.doctorId);

    return {
        ...record,
        patientName: patient ? patient.fullName : 'Unknown Patient',
        doctorName: doctor ? doctor.fullName : 'Unknown Doctor'
    };
}

function listRecords(req, res) {
    const database = readDatabase();
    return res.json(database.medicalRecords.map((record) => withDetails(database, record)));
}

function getRecord(req, res) {
    const database = readDatabase();
    const record = database.medicalRecords.find((entry) => entry.id === req.params.id);

    if (!record) {
        return res.status(404).json({ error: 'Medical record not found' });
    }

    return res.json(withDetails(database, record));
}

function createRecord(req, res) {
    const database = readDatabase();
    const record = req.body;

    if (!record.id || !record.patientId || !record.doctorId || !record.visitDate) {
        return res.status(400).json({ error: 'Record ID, patient, doctor, and visit date are required' });
    }

    if (database.medicalRecords.some((entry) => entry.id === record.id)) {
        return res.status(400).json({ error: 'Medical record ID already exists' });
    }

    if (!database.patients.some((entry) => entry.id === record.patientId)) {
        return res.status(400).json({ error: 'Selected patient does not exist' });
    }

    if (!database.doctors.some((entry) => entry.id === record.doctorId)) {
        return res.status(400).json({ error: 'Selected doctor does not exist' });
    }

    database.medicalRecords.push(record);
    writeDatabase(database);
    return res.status(201).json({ message: 'Medical record created successfully' });
}

function updateRecord(req, res) {
    const database = readDatabase();
    const index = database.medicalRecords.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'Medical record not found' });
    }

    const nextPatientId = req.body.patientId || database.medicalRecords[index].patientId;
    const nextDoctorId = req.body.doctorId || database.medicalRecords[index].doctorId;

    if (!database.patients.some((entry) => entry.id === nextPatientId)) {
        return res.status(400).json({ error: 'Selected patient does not exist' });
    }

    if (!database.doctors.some((entry) => entry.id === nextDoctorId)) {
        return res.status(400).json({ error: 'Selected doctor does not exist' });
    }

    database.medicalRecords[index] = {
        ...database.medicalRecords[index],
        ...req.body,
        id: database.medicalRecords[index].id
    };

    writeDatabase(database);
    return res.json({ message: 'Medical record updated successfully' });
}

function deleteRecord(req, res) {
    const database = readDatabase();
    const filteredRecords = database.medicalRecords.filter((entry) => entry.id !== req.params.id);

    if (filteredRecords.length === database.medicalRecords.length) {
        return res.status(404).json({ error: 'Medical record not found' });
    }

    database.medicalRecords = filteredRecords;
    writeDatabase(database);
    return res.json({ message: 'Medical record deleted successfully' });
}

module.exports = {
    listRecords,
    getRecord,
    createRecord,
    updateRecord,
    deleteRecord
};
