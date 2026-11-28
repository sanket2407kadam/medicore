const Prescription = require('../models/Prescription');
const Doctor = require('../models/Doctor');

exports.listPrescriptions = async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user._id });
      filter.doctor = doctor?._id;
    } else {
      const Patient = require('../models/Patient');
      const patient = await Patient.findOne({ user: req.user._id });
      filter.patient = patient?._id;
    }
    const prescriptions = await Prescription.find(filter)
      .populate({ path: 'patient', populate: { path: 'user', select: 'name' } })
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name' } })
      .sort({ createdAt: -1 });
    res.json({ prescriptions });
  } catch (error) { next(error); }
};

exports.createPrescription = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });
    const prescription = await Prescription.create({ ...req.body, doctor: doctor._id });
    res.status(201).json({ prescription });
  } catch (error) { next(error); }
};