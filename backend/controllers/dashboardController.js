const { readDatabase } = require('../data/store');

function getDashboard(req, res) {
    const database = readDatabase();
    const totalRevenue = database.bills.reduce((sum, bill) => sum + Number(bill.amount || 0), 0);
    const pendingBills = database.bills.filter((bill) => bill.status !== 'Paid').length;
    const upcomingAppointments = [...database.appointments]
        .sort((a, b) => new Date(`${a.appointmentDate}T${a.appointmentTime}`) - new Date(`${b.appointmentDate}T${b.appointmentTime}`))
        .slice(0, 5)
        .map((appointment) => {
            const patient = database.patients.find((entry) => entry.id === appointment.patientId);
            const doctor = database.doctors.find((entry) => entry.id === appointment.doctorId);

            return {
                ...appointment,
                patientName: patient ? patient.fullName : 'Unknown Patient',
                doctorName: doctor ? doctor.fullName : 'Unknown Doctor'
            };
        });

    return res.json({
        stats: {
            patients: database.patients.length,
            doctors: database.doctors.length,
            appointments: database.appointments.length,
            bills: database.bills.length,
            medicalRecords: database.medicalRecords.length,
            totalRevenue,
            pendingBills
        },
        upcomingAppointments
    });
}

module.exports = { getDashboard };
