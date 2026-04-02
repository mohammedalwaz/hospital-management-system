const express = require('express');
const cors = require('cors');
const path = require('path');
const { ensureDatabase } = require('./data/store');

const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const lookupsRoutes = require('./routes/lookupsRoutes');
const patientsRoutes = require('./routes/patientsRoutes');
const doctorsRoutes = require('./routes/doctorsRoutes');
const appointmentsRoutes = require('./routes/appointmentsRoutes');
const billsRoutes = require('./routes/billsRoutes');
const recordsRoutes = require('./routes/recordsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

ensureDatabase();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/api', authRoutes);
app.use('/api', dashboardRoutes);
app.use('/api', lookupsRoutes);
app.use('/api', patientsRoutes);
app.use('/api', doctorsRoutes);
app.use('/api', appointmentsRoutes);
app.use('/api', billsRoutes);
app.use('/api', recordsRoutes);

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`Hospital Management System running on port ${PORT}`);
});
