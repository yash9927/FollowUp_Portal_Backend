const express = require('express');
const router = express.Router();
const communicationController = require('../controllers/communicationController');

router.post('/log', communicationController.log);
router.post('/', communicationController.log);
router.get('/history', communicationController.list);
router.get('/', communicationController.list);
router.get('/customer/:customerId', communicationController.byCustomer);

module.exports = router;
