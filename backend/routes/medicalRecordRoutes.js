const router = require('express').Router();
const controller = require('../controllers/medicalRecordController');
const protect = require('../middleware/authMiddleware');
const allow = require('../middleware/roleMiddleware');

router.get('/', protect, controller.listRecords);
router.post('/', protect, allow('doctor'), controller.createRecord);

module.exports = router;