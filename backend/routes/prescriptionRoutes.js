const router = require('express').Router();
const controller = require('../controllers/prescriptionController');
const protect = require('../middleware/authMiddleware');
const allow = require('../middleware/roleMiddleware');

router.get('/', protect, controller.listPrescriptions);
router.post('/', protect, allow('doctor'), controller.createPrescription);

module.exports = router;