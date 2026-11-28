const Doctor = require('../models/Doctor');

exports.listDoctors = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.specialization) filter.specialization = new RegExp(req.query.specialization, 'i');
    const doctors = await Doctor.find(filter).populate('user', 'name email phone avatar');
    res.json({ doctors });
  } catch (error) { next(error); }
};

exports.getDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email phone avatar');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json({ doctor });
  } catch (error) { next(error); }
};

exports.updateDoctorProfile = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'name email phone avatar');
    if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });
    res.json({ doctor });
  } catch (error) { next(error); }
};