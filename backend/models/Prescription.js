const mongoose = require('mongoose');

module.exports = mongoose.model('Prescription', new mongoose.Schema({
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  diagnosis: String,
  medicines: [{ name: String, dosage: String, duration: String, instructions: String }],
  notes: String
}, { timestamps: true }));