const Patient = require('../models/Patient');

exports.getMyProfile = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id }).populate('user', 'name email phone dateOfBirth gender address avatar');
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
    res.json({ patient });
  } catch (error) { next(error); }
};

exports.updateMyProfile = async (req, res, next) => {
  try {
    const patient = await Patient.findOneAndUpdate(
      { user: req.user._id }, req.body, { new: true, runValidators: true }
    ).populate('user', 'name email phone dateOfBirth gender address avatar');
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
    res.json({ patient });
  } catch (error) { next(error); }
};

exports.listPatients = async (req, res, next) => {
  try {
    const patients = await Patient.find().populate('user', 'name email phone dateOfBirth gender');
    res.json({ patients });
  } catch (error) { next(error); }
};