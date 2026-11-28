const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',').map(item => item.trim()) : true,
  credentials: true
}));
app.use(express.json({ limit: '2mb' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/patients', require('./routes/patientRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/prescriptions', require('./routes/prescriptionRoutes'));
app.use('/api/medical-records', require('./routes/medicalRecordRoutes'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'MediCore API' }));
app.use('/frontend', express.static(path.join(__dirname, '..', 'frontend')));
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ message: 'API route not found' });
  next();
});
app.use(require('./middleware/errorMiddleware'));

module.exports = app;