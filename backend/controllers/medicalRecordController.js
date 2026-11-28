const MedicalRecord = require('../models/MedicalRecord');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

exports.listRecords = async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === 'patient') {
      const patient = await Patient.findOne({ user: req.user._id });
      filter.patient = patient?._id;
    } else if (req.query.patient) {
      filter.patient = req.query.patient;
    }
    const records = await MedicalRecord.find(filter)
      .populate({ path: 'patient', populate: { path: 'user', select: 'name' } })
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name' } })
      .sort({ date: -1 });
    res.json({ records });
  } catch (error) { next(error); }
};

exports.createRecord = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    const record = await MedicalRecord.create({ ...req.body, doctor: doctor?._id });
    res.status(201).json({ record });
  } catch (error) { next(error); }
};