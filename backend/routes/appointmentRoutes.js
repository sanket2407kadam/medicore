const router = require('express').Router();
const controller = require('../controllers/appointmentController');
const protect = require('../middleware/authMiddleware');
const allow = require('../middleware/roleMiddleware');

router.get('/', protect, controller.listAppointments);
router.post('/', protect, allow('patient'), controller.createAppointment);
router.patch('/:id/status', protect, controller.updateStatus);

module.exports = router;