const mongoose = require('mongoose');

module.exports = mongoose.model('MedicalRecord', new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  title: { type: String, required: true },
  type: { type: String, default: 'clinical-note' },
  description: String,
  date: { type: Date, default: Date.now },
  attachments: [String]
}, { timestamps: true }));