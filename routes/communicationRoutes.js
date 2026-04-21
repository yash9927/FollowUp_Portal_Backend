const express = require('express');
const router = express.Router();
const commController = require('../controllers/communicationController');

// Dedicated operation URLs (same handlers as root)
router.post('/log', commController.logCommunication);
router.get('/history', commController.getAllCommunications);

router.post('/', commController.logCommunication);
router.get('/', commController.getAllCommunications);
router.get('/customer/:customerId', commController.getCustomerHistory);

module.exports = router;