const seedData = {
    users: [
        { username: 'admin', password: 'admin', role: 'Administrator' }
    ],
    patients: [
        {
            id: 'PAT-1001',
            fullName: 'Aarav Sharma',
            age: 34,
            gender: 'Male',
            bloodGroup: 'B+',
            phone: '+91 9876543210',
            email: 'aarav.sharma@example.com',
            address: '12 MG Road, Bengaluru',
            emergencyContact: 'Priya Sharma - +91 9876500001'
        },
        {
            id: 'PAT-1002',
            fullName: 'Meera Nair',
            age: 28,
            gender: 'Female',
            bloodGroup: 'O+',
            phone: '+91 9988776655',
            email: 'meera.nair@example.com',
            address: '45 Beach Road, Kochi',
            emergencyContact: 'Anil Nair - +91 9988701234'
        },
        {
            id: 'PAT-1003',
            fullName: 'Rahul Verma',
            age: 46,
            gender: 'Male',
            bloodGroup: 'A-',
            phone: '+91 9123456780',
            email: 'rahul.verma@example.com',
            address: '88 Civil Lines, Jaipur',
            emergencyContact: 'Neha Verma - +91 9123400000'
        }
    ],
    doctors: [
        {
            id: 'DOC-2001',
            fullName: 'Dr. Kavya Iyer',
            specialization: 'Cardiology',
            department: 'Cardiology',
            phone: '+91 9001112233',
            email: 'kavya.iyer@example.com',
            availability: 'Mon-Fri, 10:00 AM - 4:00 PM'
        },
        {
            id: 'DOC-2002',
            fullName: 'Dr. Aditya Rao',
            specialization: 'Orthopedics',
            department: 'Orthopedics',
            phone: '+91 9001112244',
            email: 'aditya.rao@example.com',
            availability: 'Mon-Sat, 09:00 AM - 2:00 PM'
        },
        {
            id: 'DOC-2003',
            fullName: 'Dr. Sana Ahmed',
            specialization: 'Neurology',
            department: 'Neurology',
            phone: '+91 9001112255',
            email: 'sana.ahmed@example.com',
            availability: 'Tue-Sat, 11:00 AM - 6:00 PM'
        }
    ],
    appointments: [
        {
            id: 'APT-3001',
            patientId: 'PAT-1001',
            doctorId: 'DOC-2001',
            department: 'Cardiology',
            appointmentDate: '2026-04-05',
            appointmentTime: '10:30',
            status: 'Scheduled',
            reason: 'Chest pain follow-up'
        },
        {
            id: 'APT-3002',
            patientId: 'PAT-1002',
            doctorId: 'DOC-2002',
            department: 'Orthopedics',
            appointmentDate: '2026-04-06',
            appointmentTime: '12:00',
            status: 'Confirmed',
            reason: 'Knee pain consultation'
        }
    ],
    bills: [
        {
            id: 'BILL-4001',
            patientId: 'PAT-1001',
            appointmentId: 'APT-3001',
            amount: 3200,
            status: 'Pending',
            paymentMethod: 'Cash',
            issuedDate: '2026-04-02',
            notes: 'Consultation and ECG'
        },
        {
            id: 'BILL-4002',
            patientId: 'PAT-1002',
            appointmentId: 'APT-3002',
            amount: 4500,
            status: 'Paid',
            paymentMethod: 'UPI',
            issuedDate: '2026-04-02',
            notes: 'Consultation and X-ray'
        }
    ],
    medicalRecords: [
        {
            id: 'MR-5001',
            patientId: 'PAT-1001',
            doctorId: 'DOC-2001',
            visitDate: '2026-04-01',
            diagnosis: 'Mild arrhythmia',
            prescription: 'Beta blockers for 7 days',
            notes: 'Adviced reduced caffeine and weekly monitoring'
        },
        {
            id: 'MR-5002',
            patientId: 'PAT-1003',
            doctorId: 'DOC-2003',
            visitDate: '2026-03-29',
            diagnosis: 'Migraine',
            prescription: 'Pain relief tablets and hydration',
            notes: 'Recommended MRI if symptoms persist'
        }
    ]
};

module.exports = seedData;
