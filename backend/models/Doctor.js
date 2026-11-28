const mongoose = require('mongoose');

module.exports = mongoose.model('Doctor', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  doctorId: { type: String, unique: true },
  specialization: { type: String, required: true },
  qualification: String,
  experience: Number,
  consultationFee: { type: Number, default: 0 },
  about: String,
  availability: [{
    day: String,
    startTime: String,
    endTime: String
  }]
}, { timestamps: true }));