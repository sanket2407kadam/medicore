const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const validateAuth = require('../validators/authValidator');
const generatePatientId = require('../utils/generatePatientId');
const generateDoctorId = require('../utils/generateDoctorId');

const signToken = id => jwt.sign({ id }, process.env.JWT_SECRET || 'development-secret', {
  expiresIn: process.env.JWT_EXPIRES_IN || '7d'
});

const publicUser = user => ({
  id: user._id, name: user.name, email: user.email, role: user.role,
  phone: user.phone, dateOfBirth: user.dateOfBirth, gender: user.gender, address: user.address
});

exports.register = async (req, res, next) => {
  try {
    const error = validateAuth(req.body);
    if (error) return res.status(400).json({ message: error });
    if (await User.findOne({ email: req.body.email.toLowerCase() })) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }
    const user = await User.create(req.body);
    if (user.role === 'patient') {
      await Patient.create({ user: user._id, patientId: generatePatientId(), bloodGroup: req.body.bloodGroup });
    } else {
      await Doctor.create({
        user: user._id, doctorId: generateDoctorId(), specialization: req.body.specialization,
        qualification: req.body.qualification, experience: req.body.experience, consultationFee: req.body.consultationFee
      });
    }
    res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: signToken(user._id), user: publicUser(user) });
  } catch (err) { next(err); }
};

exports.me = async (req, res) => res.json({ user: publicUser(req.user) });

exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name', 'phone', 'dateOfBirth', 'gender', 'address', 'avatar'];
    allowed.forEach(field => {
      if (req.body[field] !== undefined) req.user[field] = req.body[field];
    });
    await req.user.save();
    res.json({ user: publicUser(req.user) });
  } catch (err) { next(err); }
};