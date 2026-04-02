const { readDatabase, writeDatabase } = require('../data/store');

function withDetails(database, bill) {
    const patient = database.patients.find((entry) => entry.id === bill.patientId);

    return {
        ...bill,
        patientName: patient ? patient.fullName : 'Unknown Patient'
    };
}

function listBills(req, res) {
    const database = readDatabase();
    return res.json(database.bills.map((bill) => withDetails(database, bill)));
}

function getBill(req, res) {
    const database = readDatabase();
    const bill = database.bills.find((entry) => entry.id === req.params.id);

    if (!bill) {
        return res.status(404).json({ error: 'Bill not found' });
    }

    return res.json(withDetails(database, bill));
}

function createBill(req, res) {
    const database = readDatabase();
    const bill = req.body;

    if (!bill.id || !bill.patientId || !bill.amount) {
        return res.status(400).json({ error: 'Bill ID, patient, and amount are required' });
    }

    if (database.bills.some((entry) => entry.id === bill.id)) {
        return res.status(400).json({ error: 'Bill ID already exists' });
    }

    if (!database.patients.some((entry) => entry.id === bill.patientId)) {
        return res.status(400).json({ error: 'Selected patient does not exist' });
    }

    if (bill.appointmentId && !database.appointments.some((entry) => entry.id === bill.appointmentId)) {
        return res.status(400).json({ error: 'Selected appointment does not exist' });
    }

    database.bills.push({
        ...bill,
        amount: Number(bill.amount)
    });

    writeDatabase(database);
    return res.status(201).json({ message: 'Bill created successfully' });
}

function updateBill(req, res) {
    const database = readDatabase();
    const index = database.bills.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'Bill not found' });
    }

    const nextPatientId = req.body.patientId || database.bills[index].patientId;
    const nextAppointmentId = req.body.appointmentId || database.bills[index].appointmentId;

    if (!database.patients.some((entry) => entry.id === nextPatientId)) {
        return res.status(400).json({ error: 'Selected patient does not exist' });
    }

    if (nextAppointmentId && !database.appointments.some((entry) => entry.id === nextAppointmentId)) {
        return res.status(400).json({ error: 'Selected appointment does not exist' });
    }

    database.bills[index] = {
        ...database.bills[index],
        ...req.body,
        id: database.bills[index].id,
        amount: Number(req.body.amount || database.bills[index].amount)
    };

    writeDatabase(database);
    return res.json({ message: 'Bill updated successfully' });
}

function deleteBill(req, res) {
    const database = readDatabase();
    const filteredBills = database.bills.filter((entry) => entry.id !== req.params.id);

    if (filteredBills.length === database.bills.length) {
        return res.status(404).json({ error: 'Bill not found' });
    }

    database.bills = filteredBills;
    writeDatabase(database);
    return res.json({ message: 'Bill deleted successfully' });
}

module.exports = {
    listBills,
    getBill,
    createBill,
    updateBill,
    deleteBill
};
