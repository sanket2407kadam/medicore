const mongoose = require('mongoose');

module.exports = mongoose.model('Patient', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  patientId: { type: String, unique: true },
  bloodGroup: String,
  allergies: [String],
  emergencyContact: String
}, { timestamps: true }));