const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const validate = require('../validators/appointmentValidator');

async function ownRecords(user) {
  if (user.role === 'patient') {
    const patient = await Patient.findOne({ user: user._id });
    return { patient: patient?._id };
  }
  const doctor = await Doctor.findOne({ user: user._id });
  return { doctor: doctor?._id };
}

exports.createAppointment = async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });
    const patient = await Patient.findOne({ user: req.user._id });
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
    const appointment = await Appointment.create({
      patient: patient._id, doctor: req.body.doctor, date: req.body.date,
      time: req.body.time, reason: req.body.reason
    });
    res.status(201).json({ appointment });
  } catch (error) { next(error); }
};

exports.listAppointments = async (req, res, next) => {
  try {
    const filter = await ownRecords(req.user);
    const appointments = await Appointment.find(filter)
      .populate({ path: 'patient', populate: { path: 'user', select: 'name email phone' } })
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name email phone' } })
      .sort({ date: 1, time: 1 });
    res.json({ appointments });
  } catch (error) { next(error); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid appointment status' });
    const filter = { _id: req.params.id };
    Object.assign(filter, await ownRecords(req.user));
    const appointment = await Appointment.findOneAndUpdate(
      filter, { status: req.body.status, notes: req.body.notes }, { new: true }
    );
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ appointment });
  } catch (error) { next(error); }
};