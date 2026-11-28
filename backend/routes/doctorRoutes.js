const router = require('express').Router();
const controller = require('../controllers/doctorController');
const protect = require('../middleware/authMiddleware');
const allow = require('../middleware/roleMiddleware');

router.get('/', protect, controller.listDoctors);
router.get('/:id', protect, controller.getDoctor);
router.patch('/profile', protect, allow('doctor'), controller.updateDoctorProfile);

module.exports = router;