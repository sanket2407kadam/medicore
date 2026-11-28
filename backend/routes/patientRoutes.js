const router = require('express').Router();
const controller = require('../controllers/patientController');
const protect = require('../middleware/authMiddleware');
const allow = require('../middleware/roleMiddleware');

router.get('/me', protect, allow('patient'), controller.getMyProfile);
router.patch('/me', protect, allow('patient'), controller.updateMyProfile);
router.get('/', protect, allow('doctor'), controller.listPatients);

module.exports = router;